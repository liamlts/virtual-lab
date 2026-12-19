import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { readFile } from "node:fs/promises";
// src/engine/engine.ts
/**
* The simulator rejected a request. `log` holds the ngspice output from that request.
* After an EngineError the engine has no circuit loaded; call load() again.
*/
var EngineError = class extends Error {
	log;
	constructor(message, log) {
		super(message);
		this.name = "EngineError";
		this.log = log;
	}
};
// src/shared/trace.ts
/**
* ngspice's points (t, v) on the grid k·step, linearly interpolated: every k with origin + t[0] < k·step <= origin + t[last].
* A chunk that starts on the previous chunk's last point so continues its grid with no point repeated or missed, and a
* run whose time 0 is at `origin` continues the grid of the run before it. `t0` is the first point's time in t's own count.
* With `keep`, only the last `keep` of those points: a chunk cut that way does not continue the one before.
*/
function resample(t, v, step, origin = 0, keep = Infinity) {
	const lo = origin + t[0];
	const hi = origin + t[t.length - 1];
	let k = Math.floor(lo / step) + 1;
	while ((k - 1) * step > lo) k--;
	while (k * step <= lo) k++;
	let kEnd = Math.floor(hi / step);
	while ((kEnd + 1) * step <= hi) kEnd++;
	while (kEnd * step > hi) kEnd--;
	k = Math.max(k, kEnd - keep + 1);
	const values = new Float64Array(Math.max(0, kEnd - k + 1));
	let i = 1;
	for (let j = 0; j < values.length; j++) {
		const g = (k + j) * step - origin;
		while (i < t.length - 1 && t[i] < g) i++;
		const span = t[i] - t[i - 1];
		values[j] = span > 0 ? v[i - 1] + (v[i] - v[i - 1]) * (g - t[i - 1]) / span : v[i];
	}
	return {
		t0: k * step - origin,
		values
	};
}
function encodeTrace(tr) {
	const v = {};
	let n = 0;
	for (const [name, values] of Object.entries(tr.v)) {
		n = values.length;
		const view = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(values.length * 4));
		values.forEach((x, i) => view.setFloat32(i * 4, x, true));
		v[name] = toBase64(new Uint8Array(view.buffer));
	}
	return {
		t0: tr.t0,
		step: tr.step,
		n,
		v
	};
}
function decodeTrace(w) {
	const v = {};
	for (const [name, text] of Object.entries(w.v)) {
		const bytes = atob(text);
		const view = new DataView(new ArrayBuffer(bytes.length));
		for (let i = 0; i < bytes.length; i++) view.setUint8(i, bytes.charCodeAt(i));
		const out = new Float32Array(bytes.length >> 2);
		for (let i = 0; i < out.length; i++) out[i] = view.getFloat32(i * 4, true);
		v[name] = out;
	}
	return {
		t0: w.t0,
		step: w.step,
		v
	};
}
function toBase64(bytes) {
	let s = "";
	for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
	return btoa(s);
}
// src/engine/driver.ts
/** An op failed: ngspice printed an error, returned nonzero, or the binding threw. `log` is its output. */
var DriverFailure = class extends Error {
	log;
	constructor(message, log, options) {
		super(message, options);
		this.name = "DriverFailure";
		this.log = log;
	}
};
var FAILURE_LINES = [
	/^\s*error\b/i,
	/is not a valid .* instance line/i,
	/timestep too small/i,
	/simulation\(s\) aborted/i,
	/simulation not started/i
];
/**
* One pass over a chunk of a probe, which is `a - b` (b left out for a plain probe): the trapezoid mean of v and of v²
* over t, and the smallest and largest point. With no span (one point) the means are the last point and its square.
*/
function chunkStats(t, a, b) {
	const n = t.length;
	let prev = b ? a[0] - b[0] : a[0];
	let lo = prev;
	let hi = prev;
	let area = 0;
	let area2 = 0;
	for (let i = 1; i < n; i++) {
		const v = b ? a[i] - b[i] : a[i];
		const dt = t[i] - t[i - 1];
		area += dt * (v + prev);
		area2 += dt * (v * v + prev * prev);
		if (v < lo) lo = v;
		else if (v > hi) hi = v;
		prev = v;
	}
	const span = t[n - 1] - t[0];
	if (!(span > 0)) return {
		last: prev,
		mean: prev,
		ms: prev * prev,
		lo,
		hi
	};
	return {
		last: prev,
		mean: area / (2 * span),
		ms: area2 / (2 * span),
		lo,
		hi
	};
}
/** The members of a `pairProbe` name, or null for a plain probe. */
function pairMembers(name) {
	if (!name.startsWith("pair:")) return null;
	const bar = name.indexOf("|");
	return [name.slice(5, bar), name.slice(bar + 1)];
}
/** Ops must be issued one at a time (SerialEngine does that). */
var Driver = class {
	#host;
	#ng = null;
	#log = [];
	#exited = false;
	#loaded = false;
	#probes = [];
	#started = false;
	#target = 0;
	#lastIndex = 0;
	#trace = null;
	#vectorCount = 0;
	constructor(host) {
		this.#host = host;
	}
	async handle(req) {
		this.#log = [];
		this.#exited = false;
		try {
			return await this.#run(req);
		} catch (err) {
			const failedLog = this.#log;
			this.#log = [];
			this.#discard();
			throw new DriverFailure(err instanceof Error ? err.message : String(err), failedLog, { cause: err });
		}
	}
	async #run(req) {
		switch (req.op) {
			case "init":
				await this.#open();
				return;
			case "load":
				await this.#load(req.netlist, req.probes, req.dialect);
				return;
			case "advance": return this.#advance(req.dt);
			case "setControl":
				if (!this.#loaded) throw new Error("no circuit loaded");
				this.#command(`alter ${req.source} dc = ${req.value}`);
				return;
			case "setTrace":
				if (!this.#loaded) throw new Error("no circuit loaded");
				this.#trace = req.trace && {
					...req.trace,
					origin: req.origin
				};
				return;
			case "stop":
				this.#discard();
				return;
		}
	}
	async #open() {
		if (this.#ng) return this.#ng;
		const ng = await this.#host.open({
			line: (text) => this.#log.push(text),
			exit: () => {
				this.#exited = true;
			}
		});
		this.#ng = ng;
		for (const cm of this.#host.codeModels) {
			const mark = this.#log.length;
			ng.command(`codemodel ${cm}`);
			this.#log.length = mark;
		}
		ng.command("set noisyxspice");
		return ng;
	}
	#lib() {
		if (!this.#ng) throw new Error("ngspice is not open");
		return this.#ng;
	}
	#forgetCircuit() {
		this.#loaded = false;
		this.#probes = [];
		this.#started = false;
		this.#target = 0;
		this.#lastIndex = 0;
		this.#trace = null;
		this.#vectorCount = 0;
	}
	/** Unload ngspice so the next request starts from a fresh library. */
	#discard() {
		const ng = this.#ng;
		this.#ng = null;
		this.#forgetCircuit();
		if (!ng) return;
		try {
			ng.command("destroy all");
			ng.command("remcirc");
		} catch {}
		try {
			ng.close();
		} catch {}
	}
	#failure() {
		const log = this.#log;
		for (let i = 0; i < log.length; i++) {
			if (!log[i].startsWith("stderr ")) continue;
			const text = log[i].slice(7);
			if (!FAILURE_LINES.some((re) => re.test(text))) continue;
			const next = log[i + 1];
			return text.endsWith(":") && next ? `${text} ${next.replace(/^std(out|err) /, "")}` : text;
		}
		return null;
	}
	#check(rc, what) {
		const bad = this.#failure();
		if (bad) throw new Error(bad);
		if (this.#exited) throw new Error(`ngspice exited during ${what}`);
		if (rc !== 0) throw new Error(`${what} returned ${rc}`);
	}
	#command(cmd) {
		this.#check(this.#lib().command(cmd), cmd);
	}
	async #load(netlist, newProbes, dialect) {
		const lines = netlist.trimEnd().split(/\r?\n/);
		if (lines.at(-1)?.trim().toLowerCase() !== ".end") throw new Error("netlist must end with .end");
		const ng = await this.#open();
		if (this.#loaded) {
			this.#command("remcirc");
			this.#command("destroy all");
		}
		this.#forgetCircuit();
		this.#command(dialect ? `set ngbehavior=${dialect}` : "unset ngbehavior");
		this.#check(ng.circ(lines), "ngSpice_Circ");
		this.#probes = newProbes;
		this.#loaded = true;
	}
	#vector(name) {
		const info = this.#lib().vectorInfo(name);
		if (!info || info.realData === null) throw new Error(`no real vector "${name}" in the transient results`);
		return {
			...info,
			realData: info.realData
		};
	}
	#advance(dt) {
		if (!this.#loaded) throw new Error("no circuit loaded");
		const w0 = performance.now();
		const ng = this.#lib();
		this.#target += dt;
		const target = this.#target;
		this.#command("delete all");
		this.#command(`stop when time > ${target}`);
		this.#command(this.#started ? "resume" : "run");
		this.#started = true;
		const plot = ng.curPlot();
		if (!plot.startsWith("tran")) throw new Error(`expected a transient plot, got "${plot}"`);
		if (this.#vectorCount === 0) this.#vectorCount = ng.vectorCount(plot);
		const time = this.#vector("time");
		const end = time.length - 1;
		const lastIndex = this.#lastIndex;
		const count = end - lastIndex + 1;
		const t = ng.readDoubles(time.realData, lastIndex, count);
		const tEnd = t[count - 1];
		if (!(tEnd > target)) throw new Error(`simulation stopped at t = ${tEnd} s, before ${target} s`);
		const trace = this.#trace;
		const last = {};
		const mean = {};
		const ms = {};
		const lo = {};
		const hi = {};
		const grid = {};
		let t0 = 0;
		let zeros;
		const read = (name) => {
			if (name === "0") return zeros ??= new Float64Array(count);
			const vec = this.#vector(name);
			if (vec.length !== time.length) throw new Error(`vector "${name}" has ${vec.length} points, time has ${time.length}`);
			return ng.readDoubles(vec.realData, lastIndex, count);
		};
		for (const name of this.#probes) {
			const members = pairMembers(name);
			const v = members ? void 0 : read(name);
			const st = members ? chunkStats(t, read(members[0]), read(members[1])) : chunkStats(t, v);
			last[name] = st.last;
			mean[name] = st.mean;
			ms[name] = st.ms;
			lo[name] = st.lo;
			hi[name] = st.hi;
			if (v && trace?.probes.includes(name)) ({t0, values: grid[name]} = resample(t, v, trace.step, trace.origin, trace.keep));
		}
		this.#lastIndex = end;
		const runMs = performance.now() - w0;
		return {
			t: tEnd,
			last,
			mean,
			ms,
			lo,
			hi,
			saved: time.length * this.#vectorCount,
			runMs,
			...trace ? { trace: {
				t0,
				step: trace.step,
				v: grid
			} } : {}
		};
	}
};
// src/shared/protocol.ts
/**
* A probe for the difference of two probes, `a - b`, computed by the worker point by point. Either may be '0' (earth,
* which reads 0). It has the same statistics as any probe and is never traced.
*/
function pairProbe(a, b) {
	return `pair:${a}|${b}`;
}
/** The one mode there is. It goes into an ngspice command, so every check against it uses isDialect. */
var DIALECT = "ltpsa";
var isDialect = (x) => x === DIALECT;
/** The start of the error a simulator worker sends when its engine never came up (sim-host.ts; errors.ts reads it). */
var NOT_STARTED = "The simulator could not start";
// src/engine/serial-engine.ts
var DEVICE_NAME = /^[A-Za-z][\w.]*$/;
var PLAIN_PROBE = "(?:[A-Za-z][\\w.]*|[vi]\\([\\w.]+\\))";
var PROBE_NAME = new RegExp(`^(?:${PLAIN_PROBE}|pair:(?:${PLAIN_PROBE}|0)\\|(?:${PLAIN_PROBE}|0))$`, "i");
/** Whether a load would accept `name` as a probe. A custom part streams only the internal nodes that pass. */
function probeNameOk(name) {
	return PROBE_NAME.test(name);
}
var SerialEngine = class {
	#link;
	#tail = Promise.resolve();
	#time = 0;
	#loaded = false;
	#probes = [];
	#dropped = null;
	#closed = null;
	constructor(link) {
		this.#link = link;
		link.onClose((reason) => this.#close(reason));
	}
	init() {
		return this.#serial(async () => {
			await this.#send({ op: "init" });
		});
	}
	async load(netlist, probes, opts = {}) {
		const bad = probes.find((p) => !probeNameOk(p));
		if (bad !== void 0) throw new EngineError(`load: invalid probe name ${JSON.stringify(bad)}`, []);
		const { dialect } = opts;
		if (dialect !== void 0 && !isDialect(dialect)) throw new EngineError(`load: invalid dialect ${JSON.stringify(dialect)}`, []);
		return this.#serial(async () => {
			await this.#send({
				op: "load",
				netlist,
				probes,
				...dialect ? { dialect } : {}
			});
			this.#probes = probes;
			this.#loaded = true;
			this.#dropped = null;
			this.#time = 0;
		});
	}
	async advance(dt) {
		if (!(dt > 0 && Number.isFinite(dt))) throw new EngineError(`advance: dt must be positive, got ${dt}`, []);
		return this.#serial(async () => {
			this.#requireCircuit();
			const sample = await this.#send({
				op: "advance",
				dt
			});
			this.#time = sample.t;
			return sample;
		});
	}
	async setControl(source, value) {
		if (!DEVICE_NAME.test(source)) throw new EngineError(`setControl: invalid source name ${JSON.stringify(source)}`, []);
		if (!Number.isFinite(value)) throw new EngineError(`setControl: ${source} value must be finite, got ${value}`, []);
		return this.#serial(async () => {
			this.#requireCircuit();
			await this.#send({
				op: "setControl",
				source,
				value
			});
		});
	}
	async setTrace(spec, origin = 0) {
		if (spec && !(spec.step > 0 && Number.isFinite(spec.step))) throw new EngineError(`setTrace: step must be positive, got ${spec.step}`, []);
		if (spec?.keep !== void 0 && !(Number.isInteger(spec.keep) && spec.keep > 0)) throw new EngineError(`setTrace: keep must be a whole number above 0, got ${spec.keep}`, []);
		if (!Number.isFinite(origin)) throw new EngineError(`setTrace: origin must be finite, got ${origin}`, []);
		return this.#serial(async () => {
			this.#requireCircuit();
			const missing = spec?.probes.find((p) => !this.#probes.includes(p));
			if (missing !== void 0) throw new EngineError(`setTrace: ${JSON.stringify(missing)} is not a probe of the loaded circuit`, []);
			await this.#send({
				op: "setTrace",
				trace: spec && {
					probes: [...spec.probes],
					step: spec.step,
					...spec.keep !== void 0 ? { keep: spec.keep } : {}
				},
				origin
			});
		});
	}
	hasCircuit() {
		return this.#loaded;
	}
	simTime() {
		return this.#time;
	}
	async stop() {
		if (this.#closed) return;
		await this.#serial(async () => {
			if (this.#closed) return;
			try {
				await this.#send({ op: "stop" });
			} finally {
				this.#close("engine stopped");
				await this.#link.kill();
			}
		});
	}
	/** Kill the Driver without telling it, as a crash would. Use when stop() hangs behind a stuck request. */
	async kill() {
		await this.#link.kill();
	}
	/** Run `call` after every earlier call has settled. A closed engine rejects at once. */
	#serial(call) {
		if (this.#closed) return Promise.reject(this.#closed);
		const result = this.#tail.then(call);
		this.#tail = result.catch(() => {});
		return result;
	}
	#requireCircuit() {
		if (this.#loaded) return;
		throw new EngineError(`no circuit loaded${this.#dropped ? ` (after an earlier error: ${this.#dropped.message})` : ""}`, []);
	}
	async #send(op) {
		if (this.#closed) throw this.#closed;
		try {
			return await this.#link.call(op);
		} catch (err) {
			if (this.#closed) throw this.#closed;
			if (!(err instanceof DriverFailure)) throw err;
			const failure = new EngineError(err.message, err.log);
			this.#loaded = false;
			this.#dropped = failure;
			this.#time = 0;
			throw failure;
		}
	}
	/** Mark the engine unusable; calls waiting on the link are rejected by the link itself. */
	#close(reason) {
		this.#closed ??= new EngineError(reason, []);
		this.#loaded = false;
		this.#time = 0;
	}
};
// src/core/parts/custom/adapter.ts
/** Internal nodes per placed part above which none are streamed (the runner then starts without them). */
var PROBED_MAX = 100;
/** The element letter that wraps each .model type, with a MOSFET's body tied to its source (a VDMOS has none). */
var ELEMENT = {
	D: { letter: "d" },
	NPN: { letter: "q" },
	PNP: { letter: "q" },
	NJF: { letter: "j" },
	PJF: { letter: "j" },
	NMOS: {
		letter: "m",
		body: true
	},
	PMOS: {
		letter: "m",
		body: true
	},
	VDMOS: { letter: "m" }
};
var copyName = (copy) => String.fromCharCode(97 + copy);
function customDef(p, tier) {
	const used = p.pins.filter((x) => x.ports.length > 0);
	const pinOf = new Map(p.pins.flatMap((x) => x.ports.map((q) => [`${q.copy}:${q.port}`, x.pin])));
	const m = p.model;
	/** One copy's line inside the wrapper: its ports as the wrapper's pin nodes. */
	const copyLine = (copy) => {
		const nodes = m.ports.map((port) => `n${pinOf.get(`${copy}:${port}`)}`);
		if (m.kind === "subckt") return `x${copyName(copy)} ${nodes.join(" ")} ${m.name}`;
		const el = ELEMENT[m.type];
		return `${el.letter}${copyName(copy)} ${[...nodes, ...el.body ? [nodes[2]] : []].join(" ")} ${m.name}`;
	};
	const copies = Array.from({ length: p.copies }, (_, c) => c);
	const probed = m.internalNodes.length * p.copies <= PROBED_MAX;
	const power = p.ratings.some((r) => r.quantity === "power" && r.total);
	return {
		id: p.id,
		name: p.name,
		category: p.category,
		pins: p.pins.map((x) => x.pin),
		package: p.package,
		params: [],
		controls: [],
		ratings: p.ratings,
		fail: p.fail,
		source: p.source,
		pinNames: Object.fromEntries(p.pins.map((x) => [x.pin, x.name])),
		...p.pins.some((x) => x.ports.length === 0) ? { optionalPins: p.pins.filter((x) => x.ports.length === 0).map((x) => x.pin) } : {},
		spice: ({ ref, nodes }) => {
			const r = ref.toLowerCase();
			return [
				...used.map((x) => `vs_${r}_p${x.pin} ${nodes[x.pin]} n_${r}_p${x.pin} 0`),
				`.subckt cp_${r} ${used.map((x) => `n${x.pin}`).join(" ")}`,
				...m.text.split("\n"),
				...copies.map(copyLine),
				`.ends cp_${r}`,
				`x_${r} ${used.map((x) => `n_${r}_p${x.pin}`).join(" ")} cp_${r}`,
				...power ? [`b_${r}_pw pw_${r} 0 v='${used.map((x) => `v(n_${r}_p${x.pin})*i(vs_${r}_p${x.pin})`).join("+")}'`] : []
			];
		},
		probes: (ref) => [...m.kind !== "subckt" || !probed ? [] : copies.flatMap((c) => m.internalNodes.map((n) => `v(x_${ref.toLowerCase()}.x${copyName(c)}.${n.toLowerCase()})`)).filter(probeNameOk), ...power ? [`v(pw_${ref.toLowerCase()})`] : []],
		custom: {
			tier,
			groundInside: m.groundInside,
			text: p.text,
			...p.by ? { by: p.by } : {},
			...p.license ? { license: p.license } : {},
			...p.dialect ? { dialect: p.dialect } : {}
		}
	};
}
// src/core/parts/models.ts
function rectifierModel(name, bv) {
	return `.model ${name} D(IS=5.00e-9 N=1.8536 RS=1.484 BV=${bv})`;
}
function d1n4148Model(name) {
	return `.model ${name} D(IS=2.52e-9 N=1.752)`;
}
var BPW34 = {
	ik_ua_per_klx: 70,
	cap_pf_0v: 70,
	dark_current_a: 2e-9
};
function bpw34Model(name) {
	return `.model ${name} D(IS=${BPW34.dark_current_a} CJO=${BPW34.cap_pf_0v}p)`;
}
/** The photocurrent in amps for a light level node `lux` (in lux): ik_ua_per_klx µA per 1000 lux, none below 0 lux. */
function bpw34Photocurrent(lux) {
	return `${BPW34.ik_ua_per_klx}e-6*max(V(${lux}),0)/1000`;
}
var LED_FIT = {
	red: {
		is: 1e-20,
		n: 1.6
	},
	yellow: {
		is: 53978e-27,
		n: 1.6
	},
	green: {
		is: 53978e-27,
		n: 1.6
	},
	blue: {
		is: 40833e-32,
		n: 2
	},
	white: {
		is: 40833e-32,
		n: 2
	}
};
/** An LED die: the DSI base model above with its own IS and N, the rest (RS, CJO, VJ, BV, IBV) as DSI. */
function diodeModel(name, fit) {
	return `.model ${name} D(IS=${fit.is.toExponential(4)} N=${fit.n} RS=2 CJO=30p VJ=0.75 BV=5 IBV=10u)`;
}
function ledModel(name, color) {
	return diodeModel(name, LED_FIT[color]);
}
/**
* Each blue segment of the LTS-4801B display: VF typ 3.8 V at 20 mA (Lite-On sheet p4, in
* docs/superpowers/specs/2026-11-29-ttl-fgen-sources/ttl-datasheets.md), RS and the rest as the blue LED. N is 2.5
* because IS below the floor measured with this build of ngspice (1e-28, not a documented default) has no effect: N=2.4 fits to 9.89e-29, below it, so 2.5 is the
* first 0.1 step that clears it, the same way the blue LED's N was raised.
*/
var LTS4801B_FIT = {
	is: 11158e-31,
	n: 2.5
};
var BULB = {
	R300: 4.261428162207605,
	m: .9408869120770089,
	KRAD: 7761843048403342e-30,
	GTH: 18341770744769195e-21,
	T0: 300
};
function bulbLines(ref, mid, b, tk) {
	const r = `(${BULB.R300}*pow(max(${BULB.T0}+v(${tk}),1)/${BULB.T0},${BULB.m}))`;
	const v = `v(${mid},${b})`;
	return [
		`b_${ref}_fil ${mid} ${b} I = ${v}/${r}`,
		`b_${ref}_heat 0 ${tk} I = ${v}*${v}/${r}`,
		`b_${ref}_rad ${tk} 0 I = ${BULB.KRAD}*(pow(max(${BULB.T0}+v(${tk}),1),4)-pow(${BULB.T0},4))+${BULB.GTH}*v(${tk})`
	];
}
var AA = {
	EMF: 1.336,
	Rint: .356589
};
var NINE_V = {
	EMF: 9,
	Rint: 1.5
};
function switchModel(name) {
	return `.model ${name} sw vt=0.5 vh=0.1 ron=0.05 roff=1e12`;
}
var UA741_LIB = [
	".SUBCKT UA741 1 2 3 4 5",
	"C1   11 12 8.661E-12",
	"C2    6  7 30.00E-12",
	"DC    5 53 DX",
	"DE   54  5 DX",
	"DLP  90 91 DX",
	"DLN  92 90 DX",
	"DP    4  3 DX",
	"EGND 99  0 POLY(2) (3,0) (4,0) 0 .5 .5",
	"FB    7 99 POLY(5) VB VC VE VLP VLN 0 10.61E6 -10E6 10E6 10E6 -10E6",
	"GA    6  0 11 12 188.5E-6",
	"GCM   0  6 10 99 5.961E-9",
	"IEE  10  4 DC 15.16E-6",
	"HLIM 90  0 VLIM 1K",
	"Q1   11  2 13 QX",
	"Q2   12  1 14 QX",
	"R2    6  9 100.0E3",
	"RC1   3 11 5.305E3",
	"RC2   3 12 5.305E3",
	"RE1  13 10 1.836E3",
	"RE2  14 10 1.836E3",
	"REE  10 99 13.19E6",
	"RO1   8  5 50",
	"RO2   7 99 100",
	"RP    3  4 18.16E3",
	"VB    9  0 DC 0",
	"VC    3 53 DC 1",
	"VE   54  4 DC 1",
	"VLIM  7  8 DC 0",
	"VLP  91  0 DC 40",
	"VLN   0 92 DC 40",
	".MODEL DX D(IS=800.0E-18 RS=1)",
	".MODEL QX NPN(IS=800.0E-18 BF=93.75)",
	".ENDS UA741"
];
/**
* The subckt's own nodes (not its pins 1-5, not ground), read from the lines above. A running 741's state lives on
* these too: a rebuild or rollover that carried only its pins would start the chip inconsistent and fail to converge.
*/
var UA741_INTERNAL_NODES = (() => {
	const pins = new Set(UA741_LIB[0].split(/\s+/).slice(2));
	const nodes = /* @__PURE__ */ new Set();
	for (const line of UA741_LIB.slice(1, -1)) {
		if (line.startsWith(".")) continue;
		const t = line.split(/\s+/);
		const kind = t[0][0].toUpperCase();
		const count = kind === "Q" ? 3 : (kind === "E" || kind === "G") && !/^POLY/i.test(t[3]) ? 4 : 2;
		for (const n of t.slice(1, 1 + count)) nodes.add(n);
		for (const m of line.matchAll(/\((\w+),(\w+)\)/g)) {
			nodes.add(m[1]);
			nodes.add(m[2]);
		}
	}
	return [...nodes].filter((n) => n !== "0" && !pins.has(n));
})();
/** The uA741 subckt under `name` (one per placed part, so two chips never share a definition). */
function ua741Subckt(name) {
	return UA741_LIB.map((l) => l === ".SUBCKT UA741 1 2 3 4 5" ? `.SUBCKT ${name} 1 2 3 4 5` : l === ".ENDS UA741" ? `.ENDS ${name}` : l);
}
// src/core/parts/digital.ts
var lc$8 = (s) => s.toLowerCase();
/** Both thresholds of every chip's adc bridge (see bridgeModels), in volts. */
var ADC_THRESHOLD = .5;
/** The `run` signal stays 0 for this long after each load. */
var RUN_HOLDOFF_S = 1e-6;
/**
* Digital nodes `d_<ref>_run` (0 until RUN_HOLDOFF_S after a load, then 1) and `d_<ref>_zero` (always 0), with the
* sources and the adc bridge that make them. A latch pair enabled by `run` ignores everything for the first
* microsecond, so a clock that is already high at load is not counted as an edge.
*/
function holdoff(ref) {
	const r = lc$8(ref);
	return {
		run: `d_${r}_run`,
		zero: `d_${r}_zero`,
		lines: [
			`vk_${r}_run k_${r}_run 0 pwl(0 0 ${RUN_HOLDOFF_S} 0 0.0000011 1)`,
			`vk_${r}_zero k_${r}_zero 0 dc 0`,
			`a_${r}_hold [k_${r}_run k_${r}_zero] [d_${r}_run d_${r}_zero] adc_${r}`
		]
	};
}
/**
* The bridge models a chip's A devices refer to. Both adc thresholds are the same value, so a slow analog edge never
* reads as UNKNOWN between two levels; the dac drives 0 or 1 V, and 0.5 V for an undefined output.
*/
function bridgeModels(ref) {
	const r = lc$8(ref);
	return [`.model adc_${r} adc_bridge(in_low=${ADC_THRESHOLD} in_high=${ADC_THRESHOLD})`, `.model dac_${r} dac_bridge(out_low=0 out_high=1 out_undef=0.5)`];
}
/** A state-holding model, starting at 0. `ic=` comes first so a reload can rewrite it (see applyCarry). */
function stateModel(ref, name, kind, rest) {
	return `.model stm_${lc$8(ref)}_${name} ${kind}(${`ic=0 ${rest}`.trim()})`;
}
/** One dac bridge that puts each state's digital output on `st_<ref>_<name>` as 0 or 1 V. */
function stateMirror(ref, states) {
	const r = lc$8(ref);
	return [`a_${r}_mirror [${states.map((s) => s.out).join(" ")}] [${states.map((s) => `st_${r}_${s.name}`).join(" ")}] dac_${r}`];
}
/** The probes for the mirrored states. */
function stateProbes(ref, names) {
	return names.map((n) => `v(st_${lc$8(ref)}_${n})`);
}
// src/core/parts/chips.ts
var lc$7 = (s) => s.toLowerCase();
/** CMOS input thresholds as fractions of the supply: make_numbers.py:56 (VIL_FRAC 0.3, VIH_FRAC 0.7). */
var VIL_FRAC = .3;
var VIH_FRAC = .7;
/** CMOS output resistance: make_numbers.py:59, 0.5 V / 1.3 mA with a 1.2 margin (461.5 ohm). */
var R_OUT_CMOS = .5 / .0013 * 1.2;
/** Below this supply a chip reads every input low, drives its outputs to VSS and shows no warnings. */
var MIN_SUPPLY_V = 1.5;
/**
* An input read against half the supply. The B-source gives (v(pin) - v(vss)) / (v(vdd) - v(vss)) while the supply is
* at least MIN_SUPPLY_V, else 0, and an adc bridge turns it into the digital node `d_<ref>_p<pin>`. The chip needs
* `bridgeModels(ref)` in its lines for the `adc_<ref>` model.
*/
function cmosInput(ref, pin, n) {
	const r = lc$7(ref);
	const k = `k_${r}_p${pin}`;
	const d = `d_${r}_p${pin}`;
	return {
		d,
		lines: [`b_${r}_p${pin}_in ${k} 0 v='(v(${n.vdd})-v(${n.vss}))>=${MIN_SUPPLY_V} ? (v(${n.pin})-v(${n.vss}))/(v(${n.vdd})-v(${n.vss})) : 0'`, `a_${r}_p${pin}_in [${k}] [${d}] adc_${r}`]
	};
}
/**
* An output on `pin` driven by the digital node `q`. `def` is an analog node that is 1 while the output is defined
* and 0 while it is not (the output then sits at half the supply). The level is
* VSS + (def q + (1 - def) 0.5)(VDD - VSS), or VSS below MIN_SUPPLY_V of supply, behind R_OUT_CMOS and the sense
* source `vs_<ref>_p<pin>`. Current the pin sources is drawn from the VDD pin, while the supply is at least MIN_SUPPLY_V.
* The chip needs `bridgeModels(ref)`.
*/
function cmosOutput(ref, pin, q, n, def) {
	const r = lc$7(ref);
	const qa = `qa_${r}_p${pin}`;
	const drv = `o_${r}_p${pin}`;
	const mid = `n_${r}_p${pin}_o`;
	const frac = def === void 0 ? `v(${qa})` : `(v(${def})*v(${qa})+(1-v(${def}))*0.5)`;
	return [
		`a_${r}_p${pin}_out [${q}] [${qa}] dac_${r}`,
		`b_${r}_p${pin}_drv ${drv} ${n.vss} v='(v(${n.vdd})-v(${n.vss}))>=${MIN_SUPPLY_V} ? ${frac}*(v(${n.vdd})-v(${n.vss})) : 0'`,
		`r_${r}_p${pin}_out ${drv} ${mid} ${R_OUT_CMOS}`,
		`vs_${r}_p${pin} ${mid} ${n.pin} 0`,
		`b_${r}_p${pin}_idd ${n.vdd} ${n.vss} i='(v(${n.vdd})-v(${n.vss}))>=${MIN_SUPPLY_V} ? max(i(vs_${r}_p${pin}),0) : 0'`
	];
}
var SWITCHES = [
	{
		id: "a",
		a: "1",
		b: "2",
		ctl: "13",
		name: "CONTROL A"
	},
	{
		id: "b",
		a: "4",
		b: "3",
		ctl: "5",
		name: "CONTROL B"
	},
	{
		id: "c",
		a: "8",
		b: "9",
		ctl: "6",
		name: "CONTROL C"
	},
	{
		id: "d",
		a: "11",
		b: "10",
		ctl: "12",
		name: "CONTROL D"
	}
];
/**
* Each switch's control reaches the switch through 1 kOhm and 1 pF, 1 ns. Not a datasheet number, and far shorter than
* anything the bench measures. It is there because ngspice's switch limits each time step by how far its control
* moved in the last one: a control that jumps towards the switch's threshold without crossing it gets every step
* rejected, and the simulator stops with "timestep too small". The jump at MIN_SUPPLY_V does that whenever a control
* pin sits between about 0.37 and 0.69 of the supply, as a 4017 output does before its first reset.
*/
var CONTROL_FILTER_OHM = 1e3;
var CONTROL_FILTER_F = 1e-12;
var cd4066b = {
	id: "cd4066b",
	name: "CD4066B",
	category: "Logic",
	pins: Array.from({ length: 14 }, (_, i) => String(i + 1)),
	package: {
		kind: "dip",
		pins: 14
	},
	pinNames: {
		...Object.fromEntries(SWITCHES.flatMap((s) => {
			const x = s.id.toUpperCase();
			return [
				[s.a, `${x}_IN`],
				[s.b, `${x}_OUT`],
				[s.ctl, `CONTROL_${x}`]
			];
		})),
		"7": "VSS",
		"14": "VDD"
	},
	params: [{
		name: "Ron",
		nominal: 200,
		unit: "Ω",
		min: 1,
		max: 1e4
	}],
	controls: [],
	ratings: [],
	fail: "open",
	source: "quad bilateral switch, SCHS051J: pinout p3, switch closed for a control at least 0.7 VDD (p5), open at most 1 V (p8). Ron 200 Ω typical, 500 Ω maximum (make_numbers.py:62); at most 10 mA a pin (make_numbers.py:60). A control between 1 V and 0.7 VDD leaves the switch open and the bench warns. Below 1.5 V of supply every switch is open",
	spice: ({ ref, nodes, v }) => {
		const r = lc$7(ref);
		const ron = v.Ron;
		if (typeof ron !== "number" || !Number.isFinite(ron)) throw new Error(`part ${ref}: parameter Ron is ${String(ron)}`);
		const vdd = nodes["14"];
		const vss = nodes["7"];
		const out = [`.model swm_${r} sw vt=0 vh=0.01 ron=${ron} roff=1e12`];
		for (const s of SWITCHES) {
			const k = `k_${r}_${s.id}`;
			const raw = `${k}_raw`;
			const m = `n_${r}_${s.id}_m`;
			out.push(`b_${r}_${s.id} ${raw} 0 v='(v(${vdd})-v(${vss}))>=${MIN_SUPPLY_V} ? (v(${nodes[s.ctl]})-v(${vss}))-${VIH_FRAC}*(v(${vdd})-v(${vss})) : -1'`, `r_${r}_${s.id}_f ${raw} ${k} ${CONTROL_FILTER_OHM}`, `c_${r}_${s.id}_f ${k} 0 ${CONTROL_FILTER_F}`, `vs_${r}_p${s.a} ${nodes[s.a]} ${m} 0`, `s_${r}_${s.id} ${m} ${nodes[s.b]} ${k} 0 swm_${r}`);
		}
		return out;
	},
	logic: {
		vdd: "14",
		vss: "7",
		inputs: SWITCHES.map((s) => ({
			pin: s.ctl,
			name: s.name,
			low: { volts: 1 },
			high: { frac: VIH_FRAC }
		})),
		sensed: SWITCHES.map((s) => s.a),
		flags: []
	}
};
/** Address and inhibit input low level, max (SCHS047O 5.5: 0.8 V at VDD 5, 10 and 15 V). */
var CD4051_VIL_V = .8;
/** Channel k on its pin (SCHS047O Fig 4-1): channels 0 to 7. */
var CD4051_CHANNEL_PINS = [
	"13",
	"14",
	"15",
	"12",
	"1",
	"5",
	"2",
	"4"
];
/** Address pins A, B, C (A is the lowest bit), and the others (SCHS047O Fig 4-1). */
var CD4051_ADDRESS = [
	{
		pin: "11",
		name: "A"
	},
	{
		pin: "10",
		name: "B"
	},
	{
		pin: "9",
		name: "C"
	}
];
var CD4051_COM = "3";
var CD4051_INH = "6";
var cd4051b = {
	id: "cd4051b",
	name: "CD4051B",
	category: "Logic",
	pins: Array.from({ length: 16 }, (_, i) => String(i + 1)),
	package: {
		kind: "dip",
		pins: 16
	},
	pinNames: {
		...Object.fromEntries(CD4051_CHANNEL_PINS.map((pin, k) => [pin, `CH${k}`])),
		...Object.fromEntries(CD4051_ADDRESS.map((a) => [a.pin, a.name])),
		[CD4051_COM]: "COM",
		[CD4051_INH]: "INH",
		"7": "VEE",
		"8": "VSS",
		"16": "VDD"
	},
	params: [{
		name: "Ron",
		nominal: 125,
		unit: "Ω",
		min: 1,
		max: 1e4
	}],
	controls: [],
	ratings: [{
		quantity: "voltage",
		max: 20,
		tau: .01,
		pairs: [{
			pos: "16",
			neg: "7"
		}, {
			pos: "16",
			neg: "8"
		}]
	}],
	fail: "open",
	source: "8-channel analog multiplexer, SCHS047O (TI, revised May 2026): pinout Fig 4-1, truth table 7-1 (INH low and C B A = k puts channel k on COM pin 3). Ron 125 Ω typical at VDD − VEE = 15 V (5.5; 180 Ω at 10 V, 470 Ω at 5 V: set Ron for another supply). Address and INH read against half of VDD − VSS; the bench warns between 0.8 V and 0.7 VDD (5.5). Absolute maximum 20 V across the supplies (5.1). At most 10 mA through COM. Below 1.5 V of VDD − VSS every channel is off. Not modelled: Ron against signal level and supply, signals outside VEE to VDD, leakage, charge injection",
	spice: ({ ref, nodes, v }) => {
		const r = lc$7(ref);
		const ron = v.Ron;
		if (typeof ron !== "number" || !Number.isFinite(ron)) throw new Error(`part ${ref}: parameter Ron is ${String(ron)}`);
		const vdd = nodes["16"];
		const vss = nodes["8"];
		const sup = `(v(${vdd})-v(${vss}))`;
		const bit = (pin) => `(v(${nodes[pin]})-v(${vss})>0.5*${sup} ? 1 : 0)`;
		const addr = `(${bit("11")}+2*${bit("10")}+4*${bit("9")})`;
		const com = `n_${r}_com`;
		const out = [
			`.model swm_${r} sw vt=0 vh=0.01 ron=${ron} roff=1e12`,
			`vs_${r}_p${CD4051_COM} ${nodes[CD4051_COM]} ${com} 0`,
			`b_${r}_addr k_${r}_addr 0 v='${addr}'`,
			`b_${r}_inh k_${r}_inh 0 v='${bit(CD4051_INH)}'`
		];
		for (const [k, pin] of CD4051_CHANNEL_PINS.entries()) {
			const raw = `k_${r}_${k}_raw`;
			const kk = `k_${r}_${k}`;
			out.push(`b_${r}_${k} ${raw} 0 v='${sup}>=${MIN_SUPPLY_V} && v(k_${r}_inh)<0.5 && abs(v(k_${r}_addr)-${k})<0.5 ? 1 : -1'`, `r_${r}_${k}_f ${raw} ${kk} ${CONTROL_FILTER_OHM}`, `c_${r}_${k}_f ${kk} 0 ${CONTROL_FILTER_F}`, `s_${r}_${k} ${com} ${nodes[pin]} ${kk} 0 swm_${r}`);
		}
		return out;
	},
	logic: {
		vdd: "16",
		vss: "8",
		inputs: [...CD4051_ADDRESS, {
			pin: CD4051_INH,
			name: "INH"
		}].map((i) => ({
			pin: i.pin,
			name: i.name,
			low: { volts: CD4051_VIL_V },
			high: { frac: VIH_FRAC }
		})),
		sensed: [CD4051_COM],
		flags: []
	}
};
var Q_PINS = [
	"3",
	"2",
	"4",
	"7",
	"10",
	"1",
	"5",
	"6",
	"9",
	"11"
];
var CARRY_PIN = "12";
var CD4017_OUTPUTS = [...Q_PINS, CARRY_PIN];
/** SCHS027C p4, typical at VDD = 10 V and 25 °C: CLOCK to output 135 ns, RESET to output 115 ns. */
var CD4017_CLOCK_S = 135e-9;
var CD4017_RESET_S = 115e-9;
/** SCHS027C p4: reset removal time, 280 ns maximum at 10 V. */
var CD4017_REMOVAL_S = 28e-8;
/** Every other gate inside the model: not a datasheet number, only small next to the delays above. */
var GATE_S = 1e-9;
var DECODE = [
	["s1b", "s5b"],
	["s1", "s2b"],
	["s2", "s3b"],
	["s3", "s4b"],
	["s4", "s5b"],
	["s1", "s5"],
	["s1b", "s2"],
	["s2b", "s3"],
	["s3b", "s4"],
	["s4b", "s5"]
];
var STAGES = [
	1,
	2,
	3,
	4,
	5
];
/**
* Every state the chip carries across a reload, with the digital node (`d_<ref>_<node>`) that holds it: master and slave
* of each stage, `def` (reset since power-up) and `rr` (a clock in the removal time). Both the mirror and the probes
* come from this list.
*/
var CD4017_STATES = [
	...STAGES.flatMap((k) => [{
		name: `s${k}m`,
		node: `m${k}`
	}, {
		name: `s${k}s`,
		node: `s${k}`
	}]),
	{
		name: "def",
		node: "def"
	},
	{
		name: "rr",
		node: "rr"
	}
];
var cd4017b = {
	id: "cd4017b",
	name: "CD4017B",
	category: "Logic",
	pins: Array.from({ length: 16 }, (_, i) => String(i + 1)),
	package: {
		kind: "dip",
		pins: 16
	},
	pinNames: {
		...Object.fromEntries(Q_PINS.map((pin, k) => [pin, `Q${k}`])),
		[CARRY_PIN]: "CARRY_OUT",
		"13": "CLOCK_INHIBIT",
		"14": "CLOCK",
		"15": "RESET",
		"8": "VSS",
		"16": "VDD"
	},
	params: [{
		name: "delay",
		nominal: 1,
		unit: "",
		min: .1,
		max: 100
	}],
	controls: [],
	ratings: [],
	fail: "open",
	source: "decade counter, SCHS027C: pins and logic from p1; the count advances on each rising edge of CLOCK while CLOCK INHIBIT is low, so CLOCK INHIBIT falling while CLOCK is high also advances it (p1 footnote); RESET high forces Q0. CLOCK to output 135 ns and RESET to output 115 ns typical at 10 V, reset removal 280 ns maximum (p4), all scaled by the delay setting. Inputs read against half the supply; the bench warns between 0.3 and 0.7 VDD (make_numbers.py:56). Outputs through 461.5 Ω (make_numbers.py:59), at most 10 mA a pin (make_numbers.py:60). The count is undefined, with every output at half the supply, until the first RESET after power-up. Below 1.5 V of supply every input reads low and every output sits at VSS. Not modelled: the gating that brings an invalid state back into the count",
	spice: ({ ref, nodes, v }) => {
		const r = lc$7(ref);
		const k = v.delay;
		if (typeof k !== "number" || !Number.isFinite(k)) throw new Error(`part ${ref}: parameter delay is ${String(k)}`);
		const n = (pin) => ({
			pin: nodes[pin],
			vdd: nodes["16"],
			vss: nodes["8"]
		});
		const h = holdoff(ref);
		const clk = cmosInput(ref, "14", n("14"));
		const inh = cmosInput(ref, "13", n("13"));
		const rst = cmosInput(ref, "15", n("15"));
		const d = (name) => `d_${r}_${name}`;
		const latch = (name, enableDelay) => stateModel(ref, name, "d_dlatch", `data_delay=${GATE_S} enable_delay=${enableDelay} set_delay=${GATE_S} reset_delay=${CD4017_RESET_S * k}`);
		const out = [
			...h.lines,
			...clk.lines,
			...inh.lines,
			...rst.lines,
			`b_${r}_low k_${r}_low 0 v='(v(${nodes["16"]})-v(${nodes["8"]}))<${MIN_SUPPLY_V} ? 1 : 0'`,
			`a_${r}_low [k_${r}_low] [${d("low")}] adc_${r}`,
			`a_${r}_g [${clk.d} ~${inh.d}] ${d("g")} and_${r}`,
			`a_${r}_men [~${d("g")} ${h.run}] ${d("men")} and_${r}`,
			`a_${r}_sen [${d("g")} ${h.run}] ${d("sen")} and_${r}`
		];
		for (const s of STAGES) {
			const data = s === 1 ? d("s5b") : d(`s${s - 1}`);
			out.push(`a_${r}_s${s}m ${data} ${d("men")} null ${rst.d} ${d(`m${s}`)} ${d(`m${s}b`)} stm_${r}_s${s}m`, `a_${r}_s${s}s ${d(`m${s}`)} ${d("sen")} null ${rst.d} ${d(`s${s}`)} ${d(`s${s}b`)} stm_${r}_s${s}s`, latch(`s${s}m`, GATE_S), latch(`s${s}s`, CD4017_CLOCK_S * k));
		}
		out.push(`a_${r}_def ${h.zero} ${h.zero} ${rst.d} ${d("low")} ${d("def")} ${d("defb")} stm_${r}_def`, stateModel(ref, "def", "d_dlatch", `data_delay=${GATE_S} enable_delay=${GATE_S} set_delay=${CD4017_RESET_S * k} reset_delay=${CD4017_RESET_S * k}`), `a_${r}_rrw ${rst.d} ${d("rrw")} rem_${r}`, `a_${r}_win [${d("rrw")} ~${rst.d}] ${d("win")} and_${r}`, `a_${r}_rrd [${d("rr")} ${d("win")}] ${d("rrd")} or_${r}`, `a_${r}_rr ${d("rrd")} ${d("sen")} null ${rst.d} ${d("rr")} ${d("rrb")} stm_${r}_rr`, stateModel(ref, "rr", "d_dff", `clk_delay=${GATE_S} set_delay=${GATE_S} reset_delay=${CD4017_RESET_S * k}`), `.model rem_${r} d_buffer(rise_delay=${CD4017_REMOVAL_S * k} fall_delay=${CD4017_REMOVAL_S * k})`, `.model and_${r} d_and(rise_delay=${GATE_S} fall_delay=${GATE_S})`, `.model or_${r} d_or(rise_delay=${GATE_S} fall_delay=${GATE_S})`, `.model buf_${r} d_buffer(rise_delay=${GATE_S} fall_delay=${GATE_S})`);
		const def = `st_${r}_def`;
		Q_PINS.forEach((pin, i) => {
			const [a, b] = DECODE[i];
			out.push(`a_${r}_q${i} [${d(a)} ${d(b)}] ${d(`q${i}`)} and_${r}`, ...cmosOutput(ref, pin, d(`q${i}`), n(pin), def));
		});
		out.push(`a_${r}_co ${d("s5b")} ${d("co")} buf_${r}`, ...cmosOutput(ref, CARRY_PIN, d("co"), n(CARRY_PIN), def));
		out.push(...stateMirror(ref, CD4017_STATES.map((st) => ({
			name: st.name,
			out: d(st.node)
		}))), ...bridgeModels(ref));
		return out;
	},
	probes: (ref) => stateProbes(ref, CD4017_STATES.map((st) => st.name)),
	logic: {
		vdd: "16",
		vss: "8",
		inputs: [
			{
				pin: "14",
				name: "CLOCK",
				low: { frac: VIL_FRAC },
				high: { frac: VIH_FRAC }
			},
			{
				pin: "13",
				name: "CLOCK INHIBIT",
				low: { frac: VIL_FRAC },
				high: { frac: VIH_FRAC }
			},
			{
				pin: "15",
				name: "RESET",
				low: { frac: VIL_FRAC },
				high: { frac: VIH_FRAC }
			}
		],
		sensed: CD4017_OUTPUTS,
		flags: [{
			state: "def",
			whenLow: true,
			text: "count undefined: not reset since power-up"
		}, {
			state: "rr",
			text: "a CLOCK edge came within the 280 ns reset removal time; a real chip may miss it"
		}]
	}
};
/** The divider inside the chip, three equal steps. SLFS022K p10 gives no value; at 5 kOhm each, CONT (3.3 kOhm) has a 33 us time constant with 10 nF on it. */
var NE555_DIVIDER_OHM = 5e3;
/** RESET reads low below 0.3 V and high above 1 V (SLFS022K p5); the model switches at the middle of that band. */
var NE555_RESET_V = .65;
/** Output high sits this far below VCC, the worst case: make_numbers.py:51 (NE555_DROP_HIGH_MAX). It never goes below GND. */
var NE555_DROP_HIGH_V = 2.25;
/** The discharge switch closed: 0.15 V at 8 mA (SLFS022K p5). */
var NE555_R_DISCH = .15 / .008;
/**
* The two gates that drive the latch turn S and R on in 3 ns and off in 1 ns (the code models' default). The slowest
* way either one turns off is two gates, 2 ns, so whichever input changes, the one turning off is done before the
* other turns on, and the latch never sees S and R both 1. These are not datasheet numbers; the datasheet gives none.
*/
var NE555_GATE_ON_S = 3e-9;
var NE555_GATE_OFF_S = 1e-9;
/**
* Gain of the edge watch on each comparator. The adc bridge reads its input only at the time points ngspice has already
* taken and sets no step limit, so on a smooth RC ramp one step can run to the bench's 1 ms through the crossing and
* the edge comes up to that much late. The watch is the comparator's node through the CD4066's 1 kOhm and 1 pF, then a
* B-source this gain times (that - the adc threshold) as the control of a switch that carries no current (1 TOhm open
* and closed). ngspice's switch lets each step move its control at most 0.75 of the way to the threshold plus 0.05 V,
* so the steps close in on the crossing and the last one passes it by at most 0.05 V / 100, 0.5 mV of comparator input.
* The filter is there for the CD4066's reason: without it, a toggle that steps TRIG to just above its threshold stops
* ngspice with "timestep too small". Not a datasheet number.
*/
var NE555_WATCH_GAIN = 100;
/** The latch is the only state, carried as `st_<ref>_q`; the mirror and the probes both come from this list. */
var NE555_STATES = [{
	name: "q",
	node: "q"
}];
var ne555 = {
	id: "ne555",
	name: "NE555",
	category: "Timer",
	pins: Array.from({ length: 8 }, (_, i) => String(i + 1)),
	package: {
		kind: "dip",
		pins: 8
	},
	pinNames: {
		"1": "GND",
		"2": "TRIG",
		"3": "OUT",
		"4": "RESET",
		"5": "CONT",
		"6": "THRES",
		"7": "DISCH",
		"8": "VCC"
	},
	params: [],
	controls: [],
	ratings: [],
	fail: "open",
	source: "timer, SLFS022K: pins from Table 4-1. A divider of three 5 kΩ resistors (the datasheet gives no value) puts CONT at 2/3 of VCC and the TRIG comparator at half of CONT (p10). The latch follows the function table (p13): RESET low forces the output low and the discharge on; otherwise TRIG below half of CONT sets it, whatever THRES does; otherwise THRES above CONT clears it. RESET switches at 0.65 V, the middle of its 0.3 V and 1 V limits (p5), and the bench warns between those two. Output high 2.25 V below VCC but never below GND, with no output resistance (make_numbers.py:51); output low 70 Ω to GND, 0.35 V at 5 mA (make_numbers.py:52, p6); current the output sources is drawn from VCC. Discharge 18.75 Ω to GND, 0.15 V at 8 mA (p5). Not modelled: the chip's own supply current, the TRIG and THRES input currents, and the output current limit",
	spice: ({ ref, nodes }) => {
		const r = lc$7(ref);
		const [gnd, trig, out, rst, cont, thr, dis, vcc] = [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8"
		].map((p) => nodes[p]);
		const h = holdoff(ref);
		const d = (name) => `d_${r}_${name}`;
		const k = (name) => `k_${r}_${name}`;
		const tap = `n_${r}_tap`;
		const qa = `qa_${r}`;
		const qb = `qb_${r}`;
		const drv = `o_${r}_p3`;
		const sense = `vs_${r}_p3`;
		return [
			...h.lines,
			`r_${r}_div1 ${vcc} ${cont} ${NE555_DIVIDER_OHM}`,
			`r_${r}_div2 ${cont} ${tap} ${NE555_DIVIDER_OHM}`,
			`r_${r}_div3 ${tap} ${gnd} ${NE555_DIVIDER_OHM}`,
			`b_${r}_thr ${k("thr")} 0 v='${ADC_THRESHOLD}+(v(${thr})-v(${cont}))'`,
			`b_${r}_trig ${k("trig")} 0 v='${ADC_THRESHOLD}+(v(${tap})-v(${trig}))'`,
			`b_${r}_rst ${k("rstl")} 0 v='${ADC_THRESHOLD}+(${NE555_RESET_V}-(v(${rst})-v(${gnd})))'`,
			`a_${r}_cmp [${k("thr")} ${k("trig")} ${k("rstl")}] [${d("thr")} ${d("trig")} ${d("rstl")}] adc_${r}`,
			...[
				"thr",
				"trig",
				"rstl"
			].flatMap((name) => {
				const f = `w_${r}_${name}_f`;
				const w = `w_${r}_${name}`;
				return [
					`r_${r}_w${name} ${k(name)} ${f} ${CONTROL_FILTER_OHM}`,
					`c_${r}_w${name} ${f} 0 ${CONTROL_FILTER_F}`,
					`b_${r}_w${name} ${w} 0 v='${NE555_WATCH_GAIN}*(v(${f})-${ADC_THRESHOLD})'`,
					`s_${r}_w${name} ${w} 0 ${w} 0 watch_${r}`
				];
			}),
			`.model watch_${r} sw vt=0 vh=0 ron=1e12 roff=1e12`,
			`a_${r}_set [${d("trig")} ~${d("rstl")}] ${d("s")} set_${r}`,
			`a_${r}_thnt [${d("thr")} ~${d("trig")}] ${d("thnt")} and_${r}`,
			`a_${r}_clr [${d("rstl")} ${d("thnt")}] ${d("r")} clr_${r}`,
			`a_${r}_q ${d("s")} ${d("r")} ${h.run} null null ${d("q")} ${d("qb")} stm_${r}_q`,
			stateModel(ref, "q", "d_srlatch", ""),
			`.model set_${r} d_and(rise_delay=${NE555_GATE_ON_S} fall_delay=${NE555_GATE_OFF_S})`,
			`.model and_${r} d_and()`,
			`.model clr_${r} d_or(rise_delay=${NE555_GATE_ON_S} fall_delay=${NE555_GATE_OFF_S})`,
			`a_${r}_qa [${d("q")} ${d("qb")}] [${qa} ${qb}] dac_${r}`,
			`s_${r}_dis ${dis} ${gnd} ${qb} 0 dis_${r}`,
			`.model dis_${r} sw vt=0.5 vh=0.01 ron=${NE555_R_DISCH} roff=1e12`,
			`b_${r}_drv ${drv} ${gnd} v='v(${qa})*max(v(${vcc})-v(${gnd})-${NE555_DROP_HIGH_V},0)-(1-v(${qa}))*70*i(${sense})'`,
			`${sense} ${drv} ${out} 0`,
			`b_${r}_icc ${vcc} ${gnd} i='max(i(${sense}),0)'`,
			...stateMirror(ref, NE555_STATES.map((st) => ({
				name: st.name,
				out: d(st.node)
			}))),
			...bridgeModels(ref)
		];
	},
	probes: (ref) => stateProbes(ref, NE555_STATES.map((st) => st.name)),
	logic: {
		vdd: "8",
		vss: "1",
		inputs: [{
			pin: "4",
			name: "RESET",
			low: { volts: .3 },
			high: { volts: 1 }
		}],
		sensed: [],
		flags: []
	}
};
// src/core/parts/display.ts
var lc$6 = (s) => s.toLowerCase();
var DISPLAY_ID = "lts-4801b";
/**
* Segments a to g and the decimal point as h. One letter each, so a segment's sense source vs_<ref>_<s> is found by
* damage like an RGB LED's dice.
*/
var DISPLAY_SEGMENTS = [
	"a",
	"b",
	"c",
	"d",
	"e",
	"f",
	"g",
	"h"
];
/** Where Live.glow keeps one segment's glow. */
var segmentGlowKey = (partId, s) => `${partId}:${s}`;
/** p3: the cathode pin of each segment (the decimal point on 6); the common anode is on 3 and 8. */
var CATHODE = {
	g: "1",
	f: "2",
	e: "4",
	d: "5",
	h: "6",
	c: "7",
	b: "9",
	a: "10"
};
var ANODE = "3";
var ANODE_2 = "8";
/** Each segment's cathode by its letter (the decimal point h is DP), and the two common anodes CA1 and CA2. */
var PIN_NAMES$1 = {
	...Object.fromEntries(Object.entries(CATHODE).map(([s, pin]) => [pin, s === "h" ? "DP" : s.toUpperCase()])),
	[ANODE]: "CA1",
	[ANODE_2]: "CA2"
};
var lts4801b = {
	id: DISPLAY_ID,
	name: "LTS-4801B",
	category: "Display",
	pins: Array.from({ length: 10 }, (_, i) => String(i + 1)),
	pinNames: PIN_NAMES$1,
	package: {
		kind: "dip",
		pins: 10
	},
	params: [],
	controls: [],
	ratings: [{
		quantity: "current",
		max: .025,
		tau: .05
	}, {
		quantity: "reverseVoltage",
		max: 5,
		tau: .01
	}],
	dice: DISPLAY_SEGMENTS.map((s) => [ANODE, CATHODE[s]]),
	fail: "open",
	source: "Lite-On LTS-4801B, blue (GaN on SiC), common anode, right-hand decimal point (p1): pins 1 G, 2 F, 3 and 8 the common anode (joined inside), 4 E, 5 D, 6 DP, 7 C, 9 B, 10 A (p3). Each of the eight segments is the DSI LED die of 08-spice-demos/diode_led_iv.cir:6 with N 2.5 and IS fitted by scripts/fit-led.ts to VF typ 3.8 V at 20 mA (p4). Ratings per segment: 25 mA continuous, 5 V reverse (p4). The sheet is a third-party copy, read on screen only",
	spice: ({ ref, nodes }) => {
		const r = lc$6(ref);
		const anode = nodes[ANODE];
		return [
			`r_${r}_anode ${anode} ${nodes[ANODE_2]} 0.01`,
			...DISPLAY_SEGMENTS.flatMap((s) => {
				const m = `n_${r}_${s}`;
				return [`vs_${r}_${s} ${anode} ${m} 0`, `d_${r}_${s} ${m} ${nodes[CATHODE[s]]} dm_${r}`];
			}),
			diodeModel(`dm_${r}`, LTS4801B_FIT)
		];
	}
};
// src/core/parts/ttl.ts
var lc$5 = (s) => s.toLowerCase();
/** An input reads HIGH while its base node x is above this: sim_floating_input.py:70. */
var TTL_X_THRESHOLD_V = 1.1;
/** Output HIGH is VCC less this, open circuit: VOH typ 3.4 V at -0.4 mA with VCC 5 V (SDLS025D 6.6) behind TTL_R_HIGH. */
var TTL_HIGH_DROP_V = 1.55;
/** Output LOW is this plus TTL_R_LOW: VOL typ 0.25 V at 4 mA and 0.35 V at 8 mA (SDLS025D 6.6). */
var TTL_VOL_V = .15;
/** Output edges. The spec's call: no sheet gives an output transition time. */
var TTL_EDGE_S = 5e-9;
var TTL_OFF_V = 3.9;
/** VCC recommended minimum, on every sheet (SDLS025D 6.3; SDLS027, SDLS033, SDLS100 and SDLS124 p4; SDLS029C p6). */
var TTL_VCC_MIN_V = 4.75;
/** Input levels, VIL max and VIH min, on every sheet (SDLS025D 6.3, p4-5, and the others' recommended conditions). */
var TTL_VIL_V = .8;
var TTL_VIH_V = 2;
/** The input stage's diodes, as in the lab7a sim (sim_floating_input.py:67-68): the Schottky and clamp, and each base-emitter. */
var TTL_DSCH = {
	IS: 1e-8,
	N: 1.05
};
var TTL_DBE = {
	IS: 1e-15,
	N: 1
};
/** Width of the fade, 0.1 V (rounded, as 4.0 - 3.9 is not exactly 0.1 in floating point). */
var FADE_V = Number(.10000000000000009.toFixed(6));
/** The node that fades from 0 (outputs off) to 1 (on) with the supply (see ttlPower). */
var onNode = (ref) => `on_${lc$5(ref)}`;
/**
* The models a TTL chip's stages refer to: the two input diodes, and the bridges. The adc's thresholds are both
* ADC_THRESHOLD, as for the CMOS chips (digital.ts bridgeModels), so `holdoff(ref)` can use it; the dac drives 0 or 1 V
* with TTL_EDGE_S edges.
*/
function ttlModels(ref) {
	const r = lc$5(ref);
	return [
		`.model dsch_${r} D(IS=${TTL_DSCH.IS} N=${TTL_DSCH.N})`,
		`.model dbe_${r} D(IS=${TTL_DBE.IS} N=${TTL_DBE.N})`,
		`.model adc_${r} adc_bridge(in_low=${ADC_THRESHOLD} in_high=${ADC_THRESHOLD})`,
		`.model dac_${r} dac_bridge(out_low=0 out_high=1 out_undef=0.5 t_rise=${TTL_EDGE_S} t_fall=${TTL_EDGE_S})`
	];
}
/**
* `on_<ref>`: 0 with VCC - GND at or below TTL_OFF_V, 1 at or above TTL_ON_V, linear between. A fade, not a step, so
* the outputs (which it multiplies) never jump within one time step as the supply passes through.
*/
function ttlPower(ref, n) {
	const r = lc$5(ref);
	const on = onNode(ref);
	return {
		on,
		lines: [`b_${r}_on ${on} 0 v='min(max((v(${n.vcc})-v(${n.gnd})-${TTL_OFF_V})/${FADE_V},0),1)'`]
	};
}
/**
* One input, the lab7a stage (sim_floating_input.py:62-69): `rEq` from VCC to the base node x, a Schottky diode from x
* to the pin, a clamp diode from GND to the pin and two base-emitter diodes from x to GND. It reads HIGH while V(x) -
* V(GND) is over TTL_X_THRESHOLD_V (sim_floating_input.py:70), as the digital node `d`. An open pin floats to about
* 1.32 V and reads HIGH. The chip needs `ttlModels(ref)`.
*/
function ttlInput(ref, pin, rEq, n) {
	const r = lc$5(ref);
	const s = `${r}_p${pin}`;
	const x = `x_${s}`;
	const y = `y_${s}`;
	const k = `k_${s}`;
	const d = `d_${s}`;
	return {
		d,
		x,
		lines: [
			`r_${s}_eq ${n.vcc} ${x} ${rEq}`,
			`dsch_${s} ${x} ${n.pin} dsch_${r}`,
			`dcl_${s} ${n.gnd} ${n.pin} dsch_${r}`,
			`dbe_${s}_1 ${x} ${y} dbe_${r}`,
			`dbe_${s}_2 ${y} ${n.gnd} dbe_${r}`,
			`b_${s}_in ${k} 0 v='(v(${x})-v(${n.gnd}))/(${1 / ADC_THRESHOLD}*${TTL_X_THRESHOLD_V})'`,
			`a_${s}_in [${k}] [${d}] adc_${r}`
		]
	};
}
/**
* The totem-pole output on `pin`, driven by the digital node `q` through the dac (TTL_EDGE_S edges) as `qa`, 0 to 1.
* The level is L = TTL_VOL_V + qa (VCC - GND - TTL_HIGH_DROP_V - TTL_VOL_V) behind R = TTL_R_LOW + qa (rHigh -
* TTL_R_LOW), so HIGH is VCC - 1.55 V behind 120 ohm (3.4 V at -0.4 mA, 29 mA into a short) and LOW is 0.15 V plus
* 25 ohm. The current, times `on_<ref>`, comes from VCC in proportion to qa and from GND in proportion to 1 - qa, so a
* HIGH output's current is drawn from the supply and a LOW output's sunk current returns to GND. The chip needs
* `ttlModels(ref)` and `ttlPower(ref, ...)`.
*/
function ttlOutput(ref, pin, q, n, rHigh = 120) {
	const r = lc$5(ref);
	const qa = `qa_${r}_p${pin}`;
	const level = `(${TTL_VOL_V}+v(${qa})*(v(${n.vcc})-v(${n.gnd})-${TTL_HIGH_DROP_V}-${TTL_VOL_V}))`;
	const res = `(25+v(${qa})*(${rHigh}-25))`;
	const i = `v(${onNode(ref)})*(${level}-(v(${n.pin})-v(${n.gnd})))/${res}`;
	return {
		qa,
		lines: [
			`a_${r}_p${pin}_out [${q}] [${qa}] dac_${r}`,
			`b_${r}_p${pin}_h ${n.vcc} ${n.pin} i='v(${qa})*${i}'`,
			`b_${r}_p${pin}_l ${n.gnd} ${n.pin} i='(1-v(${qa}))*${i}'`
		]
	};
}
/**
* An open-collector output on `pin`, driven by the digital node `q` through the dac (TTL_EDGE_S edges) as `qa`, 0 to 1.
* ON, it sinks from the pin to GND through TTL_VOL_V plus `rOn`, and never pushes current out of the pin; OFF, it draws
* nothing. Times `on_<ref>`, so it lets go as the supply falls. The chip needs `ttlModels(ref)` and `ttlPower(ref, ...)`.
*/
function ttlSink(ref, pin, q, n, rOn) {
	const r = lc$5(ref);
	const qa = `qa_${r}_p${pin}`;
	return {
		qa,
		lines: [`a_${r}_p${pin}_out [${q}] [${qa}] dac_${r}`, `b_${r}_p${pin}_sink ${n.pin} ${n.gnd} i='v(${onNode(ref)})*v(${qa})*max(0,v(${n.pin})-v(${n.gnd})-${TTL_VOL_V})/${rOn}'`]
	};
}
/**
* The chip's own current from VCC to GND, so the supply shows the sheet's typical ICC in total. With `icc` as ICCH
* (every output high) and ICCL (every output low) it goes between them in proportion to the outputs that are low
* (the spec's call); a single number is the sheet's one ICC. Less what the input stages already draw through their
* R_eq, since the sheets' ICC includes the input currents, and never below 0: with every LS00 input low the stages
* alone draw more than ICCH, so the total is then theirs.
*/
function ttlSupplyCurrent(ref, n, on, icc, qas, inputs) {
	const r = lc$5(ref);
	const total = typeof icc === "number" ? `${icc}` : `${icc.high}+(${icc.low}-${icc.high})*(${qas.map((qa) => `(1-v(${qa}))`).join("+")})/${qas.length}`;
	const stages = inputs.map((x) => `(v(${n.vcc})-v(${x.x}))/${x.rEq}`).join("+");
	return [`b_${r}_icc ${n.vcc} ${n.gnd} i='v(${on})*max(0,(${total})-(${stages}))'`];
}
/**
* What the bench checks on a TTL chip: each input against VIL max 0.8 V and VIH min 2.0 V, an open input noted as
* reading HIGH, and a supply under the 4.75 V minimum. No pin current limit is checked.
*/
function ttlLogic(inputs, vcc, gnd) {
	return {
		vdd: vcc,
		vss: gnd,
		inputs: inputs.map((i) => ({
			pin: i.pin,
			name: i.name,
			low: { volts: TTL_VIL_V },
			high: { volts: TTL_VIH_V }
		})),
		sensed: [],
		flags: [],
		floatsHigh: true,
		minSupply: TTL_VCC_MIN_V
	};
}
// src/core/parts/ls47.ts
var lc$4 = (s) => s.toLowerCase();
var VCC$1 = "16";
var GND$1 = "8";
/** The inputs, SDLS111 p1. */
var IN = {
	B: "1",
	C: "2",
	LT: "3",
	"BI/RBO": "4",
	RBI: "5",
	D: "6",
	A: "7"
};
/** The segment outputs, SDLS111 p1, in the order T1 lists them. */
var SEGMENTS = [
	["a", "13"],
	["b", "12"],
	["c", "11"],
	["d", "10"],
	["e", "9"],
	["f", "15"],
	["g", "14"]
];
/** R_eq from VCC (p8): A to D 25 kOhm, LT and RBI 20 kOhm, and the 20 kOhm drawn on BI/RBO. */
var R_EQ = {
	A: 25e3,
	B: 25e3,
	C: 25e3,
	D: 25e3,
	LT: 2e4,
	RBI: 2e4,
	"BI/RBO": 2e4
};
/** T1 (p3): outputs a to g for each code 0 to 15 on D C B A, 1 where the segment is ON (sinking). */
var T1 = [
	"1111110",
	"0110000",
	"1101101",
	"1111001",
	"0110011",
	"1011011",
	"0011111",
	"1110000",
	"1111111",
	"1110011",
	"0001101",
	"0011001",
	"0100011",
	"1001011",
	"0001111",
	"0000000"
];
/** A segment ON: VO(on) typ 0.25 V at 12 mA and 0.35 V at 24 mA (p11), so 0.15 V plus 8.3 ohm. */
var R_SEGMENT = 8.3;
/** BI/RBO pulled low: VOL typ 0.25 V at 1.6 mA and 0.35 V at 3.2 mA (p11), so 0.15 V plus 62.5 ohm. */
var R_RBO = 62.5;
/** ton and toff from A and from RBI, max 100 ns each (p11), the only delays the sheet prints. */
var DELAY_S = 1e-7;
/** VO(off) max on a to g (p11). */
var SEGMENT_MAX_V = 15;
/** ICC typ (p11). */
var ICC = .007;
var inputs = Object.entries(IN).map(([name, pin]) => ({
	pin,
	name
})).sort((a, b) => Number(a.pin) - Number(b.pin));
/** The sheet's names; the segment outputs a to g are SEG_A to SEG_G, as the inputs A to D take those letters. */
var PIN_NAMES = {
	...Object.fromEntries(Object.entries(IN).map(([name, pin]) => [pin, name])),
	...Object.fromEntries(SEGMENTS.map(([s, pin]) => [pin, `SEG_${s.toUpperCase()}`])),
	[VCC$1]: "VCC",
	[GND$1]: "GND"
};
var ls47 = {
	id: "74ls47",
	name: "74LS47",
	category: "Logic",
	pins: Array.from({ length: 16 }, (_, i) => String(i + 1)),
	pinNames: PIN_NAMES,
	package: {
		kind: "dip",
		pins: 16
	},
	params: [],
	controls: [],
	fail: "open",
	ratings: [{
		quantity: "voltage",
		max: 7,
		tau: .01,
		pairs: [...[VCC$1, ...inputs.map((i) => i.pin)].map((pos) => ({
			pos,
			neg: GND$1
		})), ...SEGMENTS.map(([, pos]) => ({
			pos,
			neg: GND$1,
			max: SEGMENT_MAX_V
		}))]
	}],
	source: "BCD-to-seven-segment decoder/driver, SDLS111: pins p1, function table T1 p3. LT low lights every segment; BI/RBO low turns every segment off, whatever the other inputs; RBI low at code 0 with LT high pulls BI/RBO low, which blanks the digit. Segment outputs a to g are open collector, active low, for a common-anode display: ON sinks through 0.15 V plus 8.3 Ω (VO(on) typ 0.25 V at 12 mA and 0.35 V at 24 mA, p11), OFF draws nothing. BI/RBO pulls low through 0.15 V plus 62.5 Ω (VOL typ 0.25 V at 1.6 mA and 0.35 V at 3.2 mA, p11); its high output is not modelled, so left open it reads HIGH like the other inputs. Inputs A to D 25 kΩ, LT, RBI and BI/RBO 20 kΩ (p8). Delays 100 ns, the maximum the sheet prints (p11), with 5 ns edges. ICC 7 mA typ (p11). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70), read HIGH above 1.1 V at its base node. The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V (p11). Over 7 V on VCC or any input, or over 15 V on a segment output (VO(off) max, p11), damages the chip; a negative input does not",
	spice: ({ ref, nodes }) => {
		const r = lc$4(ref);
		const vcc = nodes[VCC$1];
		const gnd = nodes[GND$1];
		const n = (pin) => ({
			pin: nodes[pin],
			vcc,
			gnd
		});
		const power = ttlPower(ref, {
			vcc,
			gnd
		});
		const out = [
			...ttlModels(ref),
			...power.lines,
			`.model and_${r} d_and()`,
			`.model or_${r} d_or()`,
			`.model seg_${r} d_and(rise_delay=${DELAY_S} fall_delay=${DELAY_S})`
		];
		const d = {};
		const xs = [];
		for (const { pin, name } of inputs) {
			const s = ttlInput(ref, pin, R_EQ[name], n(pin));
			out.push(...s.lines);
			d[name] = s.d;
			xs.push({
				x: s.x,
				rEq: R_EQ[name]
			});
		}
		const code = (k) => `d_${r}_k${k}`;
		for (let k = 0; k < 16; k++) {
			const bit = (m, x) => (k & m) !== 0 ? x : `~${x}`;
			out.push(`a_${r}_k${k} [${bit(8, d.D)} ${bit(4, d.C)} ${bit(2, d.B)} ${bit(1, d.A)}] ${code(k)} and_${r}`);
		}
		const rbo = ttlSink(ref, IN["BI/RBO"], `d_${r}_rbo`, n(IN["BI/RBO"]), R_RBO);
		out.push(`a_${r}_rbo [~${d.RBI} ${code(0)} ${d.LT}] d_${r}_rbo and_${r}`, ...rbo.lines);
		SEGMENTS.forEach(([s, pin], i) => {
			const codes = T1.flatMap((row, k) => row[i] === "1" ? [code(k)] : []);
			const lit = `d_${r}_lit${s}`;
			const on = `d_${r}_seg${s}`;
			out.push(`a_${r}_lit${s} [~${d.LT} ${codes.join(" ")}] ${lit} or_${r}`, `a_${r}_seg${s} [${d["BI/RBO"]} ${lit}] ${on} seg_${r}`, ...ttlSink(ref, pin, on, n(pin), R_SEGMENT).lines);
		});
		out.push(...ttlSupplyCurrent(ref, {
			vcc,
			gnd
		}, power.on, ICC, [], xs));
		return out;
	},
	logic: ttlLogic(inputs, VCC$1, GND$1)
};
// src/core/parts/ttl-ff.ts
var lc$3 = (s) => s.toLowerCase();
/**
* The last gate in front of each latch's enable, set and reset turns on in 3 ns and off in 1 ns (reset has a 1 ns gate
* before it, so 4 ns and 2 ns), so when one change turns one of them off and another on (a CLK edge handing over from
* master to slave, CLR handing over from reset to set), the first is off before the second is on. Not datasheet
* numbers: the sheets' delays are on the outputs.
*/
var GATE_ON_S = 3e-9;
var GATE_OFF_S = 1e-9;
/**
* PRE and CLR low together hold Q and Q̄ HIGH, and let go this long after one of them is released: after the latches
* have taken the one still low (3 ns to the latch, 2 ns inside it), so Q and Q̄ go straight to their new levels.
* Not a datasheet number.
*/
var BOTH_RELEASE_S = 1e-8;
/** The latches each flip-flop carries across a rebuild: master `<n>m` and slave `<n>s`, mirrored on `st_<ref>_<name>`. */
var states = (flops) => flops.flatMap((f) => [`${f.n}m`, `${f.n}s`]);
/** How both chips behave, after their own sheet's numbers. */
var STAGE$1 = "Each flip-flop is a master and a slave latch, which the bench carries through a rebuild; for the first microsecond after one the latches hold, so a clock already high or low is not counted again, and a CLR or PRE that is already low waits out that microsecond before it acts. The gates in front of the latches turn on in 3 ns and off in 1 ns (4 ns and 2 ns for reset, 10 ns to let go of PRE and CLR together), so one hand-over finishes before the next starts. That adds 3 to 5 ns to CLK to Q, on top of the sheet delay at the output, and is not a datasheet number. PRE and CLR low together hold Q and Q̄ HIGH, and whichever is released last decides (the p1 dagger note). While the supply is under 3.95 V both latches are cleared, so a flip-flop starts, and comes back from a sagging supply, with Q LOW (a real chip comes up at random). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input reads HIGH. Output HIGH is VCC - 1.55 V behind 120 Ω, LOW 0.15 V plus 25 Ω, which fit VOH typ 3.4 V at -0.4 mA and VOL typ 0.25 V at 4 mA and 0.35 V at 8 mA (SDLS119 p5, SDLS011 p4), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS112A input low). Over 7 V on VCC or any input damages the chip; a negative input does not";
function flopChip(c) {
	const inputs = c.flops.flatMap((f) => Object.entries(f.ins).map(([role, pin]) => ({
		pin,
		name: `${f.n}${role}`
	}))).sort((a, b) => Number(a.pin) - Number(b.pin));
	const pinNames = {
		[c.vcc]: "VCC",
		[c.gnd]: "GND"
	};
	for (const i of inputs) pinNames[i.pin] = i.name;
	for (const f of c.flops) {
		pinNames[f.q] = `${f.n}Q`;
		pinNames[f.qb] = `${f.n}QBAR`;
	}
	return {
		pinNames,
		id: c.id,
		name: c.name,
		category: "Logic",
		pins: Array.from({ length: c.pins }, (_, i) => String(i + 1)),
		package: {
			kind: "dip",
			pins: c.pins
		},
		params: [],
		controls: [],
		fail: "open",
		ratings: [{
			quantity: "voltage",
			max: 7,
			tau: .01,
			pairs: [c.vcc, ...inputs.map((i) => i.pin)].map((pos) => ({
				pos,
				neg: c.gnd
			}))
		}],
		source: `${c.source}. ${STAGE$1}`,
		spice: ({ ref, nodes }) => {
			const r = lc$3(ref);
			const vcc = nodes[c.vcc];
			const gnd = nodes[c.gnd];
			const n = (pin) => ({
				pin: nodes[pin],
				vcc,
				gnd
			});
			const d = (name) => `d_${r}_${name}`;
			const power = ttlPower(ref, {
				vcc,
				gnd
			});
			const h = holdoff(ref);
			const out = [
				...ttlModels(ref),
				...power.lines,
				...h.lines,
				`a_${r}_pwr [${power.on}] [${d("pwr")}] adc_${r}`,
				`.model lat_${r} d_and(rise_delay=${GATE_ON_S} fall_delay=${GATE_OFF_S})`,
				`.model both_${r} d_and(rise_delay=${GATE_OFF_S} fall_delay=${BOTH_RELEASE_S})`,
				`.model and_${r} d_and()`,
				`.model or_${r} d_or()`,
				`.model buf_${r} d_buffer(rise_delay=${c.tplh} fall_delay=${c.tphl})`
			];
			const qas = [];
			const xs = [];
			for (const f of c.flops) {
				const at = (name) => d(`${f.n}${name}`);
				const input = (role) => {
					const pin = f.ins[role];
					const rEq = c.rEq[role];
					const s = ttlInput(ref, pin, rEq, n(pin));
					out.push(...s.lines);
					xs.push({
						x: s.x,
						rEq
					});
					return s.d;
				};
				const clk = input("CLK");
				const pre = input("PRE");
				const clr = input("CLR");
				const [men, sen] = c.edge === "rise" ? [`~${clk}`, clk] : [clk, `~${clk}`];
				out.push(`a_${r}_${f.n}men [${men} ${h.run}] ${at("men")} lat_${r}`, `a_${r}_${f.n}sen [${sen} ${h.run}] ${at("sen")} lat_${r}`, `a_${r}_${f.n}set [~${pre} ${clr} ${d("pwr")} ${h.run}] ${at("set")} lat_${r}`, `a_${r}_${f.n}clear [~${clr} ~${d("pwr")}] ${at("clear")} or_${r}`, `a_${r}_${f.n}rst [${at("clear")} ${h.run}] ${at("rst")} lat_${r}`);
				let data;
				if (c.edge === "rise") data = input("D");
				else {
					const jIn = input("J");
					const kIn = input("K");
					data = at("jk");
					out.push(`a_${r}_${f.n}jq [${jIn} ${at("sb")}] ${at("jq")} and_${r}`, `a_${r}_${f.n}kq [~${kIn} ${at("s")}] ${at("kq")} and_${r}`, `a_${r}_${f.n}jk [${at("jq")} ${at("kq")}] ${data} or_${r}`);
				}
				out.push(`a_${r}_${f.n}m ${data} ${at("men")} ${at("set")} ${at("rst")} ${at("m")} ${at("mb")} stm_${r}_${f.n}m`, `a_${r}_${f.n}s ${at("m")} ${at("sen")} ${at("set")} ${at("rst")} ${at("s")} ${at("sb")} stm_${r}_${f.n}s`, stateModel(ref, `${f.n}m`, "d_dlatch", ""), stateModel(ref, `${f.n}s`, "d_dlatch", ""), `a_${r}_${f.n}both [~${pre} ~${clr} ${h.run}] ${at("both")} both_${r}`, `a_${r}_${f.n}q [${at("s")} ${at("both")}] ${at("q")} or_${r}`, `a_${r}_${f.n}qb [${at("sb")} ${at("both")}] ${at("qb")} or_${r}`, `a_${r}_${f.n}qd ${at("q")} ${at("qd")} buf_${r}`, `a_${r}_${f.n}qbd ${at("qb")} ${at("qbd")} buf_${r}`);
				for (const [pin, q] of [[f.q, at("qd")], [f.qb, at("qbd")]]) {
					const o = ttlOutput(ref, pin, q, n(pin));
					out.push(...o.lines);
					qas.push(o.qa);
				}
			}
			out.push(...ttlSupplyCurrent(ref, {
				vcc,
				gnd
			}, power.on, c.icc, qas, xs), ...stateMirror(ref, states(c.flops).map((name) => ({
				name,
				out: d(name)
			}))));
			return out;
		},
		probes: (ref) => stateProbes(ref, states(c.flops)),
		logic: ttlLogic(inputs, c.vcc, c.gnd)
	};
}
var TTL_FLIP_FLOPS = [flopChip({
	id: "74ls74a",
	name: "74LS74A",
	pins: 14,
	vcc: "14",
	gnd: "7",
	edge: "rise",
	flops: [{
		n: 1,
		ins: {
			CLR: "1",
			D: "2",
			CLK: "3",
			PRE: "4"
		},
		q: "5",
		qb: "6"
	}, {
		n: 2,
		ins: {
			CLR: "13",
			D: "12",
			CLK: "11",
			PRE: "10"
		},
		q: "9",
		qb: "8"
	}],
	rEq: {
		CLK: 18e3,
		D: 31e3,
		PRE: 8250,
		CLR: 8250
	},
	icc: .004,
	tplh: 13e-9,
	tphl: 25e-9,
	source: "dual D positive-edge-triggered flip-flop with preset and clear, SDLS119: pins and function table p1; D goes to Q on the rising CLK edge. Inputs: CLK 18 kΩ and D 31 kΩ, and the 120 Ω pull-up, as drawn in the schematic (p3); PRE and CLR 8.25 kΩ, the SN74LS112A's figure for its -0.8 mA inputs (SDLS011 p3), as these have IIL -0.8 mA too (p5) and the schematic draws 16 kΩ networks with no single equivalent. ICC 4 mA typ; tPLH 13 ns, tPHL 25 ns typ (p5)"
}), flopChip({
	id: "74ls112a",
	name: "74LS112A",
	pins: 16,
	vcc: "16",
	gnd: "8",
	edge: "fall",
	flops: [{
		n: 1,
		ins: {
			CLK: "1",
			K: "2",
			J: "3",
			PRE: "4",
			CLR: "15"
		},
		q: "5",
		qb: "6"
	}, {
		n: 2,
		ins: {
			CLK: "13",
			K: "12",
			J: "11",
			PRE: "10",
			CLR: "14"
		},
		q: "9",
		qb: "7"
	}],
	rEq: {
		J: 3e4,
		K: 3e4,
		CLK: 8250,
		PRE: 8250,
		CLR: 8250
	},
	icc: .004,
	tplh: 15e-9,
	tphl: 15e-9,
	source: "dual J-K negative-edge-triggered flip-flop with preset and clear, SDLS011: pins and function table p1; on the falling CLK edge J K = H L sets, L H clears, H H toggles and L L holds. Inputs: J and K 30 kΩ, CLK, PRE and CLR 8.25 kΩ, the equivalent of each input (p3); 120 Ω pull-up, typical of all outputs (p3). ICC 4 mA typ (p4); tPLH 15 ns, tPHL 15 ns typ (p5)"
})];
// src/core/parts/ttl-gates.ts
var lc$2 = (s) => s.toLowerCase();
var VCC = "14";
var GND = "7";
/** Every 14-pin gate DIP: GND on 7, VCC on 14 (ttl-datasheets.md, "Common to all 14-pin gate DIPs"). */
var PINS = Array.from({ length: 14 }, (_, i) => String(i + 1));
var pins2 = (n, a, b, y) => ({
	y,
	ins: [{
		pin: a,
		name: `${n}A`
	}, {
		pin: b,
		name: `${n}B`
	}]
});
/** SDLS025D p3: 1A 1, 1B 2, 1Y 3, 2A 4, 2B 5, 2Y 6, 3Y 8, 3B 9, 3A 10, 4Y 11, 4B 12, 4A 13. */
var LS00_GATES = [
	pins2(1, "1", "2", "3"),
	pins2(2, "4", "5", "6"),
	pins2(3, "10", "9", "8"),
	pins2(4, "13", "12", "11")
];
/** SDLS033, SDLS100 and SDLS124 p1: as the LS00 but 3A 9, 3B 10, 4A 12, 4B 13. */
var AB_GATES = [
	pins2(1, "1", "2", "3"),
	pins2(2, "4", "5", "6"),
	pins2(3, "9", "10", "8"),
	pins2(4, "12", "13", "11")
];
/** SDLS027 p1: 1Y 1, 1A 2, 1B 3, 2Y 4, 2A 5, 2B 6, 3A 8, 3B 9, 3Y 10, 4A 11, 4B 12, 4Y 13. */
var LS02_GATES = [
	pins2(1, "2", "3", "1"),
	pins2(2, "5", "6", "4"),
	pins2(3, "8", "9", "10"),
	pins2(4, "11", "12", "13")
];
/** SDLS029C p1: 1A 1, 1Y 2, 2A 3, 2Y 4, 3A 5, 3Y 6, 4Y 8, 4A 9, 5Y 10, 5A 11, 6Y 12, 6A 13. */
var LS04_GATES = [
	["1", "2"],
	["3", "4"],
	["5", "6"],
	["9", "8"],
	["11", "10"],
	["13", "12"]
].map(([a, y], i) => ({
	y,
	ins: [{
		pin: a,
		name: `${i + 1}A`
	}]
}));
/** The input stage, the output stage, the supply fade and the supply current, shared by all six (ttl.ts). */
var STAGE = "Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input floats to 1.32 V and reads HIGH. Output HIGH is VCC - 1.55 V behind the pull-up (VOH typ 3.4 V at -0.4 mA, SDLS025D 6.6), LOW 0.15 V plus 25 Ω (VOL typ 0.25 V at 4 mA, 0.35 V at 8 mA, SDLS025D 6.6), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS00 input low). Over 7 V on VCC or any input damages the chip; a negative input does not";
function gateChip(c) {
	const inputs = c.gates.flatMap((g) => g.ins).sort((a, b) => Number(a.pin) - Number(b.pin));
	const pinNames = {
		[VCC]: "VCC",
		[GND]: "GND"
	};
	c.gates.forEach((g, k) => {
		for (const i of g.ins) pinNames[i.pin] = i.name;
		pinNames[g.y] = `${k + 1}Y`;
	});
	return {
		pinNames,
		id: c.id,
		name: c.name,
		category: "Logic",
		pins: PINS,
		package: {
			kind: "dip",
			pins: 14
		},
		params: [],
		controls: [],
		fail: "open",
		ratings: [{
			quantity: "voltage",
			max: 7,
			tau: .01,
			pairs: [VCC, ...inputs.map((i) => i.pin)].map((pos) => ({
				pos,
				neg: GND
			}))
		}],
		source: `${c.source}. ${STAGE}`,
		spice: ({ ref, nodes }) => {
			const r = lc$2(ref);
			const vcc = nodes[VCC];
			const gnd = nodes[GND];
			const n = (pin) => ({
				pin: nodes[pin],
				vcc,
				gnd
			});
			const power = ttlPower(ref, {
				vcc,
				gnd
			});
			const out = [
				...ttlModels(ref),
				...power.lines,
				`.model gate_${r} ${c.kind}(rise_delay=${c.tplh} fall_delay=${c.tphl})`
			];
			const qas = [];
			const xs = [];
			c.gates.forEach((g, k) => {
				const ins = g.ins.map((i) => ttlInput(ref, i.pin, c.rEq, n(i.pin)));
				const q = `d_${r}_y${g.y}`;
				const port = ins.length === 1 ? ins[0].d : `[${ins.map((i) => i.d).join(" ")}]`;
				const o = ttlOutput(ref, g.y, q, n(g.y), c.rHigh);
				out.push(...ins.flatMap((i) => i.lines), `a_${r}_g${k + 1} ${port} ${q} gate_${r}`, ...o.lines);
				qas.push(o.qa);
				xs.push(...ins.map((i) => ({
					x: i.x,
					rEq: c.rEq
				})));
			});
			out.push(...ttlSupplyCurrent(ref, {
				vcc,
				gnd
			}, power.on, c.icc, qas, xs));
			return out;
		},
		logic: ttlLogic(inputs, VCC, GND)
	};
}
var TTL_GATES = [
	gateChip({
		id: "74ls00",
		name: "74LS00",
		kind: "d_nand",
		gates: LS00_GATES,
		rEq: 2e4,
		icc: {
			high: 8e-4,
			low: .0024
		},
		tplh: 9e-9,
		tphl: 1e-8,
		source: "quad 2-input NAND, SDLS025D: pins p3, function table p10 (8.4). Inputs 20 kΩ as in the lab7a sim (the sheet has no input schematic); 120 Ω pull-up as drawn in SDLS027 p2. ICCH 0.8 mA, ICCL 2.4 mA typ (6.6); tPLH 9 ns, tPHL 10 ns typ (6.9)"
	}),
	gateChip({
		id: "74ls02",
		name: "74LS02",
		kind: "d_nor",
		gates: LS02_GATES,
		rEq: 2e4,
		icc: {
			high: .0016,
			low: .0028
		},
		tplh: 1e-8,
		tphl: 1e-8,
		source: "quad 2-input NOR, SDLS027: pins and function table p1, outputs on 1, 4, 10 and 13. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 1.6 mA, ICCL 2.8 mA typ; tPLH 10 ns, tPHL 10 ns typ (p4)"
	}),
	gateChip({
		id: "74ls04",
		name: "74LS04",
		kind: "d_inverter",
		gates: LS04_GATES,
		rEq: 2e4,
		icc: {
			high: .0012,
			low: .0036
		},
		tplh: 9e-9,
		tphl: 1e-8,
		source: "hex inverter, SDLS029C: pins p1, function table p2. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p4). ICCH 1.2 mA, ICCL 3.6 mA typ; tPLH 9 ns, tPHL 10 ns typ (p6)"
	}),
	gateChip({
		id: "74ls08",
		name: "74LS08",
		kind: "d_and",
		gates: AB_GATES,
		rEq: 2e4,
		icc: {
			high: .0024,
			low: .0044
		},
		tplh: 8e-9,
		tphl: 1e-8,
		source: "quad 2-input AND, SDLS033: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 2.4 mA, ICCL 4.4 mA typ; tPLH 8 ns, tPHL 10 ns typ (p4)"
	}),
	gateChip({
		id: "74ls32",
		name: "74LS32",
		kind: "d_or",
		gates: AB_GATES,
		rEq: 2e4,
		icc: {
			high: .0031,
			low: .0049
		},
		tplh: 14e-9,
		tphl: 14e-9,
		source: "quad 2-input OR, SDLS100: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 3.1 mA, ICCL 4.9 mA typ; tPLH 14 ns, tPHL 14 ns typ (p4)"
	}),
	gateChip({
		id: "74ls86a",
		name: "74LS86A",
		kind: "d_xor",
		gates: AB_GATES,
		rEq: 12500,
		icc: .0061,
		tplh: 12e-9,
		tphl: 1e-8,
		rHigh: 150,
		source: "quad 2-input exclusive-OR, SDLS124 (marked obsolete): pins p1, function table p2. Inputs 12.5 kΩ, the equivalent of each input, and a 150 Ω pull-up, typical of all outputs (p2), so a shorted output gives 23 mA. ICC 6.1 mA typ; tPLH 12 ns, tPHL 10 ns typ with the other input low (p4)"
	})
];
// src/core/parts/library.ts
var lc$1 = (ref) => ref.toLowerCase();
/** A parameter value as SPICE text; a missing or non-finite value is an error, never "undefined". */
function val(ref, v, name) {
	const x = v[name];
	if (typeof x !== "number" || !Number.isFinite(x)) throw new Error(`part ${ref}: parameter ${name} is ${String(x)}`);
	return String(x);
}
/** Sense source: 0 V in series so the part's current is i(vs_<ref>[_suffix]). */
var sense = (ref, a, b, suffix = "") => `vs_${lc$1(ref)}${suffix} ${a} ${b} 0`;
/** Control source: vc_<ref>_<name> ctl_<ref>_<name> 0 dc <value>. The value lives in the part's params under the control's name. */
var control = (ref, c, v) => `vc_${lc$1(ref)}_${c.name} ctl_${lc$1(ref)}_${c.name} 0 dc ${v[c.name] ?? c.initial}`;
var internal = (ref, name) => `n_${lc$1(ref)}_${name}`;
var param = (name, nominal, unit, extra = {}) => ({
	name,
	nominal,
	unit,
	...extra
});
var power$1 = (max, tau) => ({
	quantity: "power",
	max,
	tau
});
var resistor = {
	id: "resistor",
	name: "Resistor",
	category: "Passive",
	pins: ["a", "b"],
	package: {
		kind: "axial",
		span: 4
	},
	params: [param("R", 1e3, "Ω", {
		tol: .05,
		min: .001,
		max: 1e9
	}), param("tol", .05, "", {
		min: .01,
		max: .05
	})],
	controls: [],
	ratings: [power$1(.25, 2)],
	fail: "open",
	source: "ideal element: a SPICE resistor at the drawn value, no parasitics",
	spice: ({ ref, nodes, v }) => {
		const m = internal(ref, "m");
		return [sense(ref, nodes.a, m), `r_${lc$1(ref)} ${m} ${nodes.b} ${val(ref, v, "R")}`];
	}
};
function pot(id, name, pkg, rating) {
	const position = {
		name: "position",
		kind: "position",
		initial: .5
	};
	return {
		id,
		name,
		category: "Passive",
		pins: [
			"a",
			"w",
			"b"
		],
		package: pkg,
		params: [param("Rt", 1e4, "Ω", {
			tol: .2,
			min: 100,
			max: 1e6
		})],
		controls: [position],
		ratings: [rating],
		fail: "open",
		source: "ideal element: two behavioural resistors split at the wiper position (at least 0.5 Ω each)",
		spice: ({ ref, nodes, v, ctl }) => {
			const c = ctl("position");
			const ma = internal(ref, "ma");
			const mb = internal(ref, "mb");
			return [
				control(ref, position, v),
				sense(ref, nodes.a, ma, "_a"),
				`r_${lc$1(ref)}_a ${ma} ${nodes.w} r='max(${val(ref, v, "Rt")}*(1-V(${c})),0.5)'`,
				`r_${lc$1(ref)}_b ${nodes.w} ${mb} r='max(${val(ref, v, "Rt")}*V(${c}),0.5)'`,
				sense(ref, mb, nodes.b, "_b")
			];
		}
	};
}
function cap(id, name, pkg, tol, vmax, tau, extra = {}) {
	return {
		id,
		name,
		category: "Passive",
		pins: ["a", "b"],
		package: pkg,
		params: [param("C", 1e-7, "F", {
			tol,
			min: 1e-12,
			max: 1
		})],
		controls: [],
		ratings: [{
			quantity: "voltage",
			max: vmax,
			tau
		}],
		fail: "short",
		source: "ideal element: a SPICE capacitor at the drawn value, no ESR or leakage",
		spice: ({ ref, nodes, v }) => {
			const m = internal(ref, "m");
			return [sense(ref, nodes.a, m), `c_${lc$1(ref)} ${m} ${nodes.b} ${val(ref, v, "C")}`];
		},
		...extra
	};
}
var electrolytic = {
	id: "cap-electrolytic",
	name: "Electrolytic capacitor",
	category: "Passive",
	pins: ["p", "n"],
	package: {
		kind: "radial",
		span: 2
	},
	params: [param("C", 1e-5, "F", {
		tol: .2,
		min: 1e-9,
		max: 1
	}), param("Vrated", 25, "V", {
		min: 1,
		max: 1e3
	})],
	controls: [],
	ratings: [{
		quantity: "voltage",
		max: 25,
		tau: 1,
		param: "Vrated"
	}, {
		quantity: "reverseVoltage",
		max: 1,
		tau: 1
	}],
	fail: "short",
	source: "ideal element: a SPICE capacitor at the drawn value, no ESR or leakage",
	spice: ({ ref, nodes, v }) => {
		const m = internal(ref, "m");
		return [sense(ref, nodes.p, m), `c_${lc$1(ref)} ${m} ${nodes.n} ${val(ref, v, "C")}`];
	}
};
var inductor = {
	id: "inductor",
	name: "Inductor",
	category: "Passive",
	pins: ["a", "b"],
	package: {
		kind: "axial",
		span: 4
	},
	params: [param("L", .001, "H", {
		tol: .1,
		min: 1e-9,
		max: 10
	}), param("Rs", 1, "Ω", {
		min: .001,
		max: 1e4
	})],
	controls: [],
	ratings: [],
	fail: "open",
	source: "ideal element: a SPICE inductor in series with Rs (Rs defaults to 1 Ω, not from a measurement)",
	spice: ({ ref, nodes, v }) => {
		const m1 = internal(ref, "m1");
		const m2 = internal(ref, "m2");
		return [
			sense(ref, nodes.a, m1),
			`l_${lc$1(ref)} ${m1} ${m2} ${val(ref, v, "L")}`,
			`r_${lc$1(ref)}_s ${m2} ${nodes.b} ${val(ref, v, "Rs")}`
		];
	}
};
function rectifier(id, bv) {
	return {
		id,
		name: id.toUpperCase(),
		category: "Diode",
		pins: ["a", "k"],
		package: {
			kind: "axial",
			span: 4
		},
		params: [],
		controls: [],
		ratings: [{
			quantity: "current",
			max: 1,
			tau: .5
		}, {
			quantity: "reverseVoltage",
			max: bv,
			tau: .5
		}],
		fail: "short",
		source: `DLAB, fitted to a SIMULATED Lab 1 forward sweep (08-spice-demos/lab1/diode_forward.cir; no bench data yet); BV ${bv} V is the part's rating`,
		spice: ({ ref, nodes }) => {
			const m = internal(ref, "m");
			return [
				sense(ref, nodes.a, m),
				`d_${lc$1(ref)} ${m} ${nodes.k} dm_${lc$1(ref)}`,
				rectifierModel(`dm_${lc$1(ref)}`, bv)
			];
		}
	};
}
var LED_RATINGS = [{
	quantity: "current",
	max: .03,
	tau: .05
}, {
	quantity: "reverseVoltage",
	max: 5,
	tau: .01
}];
var DSI = "the generic red LED DSI of 08-spice-demos/diode_led_iv.cir:6";
var LED_SOURCE = {
	red: `${DSI} (about 1.78 V at 20 mA)`,
	yellow: `${DSI} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,
	green: `${DSI} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,
	blue: `${DSI} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`,
	white: `${DSI} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`
};
function led(color) {
	return {
		id: `led-${color}`,
		name: `LED ${color}`,
		category: "LED",
		pins: ["a", "k"],
		package: { kind: "led5mm" },
		params: [],
		controls: [],
		ratings: LED_RATINGS,
		fail: "open",
		source: LED_SOURCE[color],
		spice: ({ ref, nodes }) => {
			const m = internal(ref, "m");
			return [
				sense(ref, nodes.a, m),
				`d_${lc$1(ref)} ${m} ${nodes.k} dm_${lc$1(ref)}`,
				ledModel(`dm_${lc$1(ref)}`, color)
			];
		}
	};
}
var ledRgb = {
	id: "led-rgb-cc",
	name: "LED RGB (common cathode)",
	category: "LED",
	pins: [
		"r",
		"g",
		"b",
		"k"
	],
	package: { kind: "led5mm" },
	params: [],
	controls: [],
	ratings: LED_RATINGS,
	dice: [
		["r", "k"],
		["g", "k"],
		["b", "k"]
	],
	fail: "open",
	source: `three dice: red is ${LED_SOURCE.red}; green and blue are DSI fitted by scripts/fit-led.ts to 2.0 V and 3.1 V targets at 20 mA (not measured)`,
	spice: ({ ref, nodes }) => [
		"r",
		"g",
		"b"
	].flatMap((ch) => {
		const color = ch === "r" ? "red" : ch === "g" ? "green" : "blue";
		const m = internal(ref, `m${ch}`);
		return [
			sense(ref, nodes[ch], m, `_${ch}`),
			`d_${lc$1(ref)}_${ch} ${m} ${nodes.k} dm_${lc$1(ref)}_${ch}`,
			ledModel(`dm_${lc$1(ref)}_${ch}`, color)
		];
	})
};
var ledBicolor = {
	id: "led-bicolor",
	name: "LED bicolor (red/green)",
	category: "LED",
	pins: ["a", "k"],
	package: { kind: "led5mm" },
	params: [],
	controls: [],
	ratings: LED_RATINGS,
	fail: "open",
	source: `two dice anti-parallel: red is ${LED_SOURCE.red}; green is DSI fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,
	spice: ({ ref, nodes }) => {
		const m = internal(ref, "m");
		return [
			sense(ref, nodes.a, m),
			`d_${lc$1(ref)}_1 ${m} ${nodes.k} dm_${lc$1(ref)}_1`,
			ledModel(`dm_${lc$1(ref)}_1`, "red"),
			`d_${lc$1(ref)}_2 ${nodes.k} ${m} dm_${lc$1(ref)}_2`,
			ledModel(`dm_${lc$1(ref)}_2`, "green")
		];
	}
};
var bulb = {
	id: "bulb",
	name: "Bulb",
	category: "Lamp",
	pins: ["a", "b"],
	package: { kind: "bulb" },
	params: [],
	controls: [],
	ratings: [{
		quantity: "voltage",
		max: 7,
		tau: .5
	}],
	fail: "open",
	source: "fitted to the Lab 1 bench sweep: 08-spice-demos/lab1/fitted_bench_models.json (\"bulb\"), written as in lab1/bench_bulb.cir",
	spice: ({ ref, nodes }) => {
		const m = internal(ref, "m");
		return [sense(ref, nodes.a, m), ...bulbLines(lc$1(ref), m, nodes.b, `tk_${lc$1(ref)}`)];
	},
	probes: (ref) => [`v(tk_${lc$1(ref)})`]
};
function battery(id, name, d, source) {
	return {
		id,
		name,
		category: "Source",
		pins: ["p", "n"],
		package: { kind: "battery" },
		params: [param("EMF", d.EMF, "V", {
			min: 0,
			max: 100
		}), param("Rint", d.Rint, "Ω", {
			min: .001,
			max: 1e4
		})],
		controls: [],
		ratings: [],
		fail: "open",
		source,
		spice: ({ ref, nodes, v }) => {
			const e = internal(ref, "e");
			return [`vb_${lc$1(ref)} ${e} ${nodes.n} dc ${val(ref, v, "EMF")}`, `r_${lc$1(ref)} ${e} ${nodes.p} ${val(ref, v, "Rint")}`];
		}
	};
}
var toggle = (name) => ({
	name,
	kind: "toggle",
	initial: 0
});
var SWITCH_SOURCE = "ideal element: SPICE switches, 0.05 Ω closed and 1e12 Ω open (models.ts switchModel)";
function sw(ref, suffix, a, b, cp, cn) {
	return `s_${lc$1(ref)}${suffix} ${a} ${b} ${cp} ${cn} swm_${lc$1(ref)}`;
}
function simpleSwitch(id, name, kind, pkg, pins, joins) {
	const c = kind === "toggle" ? toggle("state") : {
		name: "pressed",
		kind: "momentary",
		initial: 0
	};
	return {
		id,
		name,
		category: "Switch",
		pins,
		package: pkg,
		params: [],
		controls: [c],
		ratings: [],
		fail: "open",
		source: SWITCH_SOURCE,
		spice: ({ ref, nodes, v, ctl }) => [
			control(ref, c, v),
			sw(ref, "", nodes[pins[0]], nodes[pins[pins.length === 4 ? 2 : 1]], ctl(c.name), "0"),
			switchModel(`swm_${lc$1(ref)}`),
			...joins.map(([x, y], i) => `r_${lc$1(ref)}_j${i + 1} ${nodes[x]} ${nodes[y]} 1e-3`)
		]
	};
}
var spdt = {
	id: "toggle-spdt",
	name: "Toggle SPDT",
	category: "Switch",
	pins: [
		"c",
		"a",
		"b"
	],
	package: {
		kind: "switch",
		pins: 3
	},
	params: [],
	controls: [toggle("state")],
	ratings: [],
	fail: "open",
	source: SWITCH_SOURCE,
	spice: ({ ref, nodes, v, ctl }) => {
		const one = internal(ref, "one");
		return [
			control(ref, toggle("state"), v),
			`vk_${lc$1(ref)}_one ${one} 0 dc 1`,
			sw(ref, "_a", nodes.c, nodes.a, one, ctl("state")),
			sw(ref, "_b", nodes.c, nodes.b, ctl("state"), "0"),
			switchModel(`swm_${lc$1(ref)}`)
		];
	}
};
var toggle3 = {
	id: "toggle-3pos",
	name: "Toggle on-off-on",
	category: "Switch",
	pins: [
		"c",
		"a",
		"b"
	],
	package: {
		kind: "switch",
		pins: 3
	},
	params: [],
	controls: [{
		name: "position",
		kind: "position",
		initial: 0
	}],
	ratings: [],
	fail: "open",
	source: SWITCH_SOURCE,
	spice: ({ ref, nodes, v, ctl }) => [
		control(ref, {
			name: "position",
			kind: "position",
			initial: 0
		}, v),
		sw(ref, "_a", nodes.c, nodes.a, "0", ctl("position")),
		sw(ref, "_b", nodes.c, nodes.b, ctl("position"), "0"),
		switchModel(`swm_${lc$1(ref)}`)
	]
};
function dipSwitch(n) {
	const pins = [...Array.from({ length: n }, (_, i) => `a${i + 1}`), ...Array.from({ length: n }, (_, i) => `b${i + 1}`)];
	const controls = Array.from({ length: n }, (_, i) => toggle(`s${i + 1}`));
	return {
		id: `dip-switch-${n}`,
		name: `DIP switch ${n}`,
		category: "Switch",
		pins,
		package: {
			kind: "dip-switch",
			n
		},
		params: [],
		controls,
		ratings: [],
		fail: "open",
		source: SWITCH_SOURCE,
		spice: ({ ref, nodes, v, ctl }) => [
			...controls.map((c) => control(ref, c, v)),
			...controls.map((c, i) => sw(ref, `_${i + 1}`, nodes[`a${i + 1}`], nodes[`b${i + 1}`], ctl(c.name), "0")),
			switchModel(`swm_${lc$1(ref)}`)
		]
	};
}
var quadDpst = (() => {
	const ks = [
		1,
		2,
		3,
		4
	];
	const controls = ks.map((k) => toggle(`s${k}`));
	return {
		id: "quad-dpst",
		name: "Quad DPST switch",
		category: "Switch",
		pins: ks.flatMap((k) => [
			`s${k}a1`,
			`s${k}b1`,
			`s${k}a2`,
			`s${k}b2`
		]),
		package: {
			kind: "switch",
			pins: 16
		},
		params: [],
		controls,
		ratings: [],
		fail: "open",
		source: SWITCH_SOURCE,
		spice: ({ ref, nodes, v, ctl }) => [
			...controls.map((c) => control(ref, c, v)),
			...ks.flatMap((k) => [sw(ref, `_${k}_1`, nodes[`s${k}a1`], nodes[`s${k}b1`], ctl(`s${k}`), "0"), sw(ref, `_${k}_2`, nodes[`s${k}a2`], nodes[`s${k}b2`], ctl(`s${k}`), "0")]),
			switchModel(`swm_${lc$1(ref)}`)
		]
	};
})();
var lm741 = {
	id: "lm741",
	name: "LM741 op-amp",
	category: "Op-amp",
	pins: [
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8"
	],
	package: {
		kind: "dip",
		pins: 8
	},
	pinNames: {
		"1": "NULL1",
		"2": "IN-",
		"3": "IN+",
		"4": "V-",
		"5": "NULL2",
		"6": "OUT",
		"7": "V+",
		"8": "NC"
	},
	optionalPins: [
		"1",
		"5",
		"8"
	],
	params: [],
	controls: [],
	ratings: [],
	fail: "open",
	source: "uA741 Boyle macromodel, 08-spice-demos/lab5/spice/ua741.lib:8-41, unchanged. Pins 2 inv, 3 non-inv, 4 V-, 6 out, 7 V+ (ua741.lib:7); pins 1, 5 and 8 are not in the model. Caveat: output swing and current limit optimistic (lab5/README.md:17-19). The macromodel references earth internally: tie your circuit common to the supply GND",
	spice: ({ ref, nodes }) => [`x_${lc$1(ref)} ${nodes["3"]} ${nodes["2"]} ${nodes["7"]} ${nodes["4"]} ${nodes["6"]} ua741_${lc$1(ref)}`, ...ua741Subckt(`ua741_${lc$1(ref)}`)],
	probes: (ref) => UA741_INTERNAL_NODES.map((n) => `v(x_${lc$1(ref)}.${n})`)
};
/** Gain-bandwidth, rad/s (gic_check.py:18). */
var TL082_WT = 2 * Math.PI * 3e6;
/** Output limit inside each rail, V (chua_sim.py:11: ESAT 7.8 V on ±9 V). */
var TL082_HEADROOM_V = 1.2;
/**
* Capacitance of the internal integrator node, a numerical aid. d(int)/dt does not depend on it, but ngspice checks the
* integrator's current to abstol (1 pA), so in+ - in- must repeat to 1 pA / (C·WT) between Newton steps. At 1 nF that
* is 53 pV, below round-off once the output also depends on the rails, and power-up fails with "timestep too small".
* At 1 pF it is 53 nV; 10 fF to 10 pF all run.
*/
var TL082_INT_F = 1e-12;
/**
* SPICE lines for one half: inputs p and n, output out, rails vp and vm. Element and node names carry `<ref>_<h>`.
* The integrator node holds the output measured from the rails' midpoint, as a chip with no earth pin does. Measured
* from earth, the output would pin a floating supply's common mode to earth and ngspice fails at power-up.
*/
function tl082Half(ref, h, p, n, out, vp, vm) {
	const int = internal(ref, `${h}i`);
	const mid = `(V(${vp})+V(${vm}))/2`;
	const o = `(${mid}+V(${int}))`;
	const hi = `max(V(${vp})-${TL082_HEADROOM_V},${mid})`;
	const lo = `min(V(${vm})+${TL082_HEADROOM_V},${mid})`;
	const stop = `((${o}>=${hi} && V(${p})>V(${n})) || (${o}<=${lo} && V(${p})<V(${n})))`;
	const i = `(${`max(min(${o},${hi}),${lo})`}-V(${out}))/1`;
	return [
		`b_${lc$1(ref)}_${h}i 0 ${int} I = '${TL082_INT_F * TL082_WT}*(V(${p})-V(${n}))*(${stop} ? 0 : 1)'`,
		`c_${lc$1(ref)}_${h}i ${int} 0 ${TL082_INT_F}`,
		`b_${lc$1(ref)}_${h}o 0 ${out} I = '${i}'`,
		`b_${lc$1(ref)}_${h}s ${vp} 0 I = 'max(${i},0)'`,
		`b_${lc$1(ref)}_${h}k 0 ${vm} I = 'max(-${i},0)'`
	];
}
var tl082 = {
	id: "tl082",
	name: "TL082",
	category: "Op-amp",
	pins: [
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8"
	],
	package: {
		kind: "dip",
		pins: 8
	},
	pinNames: {
		"1": "1OUT",
		"2": "1IN-",
		"3": "1IN+",
		"4": "VCC-",
		"5": "2IN+",
		"6": "2IN-",
		"7": "2OUT",
		"8": "VCC+"
	},
	params: [],
	controls: [],
	ratings: [],
	fail: "open",
	source: "op-amp model from the Chua circuit simulation code: each output follows an integrator at 2π·3 MHz per volt, clips 1.2 V inside each rail (±7.8 V on ±9 V) and stops integrating at a limit (no windup). No input current, offset, slew limit, noise or supply current. The integrator counts from the rails' midpoint and the output draws its current from V+ and V- through 1 Ω, so the chip works on a floating supply; the 1 Ω and the integrator's 1 pF are numerical aids",
	spice: ({ ref, nodes }) => [...tl082Half(ref, "a", nodes["3"], nodes["2"], nodes["1"], nodes["8"], nodes["4"]), ...tl082Half(ref, "b", nodes["5"], nodes["6"], nodes["7"], nodes["8"], nodes["4"])],
	probes: (ref) => [`v(${internal(ref, "ai")})`, `v(${internal(ref, "bi")})`]
};
var d1n4148 = {
	id: "1n4148",
	name: "1N4148",
	category: "Diode",
	pins: ["a", "k"],
	package: {
		kind: "axial",
		span: 4
	},
	params: [],
	controls: [],
	ratings: [],
	fail: "short",
	source: "provisional: IS and N from the Chua circuit analysis code; no RS/CJO; vendor model not yet added",
	spice: ({ ref, nodes }) => {
		const m = internal(ref, "m");
		return [
			sense(ref, nodes.a, m),
			`d_${lc$1(ref)} ${m} ${nodes.k} dm_${lc$1(ref)}`,
			d1n4148Model(`dm_${lc$1(ref)}`)
		];
	}
};
var lux = {
	name: "lux",
	kind: "position",
	initial: 100,
	min: .1,
	max: 1e5,
	scale: "log"
};
var ldr = {
	id: "ldr",
	name: "LDR (GL5528)",
	category: "Sensors",
	pins: ["a", "b"],
	package: {
		kind: "radial",
		span: 2
	},
	params: [param("r10", 15e3, "Ω", {
		tol: .333,
		min: .001,
		max: 1e9
	}), param("rdark", 1e6, "Ω", {
		min: .001,
		max: 1e9
	})],
	controls: [lux],
	ratings: [],
	fail: "open",
	source: "GL5528, lasertrack/parts.py:32-36: 10-20 kΩ at 10 lux, so r10 is 15 kΩ ± 33.3 % (the midpoint and half-width of that range); 1 MΩ dark; gamma 0.6. R = r10 (lux/10)^-0.6, at most rdark. Rise and decay times (:37-38) not modelled; no power rating",
	spice: ({ ref, nodes, v, ctl }) => [control(ref, lux, v), `r_${lc$1(ref)} ${nodes.a} ${nodes.b} r='min(${val(ref, v, "r10")}*pow(max(V(${ctl("lux")}),1e-3)/10,-0.6),${val(ref, v, "rdark")})'`]
};
var bpw34 = {
	id: "bpw34",
	name: "BPW34 photodiode",
	category: "Sensors",
	pins: ["a", "k"],
	package: {
		kind: "radial",
		span: 2
	},
	params: [],
	controls: [lux],
	ratings: [],
	fail: "open",
	source: "provisional: a diode with IS 2 nA, the dark current at V_R = 10 V (qdice/parts.py:32-33), and CJO 70 pF (lasertrack/parts.py:64), other terms SPICE defaults; in parallel a photocurrent from K to A of 70 µA at 1000 lux (short-circuit current at 1 klx, illuminant A, lasertrack/parts.py:63). IS is the 10 V dark current, so the open-circuit voltage reads low (at zero bias the dark current is far smaller). No ratings in the files",
	spice: ({ ref, nodes, v, ctl }) => [
		control(ref, lux, v),
		`d_${lc$1(ref)} ${nodes.a} ${nodes.k} dm_${lc$1(ref)}`,
		bpw34Model(`dm_${lc$1(ref)}`),
		`b_${lc$1(ref)} ${nodes.k} ${nodes.a} I=${bpw34Photocurrent(ctl("lux"))}`
	]
};
var tempC = {
	name: "temp_c",
	kind: "position",
	initial: 25,
	min: -20,
	max: 120
};
var ntc = {
	id: "ntc-10k",
	name: "NTC thermistor 10 kΩ",
	category: "Sensors",
	pins: ["a", "b"],
	package: {
		kind: "radial",
		span: 2
	},
	params: [param("r25", 1e4, "Ω", {
		tol: .01,
		min: .001,
		max: 1e9
	}), param("beta", 3950, "K", {
		tol: .01,
		min: 1,
		max: 1e5
	})],
	controls: [tempC],
	ratings: [],
	fail: "open",
	source: "lasertrack/parts.py:48-49: R25 10 kΩ ± 1 %, beta 3950 K ± 1 %. R = r25 exp(beta (1/T - 1/298.15 K)). No self-heating, and no rating: parts.py:51 gives 10 mW maximum power but no thermal time constant",
	spice: ({ ref, nodes, v, ctl }) => [control(ref, tempC, v), `r_${lc$1(ref)} ${nodes.a} ${nodes.b} r='${val(ref, v, "r25")}*exp(${val(ref, v, "beta")}*(1/(V(${ctl("temp_c")})+273.15)-1/298.15))'`]
};
var parts = [
	resistor,
	pot("trimmer", "Trimmer pot", { kind: "pot3" }, power$1(.1, 2)),
	pot("panel-pot", "Panel pot", { kind: "pot3" }, power$1(.5, 2)),
	cap("cap-ceramic", "Ceramic capacitor", {
		kind: "radial",
		span: 2
	}, .1, 50, 1),
	cap("cap-film", "Film capacitor", {
		kind: "radial",
		span: 4
	}, .05, 100, 1),
	electrolytic,
	inductor,
	rectifier("1n4001", 50),
	rectifier("1n4007", 1e3),
	d1n4148,
	led("red"),
	led("yellow"),
	led("green"),
	led("blue"),
	led("white"),
	ledRgb,
	ledBicolor,
	bulb,
	battery("battery-9v", "9 V battery", NINE_V, "editable defaults (EMF 9.0 V, Rint 1.5 Ω), not from a measurement"),
	battery("battery-aa", "AA battery", AA, "E and r of a part-used AA cell (08-spice-demos/lab2/sec4_battery.cir:2-6, 25-26)"),
	simpleSwitch("toggle-spst", "Toggle SPST", "toggle", {
		kind: "switch",
		pins: 2
	}, ["a", "b"], []),
	spdt,
	toggle3,
	simpleSwitch("pushbutton", "Pushbutton", "momentary", {
		kind: "switch",
		pins: 2
	}, ["a", "b"], []),
	simpleSwitch("tactile", "Tactile switch", "momentary", {
		kind: "switch",
		pins: 4
	}, [
		"1",
		"2",
		"3",
		"4"
	], [["1", "2"], ["3", "4"]]),
	dipSwitch(4),
	dipSwitch(8),
	quadDpst,
	lm741,
	tl082,
	ldr,
	bpw34,
	ntc,
	{
		id: "speaker-8r",
		name: "Speaker 8 Ω",
		category: "Audio",
		pins: ["a", "b"],
		package: {
			kind: "radial",
			span: 3
		},
		params: [],
		controls: [],
		ratings: [],
		fail: "open",
		source: "an 8 Ω resistor, the speaker load of 08-spice-demos/lab5/spice/sec1_output_drive.cir:7-8; no inductance, no sound",
		spice: ({ ref, nodes }) => [`r_${lc$1(ref)} ${nodes.a} ${nodes.b} 8`]
	},
	cd4066b,
	cd4051b,
	cd4017b,
	ne555,
	...TTL_GATES,
	...TTL_FLIP_FLOPS,
	ls47,
	lts4801b
];
/** Rating limit for a part: the effective value of the rating's param when it has one, else its default max. */
function ratingMax(r, values) {
	return r.param === void 0 ? r.max : values[r.param] ?? r.max;
}
/** Every part by id: the built-in ones, and the custom ones registry.ts adds and takes away. */
var LIBRARY = Object.fromEntries(parts.map((p) => [p.id, p]));
/** The built-in parts' ids, which no custom part may take. */
var BUILT_IN = new Set(Object.keys(LIBRARY));
function part(id) {
	const def = Object.hasOwn(LIBRARY, id) ? LIBRARY[id] : void 0;
	if (!def) throw new Error(`unknown part "${id}"`);
	return def;
}
var PENDING = [{
	id: "1n34a",
	name: "1N34A",
	category: "Diode",
	reason: "model pending (vendor model not yet added)"
}];
/**
* Why `p` cannot go into the catalog yet; empty when it can. `results` is its check circuit's run, or null when it has
* not run (its own problem, if it could not run, is shown apart); `taken` holds the catalog's ids.
*/
/** A check whose expects did not all pass: said once, as each reading is listed beside it. */
var CHECK_FAILED = "The check did not pass: every expect line must read within its range.";
function catalogProblems(p, results, taken) {
	const out = [];
	if (!p.check) out.push("The catalog needs a check circuit with at least one expect line from the datasheet.");
	else if (p.check.expects.length === 0) out.push("The check circuit needs at least one expect line from the datasheet.");
	else if (results?.some((r) => !r.pass)) out.push(CHECK_FAILED);
	if (!p.license) out.push("The catalog needs a license line: the terms that let this model be shared publicly.");
	if (!p.by) out.push("The catalog needs a by line: your name as it will be shown with the part.");
	if (p.id.length > 36) out.push(`The catalog takes ids of 36 characters at most; ${p.id} has ${p.id.length}.`);
	else if (BUILT_IN.has(p.id)) out.push(`${p.id} is a built-in part's id. Pick another.`);
	else if (taken.has(p.id)) out.push(`${p.id} is already in the catalog. Pick another id.`);
	return out;
}
// src/ui/circuit/values.ts
var PREFIX = {
	p: 1e-12,
	n: 1e-9,
	u: 1e-6,
	µ: 1e-6,
	m: .001,
	k: 1e3,
	M: 1e6,
	meg: 1e6,
	G: 1e9
};
/** How each unit may be written after the prefix (compared ignoring case, except the one-letter ones). */
var SPELLINGS = {
	Ω: [
		"Ω",
		"ohm",
		"ohms"
	],
	F: ["F"],
	H: ["H"],
	V: ["V"],
	A: ["A"],
	W: ["W"],
	Hz: ["Hz"],
	s: ["s"],
	K: ["K"],
	"%": ["%"],
	Vpp: ["Vpp"]
};
/** What a value in each unit is, and what a setting in it takes, for the problem text. */
var IS = {
	Ω: "a resistance",
	F: "a capacitance",
	H: "an inductance",
	V: "a voltage",
	A: "a current",
	W: "a power",
	Hz: "a frequency",
	s: "a time",
	K: "a temperature",
	"%": "a percentage",
	Vpp: "a peak-to-peak voltage",
	"": "a plain number"
};
var TAKES = {
	Ω: "ohms, like 4.7k",
	F: "farads, like 100n",
	H: "henries, like 10m",
	V: "volts, like 5V",
	A: "amps, like 0.5A",
	W: "watts, like 0.5W",
	Hz: "hertz, like 1kHz",
	s: "seconds, like 1ms",
	K: "kelvin, like 3950K",
	"%": "a percentage, like 5%",
	Vpp: "volts peak to peak, like 2Vpp",
	"": "a plain number, like 0.5"
};
/** An example of a value in each unit, for "Write it like …". */
var LIKE = {
	Ω: "10M or 4.7k",
	F: "100n or 10u",
	H: "10m",
	V: "5V",
	A: "0.5A",
	W: "0.5W",
	Hz: "1kHz",
	s: "1ms",
	K: "3950K",
	"%": "5%",
	Vpp: "2Vpp",
	"": "0.5"
};
var NUMBER = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(.*)$/;
var unitIn = (rest) => {
	for (const [u, spellings] of Object.entries(SPELLINGS)) if (spellings.some((s) => s.length > 1 ? s.toLowerCase() === rest.toLowerCase() : s === rest)) return u;
	return null;
};
/** Splits what follows the number into a prefix and a unit, or null if it is neither. */
function prefixAndUnit(rest) {
	if (rest === "") return {
		scale: 1,
		unit: ""
	};
	const whole = unitIn(rest);
	if (whole) return {
		scale: 1,
		unit: whole
	};
	const p = /^meg/i.exec(rest) ? "meg" : rest[0];
	const scale = PREFIX[p];
	if (scale === void 0) return null;
	const after = rest.slice(p.length);
	if (after === "") return {
		scale,
		unit: ""
	};
	const unit = unitIn(after);
	return unit ? {
		scale,
		unit
	} : null;
}
/** The value `token` gives in `unit`, or why it is not one (the end of a sentence that names the value). */
function readValue(token, unit) {
	const t = token.replace(/Ω/g, "Ω").replace(/μ/g, "µ");
	const m = NUMBER.exec(t);
	const split = m ? prefixAndUnit(m[2]) : null;
	const prefixedPercent = split !== null && split.unit === "%" && split.scale !== 1;
	if (m && split && !prefixedPercent && (split.unit === "" || split.unit === unit)) {
		const exp = Math.round(Math.log10(split.scale)) + (split.unit === "%" ? -2 : 0);
		const [mantissa, own = "0"] = m[1].split(/[eE]/);
		const x = Number(`${mantissa}e${Number(own) + exp}`);
		if (Number.isFinite(x)) return { value: x };
	}
	if (m && unit !== "K" && m[2].startsWith("K")) {
		const small = `${m[1]}k${m[2].slice(1)}`;
		if ("value" in readValue(small, unit)) return { why: `has a capital K, which is kelvin. Write kilo as a small k: ${small}.` };
	}
	if (m && split && !prefixedPercent && split.unit !== "" && split.unit !== unit) return { why: `is ${IS[split.unit]}; this takes ${TAKES[unit]}.` };
	return { why: `is not a value. Write it like ${LIKE[unit]}.` };
}
var SHOWN = [
	["G", 1e9],
	["M", 1e6],
	["k", 1e3],
	["", 1],
	["m", .001],
	["u", 1e-6],
	["n", 1e-9],
	["p", 1e-12]
];
var plain$1 = (x) => String(Number(x.toPrecision(6)));
/** Units whose values are written with a prefix; the rest (plain numbers, kelvin) as plain numbers. */
var PREFIXED = /* @__PURE__ */ new Set([
	"Ω",
	"F",
	"H",
	"V",
	"A",
	"W",
	"Hz",
	"s",
	"Vpp"
]);
/** A value written the short way (4.7k, 100n), with its unit when `withUnit` is set. */
function showValue(x, unit, withUnit = false) {
	if (unit === "%") return `${plain$1(x * 100)}${withUnit ? "%" : ""}`;
	const tail = withUnit && unit !== "" ? unit : "";
	if (!PREFIXED.has(unit) || x === 0) return `${plain$1(x)}${tail}`;
	for (const [p, scale] of SHOWN) {
		if (unit === "Hz" && scale < 1) continue;
		const m = Number((x / scale).toPrecision(6));
		if (Math.abs(m) >= 1 && Math.abs(m) < 1e3) return `${m}${p}${tail}`;
	}
	return `${plain$1(x)}${tail}`;
}
/** The unit a part setting is written in: its parameter's unit, with the tolerance as a percentage. */
function unitOf(p) {
	if (p.name === "tol") return "%";
	return p.unit === "Ω" || p.unit === "F" || p.unit === "H" || p.unit === "V" || p.unit === "A" || p.unit === "K" ? p.unit : "";
}
/**
* The values a part's live control takes in a circuit file: its range, and its steps when it has only a few. Switches
* are 0 or 1; the on-off-on toggle is -1, 0 or 1 (its model's positions); a knob or level is its range, else 0 to 1.
*/
function controlSteps(partId, c) {
	if (c.kind !== "position") return {
		lo: 0,
		hi: 1,
		steps: [0, 1]
	};
	if (partId === "toggle-3pos") return {
		lo: -1,
		hi: 1,
		steps: [
			-1,
			0,
			1
		]
	};
	return {
		lo: c.min ?? 0,
		hi: c.max ?? 1
	};
}
// src/core/parts/pins.ts
/** How a pin is named: its datasheet name, or the pin itself (a, k, p) for a part without names. */
function pinLabel(def, pin) {
	return def.pinNames?.[pin] ?? pin;
}
/**
* The pin a token names, or null: a datasheet name ignoring case, or a pin number on a part with names; on a part
* without names, a pin ignoring case.
*/
function findPin(def, token) {
	const t = token.toLowerCase();
	if (def.pinNames) {
		const byName = Object.entries(def.pinNames).find(([, n]) => n.toLowerCase() === t);
		if (byName) return byName[0];
	}
	return def.pins.find((p) => p.toLowerCase() === t) ?? null;
}
/** The characters a pin name may use: letters, digits and _ + - /. */
var PIN_NAME = /^[A-Za-z0-9_+\-/]+$/;
/**
* What is wrong with a part's pin names, each with the pin it is about: a name uses only letters, digits and _ + - /
* (no spaces), differs from every other name ignoring case, and is never another pin's number. Built-in parts and
* custom part files are checked with the same rules.
*/
function pinNameProblems(def) {
	const out = [];
	const seen = /* @__PURE__ */ new Map();
	for (const pin of def.pins) {
		const n = def.pinNames?.[pin];
		if (n === void 0) continue;
		if (!PIN_NAME.test(n)) {
			out.push({
				pin,
				text: `pin ${pin}'s name "${n}" can use only letters, digits and _ + - /.`
			});
			continue;
		}
		if (n !== pin && def.pins.includes(n)) {
			out.push({
				pin,
				text: `pin ${pin}'s name "${n}" is the number of another pin. Pick a name that is not a pin number.`
			});
			continue;
		}
		const first = seen.get(n.toLowerCase());
		if (first !== void 0) out.push({
			pin,
			text: `pin ${pin}'s name "${n}" is also pin ${first}'s name. Names must differ, ignoring case.`
		});
		else seen.set(n.toLowerCase(), pin);
	}
	return out;
}
// src/core/parts/custom/model.ts
/** The .model types a part can be made from, and the ports of the one element that wraps each. */
var WRAPPABLE = {
	D: ["A", "K"],
	NPN: [
		"C",
		"B",
		"E"
	],
	PNP: [
		"C",
		"B",
		"E"
	],
	NJF: [
		"D",
		"G",
		"S"
	],
	PJF: [
		"D",
		"G",
		"S"
	],
	NMOS: [
		"D",
		"G",
		"S"
	],
	PMOS: [
		"D",
		"G",
		"S"
	],
	VDMOS: [
		"D",
		"G",
		"S"
	]
};
var MODEL_LIMITS = {
	bytes: 262144,
	depth: 8,
	elements: 2e4
};
var WRAPPABLE_LIST = "D, NPN, PNP, NJF, PJF, NMOS, PMOS or VDMOS";
var GROUND = /* @__PURE__ */ new Set(["0", "gnd"]);
var MODEL_TYPES = /* @__PURE__ */ new Set([
	"r",
	"res",
	"c",
	"cap",
	"l",
	"ind",
	"sw",
	"csw",
	"vswitch",
	"iswitch",
	"urc",
	"ltra",
	"txl",
	"cpl",
	"d",
	"npn",
	"pnp",
	"njf",
	"pjf",
	"nmos",
	"pmos",
	"nmf",
	"pmf",
	"vdmos",
	"nhfet",
	"phfet",
	"gain",
	"summer",
	"mult",
	"divide",
	"limit",
	"climit",
	"pwl",
	"sine",
	"triangle",
	"square",
	"oneshot",
	"slew",
	"int",
	"d_dt",
	"s_xfer",
	"core",
	"hyst",
	"lcouple",
	"aswitch",
	"ilimit",
	"cmeter",
	"lmeter",
	"zener",
	"potentiometer",
	"memristor",
	"sidiode",
	"inductor",
	"capacitor",
	"multi_input_pwl",
	"astate",
	"delay",
	"seegen",
	"cpline",
	"d_and",
	"d_buffer",
	"d_dff",
	"d_dlatch",
	"d_fdiv",
	"d_genlut",
	"d_inverter",
	"d_jkff",
	"d_lut",
	"d_nand",
	"d_nor",
	"d_open_c",
	"d_open_e",
	"d_or",
	"d_osc",
	"d_pulldown",
	"d_pullup",
	"d_pwm",
	"d_ram",
	"d_srff",
	"d_srlatch",
	"d_tff",
	"d_tristate",
	"d_xnor",
	"d_xor",
	"adc_bridge",
	"dac_bridge",
	"bidi_bridge",
	"d_to_real",
	"real_delay",
	"real_gain",
	"real_to_v"
]);
var FILE_MODELS = /* @__PURE__ */ new Set([
	"d_source",
	"d_state",
	"filesource",
	"table2d",
	"table3d"
]);
var PROGRAM_MODELS = /* @__PURE__ */ new Set(["d_process", "d_cosim"]);
var FILE_PARAM = /(?<![\w])(\w*file)\s*=/i;
var NODES_LISTED = 101;
/** The first character on a line the simulator cannot read, as a problem's text, or null. Tab and printable ASCII are fine. */
function oddCharacter(s) {
	const ch = /[^\t\x20-\x7e]/.exec(s)?.[0];
	if (ch === void 0) return null;
	if (ch === "\xA0") return "There is a non-breaking space here, which the simulator does not read as a space. Retype it as a plain space.";
	if (/[\p{C}\p{Z}]/u.test(ch)) return "There is an invisible character here, which the simulator cannot read. Delete it and retype the line.";
	return `There is a "${ch}" here, which the simulator cannot read. Retype it with plain keyboard characters.`;
}
var WHOLE_BENCH = /* @__PURE__ */ new Set([
	".options",
	".option",
	".opt",
	".global",
	".temp",
	".ic",
	".nodeset",
	".csparam"
]);
var OTHER_FILE = /* @__PURE__ */ new Set([
	".include",
	".inc",
	".lib",
	".load"
]);
var WHOLE_CIRCUIT = /* @__PURE__ */ new Set([
	".tran",
	".ac",
	".dc",
	".op",
	".noise",
	".tf",
	".sens",
	".pz",
	".disto",
	".four",
	".print",
	".plot",
	".probe",
	".save",
	".meas",
	".measure",
	".width",
	".step",
	".end"
]);
function refusal(word) {
	const w = word.toLowerCase();
	if (WHOLE_BENCH.has(w)) return `${word} would change settings for the whole bench. Delete it and try again.`;
	if (OTHER_FILE.has(w)) return `${word} would read another file. Paste that file's text here instead.`;
	if (WHOLE_CIRCUIT.has(w)) return `${word} belongs to a whole circuit, not a part. Delete it and try again.`;
	return `${word} is not something a part can hold. Delete it and try again.`;
}
var newDef = (kind, name, line, parent, first) => ({
	kind,
	name,
	ports: [],
	line,
	parent,
	subckts: /* @__PURE__ */ new Map(),
	models: /* @__PURE__ */ new Map(),
	elements: [],
	first,
	last: first
});
/** Drop a whole-line `*` or `//` comment, a `;` comment tail, and a ` $ ` one (a `$` that starts a node name stays). */
function stripComment(line) {
	const t = line.trimStart();
	if (t.startsWith("*") || t.startsWith("//")) return "";
	const semi = line.indexOf(";");
	let s = semi >= 0 ? line.slice(0, semi) : line;
	for (let i = 0; i < s.length; i++) if (s[i] === "$" && (i === 0 || /\s/.test(s[i - 1])) && (i + 1 === s.length || /\s/.test(s[i + 1]))) {
		s = s.slice(0, i);
		break;
	}
	return s;
}
/** A line's words, with spaces around = taken out, as the simulator reads `gain = 2`. */
var wordsOf = (text) => text.trim().replace(/\s*=\s*/g, "=").split(/\s+/);
/** Thousands with a space, as the site writes numbers: 20 000. */
var thousands = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
/** Ports on a .subckt line: the words after its name, up to `params:`, PSpice's `OPTIONAL:` or the first `name=value`. */
function portsOf(words) {
	const end = words.findIndex((w) => /^(params|optional):/i.test(w) || w.includes("="));
	return end < 0 ? words : words.slice(0, end);
}
/** The nodes an element line connects, by its first letter. Q needs the model names to tell a fourth node. */
function elementOf(words, line, modelNames) {
	const name = words[0].toLowerCase();
	const rest = words.slice(1);
	const lower = rest.map((w) => w.toLowerCase());
	const take = (n) => lower.slice(0, n);
	const modelWords = lower.flatMap((w) => w.includes("(") ? [w, w.slice(0, w.indexOf("("))] : [w]);
	const el = (nodes, callee) => ({
		name,
		nodes,
		words: modelWords,
		line,
		...callee !== void 0 ? { callee } : {}
	});
	switch (name[0]) {
		case "x": {
			const end = rest.findIndex((w) => /^params:/i.test(w) || w.includes("="));
			const n = end < 0 ? rest.length : end;
			return el(take(n - 1), rest[n - 1]);
		}
		case "s":
		case "t":
		case "o": return el(take(4));
		case "m": {
			const at = lower.findIndex((w, i) => i >= 3 && i <= 5 && modelNames.has(w));
			return el(take(at >= 3 ? at : 4));
		}
		case "j":
		case "z":
		case "u": return el(take(3));
		case "k": return el([]);
		case "q": return el(rest.length >= 5 && !modelNames.has(lower[3]) && modelNames.has(lower[4]) ? take(4) : take(3));
		case "e":
		case "g": {
			const poly = /^poly\s*\(\s*(\d+)\s*\)(.*)$/i.exec(rest.slice(2).join(" "));
			if (poly) {
				const control = poly[2].replace(/[(),]/g, " ").trim().split(/\s+/).filter(Boolean).slice(0, 2 * Number(poly[1]));
				return el([...take(2), ...control.map((c) => c.toLowerCase())]);
			}
			const third = rest[2] ?? "";
			return el(take(/^(value|vol|cur|table|laplace|freq|and|or|nand|nor)\b/i.test(third) || third.includes("=") || third.includes("{") ? 2 : 4));
		}
		case "a": return el(rest.slice(0, -1).join(" ").replace(/[[\]()]/g, " ").trim().split(/\s+/).filter((w) => w && !w.startsWith("%")).map((w) => (w.startsWith("~") ? w.slice(1) : w).toLowerCase()).filter((w) => w !== "null"));
		default: return el(take(2));
	}
}
function parse(text) {
	const physical = text.replace(/^﻿/, "").split(/\r\n|\r|\n/);
	const root = newDef("subckt", "", 0, null, 0);
	const parsed = {
		physical,
		root,
		order: [],
		params: [],
		problems: [],
		twice: []
	};
	const problem = (line, t) => {
		parsed.problems.push({
			line,
			text: t
		});
	};
	const logical = [];
	physical.forEach((raw, i) => {
		const s = stripComment(raw);
		const odd = oddCharacter(s);
		if (odd) problem(i + 1, odd);
		if (!s.trim()) return;
		if (/\\\\\s*$/.test(raw)) problem(i + 1, "This line ends in \\\\, which the simulator joins to the next line. Delete the \\\\ (use a + line to continue a line).");
		const t = s.trimStart();
		if (t.startsWith("+")) {
			const prev = logical.at(-1);
			if (!prev) problem(i + 1, "A + line continues a line, but there is none before it.");
			else {
				prev.text += ` ${t.slice(1)}`;
				prev.last = i;
			}
			return;
		}
		logical.push({
			line: i + 1,
			text: s,
			first: i,
			last: i
		});
	});
	const modelNames = /* @__PURE__ */ new Set();
	for (const l of logical) {
		const w = wordsOf(l.text);
		if (w[0].toLowerCase() === ".model" && w[1]) modelNames.add(w[1].toLowerCase());
	}
	const stack = [root];
	let inControl = false;
	const add = (map, d) => {
		const key = d.name.toLowerCase();
		const before = map.get(key);
		if (before) parsed.twice.push({
			def: d,
			problem: {
				line: d.line,
				text: `${d.name} is defined twice here (also line ${before.line}). Delete one of them.`
			}
		});
		else map.set(key, d);
		if (d.parent === root) parsed.order.push(d);
	};
	let nestedTooDeep = false;
	for (const l of logical) {
		const words = wordsOf(l.text);
		const word = words[0];
		const dot = word.startsWith(".") ? word.toLowerCase() : null;
		const scope = stack[stack.length - 1];
		if (inControl) {
			if (dot === ".endc") inControl = false;
			continue;
		}
		let typeRefused = false;
		if (dot === ".subckt") {
			if (!words[1]) {
				problem(l.line, ".subckt needs a name.");
				continue;
			}
			if (stack.length - 1 > MODEL_LIMITS.depth && !nestedTooDeep) {
				nestedTooDeep = true;
				problem(l.line, `${words[1]} is defined inside more than ${MODEL_LIMITS.depth} other .subckts.`);
			}
			if (words.slice(2).some((w) => /^optional:/i.test(w))) problem(l.line, "OPTIONAL: is PSpice's and the simulator cannot read it. Make those pins ordinary ports: delete OPTIONAL: and the =… after each name.");
			const d = newDef("subckt", words[1], l.line, scope, l.first);
			d.ports = portsOf(words.slice(2));
			add(scope.subckts, d);
			stack.push(d);
		} else if (dot === ".ends") {
			if (stack.length === 1) problem(l.line, ".ends has no .subckt to end.");
			else {
				const d = stack.pop();
				d.last = l.last;
			}
		} else if (dot === ".model") {
			const type = /^[A-Za-z_]\w*/.exec(words[2] ?? "")?.[0];
			if (!words[1] || !type) {
				problem(l.line, ".model needs a name and a type.");
				continue;
			}
			const t = type.toLowerCase();
			const why = PROGRAM_MODELS.has(t) ? `${type} runs a program on the computer; a part cannot do that.` : FILE_MODELS.has(t) ? `${type} reads a file from the computer; a part cannot do that.` : MODEL_TYPES.has(t) ? null : `${type} is not a model type the simulator can run. Delete it and try again.`;
			if (why) {
				problem(l.line, why);
				typeRefused = true;
			}
			const d = newDef("model", words[1], l.line, scope, l.first);
			d.type = type.toUpperCase();
			d.last = l.last;
			add(scope.models, d);
		} else if (dot === ".param" || dot === ".func") {
			if (scope === root) parsed.params.push({
				first: l.first,
				last: l.last
			});
		} else if (dot === ".control") {
			problem(l.line, `${word} runs commands, which a part cannot do. Delete the .control block and try again.`);
			inControl = true;
			continue;
		} else if (dot) {
			problem(l.line, refusal(word));
			continue;
		} else if (scope === root) problem(l.line, `${word} is outside any .subckt, so it has no pins.`);
		else {
			const gate = /^[eg]/i.test(word) ? /^(n?and|n?or)\s*\(\s*(\d+)\s*\)/i.exec(words.slice(3).join(" ")) : null;
			if (gate) problem(l.line, `${word} uses ${gate[1].toUpperCase()}(${gate[2]}), PSpice's gate form for E and G sources, which the simulator cannot run.`);
			scope.elements.push(elementOf(words, l.line, modelNames));
		}
		const file = typeRefused ? null : FILE_PARAM.exec(l.text);
		if (file) problem(l.line, `${file[1].toLowerCase()}= reads a file from the computer; a part cannot do that.`);
	}
	for (const d of stack.slice(1)) problem(d.line, `.subckt ${d.name} has no .ends.`);
	parsed.problems.sort((a, b) => (a.line ?? 0) - (b.line ?? 0));
	return parsed;
}
var tooBig = (text) => new TextEncoder().encode(text).length > MODEL_LIMITS.bytes;
var SIZE_PROBLEM = {
	line: null,
	text: "The text is over 256 kB. Paste only the part's own .subckt or .model and what it uses, not the whole library."
};
/** A name looked up from inside `d`: its own definitions first, then each enclosing one's, then the top level. */
function lookup(d, name, which) {
	const key = name.toLowerCase();
	for (let s = d; s; s = s.parent) {
		const hit = s[which].get(key);
		if (hit) return hit;
	}
}
function topOf(d) {
	let t = d;
	while (t.parent && t.parent.parent) t = t.parent;
	return t;
}
function keepModel(text, name) {
	if (tooBig(text)) return { problems: [SIZE_PROBLEM] };
	const p = parse(text);
	if (p.problems.length) return { problems: p.problems };
	const key = name.toLowerCase();
	const def = p.root.subckts.get(key) ?? p.root.models.get(key);
	if (!def) return { problems: [{
		line: null,
		text: `There is no .subckt or .model called ${name} in the text.`
	}] };
	const chosenTwice = p.twice.filter((t) => t.def.parent === p.root && t.def.kind === def.kind && t.def.name.toLowerCase() === key);
	if (chosenTwice.length) return { problems: chosenTwice.map((t) => t.problem) };
	const asWritten = (raw) => raw.trim() && !stripComment(raw).trim() && !raw.trimStart().startsWith("*") ? `*${raw}` : raw;
	const textOf = (keep) => [...keep].sort((a, b) => a.first - b.first).map((r) => p.physical.slice(r.first, r.last + 1).map(asWritten).join("\n")).join("\n");
	if (def.kind === "model") {
		const ports = WRAPPABLE[def.type];
		if (!ports) return { problems: [{
			line: def.line,
			text: `${def.name} is a .model of type ${def.type}; a part can be made from ${WRAPPABLE_LIST} models, or a .subckt.`
		}] };
		return { model: {
			name: def.name,
			kind: "model",
			type: def.type,
			ports,
			text: textOf([def, ...p.params]),
			groundInside: false,
			internalNodes: [],
			elements: 1
		} };
	}
	const problems = def.ports.filter((port) => port.includes("#")).map((port) => ({
		line: def.line,
		text: `Port ${port} of ${def.name} has a #, which a part file cannot write (# starts a comment there). Rename it in the model text.`
	}));
	for (const port of def.ports.filter((x) => GROUND.has(x.toLowerCase()))) problems.push({
		line: def.line,
		text: `Port ${port} of ${def.name} is ground in the simulator, so its pin would join nothing. Rename it in the model text, on the .subckt line and inside.`
	});
	const cap = (n) => Math.min(n, MODEL_LIMITS.elements + 1);
	const sizes = /* @__PURE__ */ new Map();
	const calling = [];
	let cycle = null;
	let tooDeep = false;
	const visit = (d) => {
		const known = sizes.get(d);
		if (known) return known;
		const at = calling.indexOf(d);
		if (at >= 0) {
			const chain = [...calling.slice(at), d].map((x) => x.name);
			cycle = chain.length === 2 ? `${chain[0]} calls itself.` : `${chain[0]} calls ${chain[1]}${chain.slice(2).map((n) => `, which calls ${n}`).join("")}.`;
			return null;
		}
		if (calling.length >= MODEL_LIMITS.depth) {
			tooDeep = true;
			return null;
		}
		calling.push(d);
		let depth = 1;
		let count = 0;
		let copies = 0;
		for (const e of d.elements) {
			if (e.callee === void 0) {
				count = cap(count + 1);
				continue;
			}
			const callee = lookup(d, e.callee, "subckts");
			if (!callee) {
				problems.push({
					line: e.line,
					text: `${e.callee} is not defined in the text.`
				});
				continue;
			}
			const r = visit(callee);
			if (!r) {
				calling.pop();
				return null;
			}
			depth = Math.max(depth, r.depth + 1);
			count = cap(count + r.count);
			copies = cap(copies + 1 + r.copies);
		}
		calling.pop();
		if (depth > MODEL_LIMITS.depth) {
			tooDeep = true;
			return null;
		}
		const out = {
			depth,
			count,
			copies
		};
		sizes.set(d, out);
		return out;
	};
	const size = visit(def);
	if (cycle) problems.push({
		line: def.line,
		text: cycle
	});
	if (tooDeep) problems.push({
		line: def.line,
		text: `${def.name} has .subckts nested more than ${MODEL_LIMITS.depth} deep.`
	});
	if (size && size.count > MODEL_LIMITS.elements) problems.push({
		line: def.line,
		text: `${def.name} expands to more than ${thousands(MODEL_LIMITS.elements)} elements; a part can have at most ${thousands(MODEL_LIMITS.elements)} elements.`
	});
	else if (size && size.copies > MODEL_LIMITS.elements) problems.push({
		line: def.line,
		text: `${def.name} makes more than ${thousands(MODEL_LIMITS.elements)} copies of .subckts once expanded; a part can make at most ${thousands(MODEL_LIMITS.elements)}.`
	});
	if (problems.length || !size) return { problems };
	const reached = [...sizes.keys()];
	const keep = new Set(reached.map(topOf));
	for (const d of reached) for (const e of d.elements) for (const w of e.words) {
		const m = lookup(d, w, "models");
		if (m) keep.add(topOf(m));
	}
	const twiceKept = p.twice.filter((t) => t.def.parent !== p.root && keep.has(topOf(t.def)));
	if (twiceKept.length) return { problems: twiceKept.map((t) => t.problem) };
	const internal = /* @__PURE__ */ new Map();
	const internalOf = (d) => {
		const known = internal.get(d);
		if (known) return known;
		const ports = new Set(d.ports.map((x) => x.toLowerCase()));
		const out = /* @__PURE__ */ new Set();
		const add = (n) => {
			out.add(n);
			return out.size >= NODES_LISTED;
		};
		listing: {
			for (const e of d.elements) for (const n of e.nodes) if (!ports.has(n) && !GROUND.has(n) && add(n)) break listing;
			for (const e of d.elements) {
				if (e.callee === void 0) continue;
				for (const n of internalOf(lookup(d, e.callee, "subckts"))) if (add(`${e.name}.${n}`)) break listing;
			}
		}
		const list = [...out];
		internal.set(d, list);
		return list;
	};
	return { model: {
		name: def.name,
		kind: "subckt",
		ports: def.ports,
		text: textOf([...keep, ...p.params]),
		groundInside: reached.some((d) => d.elements.some((e) => e.nodes.some((n) => GROUND.has(n)))),
		internalNodes: internalOf(def),
		elements: size.count
	} };
}
// src/core/parts/custom/partfile.ts
/** The drawer's categories a custom part may take. */
var CATEGORIES = [
	"Diode",
	"LED",
	"Transistor",
	"Op-amp",
	"Comparator",
	"Timer",
	"Logic",
	"Regulator",
	"Sensors",
	"Passive",
	"Other"
];
var VERSION$1 = "vlab part 1";
var HEADER_KEYS = /* @__PURE__ */ new Set([
	"id",
	"name",
	"category",
	"package",
	"by",
	"source",
	"license",
	"copies",
	"fail",
	"dialect"
]);
var KEYS = "id, name, category, package, by, source, license, copies, pin, rating, fail, dialect, check, expect or model";
var ID = /^[a-z0-9][a-z0-9-]{1,39}$/;
var NAME_MAX = 60;
var COPIES_MAX = 26;
var AFTER_DEFAULT = .5;
var TAU_DEFAULT = 1;
var DMM_UNIT = {
	DCV: "V",
	ACV: "V",
	DIODE: "V",
	DCA: "A",
	ACA: "A",
	OHM: "Ω"
};
var START = /^\s*vlab\s+part\b/i;
/** The most the lines before `model` may come to: a real header is a few kB. */
var HEAD_MAX = 65536;
/** "a", "a and b", "a, b and c". */
var list$1 = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
var letter = (copy) => String.fromCharCode(65 + copy);
/** A header line made plain: no comment, no invisible characters, plain spaces and dashes. */
function plain(l) {
	return l.replace(/#.*/, "").replace(/[​-‍⁠﻿]/g, "").replace(/[\t\p{Zs}]/gu, " ").replace(/[‐-―−]/g, "-").trim();
}
var words = (l) => plain(l).split(" ").filter((w) => w !== "");
/** The text with Windows or old Mac line ends and a leading byte order mark taken out. */
var normal$1 = (text) => text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
/** The package a `package` line names, with its pin count, or why it names none. */
function readPackage(ws) {
	const [kind = "", n, ...extra] = ws.map((w) => w.toLowerCase());
	const count = n !== void 0 && /^\d+$/.test(n) && extra.length === 0 ? Number(n) : NaN;
	const alone = n === void 0;
	if (kind === "axial" && alone) return {
		pkg: {
			kind: "axial",
			span: 4
		},
		pins: 2,
		is: "an axial part"
	};
	if (kind === "radial" && alone) return {
		pkg: {
			kind: "radial",
			span: 2
		},
		pins: 2,
		is: "a radial part"
	};
	if (kind === "to92" && alone) return {
		pkg: { kind: "to92" },
		pins: 3,
		is: "a TO-92"
	};
	if (kind === "to220" && alone) return {
		pkg: { kind: "to220" },
		pins: 3,
		is: "a TO-220"
	};
	if (kind === "dip") return count >= 4 && count <= 40 && count % 2 === 0 ? {
		pkg: {
			kind: "dip",
			pins: count
		},
		pins: count,
		is: `a DIP-${count}`
	} : { why: "A DIP has an even number of pins, 4 to 40, like dip 8." };
	if (kind === "sip") return count >= 2 && count <= 20 ? {
		pkg: {
			kind: "sip",
			pins: count
		},
		pins: count,
		is: `a SIP-${count}`
	} : { why: "A SIP has 2 to 20 pins, like sip 4." };
	return { why: "package is axial, radial, to92, to220, dip and its pins, or sip and its pins." };
}
/** The unit `dmm`'s dial reads in the check circuit, or null when the circuit has no such meter. */
function dmmUnit(circuit, dmm) {
	for (const l of circuit.split("\n")) {
		const ws = words(l);
		if (ws[0]?.toUpperCase() === dmm && ws[1]?.toLowerCase() === "dmm") return DMM_UNIT[ws[2]?.toUpperCase() ?? ""] ?? "";
	}
	return null;
}
/** One part file: `raw` its lines, `first` the number of its first line in the file it came from. */
function readOne(raw, first) {
	const problems = [];
	const say = (line, text) => {
		problems.push({
			line,
			text
		});
	};
	const fields = /* @__PURE__ */ new Map();
	const pinLines = [];
	const ratingLines = [];
	const expectLines = [];
	let check;
	let model;
	let i = raw.findIndex((l) => plain(l) !== "");
	if (i < 0) return { problems: [{
		line: null,
		text: "There is nothing to read."
	}] };
	let headSize = 0;
	for (const l of raw) {
		if (words(l)[0]?.toLowerCase() === "model") break;
		headSize += l.length + 1;
		if (headSize > HEAD_MAX) return { problems: [{
			line: null,
			text: "The lines before model come to more than 64 kB, far more than a part needs. Check that this is a part file."
		}] };
	}
	const head = words(raw[i]).map((w) => w.toLowerCase());
	if (head[0] === "vlab") {
		if (head.join(" ") !== VERSION$1) say(first + i, head[1] === "part" && head[2] && head[2] !== "1" && head.length === 3 ? `This part file is version ${head[2]}; this site reads version 1.` : `The first line must be "${VERSION$1}".`);
		i++;
	} else {
		const at = raw.findIndex((l, j) => j > i && words(l).map((w) => w.toLowerCase()).join(" ") === VERSION$1);
		const above = at < 0 ? 0 : raw.slice(i, at).filter((l) => plain(l) !== "").length;
		say(first + i, at < 0 ? `The first line must be "${VERSION$1}".` : `The first line must be "${VERSION$1}". Delete the ${above === 1 ? "line" : `${above} lines`} above it.`);
		if (at >= 0) i = at + 1;
	}
	for (; i < raw.length; i++) {
		const n = first + i;
		const ws = words(raw[i]);
		if (ws.length === 0) continue;
		const key = ws[0].toLowerCase();
		if (key === "model") {
			model = {
				n,
				name: ws[1],
				text: raw.slice(i + 1).join("\n")
			};
			if (ws.length > 2) say(n, "model takes one name, like model LM358.");
			break;
		}
		if (key === "check") {
			if (ws.length > 1) say(n, "check is a line of its own; the circuit goes on the lines after it.");
			const after = (ok) => {
				for (let j = i + 1; j < raw.length; j++) if (ok(raw[j])) return j;
				return -1;
			};
			const end = after((l) => plain(l).toLowerCase().replace(/\s+/g, " ") === "end check");
			if (end < 0) {
				say(n, "check has no \"end check\" line after its circuit.");
				const next = after((l) => words(l)[0]?.toLowerCase() === "model");
				i = (next < 0 ? raw.length : next) - 1;
				continue;
			}
			const body = raw.slice(i + 1, end).map((l) => l.trimStart());
			while (body.length && body[0].trim() === "") body.shift();
			while (body.length && body[body.length - 1].trim() === "") body.pop();
			if (check) say(n, `check is written twice (lines ${check.n} and ${n}).`);
			else if (body.length === 0) say(n, "check has no circuit in it.");
			else check = {
				n,
				circuit: body.join("\n")
			};
			i = end;
			continue;
		}
		if (key === "pin") pinLines.push({
			n,
			ws
		});
		else if (key === "rating") ratingLines.push({
			n,
			ws
		});
		else if (key === "expect") expectLines.push({
			n,
			ws
		});
		else if (HEADER_KEYS.has(key)) {
			const prev = fields.get(key);
			if (prev) say(n, `${key} is written twice (lines ${prev.n} and ${n}).`);
			else fields.set(key, {
				n,
				ws: ws.slice(1)
			});
		} else say(n, `"${ws[0]}" is not a part file line: they start with ${KEYS}.`);
	}
	const rest = (key) => fields.get(key)?.ws.join(" ");
	const required = (key, why) => {
		const f = fields.get(key);
		if (!f || f.ws.length === 0) say(f?.n ?? null, why);
		return f && f.ws.length ? f : void 0;
	};
	const idLine = required("id", "The file has no id line.");
	const id = idLine?.ws.join(" ") ?? "";
	if (idLine) {
		if (!ID.test(id)) say(idLine.n, "id is 2 to 40 lower-case letters, digits and -, like lm358-ti.");
		else if (id in Object.prototype) say(idLine.n, `"${id}" cannot be a part id. Pick another.`);
	}
	const nameLine = required("name", "The file has no name line.");
	const name = rest("name") ?? "";
	if (nameLine && name.length > NAME_MAX) say(nameLine.n, `name is at most ${NAME_MAX} characters.`);
	const catLine = required("category", `The file has no category line. Pick ${list$1(CATEGORIES.slice(0, -1))} or Other.`);
	const category = CATEGORIES.find((c) => c.toLowerCase() === rest("category")?.toLowerCase());
	if (catLine && !category) say(catLine.n, `${rest("category")} is not a category: pick ${CATEGORIES.slice(0, -1).join(", ")} or Other.`);
	const sourceLine = required("source", "The file has no source line. Say where the model came from.");
	const pkgLine = required("package", "The file has no package line, like package dip 8.");
	const pk = pkgLine ? readPackage(pkgLine.ws) : void 0;
	if (pkgLine && pk && "why" in pk) say(pkgLine.n, pk.why);
	const pkg = pk && "pkg" in pk ? pk : void 0;
	const copiesLine = fields.get("copies");
	let copies = 1;
	if (copiesLine) {
		const c = copiesLine.ws.length === 1 && /^\d+$/.test(copiesLine.ws[0]) ? Number(copiesLine.ws[0]) : NaN;
		if (c >= 1 && c <= COPIES_MAX) copies = c;
		else say(copiesLine.n, `copies is a whole number from 1 to ${COPIES_MAX}.`);
	}
	const failLine = fields.get("fail");
	const fail = failLine ? failLine.ws.join(" ").toLowerCase() : "open";
	if (failLine && fail !== "open" && fail !== "short") say(failLine.n, "fail is open or short.");
	const dialectLine = fields.get("dialect");
	const dialect = dialectLine?.ws.join(" ").toLowerCase();
	if (dialectLine && dialect !== "pspice" && dialect !== "ltspice") say(dialectLine.n, "dialect is pspice or ltspice.");
	let kept;
	if (!model) say(null, "The file has no model line. End the header with model and the name of the .subckt or .model, then the SPICE text.");
	else if (!model.name) say(model.n, "model needs the name of the .subckt or .model the part is, like model LM358.");
	else {
		const r = keepModel(model.text, model.name);
		if ("problems" in r) for (const p of r.problems) say(p.line === null ? model.n : model.n + p.line, p.text);
		else kept = r.model;
	}
	const pins = /* @__PURE__ */ new Map();
	const seen = Array.from({ length: copies }, () => (kept?.ports ?? []).map(() => []));
	for (const { n, ws } of pinLines) {
		const [, num, pinName, ...ports] = ws;
		if (num === void 0) {
			say(n, "pin needs its number and name, like pin 1 OUT.");
			continue;
		}
		const pin = /^\d+$/.test(num) ? String(Number(num)) : num;
		if (!/^\d+$/.test(num) || Number(pin) < 1) {
			say(n, `pin "${num}" is not a pin number.`);
			continue;
		}
		if (pkg && Number(pin) > pkg.pins) {
			say(n, `pin ${pin}: ${pkg.is} has pins 1 to ${pkg.pins}.`);
			continue;
		}
		const prev = pins.get(pin);
		if (prev) {
			say(n, `pin ${pin} is written twice (lines ${prev.n} and ${n}).`);
			continue;
		}
		if (pinName === void 0) {
			say(n, `pin ${pin} needs a name, like pin ${pin} OUT.`);
			continue;
		}
		const map = {
			pin,
			name: pinName,
			ports: [],
			n
		};
		pins.set(pin, map);
		if (!kept) continue;
		for (const tok of ports) {
			let copy = 0;
			let port = tok;
			if (copies > 1) {
				const m = /^([A-Za-z])\.(.+)$/.exec(tok);
				if (!m) {
					say(n, `pin ${pin}: "${tok}" needs its copy, like A.${tok}.`);
					continue;
				}
				copy = m[1].toUpperCase().charCodeAt(0) - 65;
				port = m[2];
			}
			const k = kept.ports.findIndex((p) => p.toLowerCase() === port.toLowerCase());
			if (k < 0) {
				say(n, `pin ${pin} joins ${tok}, which is not a port of ${kept.name}. Its ports are ${list$1(kept.ports)}.`);
				continue;
			}
			if (copy >= copies) {
				say(n, `pin ${pin} joins port ${kept.ports[k]} of copy ${letter(copy)}, but this part has ${copies} copies.`);
				continue;
			}
			if (seen[copy][k].some((s) => s.pin === pin)) {
				say(n, `pin ${pin} lists port ${kept.ports[k]}${copies > 1 ? ` of copy ${letter(copy)}` : ""} twice.`);
				continue;
			}
			map.ports.push({
				copy,
				port: kept.ports[k]
			});
			seen[copy][k].push({
				pin,
				n
			});
		}
	}
	if (pkg && pkgLine) {
		for (let k = 1; k <= pkg.pins; k++) if (!pins.has(String(k)) && !pinLines.some((l) => l.ws[1] !== void 0 && /^\d+$/.test(l.ws[1]) && Number(l.ws[1]) === k)) say(pkgLine.n, `pin ${k} has no line. Write it, with no ports if nothing inside joins it.`);
	}
	if (kept) {
		const anchor = copiesLine?.n ?? model.n;
		seen.forEach((byPort, copy) => byPort.forEach((at, k) => {
			const which = `port ${kept.ports[k]}${copies > 1 ? ` of copy ${letter(copy)}` : ""}`;
			if (at.length === 0) say(anchor, `${which} is on no pin.`);
			else if (at.length > 1) say(at[at.length - 1].n, `${which} is on pins ${list$1(at.map((a) => a.pin))}.`);
		}));
	}
	const ordered = [...pins.values()].sort((a, b) => Number(a.pin) - Number(b.pin));
	const pinNames = Object.fromEntries(ordered.map((p) => [p.pin, p.name]));
	for (const p of pinNameProblems({
		pins: ordered.map((x) => x.pin),
		pinNames
	})) say(pins.get(p.pin).n, p.text);
	/** The pin a rating names, by number or name ignoring case. */
	const pinOf = (tok) => ordered.find((p) => p.pin === tok || p.name.toLowerCase() === tok.toLowerCase())?.pin;
	const ratings = [];
	const value = (n, what, tok, unit) => {
		const r = readValue(tok, unit);
		if ("why" in r) {
			say(n, `${what} "${tok}" ${r.why}`);
			return;
		}
		if (!(r.value > 0)) {
			say(n, `${what} "${tok}" must be more than 0.`);
			return;
		}
		return r.value;
	};
	const SHAPE = {
		voltage: {
			pins: 2,
			unit: "V",
			like: "rating voltage takes two pins and a limit, like rating voltage VCC GND 32V."
		},
		current: {
			pins: 1,
			unit: "A",
			like: "rating current takes a pin and a limit, like rating current OUT 20mA."
		},
		power: {
			pins: 0,
			unit: "W",
			like: "rating power takes a limit, like rating power 500mW."
		}
	};
	let firstVoltage;
	let firstPower;
	const firstCurrent = /* @__PURE__ */ new Map();
	for (const { n, ws } of ratingLines) {
		const kind = ws[1]?.toLowerCase() ?? "";
		const shape = Object.hasOwn(SHAPE, kind) ? SHAPE[kind] : void 0;
		if (!shape) {
			say(n, "rating is voltage, current or power.");
			continue;
		}
		const args = ws.slice(2);
		if (args.length !== shape.pins + 1 && args.length !== shape.pins + 2) {
			say(n, shape.like);
			continue;
		}
		const named = args.slice(0, shape.pins).map((t) => ({
			t,
			pin: pinOf(t)
		}));
		const missing = named.find((x) => x.pin === void 0);
		if (missing) {
			say(n, `rating: there is no pin ${missing.t}.`);
			continue;
		}
		const max = value(n, `rating ${kind}`, args[shape.pins], shape.unit);
		const tauTok = args[shape.pins + 1];
		const tau = tauTok === void 0 ? TAU_DEFAULT : value(n, `rating ${kind} time`, tauTok, "s");
		if (max === void 0 || tau === void 0) continue;
		const [a, b] = named.map((x) => x.pin);
		if (kind === "voltage") {
			if (firstVoltage && firstVoltage.tau !== tau) {
				say(n, `rating voltage takes the same time on every line; line ${firstVoltage.n} has ${showValue(firstVoltage.tau, "s", true)}.`);
				continue;
			}
			firstVoltage ??= {
				n,
				tau
			};
			const same = ratings.find((r) => r.quantity === "voltage");
			if (same) same.pairs.push(max === same.max ? {
				pos: a,
				neg: b
			} : {
				pos: a,
				neg: b,
				max
			});
			else ratings.push({
				quantity: "voltage",
				max,
				tau,
				pairs: [{
					pos: a,
					neg: b
				}]
			});
		} else if (kind === "current") {
			if (kept && pins.get(a)?.ports.length === 0) {
				say(n, `rating current ${named[0].t}: pin ${a} joins nothing in the model, so it has no current to rate.`);
				continue;
			}
			const before = firstCurrent.get(a);
			if (before !== void 0) {
				say(n, `pin ${a}'s current is rated twice (lines ${before} and ${n}).`);
				continue;
			}
			firstCurrent.set(a, n);
			ratings.push({
				quantity: "current",
				max,
				tau,
				pin: a
			});
		} else {
			if (firstPower !== void 0) {
				say(n, `power is rated twice (lines ${firstPower} and ${n}).`);
				continue;
			}
			firstPower = n;
			ratings.push({
				quantity: "power",
				max,
				tau,
				total: true
			});
		}
	}
	const expects = [];
	for (const { n, ws } of expectLines) {
		if (!((ws.length === 5 || ws.length === 7 && ws[5].toLowerCase() === "after") && ws[3].toLowerCase() === "to")) {
			say(n, "expect is written like expect DMM1 4.9V to 5.1V, with after and a time at the end if it needs one.");
			continue;
		}
		if (!check) {
			say(n, "expect needs a check circuit before it.");
			continue;
		}
		const dmm = ws[1].toUpperCase();
		const unit = dmmUnit(check.circuit, dmm);
		if (unit === null) {
			say(n, `expect: ${dmm} is not in the check circuit.`);
			continue;
		}
		const read = (tok) => {
			const r = readValue(tok, unit);
			if ("why" in r) {
				say(n, `expect "${tok}" ${r.why}`);
				return;
			}
			return r.value;
		};
		const lo = read(ws[2]);
		const hi = read(ws[4]);
		const after = ws.length === 7 ? value(n, "expect after", ws[6], "s") : AFTER_DEFAULT;
		if (lo === void 0 || hi === void 0 || after === void 0) continue;
		if (lo > hi) {
			say(n, "expect: the low end comes first, like 4.9V to 5.1V.");
			continue;
		}
		expects.push({
			dmm,
			lo,
			hi,
			after,
			line: n
		});
	}
	if (problems.length || !kept || !pkg || !category) {
		const order = (p) => p.line ?? Infinity;
		return { problems: problems.map((p, k) => ({
			p,
			k
		})).sort((a, b) => order(a.p) - order(b.p) || a.k - b.k).map(({ p }) => p) };
	}
	return { part: {
		id,
		name,
		category,
		package: pkg.pkg,
		...rest("by") ? { by: rest("by") } : {},
		source: sourceLine.ws.join(" "),
		...rest("license") ? { license: rest("license") } : {},
		copies,
		pins: ordered.map(({ pin, name: pn, ports }) => ({
			pin,
			name: pn,
			ports
		})),
		ratings,
		fail,
		...dialect ? { dialect } : {},
		...check ? { check: {
			circuit: check.circuit,
			expects
		} } : {},
		model: kept,
		text: raw.join("\n")
	} };
}
/** The part files in a text: each starts at its `vlab part` line, with the blank and comment lines just above it. */
function split(text) {
	const lines = normal$1(text).split("\n");
	const starts = lines.flatMap((l, i) => START.test(l) ? [i] : []);
	if (starts.length === 0) return [{
		raw: lines,
		first: 1
	}];
	const from = starts.map((s, k) => {
		let i = s;
		const floor = k === 0 ? 0 : starts[k - 1] + 1;
		while (i > floor && plain(lines[i - 1]) === "") i--;
		return k === 0 ? 0 : i;
	});
	return from.map((f, k) => ({
		raw: lines.slice(f, from[k + 1] ?? lines.length),
		first: f + 1
	}));
}
/** The first check block's lines, from its check line to its end check, as the reader takes them; null when none. */
function checkBlockAt(lines) {
	for (let i = 0; i < lines.length; i++) {
		const key = words(lines[i])[0]?.toLowerCase();
		if (key === "model") return null;
		if (key !== "check") continue;
		const end = lines.findIndex((l, j) => j > i && plain(l).toLowerCase().replace(/\s+/g, " ") === "end check");
		return end < 0 ? null : {
			start: i,
			end
		};
	}
	return null;
}
/**
* Where a part file's id line is, as the reader takes it: the first line starting with id before model, outside the
* check block (whose circuit may hold a part named id) and comments. -1 when there is none.
*/
function idLineAt(lines) {
	for (let i = 0; i < lines.length; i++) {
		const key = words(lines[i])[0]?.toLowerCase();
		if (key === "model") return -1;
		if (key === "check") {
			const block = checkBlockAt(lines.slice(i));
			if (!block) return -1;
			i += block.end;
			continue;
		}
		if (key === "id") return i;
	}
	return -1;
}
/**
* The part file's text under another id: its id line, and its check circuit's use of the part (the circuit names it
* by id), say `id`. Nothing else changes.
*/
function renamePart(text, id) {
	const lines = text.split("\n");
	const at = idLineAt(lines);
	if (at < 0) return text;
	const old = words(lines[at])[1];
	lines[at] = lines[at].replace(/^(\s*id\s+)\S+/i, `$1${id}`);
	const block = checkBlockAt(lines);
	if (block && old) {
		const used = new RegExp(`^(\\s*\\S+\\s+)${old.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=\\s|$)`);
		for (let j = block.start + 1; j < block.end; j++) if (words(lines[j])[1] === old) lines[j] = lines[j].replace(used, `$1${id}`);
	}
	return lines.join("\n");
}
/** Reads one part file: the part, or every problem with it. */
function readPartFile(text) {
	const parts = split(text);
	if (parts.length > 1) return { problems: [{
		line: parts[1].raw.findIndex((l) => START.test(l)) + parts[1].first,
		text: "This holds more than one part; a part file holds one. Read it as a parts file."
	}] };
	return readOne(parts[0].raw, parts[0].first);
}
/** A value as the site shows it, or in full when that would lose digits, so it reads back the same. */
function exact(x, unit) {
	const shown = showValue(x, unit, true);
	const back = readValue(shown, unit);
	return "value" in back && back.value === x ? shown : `${x}${unit}`;
}
/** An expect as its part file line says it: "expect DMM1 4.9V to 5.1V", with " after 1s" when not the default. */
function expectLine(circuit, e) {
	const unit = dmmUnit(circuit, e.dmm) ?? "";
	const after = e.after === AFTER_DEFAULT ? "" : ` after ${exact(e.after, "s")}`;
	return `expect ${e.dmm} ${exact(e.lo, unit)} to ${exact(e.hi, unit)}${after}`;
}
/** What an expect's meter read, in its dial's unit ("499.8mV"), or "over range". */
function readingText(circuit, e, reading) {
	return reading === null ? "over range" : showValue(reading, dmmUnit(circuit, e.dmm) ?? "", true);
}
/** An expect after its run, as the submit card and the checker show it: "expect DMM1 4.9V to 5.1V: read 4.97V, pass". */
function resultLine(circuit, r) {
	return `${expectLine(circuit, r.expect)}: read ${readingText(circuit, r.expect, r.reading)}, ${r.pass ? "pass" : "fail"}`;
}
/** A part as a part file, laid out the same way every time. */
function writePartFile(p) {
	const out = [VERSION$1];
	const head = (key, v) => {
		out.push(`${key.padEnd(9)} ${v}`);
	};
	head("id", p.id);
	head("name", p.name);
	head("category", p.category);
	const pk = p.package;
	head("package", pk.kind === "dip" || pk.kind === "sip" ? `${pk.kind} ${pk.pins}` : pk.kind);
	if (p.by) head("by", p.by);
	head("source", p.source);
	if (p.license) head("license", p.license);
	if (p.copies > 1) head("copies", String(p.copies));
	const wide = Math.max(4, ...p.pins.map((x) => x.name.length));
	for (const x of p.pins) {
		const ports = x.ports.map((q) => p.copies > 1 ? `${letter(q.copy)}.${q.port}` : q.port).join(" ");
		out.push(`pin ${x.pin.padEnd(2)} ${x.name.padEnd(wide)} ${ports}`.trimEnd());
	}
	const nameOf = (pin) => p.pins.find((x) => x.pin === pin)?.name ?? pin;
	const tau = (t) => t === TAU_DEFAULT ? "" : ` ${exact(t, "s")}`;
	for (const r of p.ratings) if (r.quantity === "voltage") for (const q of r.pairs ?? []) out.push(`rating voltage ${nameOf(q.pos)} ${nameOf(q.neg)} ${exact(q.max ?? r.max, "V")}${tau(r.tau)}`);
	else if (r.quantity === "current" && r.pin) out.push(`rating current ${nameOf(r.pin)} ${exact(r.max, "A")}${tau(r.tau)}`);
	else if (r.quantity === "power") out.push(`rating power ${exact(r.max, "W")}${tau(r.tau)}`);
	head("fail", p.fail);
	if (p.dialect) head("dialect", p.dialect);
	if (p.check) {
		out.push("check", ...p.check.circuit.split("\n").map((l) => l.trim() ? `  ${l}` : ""), "end check");
		for (const e of p.check.expects) out.push(expectLine(p.check.circuit, e));
	}
	out.push(`model ${p.modelName}`);
	return `${out.join("\n")}\n${p.modelText.replace(/\n*$/, "\n")}`;
}
// src/core/parts/custom/trial.ts
var TRIAL = {
	simS: .01,
	wallMs: 5e3,
	startMs: 6e4
};
var NO_START = "The trial simulator did not start within a minute.";
var SLOW$1 = "The model took too long: over 5 seconds for 10 ms of circuit time, so it would make the bench crawl.";
var NAN = "The model gave a value that is not a number.";
var DIALECT_HINT = " This looks like a PSpice or LTspice model. Try Dialect: PSpice.";
/** The part on its own as T1, each pin on its own node with 100k to earth, as a load message. */
function trialLoad(def) {
	const nodes = Object.fromEntries(def.pins.map((p) => [p, `p${p.toLowerCase()}`]));
	return {
		type: "load",
		netlist: [
			"virtual lab part trial",
			...def.spice({
				ref: "T1",
				nodes,
				v: {},
				ctl: (c) => c
			}),
			...def.pins.map((p) => `r_t1_p${p.toLowerCase()} ${nodes[p]} 0 100k`),
			...def.pins.map((p) => `r_e_${nodes[p]} ${nodes[p]} 0 1e12`),
			".options reltol=1e-4",
			".tran 100u 1e9 0 1m uic",
			".end"
		].join("\n"),
		probes: def.pins.map((p) => `v(${nodes[p]})`),
		controls: {},
		...def.custom?.dialect ? { dialect: DIALECT } : {}
	};
}
/**
* Runs the trial over `t` (a simulator of its own), which it closes either way. `ready` resolves when that simulator's
* engine is up; `now` is the wall clock in ms.
*/
async function runTrial(t, ready, def, now) {
	let finish = () => {};
	const result = new Promise((resolve) => {
		finish = resolve;
	});
	const timers = [];
	let started = false;
	let t0 = 0;
	t.onMessage((m) => {
		if (m.type === "error") {
			if (m.message.startsWith("The simulator could not start")) {
				finish({
					ok: false,
					why: NO_START
				});
				return;
			}
			const first = m.message.split("\n")[0].trim();
			const hint = !def.custom?.dialect && /no such function|unknown function/i.test(m.message) ? DIALECT_HINT : "";
			finish({
				ok: false,
				why: `The model did not run: ngspice says '${first}'.${hint}`
			});
		} else if (m.type === "sample") {
			if (Object.values(m.last).some((v) => !Number.isFinite(v))) finish({
				ok: false,
				why: NAN
			});
			else if (m.t >= TRIAL.simS) finish({ ok: true });
			else if (started && now() - t0 >= TRIAL.wallMs) finish({
				ok: false,
				why: SLOW$1
			});
		}
	});
	timers.push(setTimeout(() => {
		if (!started) finish({
			ok: false,
			why: NO_START
		});
	}, TRIAL.startMs));
	ready.then(() => {
		started = true;
		t0 = now();
		timers.push(setTimeout(() => finish({
			ok: false,
			why: SLOW$1
		}), TRIAL.wallMs));
		t.send(trialLoad(def));
	});
	try {
		return await result;
	} finally {
		for (const x of timers) clearTimeout(x);
		t.close();
	}
}
// src/core/parts/registry.ts
var listeners = /* @__PURE__ */ new Set();
var changed = () => {
	for (const cb of [...listeners]) cb();
};
var held = (id) => Object.hasOwn(LIBRARY, id) ? LIBRARY[id] : void 0;
/**
* The part as the writer lays it out, with no id: the same part read from its own file, out of a parts file, or with
* other spacing and comments, gives the same text, and a renamed copy gives its original's.
*/
function canonical(p) {
	const { text: _text, model, ...rest } = p;
	return writePartFile({
		...rest,
		id: "",
		modelName: model.name,
		modelText: model.text
	});
}
/** Each registered custom part's canonical text, by id. */
var canon = /* @__PURE__ */ new Map();
var same = (id, p) => canon.get(id) === canonical(p);
/** Whether `id` holds this part, written however it was written (spacing, comments, which file it came from). */
var samePart = (id, p) => same(id, p);
/** A part file's text with its id line, and its check circuit's use of the part, saying `id`. */
var withIdLine = (text, id) => renamePart(text, id);
/** The part under another id, its text's id line changed to match. */
var renamed = (p, id) => ({
	...p,
	id,
	text: withIdLine(p.text, id)
});
/** A part file's id is at most 40 characters. */
var ID_MAX = 40;
/** Copy k of `id` (k from 2): `<id>-<k>`, the id cut short where it would pass 40 characters, so it still reads. */
var copyId = (id, k) => `${id.slice(0, ID_MAX - String(k).length - 1).replace(/-+$/, "")}-${k}`;
function put(p, tier) {
	const now = held(p.id)?.custom;
	if (now && now.tier === tier && now.text === p.text) return;
	LIBRARY[p.id] = customDef(p, tier);
	canon.set(p.id, canonical(p));
	changed();
}
/**
* Registers a custom part and returns the id it is under. An added or catalog part throws on a built-in id, or on an
* id another tier holds with other text. A bench's part keeps its id when that is free or holds the same part;
* otherwise it takes the first of `<id>-2`, `<id>-3`, … that is free or holds the same part.
*/
function registerPart(p, tier) {
	if (tier !== "bench") {
		if (BUILT_IN.has(p.id)) throw new Error(`${p.id} is a built-in part's id`);
		const now = held(p.id)?.custom;
		if (now && now.tier !== tier && !same(p.id, p)) throw new Error(`${p.id} is taken by another part`);
		if (now?.tier === "catalog" && tier === "added") return p.id;
		put(p, tier);
		return p.id;
	}
	for (let k = 1;; k++) {
		const id = k === 1 ? p.id : copyId(p.id, k);
		const now = held(id);
		if (!now) {
			put(renamed(p, id), "bench");
			return id;
		}
		if (now.custom && same(id, p)) return id;
	}
}
function unregisterPart(id) {
	if (BUILT_IN.has(id)) throw new Error(`${id} is a built-in part's id`);
	if (!held(id)) return;
	delete LIBRARY[id];
	canon.delete(id);
	changed();
}
// src/core/rng.ts
/** mulberry32. */
function seeded(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 >>> 0;
		let t = a;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
/** Standard normal (mean 0, std 1) by Box-Muller. */
function normal(rng) {
	const u1 = 1 - rng();
	const u2 = rng();
	return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
// src/core/worker-transport.ts
var WorkerTransport = class {
	#worker;
	#listeners = [];
	#queue = [];
	#closeCbs = [];
	#startCbs = [];
	#start = null;
	#state = "open";
	#stalled = false;
	constructor(w) {
		this.#worker = w;
		w.addEventListener("message", (e) => {
			if (this.#state !== "open") return;
			const m = e.data;
			if (m.type === "starting" || m.type === "ready") {
				this.#start = m;
				for (const cb of this.#startCbs) cb(m);
				return;
			}
			if (this.#listeners.length === 0) this.#queue.push(m);
			else for (const cb of this.#listeners) cb(m);
		});
		w.addEventListener("error", () => {
			if (this.#state !== "open") return;
			this.#state = "failed";
			w.terminate();
			for (const cb of this.#closeCbs.splice(0)) cb();
		});
	}
	send(m) {
		if (this.#state === "open") this.#worker.postMessage(JSON.stringify(m));
	}
	onMessage(cb) {
		this.#listeners.push(cb);
		for (const m of this.#queue.splice(0)) cb(m);
	}
	/** The engine's start: `cb` gets the latest start-up message at once, if there was one, then each new one. */
	onStart(cb) {
		this.#startCbs.push(cb);
		if (this.#start) cb(this.#start);
	}
	/** Calls `cb` once if the worker fails; at once if it already has. Closing on purpose is not reported. */
	onClose(cb) {
		if (this.#state === "failed") cb();
		else this.#closeCbs.push(cb);
	}
	/** True once the watchdog ended the link (fail). */
	get stalled() {
		return this.#stalled;
	}
	/** The watchdog's end: terminates the worker and reports the link closed, as a crash does, but marked stalled. */
	fail() {
		if (this.#state !== "open") return;
		this.#state = "failed";
		this.#stalled = true;
		this.#worker.terminate();
		for (const cb of this.#closeCbs.splice(0)) cb();
	}
	/** Terminates the worker. */
	close() {
		if (this.#state !== "open") return;
		this.#state = "closed";
		this.#worker.terminate();
	}
};
// src/engine/wasm/ngspice-wasm.ts
/** A build from the factory and the compiled ngspice.wasm: every instance reuses the compiled module. */
function wasmBuild(factory, wasm, codeModels) {
	return {
		createModule: (io) => new Promise((resolve, reject) => {
			factory({
				...io,
				instantiateWasm(imports, done) {
					WebAssembly.instantiate(wasm, imports).then((instance) => done(instance, wasm), reject);
					return {};
				}
			}).then(resolve, reject);
		}),
		codeModels
	};
}
var VI_NAME = 0;
var VI_REALDATA = 12;
var VI_LENGTH = 20;
/**
* Opens a fresh module instance each time (ngspice keeps static state, so a new instance is the only full reset).
* `heapBytes` is the live instance's heap size, 0 when none is open.
*/
function wasmHost(build) {
	let live = null;
	return {
		codeModels: build.codeModels.map((c) => "/cm/" + c.name),
		heapBytes: () => live?.HEAPU8.length ?? 0,
		async open(out) {
			const M = await build.createModule({
				print: (s) => console.log(s),
				printErr: (s) => console.error(s)
			});
			if (build.codeModels.length) M.FS.mkdir("/cm");
			for (const c of build.codeModels) M.FS.writeFile("/cm/" + c.name, c.bytes);
			const onChar = M.addFunction((text) => {
				out.line(M.UTF8ToString(text));
				return 0;
			}, "iiii");
			const onExit = M.addFunction((status) => {
				out.exit(status);
				return 0;
			}, "iiiiii");
			const rc = M._ngSpice_Init(onChar, 0, onExit, 0, 0, 0, 0);
			if (rc !== 0) throw new Error(`ngSpice_Init returned ${rc}`);
			live = M;
			const withString = (text, call) => {
				const ptr = M.stringToNewUTF8(text);
				const result = call(ptr);
				M._free(ptr);
				return result;
			};
			return {
				command: (cmd) => withString(cmd, (ptr) => M._ngSpice_Command(ptr)),
				circ(lines) {
					const ptrs = lines.map((line) => M.stringToNewUTF8(line));
					const array = M._malloc(4 * (ptrs.length + 1));
					const view = new DataView(M.HEAPU8.buffer);
					ptrs.forEach((ptr, i) => view.setUint32(array + 4 * i, ptr, true));
					view.setUint32(array + 4 * ptrs.length, 0, true);
					const result = M._ngSpice_Circ(array);
					for (const ptr of ptrs) M._free(ptr);
					M._free(array);
					return result;
				},
				vectorInfo(name) {
					const info = withString(name, (ptr) => M._ngGet_Vec_Info(ptr));
					if (!info) return null;
					const view = new DataView(M.HEAPU8.buffer);
					const realData = view.getUint32(info + VI_REALDATA, true);
					return {
						name: M.UTF8ToString(view.getUint32(info + VI_NAME, true)),
						realData: realData === 0 ? null : realData,
						length: view.getInt32(info + VI_LENGTH, true)
					};
				},
				curPlot: () => M.UTF8ToString(M._ngSpice_CurPlot()),
				vectorCount(plot) {
					const names = withString(plot, (ptr) => M._ngSpice_AllVecs(ptr));
					if (!names) return 0;
					const view = new DataView(M.HEAPU8.buffer);
					let n = 0;
					while (view.getUint32(names + 4 * n, true) !== 0) n++;
					return n;
				},
				readDoubles(data, start, count) {
					if (count <= 0) return /* @__PURE__ */ new Float64Array(0);
					const first = Number(data) / Float64Array.BYTES_PER_ELEMENT + start;
					if (!Number.isInteger(first)) throw new Error(`vector data at ${data} is not 8-byte aligned`);
					return M.HEAPF64.slice(first, first + count);
				},
				close() {
					if (live === M) live = null;
				}
			};
		}
	};
}
// src/server/wasm-node.ts
var BUILD = new URL("../engine/wasm/build/", import.meta.url);
var CODE_MODELS = ["spice2poly.cm", "digital.cm"];
[...CODE_MODELS];
/** Loads the build from `dir` (a folder URL ending in /): src/engine/wasm/build/ unless given. */
async function loadWasmBuildNode(dir = BUILD) {
	const { default: factory } = await import(
		/* @vite-ignore */
		new URL("ngspice.mjs", dir).href
);
	const wasm = await WebAssembly.compile(await readFile(new URL("ngspice.wasm", dir)));
	const present = CODE_MODELS.filter((name) => existsSync(new URL(name, dir)));
	return wasmBuild(factory, wasm, await Promise.all(present.map(async (name) => ({
		name,
		bytes: new Uint8Array(await readFile(new URL(name, dir)))
	}))));
}
// src/engine/local-engine.ts
/** An EngineLink that calls the Driver directly. Killing it drops the Driver and its ngspice instance. */
var LocalLink = class {
	#driver;
	#closed = null;
	#closeCallbacks = [];
	constructor(host) {
		this.#driver = new Driver(host);
	}
	async call(op) {
		if (this.#closed || !this.#driver) throw this.#closed;
		const sample = await this.#driver.handle(op);
		if (this.#closed) throw this.#closed;
		return sample;
	}
	async kill() {
		if (this.#closed) return;
		const reason = "ngspice engine killed";
		this.#closed = /* @__PURE__ */ new Error(reason);
		this.#driver = null;
		for (const cb of this.#closeCallbacks) cb(reason);
	}
	onClose(cb) {
		this.#closeCallbacks.push(cb);
	}
};
/** A SerialEngine over a Driver in this thread. Resolves once ngspice is open (`init`). */
async function createLocalEngine(host) {
	const engine = new SerialEngine(new LocalLink(host));
	try {
		await engine.init();
	} catch (err) {
		await engine.stop();
		throw err;
	}
	return engine;
}
// src/engine/client-msg.ts
function parseClientMsg(text) {
	let m;
	try {
		m = JSON.parse(text);
	} catch {
		return;
	}
	if (typeof m !== "object" || m === null) return void 0;
	const o = m;
	const traceOf = (t) => {
		if (t === null) return null;
		if (typeof t !== "object" || Array.isArray(t)) return void 0;
		const { probes, step, keep } = t;
		if (keep !== void 0 && !(typeof keep === "number" && Number.isInteger(keep) && keep > 0)) return void 0;
		return Array.isArray(probes) && probes.every((p) => typeof p === "string") && typeof step === "number" && Number.isFinite(step) && step > 0 ? {
			probes,
			step,
			...keep !== void 0 ? { keep } : {}
		} : void 0;
	};
	const isSeq = (n) => typeof n === "number" && Number.isInteger(n) && n >= 0;
	const isNums = (r) => typeof r === "object" && r !== null && !Array.isArray(r) && Object.values(r).every((x) => typeof x === "number" && Number.isFinite(x));
	switch (o.type) {
		case "pause":
		case "resume": return { type: o.type };
		case "control": return typeof o.name === "string" && typeof o.value === "number" && Number.isFinite(o.value) ? {
			type: "control",
			name: o.name,
			value: o.value,
			...isSeq(o.seq) ? { seq: o.seq } : {}
		} : void 0;
		case "trace": {
			const trace = traceOf(o.trace);
			return trace === void 0 ? void 0 : {
				type: "trace",
				trace
			};
		}
		case "load": {
			const trace = o.trace === void 0 ? void 0 : traceOf(o.trace);
			if (o.trace !== void 0 && trace === void 0) return void 0;
			if (o.dialect !== void 0 && !isDialect(o.dialect)) return void 0;
			return typeof o.netlist === "string" && Array.isArray(o.probes) && o.probes.every((p) => typeof p === "string") && isNums(o.controls) ? {
				type: "load",
				netlist: o.netlist,
				probes: o.probes,
				controls: o.controls,
				...trace !== void 0 ? { trace } : {},
				...isSeq(o.seq) ? { seq: o.seq } : {},
				...isDialect(o.dialect) ? { dialect: o.dialect } : {}
			} : void 0;
		}
		default: return;
	}
}
// src/core/instruments/dmm.ts
var DCA_RANGES = [
	2e-4,
	.002,
	.02,
	.2
];
var OHM_RANGES = [
	200,
	2e3,
	2e4,
	2e5,
	2e6,
	2e7
];
/** mA-COM series resistance per DC current range (ohms). */
var BURDEN = {
	2e-4: 1045,
	.002: 117.8,
	.02: 11.65,
	.2: 1.93
};
/** The mA input fuse (read by the damage model). */
var FUSE_RATING = {
	quantity: "current",
	max: .25,
	tau: .05
};
var VOLT_INPUT_OHMS = 1e7;
/** The probe for the voltage from VOhm to COM, as the worker reports it (earth is '0'). */
function acvProbe(vohmNet, comNet) {
	const p = (net) => net === "0" ? "0" : `v(${net})`;
	return pairProbe(p(vohmNet), p(comNet));
}
var DIODE_TEST_AMPS = .001;
/** Ohms and diode test current is limited so the open-circuit voltage is 3 V; tanh knee width. */
var COMPLIANCE_V = 3;
var COMPLIANCE_KNEE_V = .1;
/** Full-scale voltage across the unknown on every ohms range. */
var OHM_FULL_SCALE_V = .2;
/** The range a meter starts on: the one given, or the highest when 'auto'; a number not on the list uses the next one up. */
function startRange(ranges, range) {
	if (range === "auto") return ranges[ranges.length - 1];
	return ranges.find((r) => r >= range) ?? ranges[ranges.length - 1];
}
function dmmLines(d, node) {
	const id = d.id.toLowerCase();
	const com = node(`${d.id}/COM`);
	const vohm = node(`${d.id}/VOhm`);
	const lines = [];
	const controls = {};
	const probes = [];
	const control = (name, value) => {
		lines.push(`vc_${id}_${name} ctl_${id}_${name} 0 dc ${value}`);
		controls[`vc_${id}_${name}`] = value;
	};
	if (d.mode === "DCV" || d.mode === "ACV") lines.push(`r_${id}_in ${vohm} ${com} ${VOLT_INPUT_OHMS}`);
	if (d.mode === "ACV") probes.push(acvProbe(vohm, com));
	if (d.mode === "OHM" || d.mode === "DIODE") {
		control("itest", d.mode === "DIODE" ? DIODE_TEST_AMPS : OHM_FULL_SCALE_V / startRange(OHM_RANGES, d.range));
		lines.push(`b_${id}_test ${com} ${vohm} I = 'V(ctl_${id}_itest)*tanh((${COMPLIANCE_V} - V(${vohm},${com}))/${COMPLIANCE_KNEE_V})'`);
	}
	if (!d.fuseBlown) {
		const ma = node(`${d.id}/mA`);
		control("burden", BURDEN[startRange(DCA_RANGES, d.mode === "DCA" || d.mode === "ACA" ? d.range : "auto")]);
		lines.push(`vs_${id}_a ${ma} ${id}_shunt 0`, `r_${id}_burden ${id}_shunt ${com} r='V(ctl_${id}_burden)'`);
		probes.push(`i(vs_${id}_a)`);
	}
	return {
		lines,
		controls,
		probes
	};
}
// src/core/tolerance.ts
/**
* Normal draw with sigma = tol/3, clipped at +/-tol, for every param that has a tolerance; other params keep
* their value (nominal when absent). A part with a `tol` param (the resistor) takes its tolerance from that setting.
*/
function drawActual(def, params, rng) {
	const setting = def.params.some((d) => d.name === "tol") ? params.tol : void 0;
	const out = {};
	for (const d of def.params) {
		const value = params[d.name] ?? d.nominal;
		const tol = d.tol === void 0 ? void 0 : setting ?? d.tol;
		if (tol === void 0) {
			out[d.name] = value;
			continue;
		}
		const dev = Math.max(-tol, Math.min(tol, normal(rng) * tol / 3));
		out[d.name] = value * (1 + dev);
	}
	return out;
}
/** Values the netlist uses: ideal mode takes the set values, real mode the drawn ones. Gaps fall back to nominal. */
function effectiveValues(p, def, ideal) {
	const out = {};
	for (const d of def.params) out[d.name] = ideal ? p.params[d.name] ?? d.nominal : p.actual[d.name] ?? p.params[d.name] ?? d.nominal;
	for (const c of def.controls) out[c.name] = p.params[c.name] ?? c.initial;
	return out;
}
// src/core/damage.ts
var BURN_HEAT = 1.5;
/** Same floor as the pot's behavioral resistors in the netlist. */
var POT_MIN_OHMS = .5;
var key = (id, r) => r.pin === void 0 ? `${id}:${r.quantity}` : `${id}:${r.quantity}@${r.pin}`;
var fuseKey = (dmmId) => `${dmmId}/fuse:current`;
/** "R1:power" -> "R1"; "DMM1/fuse:current" -> "DMM1/fuse". */
var owner = (k) => k.slice(0, k.lastIndexOf(":"));
/** Time constants for every key stresses() can produce, for the caller of stepDamage. */
function taus(b) {
	const out = {};
	for (const p of b.parts) {
		if (p.damaged) continue;
		for (const r of LIBRARY[p.partId]?.ratings ?? []) out[key(p.id, r)] = r.tau;
	}
	for (const i of b.instruments) if (i.kind === "dmm" && !i.fuseBlown) out[fuseKey(i.id)] = FUSE_RATING.tau;
	return out;
}
/** The part's sense-source probes: i(vs_<id>) or one per half/die, i(vs_<id>_<x>). */
function senseProbes(id, probes) {
	const base = `i(vs_${id.toLowerCase()}`;
	return probes.filter((p) => p === `${base})` || p.startsWith(`${base}_`) && p.length === base.length + 3);
}
/** The anode and cathode pin of each LED die of a part. */
var diceOf = (def) => def.dice ?? [[def.pins[0], def.pins[1]]];
/** The pin pairs `stresses` reads as pair probes, each as [pos, neg] for the probe pos - neg. */
function stressPairs(def) {
	const out = [];
	for (const r of def.ratings) {
		if (r.quantity === "reverseVoltage") for (const [a, k] of diceOf(def)) out.push([k, a]);
		if (r.quantity === "voltage") {
			if (r.pairs) for (const q of r.pairs) out.push([q.pos, q.neg]);
			else out.push([def.pins[0], def.pins[1]]);
		}
	}
	return out;
}
/**
* Stress ratios from one sample. Voltage ratings use the peak (`hi`, or the larger of |lo| and |hi| for a part with
* no polarity), current and power ratings the RMS (the root of `ms`), so an AC signal that averages to nothing still
* counts. Where a sample lacks `ms`, `lo` or `hi` for a probe (a DC-only sample) the chunk mean stands in for it.
*/
function stresses(b, nl, s) {
	const out = {};
	const volt = (term) => {
		const net = nl.nets.netOf(term);
		return net === "0" ? 0 : s.mean[`v(${net})`] ?? 0;
	};
	/** RMS of a current probe, or its |mean| without ms; undefined when the probe is not in the sample. */
	const rms = (probe) => {
		const m = s.ms?.[probe];
		if (m !== void 0) return Math.sqrt(Math.max(0, m));
		const x = s.mean[probe];
		return x === void 0 ? void 0 : Math.abs(x);
	};
	const member = (term) => {
		const net = nl.nets.netOf(term);
		return net === "0" ? "0" : `v(${net})`;
	};
	for (const p of b.parts) {
		if (p.damaged) continue;
		const def = LIBRARY[p.partId];
		if (!def || def.ratings.length === 0) continue;
		const values = effectiveValues(p, def, b.ideal);
		const v = (pin) => volt(`${p.id}#${pin}`);
		/** Smallest and largest of pos - neg over the chunk; the difference of the means when the pair is not in the sample. */
		const swing = (pos, neg) => {
			const probe = pairProbe(member(`${p.id}#${pos}`), member(`${p.id}#${neg}`));
			const lo = s.lo?.[probe], hi = s.hi?.[probe];
			if (lo !== void 0 && hi !== void 0) return {
				lo,
				hi
			};
			const d = v(pos) - v(neg);
			return {
				lo: d,
				hi: d
			};
		};
		const sense = senseProbes(p.id, nl.probes);
		const polarized = def.ratings.some((r) => r.quantity === "reverseVoltage");
		for (const r of def.ratings) {
			const max = ratingMax(r, values);
			let q;
			switch (r.quantity) {
				case "power":
					if (r.total) {
						const w = s.mean[`v(pw_${p.id.toLowerCase()})`];
						if (w !== void 0) q = Math.max(0, w);
					} else if (def.id === "resistor") {
						const i = rms(sense[0]);
						if (i !== void 0) q = i * i * values.R;
					} else if (def.pins.includes("w")) {
						const rt = values.Rt, pos = values.position;
						const half = {
							a: Math.max(rt * (1 - pos), POT_MIN_OHMS),
							b: Math.max(rt * pos, POT_MIN_OHMS)
						};
						const ps = ["a", "b"].flatMap((h) => {
							const i = rms(`i(vs_${p.id.toLowerCase()}_${h})`);
							return i === void 0 ? [] : [i * i * half[h]];
						});
						if (ps.length > 0) q = Math.max(...ps);
					}
					break;
				case "current": {
					if (r.pin !== void 0) {
						q = rms(`i(vs_${p.id.toLowerCase()}_p${r.pin})`);
						break;
					}
					const is = sense.flatMap((n) => rms(n) ?? []);
					if (is.length > 0) q = Math.max(...is);
					break;
				}
				case "reverseVoltage":
					q = Math.max(0, ...diceOf(def).map(([a, k]) => swing(k, a).hi));
					break;
				case "voltage": {
					if (r.pairs) {
						out[key(p.id, r)] = Math.max(...r.pairs.map((pr) => Math.max(0, swing(pr.pos, pr.neg).hi) / (pr.max ?? max)));
						continue;
					}
					const w = swing(def.pins[0], def.pins[1]);
					q = polarized ? Math.max(0, w.hi) : Math.max(Math.abs(w.lo), Math.abs(w.hi));
					break;
				}
			}
			if (q !== void 0) out[key(p.id, r)] = q / max;
		}
	}
	for (const i of b.instruments) {
		if (i.kind !== "dmm" || i.fuseBlown) continue;
		const a = rms(`i(vs_${i.id.toLowerCase()}_a)`);
		if (a !== void 0) out[fuseKey(i.id)] = a / FUSE_RATING.max;
	}
	return out;
}
/**
* Advances every heat by dt with the exact first-order solution h' = s + (h - s) exp(-dt/tau), so the burn time
* does not depend on the step. Keys with no stress this step cool toward 0; keys past the burn heat stay burnt
* (and are reported again each call) because the caller applies the burn and the part then stops being stressed.
*/
function stepDamage(st, stress, tau, dt) {
	const heat = {};
	const warning = /* @__PURE__ */ new Set();
	const burnt = /* @__PURE__ */ new Set();
	for (const k of /* @__PURE__ */ new Set([...Object.keys(st.heat), ...Object.keys(stress)])) {
		const h0 = st.heat[k] ?? 0;
		let h;
		if (h0 > BURN_HEAT) h = h0;
		else if (tau[k] === void 0) continue;
		else {
			const s = stress[k] ?? 0;
			h = s + (h0 - s) * Math.exp(-dt / tau[k]);
		}
		heat[k] = h;
		if (h > BURN_HEAT) burnt.add(owner(k));
		else if ((stress[k] ?? 0) > 1) warning.add(owner(k));
	}
	for (const id of burnt) warning.delete(id);
	return {
		state: { heat },
		warning: [...warning],
		burnt: [...burnt]
	};
}
// src/core/boards.ts
var COLS = "abcdefghij";
var POSTS = [
	"+",
	"COM",
	"-",
	"5V"
];
function presetGeometry(p) {
	switch (p) {
		case "full830": return {
			preset: p,
			rows: 63,
			railsPerSide: 2,
			splitRails: false
		};
		case "half400": return {
			preset: p,
			rows: 30,
			railsPerSide: 2,
			splitRails: false
		};
		case "pbb509": return {
			preset: p,
			rows: 34,
			railsPerSide: 2,
			splitRails: false
		};
	}
}
/** Throws if a geometry has no layout: rows must be a whole number 5-200, rails per side 0, 1 or 2. */
function validate$1(g) {
	if (!Number.isInteger(g.rows) || g.rows < 5 || g.rows > 200) throw new Error(`board rows must be an integer 5-200, got ${g.rows}`);
	if (g.railsPerSide !== 0 && g.railsPerSide !== 1 && g.railsPerSide !== 2) throw new Error(`railsPerSide must be 0, 1 or 2, got ${g.railsPerSide}`);
}
function rails(g) {
	const n = g.railsPerSide;
	const out = [];
	if (n >= 1) out.push({
		name: "L1",
		x: -(n + 1)
	});
	if (n === 2) out.push({
		name: "L2",
		x: -2
	});
	if (n === 2) out.push({
		name: "R2",
		x: 12
	});
	if (n >= 1) out.push({
		name: "R1",
		x: n === 2 ? 13 : 12
	});
	return out;
}
function railGroups(g) {
	if (g.preset === "pbb509") return [Array.from({ length: g.rows }, (_, i) => i + 1)];
	const first = g.preset === "half400" ? 2 : 3;
	const groups = [];
	for (let gi = 0; first + gi * 6 + 4 <= g.rows; gi++) groups.push(Array.from({ length: 5 }, (_, k) => first + gi * 6 + k));
	return groups;
}
function isTop(g, row) {
	if (g.preset === "pbb509") return row <= g.rows / 2;
	const groups = railGroups(g);
	return groups.findIndex((grp) => grp.includes(row)) < Math.floor(groups.length / 2);
}
function railStrip(board, name, g, row) {
	return g.splitRails ? `${board}/${name}:${isTop(g, row) ? "top" : "bot"}` : `${board}/${name}`;
}
function holes(boardId, g) {
	validate$1(g);
	const out = [];
	for (let row = 1; row <= g.rows; row++) for (let c = 0; c < 10; c++) {
		const left = c < 5;
		out.push({
			id: `${boardId}/${row}${COLS[c]}`,
			x: left ? c : c + 1,
			y: row - 1,
			strip: `${boardId}/s${row}${left ? "L" : "R"}`
		});
	}
	const rows = railGroups(g).flat();
	for (const r of rails(g)) for (const row of rows) out.push({
		id: `${boardId}/${r.name}.${row}`,
		x: r.x,
		y: row - 1,
		strip: railStrip(boardId, r.name, g, row)
	});
	return out;
}
function boardTerminals(boardId, g) {
	return g.preset === "pbb509" ? POSTS.map((p) => `${boardId}/post:${p}`) : [];
}
// src/core/instruments/phantom-fills.ts
var FILLS = [
	"air",
	"water",
	.5,
	1,
	2,
	4,
	8
];
var FILL_OHMS = [
	[
		472.264,
		1793.08,
		2846.56,
		3330.93,
		2929.8,
		1124.21,
		433.975,
		472.508,
		1449.39,
		2662.18,
		4524.45,
		2663.56,
		1449,
		434.082,
		1123.73,
		2932.47,
		3331.48,
		2845.02,
		432.093,
		1570.97,
		2668.64,
		3008.65,
		502.023,
		1803.14,
		2666.89,
		501.519,
		1568.65,
		432.092
	],
	[
		472.785,
		1798.96,
		2856.85,
		3260.88,
		2723.63,
		1140.55,
		435.673,
		473.032,
		1456.67,
		2677.05,
		4197.39,
		2677.98,
		1456.22,
		435.79,
		1140.16,
		2725.52,
		3260.39,
		2855.14,
		437.583,
		1477.78,
		2546.27,
		2995.71,
		492.08,
		1629.79,
		2545.38,
		491.75,
		1476.01,
		437.567
	],
	[
		473.156,
		1803.18,
		2864.32,
		3213.44,
		2593.78,
		1152.43,
		436.883,
		473.406,
		1461.89,
		2687.76,
		3991.9,
		2688.49,
		1461.38,
		437.012,
		1152.09,
		2594.97,
		3212.51,
		2862.5,
		441.546,
		1417.85,
		2466.92,
		2986.91,
		485.31,
		1526.8,
		2466.37,
		485.065,
		1416.53,
		441.523
	],
	[
		473.744,
		1809.95,
		2876.57,
		3142.39,
		2410.66,
		1171.76,
		438.813,
		473.999,
		1470.25,
		2705.2,
		3702.89,
		2705.7,
		1469.67,
		438.959,
		1171.47,
		2410.79,
		3141.14,
		2874.6,
		447.949,
		1331.66,
		2352.74,
		2973.97,
		474.881,
		1389.71,
		2352.44,
		474.766,
		1331.05,
		447.91
	],
	[
		474.49,
		1818.69,
		2892.94,
		3060.35,
		2211.73,
		1196.99,
		441.265,
		474.749,
		1480.96,
		2728.14,
		3390.41,
		2728.56,
		1480.31,
		441.425,
		1196.75,
		2211.06,
		3059.24,
		2890.9,
		456.224,
		1235.92,
		2227.04,
		2959.94,
		462.086,
		1251.72,
		2226.67,
		462.104,
		1235.89,
		456.162
	],
	[
		475.264,
		1827.96,
		2911.26,
		2985.01,
		2035.79,
		1224.03,
		443.814,
		475.521,
		1492.14,
		2753.18,
		3115.78,
		2753.84,
		1491.53,
		443.968,
		1223.74,
		2035.27,
		2984.61,
		2909.32,
		464.965,
		1149.56,
		2116.47,
		2949.01,
		449.153,
		1139.63,
		2115.69,
		449.167,
		1149.51,
		464.897
	],
	[
		475.918,
		1836.02,
		2928.12,
		2929.41,
		1905.91,
		1247.59,
		445.969,
		476.169,
		1501.65,
		2775.56,
		2914.45,
		2776.85,
		1501.17,
		446.092,
		1247.09,
		1906.45,
		2930.02,
		2926.43,
		472.44,
		1084.97,
		2037.1,
		2943.34,
		438.393,
		1063.48,
		2035.74,
		438.172,
		1084.22,
		472.419
	],
	[
		469.872,
		1621.13,
		2646.93,
		3207.2,
		2931.58,
		1140.05,
		439.483,
		470.015,
		1391.16,
		2522.8,
		4278.9,
		2524.72,
		1391.29,
		439.625,
		1139.7,
		2934.62,
		3208.61,
		2646.42,
		434.236,
		1578.54,
		2658.14,
		2941.34,
		502.613,
		1805.85,
		2656.3,
		502.108,
		1576.18,
		434.224
	],
	[
		470.419,
		1626.32,
		2657.07,
		3146.35,
		2725.12,
		1156.22,
		441.176,
		470.565,
		1398.22,
		2536.81,
		3968.71,
		2538.29,
		1398.3,
		441.328,
		1155.98,
		2727.39,
		3146.75,
		2656.42,
		439.715,
		1484.98,
		2538.06,
		2929.74,
		492.691,
		1632.45,
		2537.08,
		492.359,
		1483.16,
		439.688
	],
	[
		470.808,
		1630.03,
		2664.42,
		3104.99,
		2595.1,
		1167.98,
		442.383,
		470.957,
		1403.29,
		2546.92,
		3773.86,
		2548.19,
		1403.32,
		442.545,
		1167.78,
		2596.67,
		3104.97,
		2663.66,
		443.67,
		1424.8,
		2460.09,
		2921.86,
		485.933,
		1529.4,
		2459.45,
		485.687,
		1423.43,
		443.635
	],
	[
		471.426,
		1635.99,
		2676.43,
		3042.88,
		2411.71,
		1187.1,
		444.307,
		471.579,
		1411.42,
		2563.36,
		3499.9,
		2564.41,
		1411.36,
		444.487,
		1186.96,
		2412.24,
		3042.52,
		2675.53,
		450.058,
		1338.24,
		2347.76,
		2910.29,
		475.522,
		1392.19,
		2347.38,
		475.406,
		1337.58,
		450.008
	],
	[
		472.209,
		1643.66,
		2692.37,
		2970.92,
		2212.51,
		1212.05,
		446.753,
		472.366,
		1421.81,
		2585.01,
		3203.79,
		2585.95,
		1421.7,
		446.947,
		1211.96,
		2212.24,
		2970.64,
		2691.41,
		458.315,
		1242.05,
		2223.92,
		2897.84,
		462.746,
		1254.04,
		2223.47,
		462.762,
		1241.99,
		458.242
	],
	[
		473.022,
		1651.78,
		2710.02,
		2904.68,
		2036.35,
		1238.78,
		449.297,
		473.178,
		1432.68,
		2608.64,
		2943.64,
		2609.8,
		1432.61,
		449.484,
		1238.65,
		2036.2,
		2905.03,
		2709.16,
		467.036,
		1155.28,
		2114.82,
		2888.31,
		449.827,
		1141.78,
		2113.97,
		449.839,
		1155.2,
		466.957
	],
	[
		473.71,
		1658.81,
		2726.09,
		2855.77,
		1906.33,
		1262.09,
		451.448,
		473.858,
		1441.92,
		2629.77,
		2752.99,
		2631.51,
		1441.99,
		451.604,
		1261.74,
		1907.17,
		2857.04,
		2725.46,
		474.494,
		1090.37,
		2036.42,
		2883.61,
		439.075,
		1065.49,
		2035,
		438.852,
		1089.59,
		474.461
	],
	[
		468.201,
		1519.31,
		2524.01,
		3126.77,
		2932.94,
		1151.34,
		443.405,
		468.304,
		1353.02,
		2433.33,
		4121.61,
		2435.32,
		1353.29,
		443.563,
		1151.09,
		2936.25,
		3128.77,
		2524.05,
		435.737,
		1583.9,
		2651.39,
		2897.21,
		503.028,
		1807.88,
		2649.48,
		502.521,
		1581.51,
		435.72
	],
	[
		468.766,
		1524.09,
		2534,
		3071.63,
		2726.28,
		1167.39,
		445.094,
		468.871,
		1359.93,
		2446.79,
		3822.26,
		2448.35,
		1360.16,
		445.263,
		1167.24,
		2728.81,
		3072.65,
		2533.91,
		441.209,
		1490.07,
		2532.82,
		2886.45,
		493.119,
		1634.42,
		2531.77,
		492.786,
		1488.23,
		441.175
	],
	[
		469.167,
		1527.51,
		2541.23,
		3034.07,
		2596.12,
		1179.06,
		446.299,
		469.275,
		1364.9,
		2456.5,
		3634.25,
		2457.86,
		1365.07,
		446.478,
		1178.96,
		2597.96,
		3034.67,
		2541.05,
		445.157,
		1429.71,
		2455.76,
		2879.14,
		486.371,
		1531.31,
		2455.06,
		486.124,
		1428.32,
		445.117
	],
	[
		469.805,
		1532.99,
		2553.02,
		2977.57,
		2412.54,
		1198.03,
		448.219,
		469.918,
		1372.85,
		2472.29,
		3369.96,
		2473.44,
		1372.96,
		448.416,
		1197.99,
		2413.35,
		2977.82,
		2552.71,
		451.536,
		1342.89,
		2344.67,
		2868.44,
		475.973,
		1393.99,
		2344.22,
		475.856,
		1342.2,
		451.481
	],
	[
		470.615,
		1540.04,
		2568.62,
		2911.97,
		2213.14,
		1222.77,
		450.661,
		470.731,
		1383.04,
		2493.1,
		3084.37,
		2494.14,
		1383.09,
		450.871,
		1222.79,
		2213.15,
		2912.26,
		2568.24,
		459.78,
		1246.4,
		2222.05,
		2856.99,
		463.209,
		1255.71,
		2221.55,
		463.225,
		1246.31,
		459.701
	],
	[
		471.454,
		1547.48,
		2585.79,
		2851.52,
		2036.82,
		1249.28,
		453.201,
		471.569,
		1393.69,
		2515.82,
		2833.51,
		2517.06,
		1393.77,
		453.404,
		1249.26,
		2036.93,
		2852.38,
		2585.5,
		468.487,
		1159.33,
		2113.94,
		2848.33,
		450.3,
		1143.32,
		2113.03,
		450.312,
		1159.23,
		468.402
	],
	[
		472.165,
		1553.91,
		2601.32,
		2806.88,
		1906.7,
		1272.4,
		455.349,
		472.272,
		1402.74,
		2536.13,
		2649.71,
		2537.94,
		1402.97,
		455.522,
		1272.15,
		1907.76,
		2808.61,
		2601.26,
		475.933,
		1094.19,
		2036.18,
		2844.23,
		439.554,
		1066.93,
		2034.71,
		439.33,
		1093.39,
		475.894
	],
	[
		465.56,
		1383.57,
		2354.28,
		3009.95,
		2935.31,
		1169.41,
		449.663,
		465.657,
		1297.28,
		2305.21,
		3896.84,
		2306.95,
		1297.49,
		449.833,
		1169.26,
		2938.93,
		3012.65,
		2354.89,
		438.089,
		1592.36,
		2641.5,
		2832.19,
		503.676,
		1811.2,
		2639.5,
		503.169,
		1589.94,
		438.068
	],
	[
		466.152,
		1387.8,
		2363.99,
		2962.72,
		2728.31,
		1185.26,
		451.347,
		466.251,
		1303.97,
		2317.87,
		3613.04,
		2319.21,
		1304.14,
		451.527,
		1185.22,
		2731.16,
		2964.5,
		2364.48,
		443.548,
		1498.11,
		2525.19,
		2822.62,
		493.79,
		1637.6,
		2524.04,
		493.457,
		1496.24,
		443.512
	],
	[
		466.573,
		1390.83,
		2371.01,
		2930.47,
		2597.93,
		1196.78,
		452.548,
		466.675,
		1308.77,
		2327,
		3434.85,
		2328.15,
		1308.89,
		452.738,
		1196.78,
		2600.11,
		2931.84,
		2371.41,
		447.488,
		1437.47,
		2449.51,
		2816.13,
		487.056,
		1534.38,
		2448.71,
		486.808,
		1436.06,
		447.444
	],
	[
		467.243,
		1395.68,
		2382.42,
		2881.82,
		2414.04,
		1215.49,
		454.462,
		467.349,
		1316.47,
		2341.86,
		3184.42,
		2342.81,
		1316.53,
		454.67,
		1215.56,
		2415.21,
		2882.83,
		2382.7,
		453.852,
		1350.23,
		2340.26,
		2806.65,
		476.678,
		1396.88,
		2339.72,
		476.561,
		1349.52,
		453.793
	],
	[
		468.092,
		1401.9,
		2397.44,
		2825.2,
		2214.32,
		1239.9,
		456.897,
		468.2,
		1326.33,
		2361.44,
		2913.88,
		2362.3,
		1326.33,
		457.119,
		1240.03,
		2214.7,
		2826.21,
		2397.66,
		462.076,
		1253.25,
		2219.49,
		2796.6,
		463.935,
		1258.37,
		2218.91,
		463.95,
		1253.14,
		461.994
	],
	[
		468.973,
		1408.46,
		2413.85,
		2772.96,
		2037.73,
		1266.05,
		459.431,
		469.08,
		1336.65,
		2382.84,
		2676.33,
		2383.9,
		1336.69,
		459.645,
		1266.14,
		2038.18,
		2774.45,
		2414.16,
		470.762,
		1165.73,
		2112.85,
		2789.19,
		451.042,
		1145.77,
		2111.88,
		451.053,
		1165.6,
		470.673
	],
	[
		469.718,
		1414.11,
		2428.58,
		2734.41,
		1907.44,
		1288.85,
		461.575,
		469.818,
		1345.42,
		2401.98,
		2502.32,
		2403.58,
		1345.59,
		461.759,
		1288.73,
		1908.77,
		2736.72,
		2429.1,
		478.19,
		1100.24,
		2036.06,
		2785.94,
		440.304,
		1069.22,
		2034.54,
		440.08,
		1099.42,
		478.147
	],
	[
		462.256,
		1246.01,
		2175.06,
		2878.73,
		2938.69,
		1192.5,
		457.626,
		462.375,
		1234.18,
		2164,
		3649.96,
		2165.2,
		1234.13,
		457.8,
		1192.41,
		2942.41,
		2881.73,
		2175.85,
		441.01,
		1602.92,
		2630.07,
		2757.41,
		504.478,
		1815.45,
		2628.04,
		503.971,
		1600.52,
		440.993
	],
	[
		462.881,
		1249.69,
		2184.38,
		2839.89,
		2731.23,
		1208.07,
		459.303,
		463.002,
		1240.6,
		2175.77,
		3383.33,
		2176.6,
		1240.5,
		459.487,
		1208.09,
		2734.21,
		2842.03,
		2185.06,
		446.454,
		1508.15,
		2516.43,
		2749.12,
		494.619,
		1641.65,
		2515.24,
		494.287,
		1506.29,
		446.422
	],
	[
		463.325,
		1252.32,
		2191.1,
		2813.28,
		2600.56,
		1219.39,
		460.499,
		463.448,
		1245.21,
		2184.26,
		3215.96,
		2184.93,
		1245.07,
		460.693,
		1219.46,
		2602.9,
		2815.03,
		2191.7,
		450.383,
		1447.16,
		2442.37,
		2743.52,
		487.903,
		1538.28,
		2441.52,
		487.657,
		1445.76,
		450.343
	],
	[
		464.032,
		1256.54,
		2202.01,
		2773.03,
		2416.26,
		1237.77,
		462.407,
		464.159,
		1252.61,
		2198.08,
		2980.81,
		2198.57,
		1252.4,
		462.618,
		1237.91,
		2417.64,
		2774.44,
		2202.5,
		456.728,
		1359.4,
		2335.3,
		2735.38,
		477.55,
		1400.54,
		2334.71,
		477.434,
		1358.71,
		456.674
	],
	[
		464.928,
		1261.94,
		2216.3,
		2726.1,
		2216.11,
		1261.73,
		464.834,
		465.058,
		1262.08,
		2216.3,
		2726.86,
		2216.73,
		1261.82,
		465.058,
		1261.94,
		2216.73,
		2727.48,
		2216.73,
		464.928,
		1261.82,
		2216.73,
		2726.86,
		464.834,
		1261.73,
		2216.11,
		464.85,
		1261.72,
		464.85
	],
	[
		465.859,
		1267.61,
		2231.81,
		2682.78,
		2039.17,
		1287.4,
		467.36,
		465.987,
		1271.99,
		2236.22,
		2503.95,
		2236.85,
		1271.77,
		467.577,
		1287.57,
		2039.83,
		2684.59,
		2232.32,
		473.588,
		1173.73,
		2111.83,
		2720.8,
		451.96,
		1148.85,
		2110.84,
		451.973,
		1173.61,
		473.503
	],
	[
		466.646,
		1272.49,
		2245.61,
		2650.92,
		1908.66,
		1309.8,
		469.499,
		466.767,
		1280.43,
		2254.06,
		2340.72,
		2255.2,
		1280.33,
		469.686,
		1309.74,
		1910.12,
		2653.49,
		2246.32,
		480.993,
		1107.79,
		2036.19,
		2718.48,
		441.234,
		1072.08,
		2034.66,
		441.01,
		1106.98,
		480.954
	],
	[
		458.909,
		1132.81,
		2021.83,
		2759.62,
		2942.62,
		1216.59,
		465.893,
		458.953,
		1176.17,
		2037.9,
		3430.57,
		2038.72,
		1175.99,
		466.09,
		1216.53,
		2946.07,
		2762.05,
		2022.23,
		443.968,
		1613.66,
		2619.18,
		2687.46,
		505.283,
		1819.86,
		2617.29,
		504.781,
		1611.33,
		443.965
	],
	[
		459.565,
		1136.04,
		2030.73,
		2727.91,
		2734.68,
		1231.86,
		467.564,
		459.611,
		1182.33,
		2048.87,
		3179.27,
		2049.35,
		1182.11,
		467.771,
		1231.92,
		2737.43,
		2729.59,
		2031.04,
		449.397,
		1518.36,
		2508.12,
		2680.32,
		495.453,
		1645.83,
		2507.05,
		495.125,
		1516.58,
		449.379
	],
	[
		460.032,
		1138.35,
		2037.15,
		2706.12,
		2603.69,
		1242.96,
		468.755,
		460.08,
		1186.75,
		2056.78,
		3021.56,
		2057.11,
		1186.49,
		468.972,
		1243.07,
		2605.85,
		2707.46,
		2037.39,
		453.314,
		1457.02,
		2435.64,
		2675.5,
		488.755,
		1542.28,
		2434.89,
		488.513,
		1455.69,
		453.289
	],
	[
		460.774,
		1142.04,
		2047.55,
		2673.12,
		2418.95,
		1260.97,
		470.655,
		460.827,
		1193.85,
		2069.68,
		2800.03,
		2069.84,
		1193.53,
		470.89,
		1261.15,
		2420.22,
		2674.16,
		2047.68,
		459.641,
		1368.74,
		2330.68,
		2668.54,
		478.428,
		1404.28,
		2330.19,
		478.316,
		1368.11,
		459.601
	],
	[
		461.717,
		1146.77,
		2061.12,
		2634.6,
		2218.33,
		1284.46,
		473.074,
		461.771,
		1202.95,
		2086.67,
		2560.87,
		2086.79,
		1202.57,
		473.322,
		1284.7,
		2218.89,
		2635.63,
		2061.2,
		467.817,
		1270.55,
		2214.24,
		2661.38,
		465.738,
		1265.16,
		2213.72,
		465.758,
		1270.51,
		467.753
	],
	[
		462.695,
		1151.73,
		2075.77,
		2599.1,
		2041.01,
		1309.61,
		475.592,
		462.747,
		1212.47,
		2105.27,
		2351,
		2105.59,
		1212.13,
		475.834,
		1309.81,
		2041.6,
		2600.56,
		2075.91,
		476.45,
		1181.88,
		2111.05,
		2656.52,
		452.885,
		1151.98,
		2110.15,
		452.901,
		1181.82,
		476.38
	],
	[
		463.523,
		1155.98,
		2088.72,
		2573.14,
		1910.24,
		1331.57,
		477.726,
		463.568,
		1220.57,
		2121.93,
		2197.36,
		2122.75,
		1220.35,
		477.938,
		1331.54,
		1911.58,
		2575.33,
		2089.04,
		483.833,
		1115.49,
		2036.54,
		2655,
		442.171,
		1075,
		2035.1,
		441.95,
		1114.73,
		483.808
	],
	[
		456.155,
		1054.53,
		1912.71,
		2670.67,
		2946.3,
		1236.98,
		472.852,
		455.938,
		1131.94,
		1944.32,
		3268.67,
		1945.17,
		1132.01,
		473.123,
		1237,
		2949.28,
		2671.98,
		1912.46,
		446.41,
		1622.55,
		2610.66,
		2633.73,
		505.943,
		1823.55,
		2609.08,
		505.447,
		1620.36,
		446.428
	],
	[
		456.836,
		1057.45,
		1921.27,
		2643.99,
		2737.92,
		1251.99,
		474.517,
		456.621,
		1137.89,
		1954.7,
		3028.73,
		1955.23,
		1137.92,
		474.798,
		1252.13,
		2740.27,
		2644.64,
		1920.94,
		451.827,
		1526.82,
		2501.65,
		2627.43,
		496.136,
		1649.31,
		2500.84,
		495.814,
		1525.16,
		451.829
	],
	[
		457.32,
		1059.54,
		1927.44,
		2625.62,
		2606.66,
		1262.89,
		475.704,
		457.107,
		1142.17,
		1962.19,
		2878.18,
		1962.57,
		1142.16,
		475.997,
		1263.08,
		2608.46,
		2626,
		1927.05,
		455.735,
		1465.19,
		2430.41,
		2623.18,
		489.453,
		1545.62,
		2429.92,
		489.217,
		1463.98,
		455.731
	],
	[
		458.091,
		1062.88,
		1937.43,
		2597.78,
		2421.53,
		1280.59,
		477.598,
		457.881,
		1149.03,
		1974.4,
		2666.73,
		1974.62,
		1148.96,
		477.909,
		1280.85,
		2422.5,
		2597.93,
		1936.94,
		462.047,
		1376.48,
		2327.13,
		2617.08,
		479.147,
		1407.39,
		2326.88,
		479.042,
		1375.96,
		462.027
	],
	[
		459.07,
		1067.15,
		1950.43,
		2565.3,
		2220.49,
		1303.65,
		480.01,
		458.861,
		1157.82,
		1990.49,
		2438.51,
		1990.67,
		1157.71,
		480.334,
		1303.96,
		2220.82,
		2565.48,
		1949.89,
		470.203,
		1277.78,
		2212.4,
		2610.91,
		466.479,
		1268.01,
		2212.09,
		466.506,
		1277.85,
		470.159
	],
	[
		460.087,
		1071.62,
		1964.42,
		2535.46,
		2042.83,
		1328.36,
		482.522,
		459.874,
		1167.03,
		2008.1,
		2238.29,
		2008.48,
		1166.95,
		482.84,
		1328.62,
		2043.2,
		2536.09,
		1963.93,
		478.815,
		1188.63,
		2110.57,
		2606.92,
		453.644,
		1154.58,
		2109.88,
		453.666,
		1188.67,
		478.764
	],
	[
		460.947,
		1075.45,
		1976.72,
		2513.8,
		1911.84,
		1349.93,
		484.652,
		460.726,
		1174.87,
		2023.9,
		2091.74,
		2024.75,
		1174.91,
		484.941,
		1349.96,
		1912.92,
		2515.17,
		1976.4,
		486.178,
		1121.87,
		2036.96,
		2605.99,
		442.939,
		1077.41,
		2035.72,
		442.724,
		1121.21,
		486.173
	],
	[
		473.821,
		1750.43,
		2674.26,
		3090.43,
		2873.32,
		1134.49,
		438.34,
		474.073,
		1449.3,
		2612.32,
		4400.83,
		2613.71,
		1448.89,
		438.449,
		1133.97,
		2875.57,
		3090.94,
		2672.89,
		436.031,
		1569.74,
		2523.8,
		2781.28,
		503.816,
		1770.09,
		2522.14,
		503.314,
		1567.51,
		436.028
	],
	[
		474.4,
		1757.72,
		2688.29,
		3036.79,
		2666.68,
		1149.89,
		440.031,
		474.656,
		1457.01,
		2626.28,
		4074.45,
		2627.18,
		1456.54,
		440.15,
		1149.47,
		2668.22,
		3036.31,
		2686.75,
		441.32,
		1475.9,
		2420.57,
		2776.88,
		494.036,
		1606.94,
		2419.71,
		493.708,
		1474.2,
		441.301
	],
	[
		474.813,
		1762.96,
		2698.46,
		3000.19,
		2536.68,
		1161.1,
		441.239,
		475.072,
		1462.56,
		2636.35,
		3869.73,
		2637.03,
		1462.03,
		441.369,
		1160.73,
		2537.59,
		2999.29,
		2696.8,
		445.139,
		1415.52,
		2352.97,
		2774.03,
		487.372,
		1509.22,
		2352.44,
		487.129,
		1414.25,
		445.113
	],
	[
		475.47,
		1771.39,
		2715.04,
		2945.01,
		2353.54,
		1179.34,
		443.168,
		475.734,
		1471.47,
		2652.76,
		3582.31,
		2653.22,
		1470.86,
		443.316,
		1179.02,
		2353.5,
		2943.8,
		2713.22,
		451.31,
		1328.65,
		2254.79,
		2770.24,
		477.093,
		1378.21,
		2254.49,
		476.98,
		1328.05,
		451.271
	],
	[
		476.305,
		1782.26,
		2736.93,
		2880.8,
		2154.94,
		1203.16,
		445.628,
		476.573,
		1482.91,
		2674.42,
		3272.26,
		2674.8,
		1482.23,
		445.79,
		1202.89,
		2154.2,
		2879.7,
		2735.03,
		459.295,
		1232.08,
		2145.46,
		2767.23,
		464.458,
		1245.23,
		2145.1,
		464.475,
		1232.06,
		459.232
	],
	[
		477.174,
		1793.79,
		2760.92,
		2821.48,
		1979.66,
		1228.73,
		448.193,
		477.44,
		1494.91,
		2698.16,
		3000.46,
		2698.78,
		1494.26,
		448.349,
		1228.41,
		1979.07,
		2821.02,
		2759.12,
		467.738,
		1144.94,
		2048.21,
		2766.92,
		451.652,
		1136.39,
		2047.46,
		451.666,
		1144.89,
		467.67
	],
	[
		477.909,
		1803.75,
		2782.48,
		2777.62,
		1850.56,
		1251.07,
		450.369,
		478.169,
		1505.14,
		2719.47,
		2801.7,
		2720.71,
		1504.63,
		450.495,
		1250.53,
		1850.91,
		2778.08,
		2780.93,
		474.968,
		1079.74,
		1977.8,
		2769.52,
		440.971,
		1062,
		1976.51,
		440.75,
		1079.03,
		474.946
	],
	[
		471.652,
		1593.61,
		2509.66,
		2992.62,
		2873.42,
		1148.52,
		443.464,
		471.803,
		1390.31,
		2470.26,
		4150.9,
		2472.13,
		1390.42,
		443.606,
		1148.14,
		2876.06,
		2993.91,
		2509.2,
		438.099,
		1577.91,
		2521.97,
		2736.36,
		504.496,
		1775.66,
		2520.25,
		503.991,
		1575.62,
		438.083
	],
	[
		472.263,
		1599.96,
		2522.89,
		2945.34,
		2666.55,
		1163.74,
		445.152,
		472.418,
		1397.81,
		2483.36,
		3841.83,
		2484.76,
		1397.86,
		445.305,
		1163.48,
		2668.48,
		2945.67,
		2522.28,
		443.378,
		1483.67,
		2419.79,
		2732.4,
		494.742,
		1611.86,
		2418.85,
		494.413,
		1481.92,
		443.347
	],
	[
		472.699,
		1604.52,
		2532.47,
		2912.99,
		2536.41,
		1174.82,
		446.358,
		472.857,
		1403.21,
		2492.82,
		3648.05,
		2494,
		1403.2,
		446.521,
		1174.6,
		2537.71,
		2912.92,
		2531.76,
		447.189,
		1423.02,
		2352.83,
		2729.84,
		488.095,
		1513.75,
		2352.21,
		487.851,
		1421.71,
		447.152
	],
	[
		473.393,
		1611.86,
		2548.07,
		2864.13,
		2353.07,
		1192.84,
		448.284,
		473.555,
		1411.88,
		2508.23,
		3376.08,
		2509.18,
		1411.8,
		448.466,
		1192.68,
		2353.44,
		2863.73,
		2547.22,
		453.349,
		1335.74,
		2255.5,
		2726.49,
		477.841,
		1382.22,
		2255.12,
		477.726,
		1335.11,
		453.298
	],
	[
		474.275,
		1621.3,
		2568.61,
		2807.16,
		2154.27,
		1216.37,
		450.741,
		474.441,
		1423.01,
		2528.58,
		3082.86,
		2529.43,
		1422.87,
		450.937,
		1216.26,
		2153.93,
		2806.82,
		2567.68,
		461.318,
		1238.71,
		2147.01,
		2723.96,
		465.231,
		1248.73,
		2146.57,
		465.247,
		1238.64,
		461.245
	],
	[
		475.193,
		1631.29,
		2591.02,
		2754.47,
		1978.83,
		1241.62,
		453.304,
		475.357,
		1434.69,
		2550.89,
		2825.94,
		2551.97,
		1434.59,
		453.493,
		1241.47,
		1978.6,
		2754.7,
		2590.19,
		469.745,
		1151.12,
		2050.42,
		2724.01,
		452.446,
		1139.46,
		2049.61,
		452.458,
		1151.03,
		469.665
	],
	[
		475.97,
		1639.91,
		2611.07,
		2715.54,
		1849.64,
		1263.69,
		455.48,
		476.128,
		1444.66,
		2570.93,
		2638.14,
		2572.58,
		1444.69,
		455.639,
		1263.31,
		1850.29,
		2716.64,
		2610.48,
		476.96,
		1085.57,
		1980.44,
		2726.79,
		441.776,
		1064.78,
		1979.09,
		441.554,
		1084.83,
		476.926
	],
	[
		470.138,
		1499.38,
		2406.25,
		2928.07,
		2873.58,
		1158.55,
		447.122,
		470.248,
		1351.6,
		2379.11,
		3991.02,
		2381.05,
		1351.85,
		447.281,
		1158.27,
		2876.51,
		2929.92,
		2406.31,
		439.554,
		1583.7,
		2521.08,
		2706.46,
		504.975,
		1779.68,
		2519.28,
		504.469,
		1581.39,
		439.533
	],
	[
		470.772,
		1505.18,
		2418.97,
		2884.81,
		2666.55,
		1173.64,
		448.808,
		470.885,
		1358.95,
		2391.65,
		3693.09,
		2393.13,
		1359.15,
		448.978,
		1173.48,
		2668.77,
		2885.73,
		2418.88,
		444.827,
		1489.18,
		2419.58,
		2702.78,
		495.24,
		1615.39,
		2418.57,
		494.909,
		1487.4,
		444.791
	],
	[
		471.224,
		1509.35,
		2428.17,
		2855.18,
		2536.3,
		1184.62,
		450.013,
		471.339,
		1364.24,
		2400.71,
		3506.33,
		2401.97,
		1364.39,
		450.193,
		1184.5,
		2537.9,
		2855.69,
		2427.98,
		448.634,
		1428.35,
		2353.04,
		2700.41,
		488.605,
		1517,
		2352.35,
		488.36,
		1427,
		448.591
	],
	[
		471.944,
		1516.05,
		2443.13,
		2810.35,
		2352.82,
		1202.48,
		451.938,
		472.064,
		1372.74,
		2415.47,
		3244.3,
		2416.51,
		1372.82,
		452.136,
		1202.42,
		2353.49,
		2810.53,
		2442.82,
		454.786,
		1340.79,
		2256.27,
		2697.33,
		478.368,
		1385.09,
		2255.82,
		478.252,
		1340.13,
		454.729
	],
	[
		472.858,
		1524.66,
		2462.8,
		2758.03,
		2153.87,
		1225.8,
		454.392,
		472.982,
		1383.66,
		2434.96,
		2961.88,
		2435.91,
		1383.68,
		454.604,
		1225.79,
		2153.82,
		2758.24,
		2462.41,
		462.744,
		1243.42,
		2148.33,
		2695.09,
		465.776,
		1251.22,
		2147.84,
		465.791,
		1243.33,
		462.664
	],
	[
		473.81,
		1533.77,
		2484.21,
		2709.63,
		1978.32,
		1250.82,
		456.954,
		473.932,
		1395.12,
		2456.35,
		2714.5,
		2457.51,
		1395.18,
		457.159,
		1250.77,
		1978.36,
		2710.36,
		2483.92,
		471.159,
		1155.51,
		2052.18,
		2695.37,
		453.005,
		1141.65,
		2051.31,
		453.017,
		1155.41,
		471.073
	],
	[
		474.617,
		1541.62,
		2503.31,
		2673.89,
		1849.06,
		1272.68,
		459.129,
		474.732,
		1404.9,
		2475.57,
		2533.72,
		2477.28,
		1405.1,
		459.304,
		1272.42,
		1849.94,
		2675.45,
		2503.25,
		478.364,
		1089.72,
		1982.47,
		2698.26,
		442.345,
		1066.76,
		1981.07,
		442.121,
		1088.95,
		478.324
	],
	[
		467.745,
		1372.15,
		2260.89,
		2832.98,
		2874.05,
		1174.64,
		452.977,
		467.844,
		1294.93,
		2248.66,
		3762.91,
		2250.38,
		1295.14,
		453.148,
		1174.47,
		2877.36,
		2835.55,
		2261.5,
		441.846,
		1592.89,
		2520.06,
		2661.73,
		505.727,
		1786.11,
		2518.16,
		505.22,
		1590.54,
		441.82
	],
	[
		468.413,
		1377.24,
		2272.85,
		2795.42,
		2666.76,
		1189.51,
		454.66,
		468.516,
		1302.05,
		2260.4,
		3480.96,
		2261.68,
		1302.21,
		454.841,
		1189.46,
		2669.35,
		2797.09,
		2273.33,
		447.109,
		1497.93,
		2419.6,
		2658.44,
		496.022,
		1621.04,
		2418.49,
		495.69,
		1496.11,
		447.068
	],
	[
		468.89,
		1380.9,
		2281.5,
		2769.63,
		2536.33,
		1200.33,
		455.863,
		468.995,
		1307.18,
		2268.87,
		3304.28,
		2269.95,
		1307.29,
		456.055,
		1200.33,
		2538.31,
		2770.91,
		2281.89,
		450.908,
		1436.79,
		2353.69,
		2656.34,
		489.406,
		1522.18,
		2352.89,
		489.16,
		1435.42,
		450.861
	],
	[
		469.649,
		1386.76,
		2295.55,
		2730.57,
		2352.61,
		1217.92,
		457.785,
		469.759,
		1315.42,
		2282.69,
		3056.48,
		2283.56,
		1315.46,
		457.994,
		1217.99,
		2353.68,
		2731.5,
		2295.82,
		457.048,
		1348.79,
		2257.75,
		2653.66,
		479.196,
		1389.67,
		2257.21,
		479.08,
		1348.1,
		456.987
	],
	[
		470.615,
		1394.3,
		2313.98,
		2684.91,
		2153.41,
		1240.89,
		460.236,
		470.728,
		1326.01,
		2300.95,
		2789.51,
		2301.74,
		1325.99,
		460.459,
		1241.02,
		2153.77,
		2685.83,
		2314.18,
		464.989,
		1250.89,
		2150.65,
		2651.84,
		466.633,
		1255.2,
		2150.07,
		466.648,
		1250.78,
		464.906
	],
	[
		471.62,
		1402.25,
		2333.97,
		2642.66,
		1977.67,
		1265.54,
		462.796,
		471.731,
		1337.12,
		2321,
		2555.78,
		2321.99,
		1337.15,
		463.012,
		1265.62,
		1978.08,
		2644.05,
		2334.26,
		473.386,
		1162.48,
		2055.15,
		2652.43,
		453.886,
		1145.13,
		2054.21,
		453.896,
		1162.35,
		473.296
	],
	[
		472.471,
		1409.09,
		2351.71,
		2611.55,
		1848.29,
		1287.08,
		464.97,
		472.575,
		1346.61,
		2339.02,
		2385.04,
		2340.55,
		1346.78,
		465.155,
		1286.95,
		1849.48,
		2613.71,
		2352.22,
		480.576,
		1096.3,
		1985.86,
		2655.46,
		443.239,
		1069.91,
		1984.39,
		443.013,
		1095.5,
		480.531
	],
	[
		464.745,
		1241.36,
		2104.12,
		2724.3,
		2875.05,
		1195.25,
		460.455,
		464.861,
		1230.66,
		2105.04,
		3512.94,
		2106.29,
		1230.63,
		460.629,
		1195.15,
		2878.54,
		2727.23,
		2104.93,
		444.71,
		1604.43,
		2519.21,
		2609.24,
		506.662,
		1794.23,
		2517.24,
		506.155,
		1602.08,
		444.687
	],
	[
		465.455,
		1245.75,
		2115.24,
		2692.92,
		2667.4,
		1209.83,
		462.134,
		465.575,
		1237.5,
		2115.89,
		3248.62,
		2116.73,
		1237.43,
		462.319,
		1209.87,
		2670.19,
		2695.01,
		2115.93,
		449.961,
		1508.92,
		2419.99,
		2606.38,
		496.993,
		1628.16,
		2418.81,
		496.663,
		1507.1,
		449.923
	],
	[
		465.962,
		1248.89,
		2123.27,
		2671.32,
		2536.74,
		1220.44,
		463.334,
		466.084,
		1242.43,
		2123.71,
		3083.05,
		2124.38,
		1242.31,
		463.529,
		1220.53,
		2538.95,
		2673.04,
		2123.89,
		453.751,
		1447.41,
		2354.82,
		2604.58,
		490.402,
		1528.72,
		2353.97,
		490.156,
		1446.04,
		453.707
	],
	[
		466.769,
		1253.93,
		2136.32,
		2638.56,
		2352.7,
		1237.68,
		465.252,
		466.895,
		1250.35,
		2136.48,
		2850.92,
		2136.96,
		1250.16,
		465.464,
		1237.84,
		2354.03,
		2639.94,
		2136.82,
		459.875,
		1358.84,
		2259.89,
		2602.33,
		480.227,
		1395.43,
		2259.3,
		480.111,
		1358.15,
		459.817
	],
	[
		467.796,
		1260.4,
		2153.37,
		2600.23,
		2153.17,
		1260.19,
		467.7,
		467.925,
		1260.54,
		2153.37,
		2600.96,
		2153.79,
		1260.29,
		467.925,
		1260.4,
		2153.81,
		2601.57,
		2153.81,
		467.796,
		1260.29,
		2153.79,
		2600.96,
		467.7,
		1260.19,
		2153.17,
		467.716,
		1260.18,
		467.716
	],
	[
		468.866,
		1267.22,
		2171.81,
		2564.82,
		1977.16,
		1284.34,
		470.257,
		468.992,
		1271.23,
		2171.93,
		2382.23,
		2172.55,
		1271.03,
		470.475,
		1284.52,
		1977.83,
		2566.57,
		2172.32,
		476.171,
		1171.26,
		2059.06,
		2601.89,
		454.981,
		1149.5,
		2058.09,
		454.993,
		1171.13,
		476.084
	],
	[
		469.771,
		1273.07,
		2188.1,
		2538.86,
		1847.62,
		1305.46,
		472.429,
		469.891,
		1280.37,
		2188.63,
		2222.51,
		2189.76,
		1280.29,
		472.618,
		1305.42,
		1849,
		2541.34,
		2188.81,
		483.341,
		1104.58,
		1990.27,
		2605.07,
		444.352,
		1073.86,
		1988.78,
		444.127,
		1103.78,
		483.298
	],
	[
		461.698,
		1132.32,
		1967.37,
		2623.94,
		2876.58,
		1216.82,
		468.249,
		461.737,
		1171.49,
		1977.03,
		3291.42,
		1977.94,
		1171.36,
		468.446,
		1216.76,
		2879.83,
		2626.41,
		1967.84,
		447.629,
		1616.24,
		2518.59,
		2559.07,
		507.606,
		1802.54,
		2516.74,
		507.102,
		1613.95,
		447.619
	],
	[
		462.449,
		1136.13,
		1977.73,
		2597.94,
		2668.52,
		1231.1,
		469.924,
		462.491,
		1178.06,
		1987.06,
		3042.82,
		1987.6,
		1177.88,
		470.132,
		1231.16,
		2671.12,
		2599.66,
		1978.1,
		452.868,
		1520.16,
		2420.59,
		2556.61,
		497.975,
		1635.44,
		2419.51,
		497.648,
		1518.41,
		452.843
	],
	[
		462.985,
		1138.86,
		1985.21,
		2580.02,
		2537.62,
		1241.47,
		471.121,
		463.029,
		1182.79,
		1994.31,
		2887.17,
		1994.68,
		1182.56,
		471.34,
		1241.6,
		2539.67,
		2581.4,
		1985.51,
		456.648,
		1458.27,
		2356.17,
		2555.07,
		491.408,
		1535.4,
		2355.41,
		491.166,
		1456.96,
		456.618
	],
	[
		463.84,
		1143.25,
		1997.35,
		2552.8,
		2353.22,
		1258.34,
		473.035,
		463.888,
		1190.4,
		2006.14,
		2669,
		2006.35,
		1190.11,
		473.271,
		1258.53,
		2354.46,
		2553.88,
		1997.54,
		462.757,
		1369.14,
		2262.23,
		2553.21,
		481.269,
		1401.32,
		2261.72,
		481.156,
		1368.51,
		462.713
	],
	[
		464.927,
		1148.87,
		2013.19,
		2520.96,
		2153.32,
		1280.35,
		475.479,
		464.977,
		1200.18,
		2021.8,
		2434.17,
		2021.96,
		1199.84,
		475.728,
		1280.6,
		2153.92,
		2522.02,
		2013.32,
		470.658,
		1269.92,
		2157.11,
		2552.26,
		468.779,
		1265.29,
		2156.58,
		468.799,
		1269.86,
		470.59
	],
	[
		466.059,
		1154.78,
		2030.25,
		2491.65,
		1977.02,
		1303.97,
		478.033,
		466.107,
		1210.47,
		2039.01,
		2228.78,
		2039.38,
		1210.16,
		478.275,
		1304.18,
		1977.64,
		2493.11,
		2030.45,
		479.01,
		1180.24,
		2063.16,
		2553.49,
		456.091,
		1153.96,
		2062.27,
		456.106,
		1180.17,
		478.935
	],
	[
		467.019,
		1159.85,
		2045.27,
		2470.32,
		1847.3,
		1324.64,
		480.204,
		467.059,
		1219.25,
		2054.53,
		2078.85,
		2055.38,
		1219.07,
		480.417,
		1324.62,
		1848.58,
		2472.48,
		2045.65,
		486.16,
		1113.06,
		1994.87,
		2556.79,
		445.48,
		1077.88,
		1993.45,
		445.257,
		1112.32,
		486.13
	],
	[
		459.184,
		1056.17,
		1868.43,
		2547.93,
		2878.28,
		1235.14,
		474.832,
		458.963,
		1126.35,
		1882.24,
		3128.41,
		1883.18,
		1126.47,
		475.103,
		1235.13,
		2881.04,
		2549.35,
		1868.29,
		450.053,
		1626.06,
		2518.2,
		2519.81,
		508.383,
		1809.46,
		2516.65,
		507.884,
		1623.89,
		450.062
	],
	[
		459.968,
		1059.6,
		1878.23,
		2525.81,
		2669.87,
		1249.14,
		476.504,
		459.748,
		1132.7,
		1891.68,
		2891.46,
		1892.27,
		1132.77,
		476.786,
		1249.27,
		2672.04,
		2526.56,
		1878,
		455.281,
		1529.52,
		2421.2,
		2517.64,
		498.783,
		1641.5,
		2420.39,
		498.462,
		1527.89,
		455.276
	],
	[
		460.528,
		1062.06,
		1885.31,
		2510.54,
		2538.74,
		1259.32,
		477.699,
		460.309,
		1137.28,
		1898.5,
		2743.13,
		1898.93,
		1137.3,
		477.992,
		1259.5,
		2540.4,
		2511,
		1885.01,
		459.055,
		1467.32,
		2357.38,
		2516.3,
		492.237,
		1540.95,
		2356.87,
		492.001,
		1466.12,
		459.043
	],
	[
		461.42,
		1065.99,
		1896.78,
		2487.34,
		2354.02,
		1275.85,
		479.609,
		461.204,
		1144.63,
		1909.64,
		2535.29,
		1909.91,
		1144.59,
		479.92,
		1276.1,
		2354.93,
		2487.56,
		1896.38,
		465.151,
		1377.71,
		2264.26,
		2514.73,
		482.126,
		1406.21,
		2263.98,
		482.02,
		1377.19,
		465.126
	],
	[
		462.555,
		1071.04,
		1911.72,
		2460.24,
		2153.8,
		1297.43,
		482.049,
		462.341,
		1154.09,
		1924.38,
		2311.64,
		1924.61,
		1154.01,
		482.374,
		1297.73,
		2154.12,
		2460.49,
		1911.26,
		473.034,
		1277.93,
		2159.94,
		2514.09,
		469.668,
		1269.52,
		2159.62,
		469.694,
		1277.98,
		472.986
	],
	[
		463.738,
		1076.34,
		1927.78,
		2435.41,
		1977.23,
		1320.59,
		484.6,
		463.52,
		1164.04,
		1940.61,
		2116.07,
		1941.03,
		1163.99,
		484.919,
		1320.84,
		1977.59,
		2436.07,
		1927.39,
		481.367,
		1187.73,
		2066.62,
		2515.53,
		457.005,
		1157.66,
		2065.93,
		457.026,
		1187.75,
		481.312
	],
	[
		464.741,
		1080.88,
		1941.88,
		2417.5,
		1847.33,
		1340.87,
		486.77,
		464.515,
		1172.54,
		1955.24,
		1973.37,
		1956.12,
		1172.62,
		487.061,
		1340.89,
		1848.32,
		2418.87,
		1941.66,
		488.501,
		1120.13,
		1998.73,
		2518.91,
		446.41,
		1081.22,
		1997.51,
		446.192,
		1119.48,
		488.49
	],
	[
		474.893,
		1722.55,
		2567.63,
		2944.07,
		2835.81,
		1141.74,
		441.39,
		475.152,
		1449.27,
		2579.22,
		4319.84,
		2580.58,
		1448.83,
		441.5,
		1141.18,
		2837.76,
		2944.49,
		2566.33,
		438.791,
		1568.9,
		2432.6,
		2643.59,
		505.055,
		1747.93,
		2431.04,
		504.553,
		1566.73,
		438.787
	],
	[
		475.515,
		1730.74,
		2583.64,
		2899.41,
		2628.88,
		1156.47,
		443.078,
		475.777,
		1457.29,
		2592.53,
		3994.01,
		2593.39,
		1456.79,
		443.199,
		1156.04,
		2630.17,
		2898.87,
		2582.16,
		443.94,
		1474.6,
		2340.63,
		2643.63,
		495.39,
		1591.48,
		2339.82,
		495.065,
		1472.96,
		443.92
	],
	[
		475.958,
		1736.63,
		2595.24,
		2868.8,
		2498.79,
		1167.21,
		444.286,
		476.224,
		1463.06,
		2602.14,
		3789.85,
		2602.77,
		1462.51,
		444.418,
		1166.81,
		2499.49,
		2867.86,
		2593.64,
		447.658,
		1413.91,
		2280.04,
		2643.9,
		488.802,
		1497.25,
		2279.53,
		488.562,
		1412.69,
		447.632
	],
	[
		476.665,
		1746.12,
		2614.15,
		2822.46,
		2315.65,
		1184.67,
		446.218,
		476.937,
		1472.36,
		2617.81,
		3503.54,
		2618.22,
		1471.71,
		446.368,
		1184.33,
		2315.49,
		2821.22,
		2612.39,
		453.669,
		1326.56,
		2191.5,
		2644.96,
		478.633,
		1370.31,
		2191.22,
		478.521,
		1325.99,
		453.629
	],
	[
		477.566,
		1758.38,
		2639.04,
		2768.32,
		2117.28,
		1207.51,
		448.687,
		477.841,
		1484.31,
		2638.55,
		3195.16,
		2638.88,
		1483.6,
		448.851,
		1207.21,
		2116.48,
		2767.17,
		2637.19,
		461.449,
		1229.43,
		2092.18,
		2647.86,
		466.115,
		1240.74,
		2091.84,
		466.133,
		1229.41,
		461.388
	],
	[
		478.504,
		1771.38,
		2666.18,
		2718.16,
		1942.45,
		1232.04,
		451.268,
		478.778,
		1496.88,
		2661.34,
		2925.26,
		2661.92,
		1496.21,
		451.425,
		1231.69,
		1941.79,
		2717.62,
		2664.43,
		469.684,
		1141.74,
		2003.2,
		2653.33,
		453.406,
		1134.11,
		2002.49,
		453.42,
		1141.7,
		469.617
	],
	[
		479.299,
		1782.62,
		2690.4,
		2681.08,
		1813.86,
		1253.5,
		453.462,
		479.567,
		1507.63,
		2681.86,
		2728.18,
		2683.06,
		1507.09,
		453.59,
		1252.94,
		1814.08,
		2681.41,
		2688.89,
		476.742,
		1076.12,
		1938.43,
		2660.48,
		442.786,
		1060.95,
		1937.19,
		442.565,
		1075.44,
		476.72
	],
	[
		472.882,
		1575.28,
		2422.99,
		2860.32,
		2834.7,
		1154.52,
		446.254,
		473.041,
		1389.76,
		2435.38,
		4067.12,
		2437.2,
		1389.83,
		446.398,
		1154.12,
		2837.04,
		2861.48,
		2422.53,
		440.812,
		1577.46,
		2435.54,
		2610.44,
		505.801,
		1755.33,
		2433.9,
		505.297,
		1575.24,
		440.796
	],
	[
		473.541,
		1582.4,
		2437.91,
		2820.58,
		2627.59,
		1169.07,
		447.941,
		473.703,
		1397.57,
		2447.83,
		3758.91,
		2449.15,
		1397.58,
		448.096,
		1168.79,
		2629.27,
		2820.81,
		2437.3,
		445.953,
		1482.76,
		2344,
		2610.54,
		496.168,
		1597.86,
		2343.11,
		495.84,
		1481.06,
		445.922
	],
	[
		474.012,
		1587.52,
		2448.72,
		2793.29,
		2497.38,
		1179.67,
		449.148,
		474.176,
		1403.19,
		2456.82,
		3565.89,
		2457.92,
		1403.15,
		449.314,
		1179.43,
		2498.48,
		2793.13,
		2448,
		449.665,
		1421.79,
		2283.66,
		2610.84,
		489.6,
		1503.04,
		2283.07,
		489.358,
		1420.52,
		449.627
	],
	[
		474.762,
		1595.77,
		2466.32,
		2751.92,
		2314.09,
		1196.9,
		451.079,
		474.931,
		1412.24,
		2471.48,
		3295.32,
		2472.36,
		1412.12,
		451.263,
		1196.73,
		2314.34,
		2751.45,
		2465.46,
		455.665,
		1334.02,
		2195.45,
		2611.93,
		479.461,
		1375.34,
		2195.09,
		479.346,
		1333.41,
		455.615
	],
	[
		475.717,
		1606.4,
		2489.46,
		2703.52,
		2115.57,
		1219.44,
		453.547,
		475.89,
		1423.89,
		2490.9,
		3004.07,
		2491.68,
		1423.72,
		453.745,
		1219.3,
		2115.17,
		2703.1,
		2488.52,
		463.432,
		1236.39,
		2096.44,
		2614.82,
		466.974,
		1245.03,
		2096.03,
		466.99,
		1236.33,
		463.36
	],
	[
		476.712,
		1617.66,
		2514.61,
		2658.67,
		1940.63,
		1243.64,
		456.129,
		476.884,
		1436.15,
		2512.25,
		2749.32,
		2513.26,
		1436.01,
		456.32,
		1243.46,
		1940.33,
		2658.79,
		2513.77,
		471.652,
		1148.23,
		2007.68,
		2620.19,
		454.29,
		1137.82,
		2006.91,
		454.302,
		1148.16,
		471.573
	],
	[
		477.556,
		1627.37,
		2536.99,
		2625.56,
		1811.98,
		1264.82,
		458.324,
		477.722,
		1446.64,
		2531.5,
		2563.4,
		2533.07,
		1446.64,
		458.486,
		1264.43,
		1812.5,
		2626.51,
		2536.39,
		478.697,
		1082.24,
		1943.04,
		2627.16,
		443.685,
		1064.27,
		1941.74,
		443.462,
		1081.53,
		478.662
	],
	[
		471.482,
		1485.95,
		2330.98,
		2804.53,
		2833.99,
		1163.68,
		449.734,
		471.598,
		1350.65,
		2343.1,
		3905.57,
		2344.98,
		1350.88,
		449.894,
		1163.37,
		2836.65,
		2806.24,
		2331.02,
		442.24,
		1583.57,
		2437.91,
		2588.19,
		506.328,
		1760.64,
		2436.19,
		505.823,
		1581.31,
		442.218
	],
	[
		472.167,
		1492.45,
		2345.21,
		2767.94,
		2626.75,
		1178.09,
		451.42,
		472.287,
		1358.31,
		2354.99,
		3608.7,
		2356.39,
		1358.48,
		451.591,
		1177.91,
		2628.74,
		2768.75,
		2345.11,
		447.375,
		1488.57,
		2346.64,
		2588.32,
		496.717,
		1602.44,
		2345.67,
		496.389,
		1486.85,
		447.338
	],
	[
		472.656,
		1497.12,
		2355.52,
		2742.79,
		2496.46,
		1188.58,
		452.626,
		472.778,
		1363.83,
		2363.57,
		3422.84,
		2364.75,
		1363.94,
		452.809,
		1188.45,
		2497.87,
		2743.21,
		2355.32,
		451.083,
		1427.41,
		2286.46,
		2588.63,
		490.164,
		1507.2,
		2285.8,
		489.921,
		1426.11,
		451.04
	],
	[
		473.436,
		1504.63,
		2372.3,
		2704.63,
		2313.06,
		1205.65,
		454.557,
		473.563,
		1372.71,
		2377.58,
		3162.39,
		2378.54,
		1372.75,
		454.757,
		1205.58,
		2313.62,
		2704.73,
		2371.96,
		457.077,
		1339.34,
		2198.47,
		2589.73,
		480.045,
		1378.95,
		2198.03,
		479.93,
		1338.7,
		457.02
	],
	[
		474.43,
		1514.32,
		2394.32,
		2659.96,
		2114.42,
		1227.96,
		457.024,
		474.56,
		1384.15,
		2396.14,
		2882.13,
		2397.01,
		1384.13,
		457.238,
		1227.94,
		2114.33,
		2660.08,
		2393.91,
		464.834,
		1241.36,
		2099.64,
		2592.6,
		467.581,
		1248.1,
		2099.17,
		467.596,
		1241.28,
		464.756
	],
	[
		475.465,
		1524.57,
		2418.23,
		2618.58,
		1939.4,
		1251.93,
		459.606,
		475.594,
		1396.18,
		2416.56,
		2637.09,
		2417.64,
		1396.21,
		459.813,
		1251.87,
		1939.39,
		2619.2,
		2417.91,
		473.044,
		1152.87,
		2011.02,
		2597.89,
		454.915,
		1140.47,
		2010.19,
		454.926,
		1152.77,
		472.959
	],
	[
		476.343,
		1533.4,
		2439.45,
		2588.07,
		1810.71,
		1272.91,
		461.802,
		476.465,
		1406.48,
		2434.97,
		2458.32,
		2436.6,
		1406.65,
		461.979,
		1272.63,
		1811.47,
		2589.48,
		2439.36,
		480.079,
		1086.61,
		1946.45,
		2604.74,
		444.321,
		1066.64,
		1945.1,
		444.097,
		1085.87,
		480.038
	],
	[
		469.269,
		1364.34,
		2200.17,
		2721.61,
		2833.08,
		1178.37,
		455.313,
		469.373,
		1293.33,
		2211.07,
		3675.29,
		2212.75,
		1293.53,
		455.485,
		1178.19,
		2836.15,
		2724.04,
		2200.75,
		444.497,
		1593.27,
		2441.94,
		2554.6,
		507.159,
		1769.13,
		2440.11,
		506.652,
		1590.97,
		444.47
	],
	[
		469.995,
		1370.02,
		2213.43,
		2689.55,
		2625.63,
		1192.56,
		456.998,
		470.102,
		1300.76,
		2222.15,
		3394.69,
		2223.37,
		1300.9,
		457.181,
		1192.51,
		2628.02,
		2691.12,
		2213.88,
		449.624,
		1497.82,
		2351.07,
		2554.77,
		497.583,
		1609.74,
		2350,
		497.253,
		1496.05,
		449.582
	],
	[
		470.513,
		1374.1,
		2223.02,
		2667.48,
		2495.2,
		1202.89,
		458.203,
		470.622,
		1306.11,
		2230.15,
		3219.1,
		2231.17,
		1306.2,
		458.397,
		1202.89,
		2497.03,
		2668.66,
		2223.38,
		453.325,
		1436.34,
		2291.13,
		2555.09,
		491.053,
		1513.82,
		2290.36,
		490.809,
		1435,
		453.277
	],
	[
		471.339,
		1380.67,
		2238.63,
		2633.95,
		2311.61,
		1219.68,
		460.133,
		471.453,
		1314.73,
		2243.21,
		2973.14,
		2244.02,
		1314.75,
		460.343,
		1219.75,
		2312.59,
		2634.8,
		2238.86,
		459.307,
		1347.8,
		2203.44,
		2556.21,
		480.968,
		1384.69,
		2202.91,
		480.852,
		1347.13,
		459.246
	],
	[
		472.392,
		1389.13,
		2259.08,
		2594.67,
		2112.78,
		1241.63,
		462.599,
		472.509,
		1325.83,
		2260.52,
		2708.61,
		2261.25,
		1325.8,
		462.823,
		1241.75,
		2113.11,
		2595.5,
		2259.25,
		467.05,
		1249.27,
		2104.89,
		2559.03,
		468.539,
		1252.99,
		2104.33,
		468.554,
		1249.15,
		466.967
	],
	[
		473.49,
		1398.06,
		2281.23,
		2558.31,
		1937.62,
		1265.22,
		465.181,
		473.605,
		1337.52,
		2279.59,
		2477.45,
		2280.53,
		1337.52,
		465.398,
		1265.29,
		1937.99,
		2559.59,
		2281.48,
		475.243,
		1160.24,
		2016.46,
		2564.19,
		455.902,
		1144.68,
		2015.55,
		455.912,
		1160.11,
		475.153
	],
	[
		474.421,
		1405.75,
		2300.83,
		2531.6,
		1808.86,
		1285.86,
		467.378,
		474.53,
		1347.52,
		2296.8,
		2308.88,
		2298.26,
		1347.66,
		467.566,
		1285.72,
		1809.94,
		2533.62,
		2301.31,
		482.264,
		1093.56,
		1951.99,
		2570.85,
		445.326,
		1070.4,
		1950.57,
		445.1,
		1092.8,
		482.218
	],
	[
		466.495,
		1238.12,
		2057.16,
		2625.81,
		2832.33,
		1197.24,
		462.455,
		466.612,
		1228.24,
		2065.8,
		3423.26,
		2067.05,
		1228.22,
		462.631,
		1197.14,
		2835.64,
		2628.65,
		2057.96,
		447.329,
		1605.52,
		2447.25,
		2514.69,
		508.195,
		1779.87,
		2445.35,
		507.687,
		1603.2,
		447.304
	],
	[
		467.27,
		1243,
		2069.35,
		2598.74,
		2624.59,
		1211.13,
		464.138,
		467.39,
		1235.38,
		2075.98,
		3160.62,
		2076.81,
		1235.3,
		464.324,
		1211.17,
		2627.23,
		2600.75,
		2070.04,
		452.445,
		1509.49,
		2356.87,
		2514.88,
		498.664,
		1618.97,
		2355.72,
		498.334,
		1507.71,
		452.405
	],
	[
		467.823,
		1246.5,
		2078.18,
		2580.06,
		2493.97,
		1221.24,
		465.342,
		467.946,
		1240.52,
		2083.33,
		2996.34,
		2083.97,
		1240.4,
		465.539,
		1221.33,
		2496.07,
		2581.71,
		2078.77,
		456.138,
		1447.62,
		2297.21,
		2515.23,
		492.163,
		1522.19,
		2296.37,
		491.918,
		1446.27,
		456.092
	],
	[
		468.706,
		1252.13,
		2092.51,
		2551.66,
		2310.12,
		1237.67,
		467.27,
		468.833,
		1248.82,
		2095.34,
		2766.33,
		2095.79,
		1248.62,
		467.484,
		1237.84,
		2311.41,
		2552.98,
		2092.99,
		462.107,
		1358.49,
		2209.88,
		2516.34,
		482.119,
		1391.94,
		2209.28,
		482.004,
		1357.81,
		462.048
	],
	[
		469.832,
		1259.37,
		2111.26,
		2518.39,
		2111.04,
		1259.15,
		469.735,
		469.962,
		1259.5,
		2111.26,
		2519.1,
		2111.66,
		1259.26,
		469.962,
		1259.37,
		2111.68,
		2519.68,
		2111.68,
		469.832,
		1259.26,
		2111.66,
		2519.1,
		469.735,
		1259.15,
		2111.04,
		469.751,
		1259.14,
		469.751
	],
	[
		471.006,
		1267.01,
		2131.51,
		2487.66,
		1935.68,
		1282.23,
		472.317,
		471.134,
		1270.76,
		2128.82,
		2303.18,
		2129.43,
		1270.55,
		472.537,
		1282.4,
		1936.34,
		2489.35,
		2132.01,
		478.005,
		1169.56,
		2023.44,
		2524.09,
		457.135,
		1149.99,
		2022.49,
		457.146,
		1169.43,
		477.917
	],
	[
		472.003,
		1273.57,
		2149.38,
		2465.23,
		1806.81,
		1302.44,
		474.516,
		472.123,
		1280.4,
		2144.69,
		2145.81,
		2145.8,
		1280.32,
		474.706,
		1302.4,
		1808.11,
		2467.61,
		2150.08,
		485.008,
		1102.36,
		1959.09,
		2530.51,
		446.583,
		1075.13,
		1957.63,
		446.356,
		1101.58,
		484.964
	],
	[
		463.676,
		1131.96,
		1930.77,
		2536.37,
		2832.07,
		1217.03,
		469.918,
		463.713,
		1168.24,
		1936.43,
		3200.25,
		1937.38,
		1168.13,
		470.117,
		1216.96,
		2835.17,
		2538.81,
		1931.27,
		450.229,
		1618.09,
		2452.78,
		2476.02,
		509.246,
		1790.89,
		2450.98,
		508.74,
		1615.84,
		450.215
	],
	[
		464.499,
		1136.19,
		1942.02,
		2513.7,
		2624,
		1230.6,
		471.598,
		464.538,
		1175.1,
		1945.8,
		2953.63,
		1946.35,
		1174.94,
		471.808,
		1230.67,
		2626.48,
		2515.4,
		1942.42,
		455.334,
		1521.48,
		2362.89,
		2476.24,
		499.76,
		1628.44,
		2361.82,
		499.433,
		1519.75,
		455.306
	],
	[
		465.087,
		1139.22,
		1950.17,
		2498.04,
		2493.17,
		1240.47,
		472.801,
		465.129,
		1180.04,
		1952.57,
		2799.43,
		1952.95,
		1179.83,
		473.021,
		1240.6,
		2495.14,
		2499.41,
		1950.48,
		459.019,
		1459.21,
		2303.51,
		2476.59,
		493.289,
		1530.76,
		2302.75,
		493.048,
		1457.92,
		458.985
	],
	[
		466.026,
		1144.1,
		1963.38,
		2474.22,
		2309.04,
		1256.52,
		474.727,
		466.072,
		1188.01,
		1963.63,
		2583.62,
		1963.84,
		1187.73,
		474.964,
		1256.72,
		2310.25,
		2475.29,
		1963.59,
		464.974,
		1369.48,
		2216.54,
		2477.7,
		483.289,
		1399.37,
		2216.02,
		483.177,
		1368.85,
		464.928
	],
	[
		467.224,
		1150.37,
		1980.65,
		2446.34,
		2109.66,
		1277.49,
		477.191,
		467.272,
		1198.28,
		1978.31,
		2351.77,
		1978.48,
		1197.95,
		477.441,
		1277.74,
		2110.27,
		2447.39,
		1980.79,
		472.68,
		1269.53,
		2118.64,
		2480.39,
		470.951,
		1265.46,
		2118.1,
		470.97,
		1269.46,
		472.611
	],
	[
		468.474,
		1156.98,
		1999.25,
		2420.71,
		1934.08,
		1300.02,
		479.772,
		468.52,
		1209.1,
		1994.52,
		2149.39,
		1994.9,
		1208.81,
		480.016,
		1300.23,
		1934.7,
		2422.15,
		1999.46,
		480.833,
		1179.15,
		2030.65,
		2485.22,
		458.39,
		1155.42,
		2029.78,
		458.404,
		1179.07,
		480.757
	],
	[
		469.535,
		1162.65,
		2015.6,
		2402.16,
		1805.06,
		1319.77,
		481.972,
		469.573,
		1218.38,
		2009.19,
		2001.95,
		2010.04,
		1218.21,
		482.187,
		1319.75,
		1806.29,
		2404.27,
		2016,
		487.818,
		1111.41,
		1966.41,
		2491.4,
		447.862,
		1079.98,
		1965.02,
		447.637,
		1110.68,
		487.785
	],
	[
		461.347,
		1057.32,
		1838.37,
		2468,
		2832.3,
		1233.87,
		476.236,
		461.122,
		1122.46,
		1840.75,
		3036.42,
		1841.74,
		1122.59,
		476.507,
		1233.84,
		2834.89,
		2469.46,
		1838.29,
		452.646,
		1628.6,
		2457.41,
		2445.39,
		510.113,
		1800.08,
		2455.88,
		509.612,
		1626.46,
		452.65
	],
	[
		462.209,
		1061.12,
		1848.94,
		2448.55,
		2623.92,
		1247.16,
		477.914,
		461.986,
		1129.08,
		1849.52,
		2801.64,
		1850.14,
		1129.17,
		478.197,
		1247.27,
		2625.95,
		2449.33,
		1848.76,
		457.742,
		1531.49,
		2367.91,
		2445.63,
		500.666,
		1636.33,
		2367.11,
		500.344,
		1529.89,
		457.733
	],
	[
		462.825,
		1063.84,
		1856.58,
		2435.1,
		2492.91,
		1256.82,
		479.115,
		462.604,
		1133.86,
		1855.86,
		2654.88,
		1856.31,
		1133.9,
		479.409,
		1256.99,
		2494.46,
		2435.59,
		1856.33,
		461.42,
		1468.9,
		2308.77,
		2445.99,
		494.22,
		1537.92,
		2308.26,
		493.984,
		1467.72,
		461.405
	],
	[
		463.81,
		1068.21,
		1868.99,
		2414.64,
		2308.51,
		1272.53,
		481.039,
		463.591,
		1141.56,
		1866.23,
		2449.56,
		1866.51,
		1141.54,
		481.35,
		1272.77,
		2309.37,
		2414.89,
		1868.63,
		467.364,
		1378.67,
		2222.1,
		2447.08,
		484.256,
		1405.56,
		2221.81,
		484.149,
		1378.15,
		467.337
	],
	[
		465.066,
		1073.83,
		1885.17,
		2390.74,
		2108.87,
		1293.05,
		483.501,
		464.848,
		1151.49,
		1879.99,
		2229.06,
		1880.23,
		1151.42,
		483.827,
		1293.35,
		2109.18,
		2391.01,
		1884.76,
		475.055,
		1278.12,
		2124.48,
		2449.72,
		471.958,
		1270.72,
		2124.15,
		471.983,
		1278.17,
		475.005
	],
	[
		466.377,
		1079.75,
		1902.58,
		2368.88,
		1933.07,
		1315.12,
		486.082,
		466.156,
		1161.96,
		1895.2,
		2036.66,
		1895.63,
		1161.93,
		486.402,
		1315.35,
		1933.41,
		2369.56,
		1902.22,
		483.191,
		1187.17,
		2036.68,
		2454.42,
		459.428,
		1159.95,
		2036,
		459.448,
		1187.19,
		483.133
	],
	[
		467.49,
		1084.81,
		1917.84,
		2353.22,
		1803.93,
		1334.47,
		488.282,
		467.261,
		1170.94,
		1908.98,
		1896.54,
		1909.86,
		1171.03,
		488.574,
		1334.48,
		1804.84,
		2354.57,
		1917.67,
		490.161,
		1118.98,
		1972.53,
		2460.41,
		448.921,
		1084.02,
		1971.33,
		448.701,
		1118.35,
		490.146
	],
	[
		476.547,
		1681.54,
		2419.21,
		2743.67,
		2779.99,
		1153.16,
		446.17,
		476.819,
		1449.24,
		2529.97,
		4200.97,
		2531.29,
		1448.77,
		446.283,
		1152.56,
		2781.46,
		2743.93,
		2417.96,
		443.13,
		1567.57,
		2303.71,
		2455.75,
		506.973,
		1714.55,
		2302.3,
		506.474,
		1565.52,
		443.125
	],
	[
		477.238,
		1691,
		2437.49,
		2710.04,
		2572.67,
		1166.86,
		447.86,
		477.513,
		1457.74,
		2542.24,
		3876.08,
		2543.03,
		1457.2,
		447.984,
		1166.38,
		2573.55,
		2709.4,
		2436.07,
		448.061,
		1472.58,
		2226.59,
		2460.97,
		497.494,
		1567.95,
		2225.86,
		497.173,
		1471.03,
		448.041
	],
	[
		477.732,
		1697.82,
		2450.78,
		2686.84,
		2442.45,
		1176.83,
		449.071,
		478.011,
		1463.87,
		2551.11,
		3672.84,
		2551.67,
		1463.27,
		449.207,
		1176.4,
		2442.83,
		2685.83,
		2449.24,
		451.622,
		1411.41,
		2175.34,
		2464.89,
		491.029,
		1478.93,
		2174.88,
		490.792,
		1410.26,
		451.596
	],
	[
		478.522,
		1708.84,
		2472.45,
		2651.56,
		2259.35,
		1193.08,
		451.013,
		478.806,
		1473.77,
		2565.61,
		3388.28,
		2565.94,
		1473.07,
		451.167,
		1192.7,
		2258.99,
		2650.26,
		2470.75,
		457.381,
		1323.32,
		2099.82,
		2471.69,
		481.039,
		1358.11,
		2099.57,
		480.928,
		1322.8,
		457.343
	],
	[
		479.53,
		1723.11,
		2500.97,
		2610.14,
		2061.34,
		1214.34,
		453.503,
		479.818,
		1486.54,
		2584.85,
		3082.43,
		2585.11,
		1485.78,
		453.671,
		1214,
		2060.43,
		2608.91,
		2499.18,
		464.843,
		1225.3,
		2014.2,
		2481.67,
		468.715,
		1233.72,
		2013.9,
		468.732,
		1225.3,
		464.784
	],
	[
		480.583,
		1738.29,
		2531.99,
		2571.7,
		1887.17,
		1237.23,
		456.117,
		480.871,
		1500.03,
		2606.11,
		2815.38,
		2606.62,
		1499.3,
		456.279,
		1236.84,
		1886.4,
		2571.01,
		2530.29,
		472.75,
		1136.76,
		1936.71,
		2494.15,
		456.168,
		1130.53,
		1936.07,
		456.182,
		1136.75,
		472.685
	],
	[
		481.478,
		1751.42,
		2559.53,
		2543.36,
		1759.35,
		1257.3,
		458.347,
		481.76,
		1511.6,
		2625.36,
		2620.81,
		2626.47,
		1511.01,
		458.481,
		1256.69,
		1759.34,
		2543.48,
		2558.07,
		479.536,
		1070.47,
		1879.85,
		2506.89,
		445.652,
		1059.28,
		1878.71,
		445.432,
		1069.86,
		479.515
	],
	[
		474.792,
		1547.85,
		2300.11,
		2677.04,
		2776.93,
		1164.02,
		450.644,
		474.962,
		1388.93,
		2383.49,
		3944.28,
		2385.22,
		1388.96,
		450.79,
		1163.57,
		2778.83,
		2677.99,
		2299.64,
		445.091,
		1576.77,
		2312.44,
		2436.49,
		507.829,
		1724.56,
		2310.93,
		507.327,
		1574.65,
		445.074
	],
	[
		475.528,
		1556.09,
		2317.06,
		2646.7,
		2569.51,
		1177.52,
		452.334,
		475.702,
		1397.22,
		2394.9,
		3637.52,
		2396.11,
		1397.18,
		452.492,
		1177.19,
		2570.81,
		2646.78,
		2316.44,
		450.015,
		1481.35,
		2235.08,
		2441.4,
		498.39,
		1576.47,
		2234.26,
		498.066,
		1479.74,
		449.984
	],
	[
		476.055,
		1562.03,
		2329.38,
		2625.75,
		2439.23,
		1187.34,
		453.546,
		476.232,
		1403.2,
		2403.14,
		3445.72,
		2404.12,
		1403.1,
		453.715,
		1187.07,
		2440.03,
		2625.46,
		2328.64,
		453.571,
		1419.88,
		2183.66,
		2445.11,
		491.951,
		1486.59,
		2183.12,
		491.712,
		1418.68,
		453.534
	],
	[
		476.898,
		1571.62,
		2349.45,
		2593.86,
		2256.04,
		1203.35,
		455.49,
		477.08,
		1412.85,
		2416.61,
		3177.34,
		2417.36,
		1412.68,
		455.676,
		1203.14,
		2256.1,
		2593.28,
		2348.57,
		459.322,
		1331.34,
		2107.89,
		2451.56,
		481.999,
		1364.68,
		2107.56,
		481.886,
		1330.77,
		459.272
	],
	[
		477.974,
		1584.03,
		2375.84,
		2556.41,
		2057.96,
		1224.29,
		457.982,
		478.16,
		1425.32,
		2434.52,
		2889.09,
		2435.19,
		1425.09,
		458.183,
		1224.12,
		2057.46,
		2555.87,
		2374.88,
		466.772,
		1232.79,
		2021.96,
		2461.05,
		469.716,
		1239.24,
		2021.58,
		469.733,
		1232.74,
		466.701
	],
	[
		479.098,
		1597.21,
		2404.49,
		2521.68,
		1883.76,
		1246.84,
		460.599,
		479.283,
		1438.51,
		2454.31,
		2637.59,
		2455.22,
		1438.31,
		460.794,
		1246.62,
		1883.36,
		2521.64,
		2403.62,
		474.666,
		1143.73,
		1944.16,
		2472.99,
		457.204,
		1135.23,
		1943.45,
		457.216,
		1143.67,
		474.589
	],
	[
		480.054,
		1608.59,
		2429.88,
		2496.16,
		1755.94,
		1266.61,
		462.832,
		480.233,
		1449.82,
		2472.27,
		2454.47,
		2473.72,
		1449.76,
		462.999,
		1266.18,
		1756.24,
		2496.88,
		2429.25,
		481.44,
		1077.04,
		1887.06,
		2485.2,
		446.711,
		1063.44,
		1885.86,
		446.488,
		1076.38,
		481.407
	],
	[
		473.575,
		1465.62,
		2223.04,
		2632.06,
		2774.83,
		1171.81,
		453.852,
		473.702,
		1349.21,
		2289.52,
		3780.35,
		2291.31,
		1349.39,
		454.015,
		1171.47,
		2777.07,
		2633.55,
		2223.03,
		446.485,
		1583.36,
		2318.85,
		2423.43,
		508.436,
		1731.76,
		2317.27,
		507.932,
		1581.2,
		446.461
	],
	[
		474.344,
		1473.15,
		2239.14,
		2603.88,
		2567.33,
		1185.16,
		455.543,
		474.475,
		1357.34,
		2300.36,
		3485.24,
		2301.64,
		1357.46,
		455.717,
		1184.95,
		2568.97,
		2604.51,
		2238.99,
		451.404,
		1487.62,
		2241.3,
		2428.14,
		499.026,
		1582.59,
		2240.41,
		498.701,
		1485.98,
		451.366
	],
	[
		474.895,
		1478.57,
		2250.83,
		2584.4,
		2437,
		1194.88,
		456.755,
		475.028,
		1363.22,
		2308.19,
		3300.81,
		2309.25,
		1363.28,
		456.94,
		1194.72,
		2438.13,
		2584.67,
		2250.58,
		454.957,
		1425.95,
		2189.76,
		2431.69,
		492.606,
		1492.1,
		2189.15,
		492.366,
		1424.71,
		454.913
	],
	[
		475.775,
		1487.32,
		2269.89,
		2554.74,
		2253.76,
		1210.7,
		458.699,
		475.912,
		1372.71,
		2321,
		3042.82,
		2321.84,
		1372.69,
		458.902,
		1210.61,
		2254.14,
		2554.71,
		2269.5,
		460.702,
		1337.09,
		2113.79,
		2437.9,
		482.681,
		1369.4,
		2113.39,
		482.568,
		1336.48,
		460.646
	],
	[
		476.899,
		1498.64,
		2294.93,
		2519.91,
		2055.62,
		1231.41,
		461.193,
		477.04,
		1384.96,
		2338.04,
		2765.87,
		2338.79,
		1384.89,
		461.409,
		1231.37,
		2055.44,
		2519.89,
		2294.47,
		468.143,
		1238.15,
		2027.62,
		2447.06,
		470.429,
		1243.2,
		2027.19,
		470.444,
		1238.08,
		468.067
	],
	[
		478.074,
		1510.66,
		2322.09,
		2487.63,
		1881.4,
		1253.71,
		463.812,
		478.214,
		1397.92,
		2356.89,
		2524.33,
		2357.86,
		1397.89,
		464.022,
		1253.61,
		1881.28,
		2488.08,
		2321.72,
		476.028,
		1148.73,
		1949.59,
		2458.61,
		457.941,
		1138.6,
		1948.83,
		457.953,
		1148.65,
		475.945
	],
	[
		479.073,
		1521.03,
		2346.12,
		2463.97,
		1753.57,
		1273.27,
		466.049,
		479.207,
		1409.05,
		2374,
		2348.54,
		2375.5,
		1409.16,
		466.231,
		1272.96,
		1754.13,
		2465.15,
		2345.98,
		482.795,
		1081.74,
		1892.32,
		2470.47,
		447.464,
		1066.41,
		1891.06,
		447.24,
		1081.06,
		482.754
	],
	[
		471.658,
		1352.32,
		2111.68,
		2564.4,
		2771.69,
		1184.34,
		459.009,
		471.769,
		1290.88,
		2155.1,
		3546.91,
		2156.71,
		1291.05,
		459.183,
		1184.13,
		2774.4,
		2566.62,
		2112.2,
		448.698,
		1593.88,
		2329.24,
		2403.51,
		509.398,
		1743.29,
		2327.54,
		508.892,
		1591.67,
		448.668
	],
	[
		472.478,
		1358.9,
		2126.58,
		2539.35,
		2564.05,
		1197.45,
		460.699,
		472.592,
		1298.77,
		2165.12,
		3268.54,
		2166.25,
		1298.88,
		460.885,
		1197.38,
		2566.15,
		2540.75,
		2126.97,
		453.611,
		1497.66,
		2251.39,
		2407.89,
		500.034,
		1592.39,
		2250.38,
		499.707,
		1495.97,
		453.567
	],
	[
		473.064,
		1363.65,
		2137.4,
		2522.03,
		2433.65,
		1206.99,
		461.912,
		473.181,
		1304.48,
		2172.36,
		3094.66,
		2173.28,
		1304.54,
		462.108,
		1206.98,
		2435.24,
		2523.06,
		2137.7,
		457.158,
		1435.65,
		2199.63,
		2411.22,
		493.644,
		1500.91,
		2198.91,
		493.402,
		1434.37,
		457.108
	],
	[
		474.003,
		1371.3,
		2155.02,
		2495.63,
		2250.3,
		1222.53,
		463.858,
		474.124,
		1313.69,
		2184.21,
		2851.56,
		2184.93,
		1313.67,
		464.071,
		1222.59,
		2251.15,
		2496.35,
		2155.2,
		462.894,
		1346.28,
		2123.34,
		2417.04,
		483.763,
		1376.95,
		2122.83,
		483.648,
		1345.63,
		462.832
	],
	[
		475.202,
		1381.19,
		2178.15,
		2464.63,
		2052.07,
		1242.86,
		466.354,
		475.327,
		1325.6,
		2199.99,
		2590.75,
		2200.63,
		1325.53,
		466.58,
		1242.96,
		2052.34,
		2465.33,
		2178.26,
		470.323,
		1246.74,
		2036.78,
		2425.69,
		471.558,
		1249.53,
		2036.25,
		471.573,
		1246.63,
		470.24
	],
	[
		476.457,
		1391.67,
		2203.2,
		2435.97,
		1877.79,
		1264.75,
		468.976,
		476.58,
		1338.2,
		2217.46,
		2363.46,
		2218.32,
		1338.17,
		469.196,
		1264.81,
		1878.09,
		2437.09,
		2203.39,
		478.193,
		1156.73,
		1958.37,
		2436.66,
		459.111,
		1143.97,
		1957.52,
		459.121,
		1156.61,
		478.104
	],
	[
		477.524,
		1400.71,
		2225.33,
		2415.05,
		1749.94,
		1283.97,
		471.217,
		477.64,
		1349.03,
		2233.35,
		2198.13,
		2234.71,
		1349.14,
		471.408,
		1283.81,
		1750.87,
		2416.86,
		2225.74,
		484.947,
		1089.28,
		1900.8,
		2447.97,
		448.66,
		1071.17,
		1899.46,
		448.433,
		1088.56,
		484.9
	],
	[
		469.259,
		1233.03,
		1987.53,
		2485.02,
		2768.1,
		1200.46,
		465.63,
		469.378,
		1224.48,
		2007.28,
		3291.81,
		2008.52,
		1224.46,
		465.808,
		1200.35,
		2771.11,
		2487.69,
		1988.3,
		451.494,
		1607.25,
		2342.55,
		2379.43,
		510.606,
		1757.96,
		2340.75,
		510.098,
		1605.01,
		451.465
	],
	[
		470.141,
		1238.68,
		2001.13,
		2463.5,
		2560.28,
		1213.25,
		467.321,
		470.263,
		1232.08,
		2016.39,
		3031.9,
		2017.18,
		1232,
		467.51,
		1213.29,
		2562.69,
		2465.38,
		2001.78,
		456.398,
		1510.41,
		2264.3,
		2383.44,
		501.3,
		1604.86,
		2263.2,
		500.972,
		1508.7,
		456.355
	],
	[
		470.773,
		1242.75,
		2011,
		2448.59,
		2429.76,
		1222.56,
		468.534,
		470.897,
		1237.57,
		2022.97,
		2869.65,
		2023.57,
		1237.44,
		468.734,
		1222.66,
		2431.68,
		2450.13,
		2011.56,
		459.939,
		1447.98,
		2212.26,
		2386.48,
		494.949,
		1512.12,
		2211.46,
		494.706,
		1446.68,
		459.89
	],
	[
		471.784,
		1249.31,
		2027.07,
		2425.87,
		2246.26,
		1237.72,
		470.481,
		471.913,
		1246.44,
		2033.76,
		2642.94,
		2034.17,
		1246.24,
		470.698,
		1237.89,
		2247.45,
		2427.1,
		2027.51,
		465.663,
		1357.97,
		2135.55,
		2391.85,
		485.124,
		1386.53,
		2134.97,
		485.009,
		1357.31,
		465.603
	],
	[
		473.077,
		1257.78,
		2048.13,
		2399.22,
		2047.89,
		1257.56,
		472.98,
		473.209,
		1257.92,
		2048.13,
		2399.88,
		2048.48,
		1257.66,
		473.209,
		1257.78,
		2048.51,
		2400.42,
		2048.51,
		473.077,
		1257.66,
		2048.48,
		2399.88,
		472.98,
		1257.56,
		2047.89,
		472.995,
		1257.54,
		472.995
	],
	[
		474.43,
		1266.75,
		2070.9,
		2374.68,
		1873.52,
		1278.92,
		475.607,
		474.56,
		1270.07,
		2064.08,
		2188.22,
		2064.65,
		1269.85,
		475.829,
		1279.09,
		1874.15,
		2376.25,
		2071.36,
		480.93,
		1166.91,
		1969.6,
		2410.15,
		460.584,
		1150.8,
		1968.69,
		460.595,
		1166.78,
		480.841
	],
	[
		475.582,
		1274.47,
		2090.96,
		2356.9,
		1745.65,
		1297.68,
		477.852,
		475.704,
		1280.52,
		2078.6,
		2034.35,
		2079.65,
		1280.43,
		478.045,
		1297.64,
		1746.83,
		2359.12,
		2091.63,
		487.667,
		1098.88,
		1911.64,
		2420.8,
		450.167,
		1077.19,
		1910.25,
		449.939,
		1098.14,
		487.62
	],
	[
		466.825,
		1131.35,
		1875.69,
		2409.73,
		2764.89,
		1217.42,
		472.573,
		466.86,
		1163.17,
		1875.77,
		3066.5,
		1876.76,
		1163.08,
		472.774,
		1217.34,
		2767.74,
		2412.1,
		1876.21,
		454.376,
		1621.09,
		2356.28,
		2355.65,
		511.841,
		1773.18,
		2354.56,
		511.333,
		1618.89,
		454.357
	],
	[
		467.769,
		1136.24,
		1888.14,
		2391.39,
		2556.86,
		1229.87,
		474.264,
		467.807,
		1170.46,
		1884.06,
		2823.05,
		1884.63,
		1170.32,
		474.476,
		1229.94,
		2559.14,
		2393.03,
		1888.55,
		459.272,
		1523.62,
		2277.62,
		2359.28,
		502.595,
		1617.76,
		2276.6,
		502.268,
		1521.95,
		459.239
	],
	[
		468.446,
		1139.77,
		1897.18,
		2378.68,
		2426.2,
		1238.93,
		475.477,
		468.486,
		1175.74,
		1890.06,
		2671.16,
		1890.45,
		1175.54,
		475.7,
		1239.07,
		2428.02,
		2380,
		1897.51,
		462.805,
		1460.76,
		2225.31,
		2362.06,
		496.283,
		1523.71,
		2224.57,
		496.043,
		1459.5,
		462.768
	],
	[
		469.53,
		1145.45,
		1911.88,
		2359.31,
		2242.53,
		1253.68,
		477.425,
		469.574,
		1184.26,
		1899.89,
		2459.02,
		1900.1,
		1184,
		477.665,
		1253.89,
		2243.67,
		2360.35,
		1912.1,
		468.518,
		1370.09,
		2148.17,
		2366.98,
		486.517,
		1396.45,
		2147.66,
		486.404,
		1369.47,
		468.469
	],
	[
		470.917,
		1152.79,
		1931.14,
		2336.64,
		2043.99,
		1272.99,
		479.925,
		470.964,
		1195.3,
		1913,
		2231.73,
		1913.17,
		1194.98,
		480.178,
		1273.25,
		2044.59,
		2337.65,
		1931.29,
		475.916,
		1268.99,
		2060.6,
		2374.42,
		474.436,
		1265.86,
		2060.07,
		474.455,
		1268.92,
		475.846
	],
	[
		472.369,
		1160.54,
		1951.91,
		2315.87,
		1869.51,
		1293.78,
		482.556,
		472.413,
		1206.99,
		1927.57,
		2033.93,
		1927.95,
		1206.71,
		482.802,
		1293.99,
		1870.11,
		2317.24,
		1952.14,
		483.751,
		1177.48,
		1981.21,
		2384.01,
		462.095,
		1157.85,
		1980.37,
		462.108,
		1177.4,
		483.673
	],
	[
		473.606,
		1167.22,
		1970.19,
		2300.98,
		1741.58,
		1312.06,
		484.806,
		473.643,
		1217.05,
		1940.87,
		1890.22,
		1941.71,
		1216.89,
		485.024,
		1312.05,
		1742.7,
		2302.99,
		1970.6,
		490.473,
		1108.85,
		1922.87,
		2394.02,
		451.714,
		1083.42,
		1921.54,
		451.487,
		1108.15,
		490.436
	],
	[
		464.815,
		1059.12,
		1792.64,
		2351.4,
		2762.64,
		1231.88,
		478.469,
		464.588,
		1116.32,
		1778.64,
		2901.27,
		1779.67,
		1116.48,
		478.741,
		1231.82,
		2764.96,
		2352.86,
		1792.62,
		456.793,
		1632.73,
		2367.75,
		2336.49,
		512.867,
		1785.98,
		2366.3,
		512.363,
		1630.64,
		456.792
	],
	[
		465.81,
		1063.51,
		1804.27,
		2335.43,
		2554.4,
		1244.04,
		480.159,
		465.585,
		1123.37,
		1786.33,
		2670,
		1786.96,
		1123.47,
		480.444,
		1244.13,
		2556.2,
		2336.22,
		1804.14,
		461.682,
		1534.73,
		2288.77,
		2339.83,
		503.671,
		1628.62,
		2287.99,
		503.35,
		1533.18,
		461.667
	],
	[
		466.523,
		1066.67,
		1812.7,
		2324.35,
		2423.63,
		1252.88,
		481.372,
		466.3,
		1128.47,
		1791.89,
		2525.75,
		1792.35,
		1128.52,
		481.668,
		1253.04,
		2425,
		2324.85,
		1812.5,
		465.21,
		1471.51,
		2236.23,
		2342.39,
		497.394,
		1533.46,
		2235.73,
		497.158,
		1470.37,
		465.19
	],
	[
		467.667,
		1071.76,
		1826.41,
		2307.48,
		2239.78,
		1267.28,
		483.32,
		467.446,
		1136.71,
		1801.01,
		2324.36,
		1801.3,
		1136.69,
		483.634,
		1267.51,
		2240.53,
		2307.74,
		1826.11,
		470.913,
		1380.29,
		2158.74,
		2346.97,
		487.676,
		1404.78,
		2158.45,
		487.569,
		1379.79,
		470.883
	],
	[
		469.131,
		1078.33,
		1844.35,
		2287.79,
		2041.08,
		1286.12,
		485.822,
		468.911,
		1147.38,
		1813.19,
		2108.69,
		1813.44,
		1147.32,
		486.149,
		1286.39,
		2041.35,
		2288.06,
		1843.98,
		478.298,
		1278.54,
		2070.75,
		2353.94,
		475.65,
		1272.83,
		2070.43,
		475.674,
		1278.57,
		478.246
	],
	[
		470.665,
		1085.27,
		1863.69,
		2269.86,
		1866.48,
		1306.43,
		488.455,
		470.441,
		1158.69,
		1826.75,
		1921.09,
		1827.19,
		1158.67,
		488.777,
		1306.64,
		1866.77,
		2270.5,
		1863.38,
		486.119,
		1186.39,
		1990.96,
		2362.99,
		463.354,
		1163.77,
		1990.31,
		463.374,
		1186.41,
		486.059
	],
	[
		471.971,
		1091.24,
		1880.67,
		2257.15,
		1738.49,
		1324.29,
		490.708,
		471.739,
		1168.42,
		1839.14,
		1784.84,
		1840.01,
		1168.53,
		491.003,
		1324.28,
		1739.28,
		2258.43,
		1880.54,
		492.826,
		1117.25,
		1932.3,
		2372.49,
		453.004,
		1088.65,
		1931.15,
		452.781,
		1116.64,
		492.808
	],
	[
		478.582,
		1634.05,
		2259.34,
		2532.45,
		2714.63,
		1167.55,
		452.171,
		478.869,
		1449.24,
		2472.33,
		4064.37,
		2473.59,
		1448.71,
		452.288,
		1166.87,
		2715.53,
		2532.51,
		2258.15,
		448.595,
		1565.9,
		2162.4,
		2258.46,
		509.341,
		1674.73,
		2161.17,
		508.846,
		1563.99,
		448.588
	],
	[
		479.364,
		1644.88,
		2279.47,
		2508.83,
		2506.92,
		1179.92,
		453.871,
		479.655,
		1458.33,
		2483.29,
		3740.81,
		2484,
		1457.72,
		454,
		1179.38,
		2507.32,
		2508.06,
		2278.11,
		453.254,
		1470.05,
		2100.13,
		2267.97,
		500.102,
		1539.52,
		2099.5,
		499.786,
		1468.63,
		453.233
	],
	[
		479.924,
		1652.72,
		2294.14,
		2492.44,
		2376.59,
		1188.93,
		455.093,
		480.219,
		1464.91,
		2491.21,
		3538.76,
		2491.68,
		1464.24,
		455.234,
		1188.45,
		2376.59,
		2491.33,
		2292.67,
		456.619,
		1408.28,
		2058.35,
		2274.98,
		493.797,
		1456.6,
		2057.96,
		493.564,
		1407.23,
		456.593
	],
	[
		480.823,
		1665.44,
		2318.14,
		2467.4,
		2193.56,
		1203.63,
		457.059,
		481.123,
		1475.56,
		2504.19,
		3256.36,
		2504.44,
		1474.8,
		457.217,
		1203.2,
		2192.95,
		2466.03,
		2316.51,
		462.064,
		1319.27,
		1996.21,
		2286.69,
		484.042,
		1343.07,
		1996,
		483.933,
		1318.8,
		462.027
	],
	[
		481.975,
		1681.99,
		2349.81,
		2437.92,
		1995.99,
		1222.89,
		459.589,
		482.28,
		1489.37,
		2521.51,
		2953.55,
		2521.7,
		1488.54,
		459.762,
		1222.5,
		1994.94,
		2436.61,
		2348.09,
		469.125,
		1220.14,
		1924.92,
		2302.81,
		471.978,
		1224.96,
		1924.67,
		471.997,
		1220.16,
		469.068
	],
	[
		483.183,
		1699.67,
		2384.3,
		2410.63,
		1822.61,
		1243.69,
		462.257,
		483.488,
		1504.04,
		2540.78,
		2689.83,
		2541.22,
		1503.24,
		462.426,
		1243.24,
		1821.69,
		2409.78,
		2382.65,
		476.619,
		1130.53,
		1859.65,
		2321.48,
		459.654,
		1125.99,
		1859.1,
		459.669,
		1130.54,
		476.556
	],
	[
		484.212,
		1715.02,
		2414.89,
		2390.71,
		1695.67,
		1261.99,
		464.545,
		484.513,
		1516.69,
		2558.38,
		2498.17,
		2559.39,
		1516.02,
		464.687,
		1261.32,
		1695.39,
		2390.59,
		2413.47,
		483.062,
		1063.4,
		1811.35,
		2339.22,
		449.288,
		1057.12,
		1810.34,
		449.07,
		1062.86,
		483.041
	],
	[
		477.154,
		1515.33,
		2164.83,
		2481.17,
		2709.12,
		1176.04,
		456.179,
		477.339,
		1387.93,
		2322.79,
		3803.39,
		2324.42,
		1387.9,
		456.329,
		1175.52,
		2710.49,
		2481.89,
		2164.34,
		450.502,
		1575.88,
		2176.19,
		2251.06,
		510.343,
		1687.6,
		2174.87,
		509.844,
		1573.9,
		450.483
	],
	[
		477.993,
		1524.84,
		2183.51,
		2459.51,
		2501.4,
		1188.19,
		457.881,
		478.183,
		1396.81,
		2332.87,
		3498.56,
		2333.95,
		1396.7,
		458.043,
		1187.82,
		2502.25,
		2459.43,
		2182.87,
		455.156,
		1479.56,
		2113.19,
		2260.08,
		501.156,
		1550.45,
		2112.48,
		500.838,
		1478.07,
		455.123
	],
	[
		478.596,
		1531.72,
		2197.13,
		2444.47,
		2371.07,
		1197.04,
		459.105,
		478.788,
		1403.24,
		2340.16,
		3308.33,
		2341.01,
		1403.08,
		459.278,
		1196.73,
		2371.51,
		2444.05,
		2196.39,
		458.517,
		1417.47,
		2070.93,
		2266.73,
		494.886,
		1466.42,
		2070.46,
		494.652,
		1416.36,
		458.479
	],
	[
		479.562,
		1542.88,
		2219.4,
		2421.49,
		2188.05,
		1211.48,
		461.074,
		479.76,
		1413.65,
		2352.1,
		3042.64,
		2352.73,
		1413.41,
		461.265,
		1211.23,
		2187.88,
		2420.8,
		2218.51,
		463.954,
		1327.97,
		2008.08,
		2277.86,
		485.183,
		1351.46,
		2007.79,
		485.072,
		1327.45,
		463.905
	],
	[
		480.801,
		1557.38,
		2248.76,
		2394.45,
		1990.52,
		1230.41,
		463.61,
		481.003,
		1427.17,
		2368.06,
		2757.99,
		2368.62,
		1426.86,
		463.815,
		1230.19,
		1989.89,
		2393.79,
		2247.8,
		471.005,
		1228.25,
		1935.98,
		2293.22,
		473.176,
		1231.96,
		1935.66,
		473.193,
		1228.23,
		470.936
	],
	[
		482.101,
		1572.85,
		2280.7,
		2369.45,
		1817.2,
		1250.84,
		466.285,
		482.302,
		1441.53,
		2385.84,
		2510.32,
		2386.64,
		1441.27,
		466.485,
		1250.56,
		1816.66,
		2369.24,
		2279.81,
		478.487,
		1138.07,
		1869.97,
		2311.08,
		460.901,
		1131.91,
		1869.35,
		460.914,
		1138.04,
		478.411
	],
	[
		483.209,
		1586.27,
		2308.99,
		2351.29,
		1690.33,
		1268.82,
		468.579,
		483.406,
		1453.94,
		2402.11,
		2330.45,
		2403.43,
		1453.8,
		468.753,
		1268.34,
		1690.38,
		2351.76,
		2308.34,
		484.918,
		1070.48,
		1821.11,
		2328.09,
		450.567,
		1062.33,
		1820.03,
		450.346,
		1069.9,
		484.884
	],
	[
		476.178,
		1441.18,
		2102.51,
		2446.07,
		2705.24,
		1182.13,
		459.059,
		476.318,
		1347.45,
		2226.83,
		3636.82,
		2228.51,
		1347.58,
		459.225,
		1181.73,
		2706.99,
		2447.33,
		2102.46,
		451.866,
		1583.06,
		2186.24,
		2246.06,
		511.059,
		1696.9,
		2184.83,
		510.558,
		1581.04,
		451.84
	],
	[
		477.059,
		1449.9,
		2120.26,
		2425.71,
		2497.5,
		1194.12,
		460.763,
		477.202,
		1356.17,
		2236.33,
		3344.05,
		2237.49,
		1356.23,
		460.941,
		1193.87,
		2498.73,
		2426.18,
		2120.07,
		456.517,
		1486.41,
		2122.71,
		2254.73,
		501.91,
		1558.35,
		2121.91,
		501.59,
		1484.88,
		456.476
	],
	[
		477.691,
		1456.21,
		2133.2,
		2411.57,
		2367.18,
		1202.86,
		461.988,
		477.838,
		1362.49,
		2243.21,
		3161.43,
		2244.13,
		1362.5,
		462.177,
		1202.67,
		2367.98,
		2411.7,
		2132.91,
		459.874,
		1424.1,
		2080.09,
		2261.13,
		495.666,
		1473.51,
		2079.54,
		495.429,
		1422.95,
		459.829
	],
	[
		478.706,
		1466.43,
		2154.36,
		2389.96,
		2184.17,
		1217.11,
		463.96,
		478.857,
		1372.73,
		2254.48,
		2906.48,
		2255.19,
		1372.66,
		464.166,
		1216.98,
		2184.35,
		2389.81,
		2153.93,
		465.307,
		1334.25,
		2016.72,
		2271.86,
		485.999,
		1357.51,
		2016.36,
		485.887,
		1333.69,
		465.251
	],
	[
		480.007,
		1479.72,
		2182.24,
		2364.55,
		1986.66,
		1235.78,
		466.499,
		480.162,
		1386.03,
		2269.55,
		2633.48,
		2270.19,
		1385.9,
		466.719,
		1235.7,
		1986.37,
		2364.41,
		2181.74,
		472.35,
		1234.11,
		1944.03,
		2286.7,
		474.033,
		1237,
		1943.64,
		474.049,
		1234.05,
		472.274
	],
	[
		481.373,
		1493.89,
		2212.54,
		2341.1,
		1813.38,
		1255.95,
		469.179,
		481.527,
		1400.17,
		2286.37,
		2396.08,
		2287.23,
		1400.08,
		469.394,
		1255.81,
		1813.15,
		2341.37,
		2212.13,
		479.823,
		1143.51,
		1877.48,
		2303.98,
		461.794,
		1136.17,
		1876.79,
		461.806,
		1143.45,
		479.741
	],
	[
		482.538,
		1506.17,
		2239.37,
		2324.12,
		1686.56,
		1273.71,
		471.478,
		482.686,
		1412.38,
		2301.77,
		2223.76,
		2303.14,
		1412.43,
		471.666,
		1273.36,
		1686.89,
		2325.05,
		2239.18,
		486.247,
		1075.6,
		1828.21,
		2320.49,
		451.484,
		1066.08,
		1827.07,
		451.261,
		1074.99,
		486.206
	],
	[
		474.653,
		1337.54,
		2010.87,
		2392.56,
		2699.21,
		1191.94,
		463.7,
		474.772,
		1287.84,
		2089.55,
		3399.82,
		2091.09,
		1287.98,
		463.877,
		1191.7,
		2701.51,
		2394.55,
		2011.34,
		454.047,
		1594.63,
		2202.52,
		2238.41,
		512.2,
		1711.93,
		2200.97,
		511.696,
		1592.53,
		454.013
	],
	[
		475.6,
		1345.22,
		2027.29,
		2374.13,
		2491.46,
		1203.68,
		465.406,
		475.721,
		1296.32,
		2098.22,
		3124.35,
		2099.26,
		1296.39,
		465.595,
		1203.59,
		2493.22,
		2375.35,
		2027.63,
		458.691,
		1497.45,
		2138.12,
		2246.54,
		503.113,
		1571.09,
		2137.2,
		502.79,
		1495.86,
		458.644
	],
	[
		476.279,
		1350.77,
		2039.26,
		2361.32,
		2361.13,
		1212.23,
		466.633,
		476.404,
		1302.46,
		2104.5,
		2952.64,
		2105.32,
		1302.48,
		466.833,
		1212.21,
		2362.46,
		2362.2,
		2039.51,
		462.045,
		1434.77,
		2094.93,
		2252.55,
		496.909,
		1484.95,
		2094.26,
		496.67,
		1433.56,
		461.993
	],
	[
		477.37,
		1359.75,
		2058.82,
		2341.75,
		2178.12,
		1226.16,
		468.608,
		477.499,
		1312.42,
		2114.8,
		2713.07,
		2115.41,
		1312.36,
		468.824,
		1226.21,
		2178.82,
		2342.35,
		2058.95,
		467.469,
		1344.36,
		2030.72,
		2262.65,
		487.302,
		1367.26,
		2030.25,
		487.189,
		1343.75,
		467.407
	],
	[
		478.77,
		1371.43,
		2084.58,
		2318.76,
		1980.64,
		1244.44,
		471.152,
		478.903,
		1325.36,
		2128.59,
		2456.75,
		2129.14,
		1325.25,
		471.382,
		1244.53,
		1980.85,
		2319.35,
		2084.64,
		474.502,
		1243.54,
		1957.07,
		2276.67,
		475.403,
		1245.13,
		1956.58,
		475.418,
		1243.44,
		474.419
	],
	[
		480.241,
		1383.87,
		2112.55,
		2297.61,
		1807.42,
		1264.17,
		473.839,
		480.372,
		1339.13,
		2144,
		2234.02,
		2144.77,
		1339.06,
		474.063,
		1264.2,
		1807.65,
		2298.57,
		2112.69,
		481.962,
		1152.29,
		1889.64,
		2293.07,
		463.221,
		1143.04,
		1888.86,
		463.232,
		1152.19,
		481.872
	],
	[
		481.497,
		1394.64,
		2137.28,
		2282.39,
		1680.67,
		1281.56,
		476.146,
		481.622,
		1351.04,
		2158.16,
		2072.47,
		2159.41,
		1351.1,
		476.342,
		1281.38,
		1681.4,
		2283.97,
		2137.64,
		488.373,
		1083.86,
		1839.71,
		2308.79,
		452.951,
		1072.12,
		1838.48,
		452.725,
		1083.2,
		488.324
	],
	[
		472.763,
		1226.59,
		1906.44,
		2328.69,
		2691.9,
		1204.6,
		469.678,
		472.883,
		1219.78,
		1938.61,
		3141.12,
		1939.84,
		1219.76,
		469.859,
		1204.48,
		2694.59,
		2331.18,
		1907.18,
		456.824,
		1609.46,
		2223.48,
		2229.04,
		513.647,
		1731.29,
		2221.83,
		513.14,
		1607.31,
		456.788
	],
	[
		473.792,
		1233.21,
		1921.41,
		2312.48,
		2484.11,
		1215.99,
		471.386,
		473.915,
		1227.94,
		1946.35,
		2884.75,
		1947.12,
		1227.86,
		471.579,
		1216.03,
		2486.25,
		2314.22,
		1922.03,
		461.462,
		1511.61,
		2157.97,
		2236.52,
		504.638,
		1587.5,
		2156.95,
		504.313,
		1509.98,
		461.413
	],
	[
		474.53,
		1237.99,
		1932.31,
		2301.21,
		2353.77,
		1224.29,
		472.615,
		474.657,
		1233.86,
		1951.96,
		2725.06,
		1952.52,
		1233.72,
		472.818,
		1224.4,
		2355.48,
		2302.62,
		1932.84,
		464.81,
		1448.47,
		2114.05,
		2242.05,
		498.487,
		1499.65,
		2113.28,
		498.246,
		1447.23,
		464.756
	],
	[
		475.718,
		1245.74,
		1950.11,
		2283.99,
		2170.76,
		1237.83,
		474.594,
		475.848,
		1243.45,
		1961.18,
		2502.41,
		1961.55,
		1243.24,
		474.813,
		1238.01,
		2171.85,
		2285.12,
		1950.53,
		470.224,
		1357.34,
		2048.75,
		2251.39,
		488.957,
		1379.79,
		2048.19,
		488.843,
		1356.71,
		470.161
	],
	[
		477.243,
		1255.79,
		1973.54,
		2263.79,
		1973.3,
		1255.57,
		477.145,
		477.376,
		1255.93,
		1973.54,
		2264.4,
		1973.86,
		1255.67,
		477.376,
		1255.79,
		1973.9,
		2264.9,
		1973.9,
		477.243,
		1255.67,
		1973.86,
		2264.4,
		477.145,
		1255.57,
		1973.3,
		477.159,
		1255.55,
		477.159
	],
	[
		478.847,
		1266.49,
		1998.95,
		2245.3,
		1800.14,
		1274.74,
		479.84,
		478.978,
		1269.23,
		1987.39,
		2057.78,
		1987.93,
		1269.01,
		480.065,
		1274.91,
		1800.73,
		2246.75,
		1999.38,
		484.687,
		1163.58,
		1905.3,
		2279.72,
		465.038,
		1151.85,
		1904.45,
		465.048,
		1163.46,
		484.596
	],
	[
		480.217,
		1275.75,
		2021.38,
		2232.11,
		1673.46,
		1291.64,
		482.155,
		480.341,
		1280.73,
		2000.15,
		1908.01,
		2001.14,
		1280.64,
		482.353,
		1291.6,
		1674.5,
		2234.15,
		2022.01,
		491.084,
		1094.49,
		1854.53,
		2294.48,
		454.819,
		1079.86,
		1853.23,
		454.59,
		1093.8,
		491.033
	],
	[
		470.864,
		1130.49,
		1810.28,
		2267.03,
		2684.78,
		1217.94,
		475.968,
		470.897,
		1156.75,
		1804.39,
		2912.93,
		1805.4,
		1156.69,
		476.171,
		1217.85,
		2687.34,
		2269.29,
		1810.82,
		459.712,
		1624.97,
		2245.41,
		2219.61,
		515.141,
		1751.65,
		2243.81,
		514.633,
		1622.85,
		459.685
	],
	[
		471.976,
		1136.25,
		1823.94,
		2252.87,
		2476.94,
		1228.97,
		477.677,
		472.012,
		1164.59,
		1811.31,
		2673.6,
		1811.89,
		1164.46,
		477.893,
		1229.05,
		2478.98,
		2254.42,
		1824.37,
		464.342,
		1526.43,
		2178.74,
		2226.43,
		506.214,
		1604.72,
		2177.78,
		505.89,
		1524.83,
		464.303
	],
	[
		472.776,
		1140.41,
		1833.89,
		2243.01,
		2346.56,
		1237.01,
		478.908,
		472.814,
		1170.27,
		1816.32,
		2524.62,
		1816.71,
		1170.09,
		479.134,
		1237.15,
		2348.2,
		2244.27,
		1834.24,
		467.685,
		1462.81,
		2134.04,
		2231.5,
		500.118,
		1515.09,
		2133.34,
		499.88,
		1461.61,
		467.641
	],
	[
		474.062,
		1147.15,
		1850.14,
		2227.97,
		2163.52,
		1250.1,
		480.89,
		474.104,
		1179.5,
		1824.56,
		2317.02,
		1824.77,
		1179.24,
		481.133,
		1250.32,
		2164.58,
		2228.96,
		1850.37,
		473.09,
		1370.95,
		2067.61,
		2240.07,
		490.671,
		1392.93,
		2067.12,
		490.558,
		1370.35,
		473.037
	],
	[
		475.715,
		1155.89,
		1871.5,
		2210.38,
		1966.07,
		1267.28,
		483.446,
		475.76,
		1191.5,
		1835.64,
		2095.26,
		1835.81,
		1191.19,
		483.702,
		1267.54,
		1966.65,
		2211.35,
		1871.67,
		480.095,
		1268.39,
		1991.44,
		2252.1,
		478.949,
		1266.5,
		1990.94,
		478.967,
		1268.31,
		480.021
	],
	[
		477.456,
		1165.19,
		1894.65,
		2194.38,
		1792.95,
		1285.84,
		486.149,
		477.498,
		1204.3,
		1848.09,
		1902.9,
		1848.47,
		1204.03,
		486.399,
		1286.05,
		1793.52,
		2195.67,
		1894.88,
		487.523,
		1175.43,
		1921.71,
		2266.34,
		466.922,
		1161.07,
		1920.91,
		466.935,
		1175.35,
		487.441
	],
	[
		478.944,
		1173.22,
		1915.05,
		2183.09,
		1666.33,
		1302.23,
		488.473,
		478.978,
		1215.38,
		1859.59,
		1763.57,
		1860.4,
		1215.23,
		488.695,
		1302.23,
		1667.32,
		2184.96,
		1915.47,
		493.904,
		1105.64,
		1870.05,
		2280.15,
		456.759,
		1087.96,
		1868.79,
		456.53,
		1104.98,
		493.862
	],
	[
		469.309,
		1061.37,
		1737.56,
		2218.51,
		2679.2,
		1229.34,
		481.325,
		469.08,
		1108.51,
		1705.34,
		2745.83,
		1706.4,
		1108.69,
		481.6,
		1229.24,
		2681.18,
		2219.92,
		1737.6,
		462.153,
		1638.13,
		2263.99,
		2211.88,
		516.396,
		1769.05,
		2262.65,
		515.891,
		1636.13,
		462.143
	],
	[
		470.491,
		1066.54,
		1750.27,
		2205.9,
		2471.28,
		1240.06,
		483.036,
		470.263,
		1116.07,
		1711.65,
		2519.08,
		1712.28,
		1116.18,
		483.323,
		1240.12,
		2472.8,
		2206.66,
		1750.2,
		466.778,
		1539.02,
		2196.34,
		2218.18,
		507.539,
		1619.42,
		2195.63,
		507.219,
		1537.54,
		466.756
	],
	[
		471.341,
		1070.28,
		1759.53,
		2197.12,
		2340.87,
		1247.86,
		484.267,
		471.116,
		1121.56,
		1716.22,
		2378,
		1716.67,
		1121.62,
		484.566,
		1248,
		2342.02,
		2197.6,
		1759.38,
		470.115,
		1475,
		2151,
		2222.86,
		501.491,
		1528.25,
		2150.53,
		501.256,
		1473.91,
		470.09
	],
	[
		472.709,
		1076.34,
		1774.63,
		2183.74,
		2157.79,
		1260.58,
		486.251,
		472.487,
		1130.47,
		1723.74,
		2181.5,
		1724.02,
		1130.46,
		486.567,
		1260.79,
		2158.41,
		2183.98,
		1774.37,
		475.513,
		1382.52,
		2083.62,
		2230.82,
		492.113,
		1404.12,
		2083.34,
		492.006,
		1382.04,
		475.478
	],
	[
		474.469,
		1084.18,
		1794.48,
		2168.13,
		1960.32,
		1277.26,
		488.811,
		474.248,
		1142.07,
		1733.87,
		1971.71,
		1734.11,
		1142.02,
		489.142,
		1277.51,
		1960.52,
		2168.37,
		1794.16,
		482.506,
		1279.21,
		2006.36,
		2242.05,
		480.47,
		1275.8,
		2006.07,
		480.493,
		1279.24,
		482.451
	],
	[
		476.324,
		1092.53,
		1815.97,
		2154.01,
		1787.21,
		1295.31,
		491.52,
		476.098,
		1154.45,
		1745.28,
		1789.83,
		1745.72,
		1154.44,
		491.846,
		1295.49,
		1787.42,
		2154.6,
		1815.7,
		489.921,
		1185.51,
		1935.63,
		2255.43,
		468.512,
		1168.91,
		1935.03,
		468.531,
		1185.54,
		489.858
	],
	[
		477.911,
		1099.73,
		1834.89,
		2144.18,
		1660.63,
		1311.26,
		493.85,
		477.676,
		1165.18,
		1755.85,
		1658.16,
		1756.69,
		1165.28,
		494.15,
		1311.22,
		1661.25,
		2145.35,
		1834.8,
		496.29,
		1115.14,
		1883.23,
		2268.47,
		458.397,
		1094.84,
		1882.16,
		458.172,
		1114.58,
		496.266
	],
	[
		480.651,
		1588.57,
		2117.79,
		2349.69,
		2651.63,
		1182.44,
		458.414,
		480.957,
		1449.25,
		2416.79,
		3935.33,
		2417.98,
		1448.66,
		458.535,
		1181.68,
		2651.96,
		2349.53,
		2116.63,
		454.298,
		1564.12,
		2035.11,
		2088.06,
		511.759,
		1635.41,
		2034.07,
		511.271,
		1562.38,
		454.289
	],
	[
		481.531,
		1600.61,
		2139.01,
		2333.37,
		2443.59,
		1193.42,
		460.136,
		481.841,
		1458.95,
		2426.37,
		3613.28,
		2426.99,
		1458.27,
		460.27,
		1192.82,
		2443.52,
		2332.47,
		2137.69,
		458.678,
		1467.37,
		1984.89,
		2100.37,
		502.777,
		1511.04,
		1984.39,
		502.469,
		1466.09,
		458.655
	],
	[
		482.164,
		1609.37,
		2154.53,
		2321.99,
		2313.19,
		1201.43,
		461.377,
		482.478,
		1465.98,
		2433.3,
		3412.48,
		2433.69,
		1465.25,
		461.523,
		1200.88,
		2312.79,
		2320.78,
		2153.1,
		461.841,
		1404.98,
		1950.92,
		2109.4,
		496.646,
		1434.05,
		1950.63,
		496.42,
		1404.05,
		461.813
	],
	[
		483.184,
		1623.62,
		2180.01,
		2304.56,
		2130.26,
		1214.5,
		463.381,
		483.503,
		1477.42,
		2444.68,
		3132.27,
		2444.85,
		1476.6,
		463.544,
		1214.01,
		2129.39,
		2303.12,
		2178.43,
		466.96,
		1315.02,
		1899.97,
		2124.39,
		487.149,
		1327.69,
		1899.82,
		487.043,
		1314.61,
		466.923
	],
	[
		484.495,
		1642.28,
		2213.77,
		2284.06,
		1933.13,
		1231.67,
		465.971,
		484.819,
		1492.33,
		2459.96,
		2832.43,
		2460.08,
		1491.44,
		466.148,
		1231.21,
		1931.92,
		2282.66,
		2212.1,
		473.604,
		1214.73,
		1840.87,
		2144.69,
		475.377,
		1215.85,
		1840.69,
		475.396,
		1214.78,
		473.548
	],
	[
		485.876,
		1662.32,
		2250.66,
		2265.25,
		1760.49,
		1250.27,
		468.716,
		486.201,
		1508.27,
		2477.11,
		2571.92,
		2477.48,
		1507.39,
		468.891,
		1249.74,
		1759.41,
		2264.26,
		2249.06,
		480.666,
		1123.99,
		1786.2,
		2167.66,
		463.309,
		1121.19,
		1785.75,
		463.326,
		1124.05,
		480.604
	],
	[
		487.057,
		1679.8,
		2283.46,
		2251.82,
		1634.38,
		1266.7,
		471.081,
		487.379,
		1522.09,
		2492.92,
		2383.01,
		2493.82,
		1521.33,
		471.232,
		1265.96,
		1633.82,
		2251.45,
		2282.06,
		486.748,
		1055.97,
		1745.42,
		2188.93,
		453.119,
		1054.79,
		1744.55,
		452.905,
		1055.53,
		486.727
	],
	[
		479.572,
		1483.42,
		2042.44,
		2309.45,
		2643.58,
		1188.52,
		461.964,
		479.774,
		1386.91,
		2264.36,
		3670.65,
		2265.89,
		1386.82,
		462.118,
		1187.94,
		2644.44,
		2309.97,
		2041.94,
		456.175,
		1574.89,
		2052.32,
		2088.67,
		512.922,
		1650.8,
		2051.17,
		512.43,
		1573.06,
		456.152
	],
	[
		480.525,
		1494.1,
		2062.24,
		2294.21,
		2435.64,
		1199.27,
		463.689,
		480.73,
		1396.4,
		2273.05,
		3367.93,
		2274.02,
		1396.23,
		463.856,
		1198.85,
		2436.07,
		2293.99,
		2061.59,
		460.55,
		1477.64,
		2001.13,
		2100.42,
		504.007,
		1524.18,
		2000.52,
		503.696,
		1476.29,
		460.513
	],
	[
		481.21,
		1501.87,
		2076.72,
		2283.57,
		2305.31,
		1207.11,
		464.934,
		481.419,
		1403.29,
		2279.34,
		3179.33,
		2280.07,
		1403.06,
		465.111,
		1206.75,
		2305.4,
		2283.05,
		2075.98,
		463.709,
		1414.91,
		1966.5,
		2109.05,
		497.922,
		1445.87,
		1966.11,
		497.692,
		1413.9,
		463.668
	],
	[
		482.314,
		1514.5,
		2100.48,
		2267.29,
		2122.49,
		1219.9,
		466.942,
		482.528,
		1414.49,
		2289.67,
		2916.36,
		2290.19,
		1414.18,
		467.137,
		1219.6,
		2122.1,
		2266.52,
		2099.6,
		468.82,
		1324.41,
		1914.58,
		2123.39,
		488.492,
		1337.81,
		1914.34,
		488.384,
		1323.94,
		468.77
	],
	[
		483.735,
		1531.03,
		2131.95,
		2248.16,
		1925.5,
		1236.7,
		469.54,
		483.953,
		1429.11,
		2303.57,
		2635.24,
		2304.03,
		1428.74,
		469.748,
		1236.43,
		1924.75,
		2247.42,
		2130.99,
		475.454,
		1223.47,
		1854.38,
		2142.84,
		476.796,
		1224.31,
		1854.11,
		476.813,
		1223.47,
		475.385
	],
	[
		485.233,
		1548.76,
		2166.31,
		2230.64,
		1753.03,
		1254.9,
		472.295,
		485.451,
		1444.74,
		2319.2,
		2391.24,
		2319.9,
		1444.4,
		472.5,
		1254.57,
		1752.36,
		2230.29,
		2165.42,
		482.503,
		1132.1,
		1798.69,
		2164.9,
		464.795,
		1128.35,
		1798.15,
		464.809,
		1132.1,
		482.428
	],
	[
		486.515,
		1564.22,
		2196.82,
		2218.19,
		1627.06,
		1271,
		474.669,
		486.73,
		1458.32,
		2333.66,
		2214.45,
		2334.85,
		1458.1,
		474.85,
		1270.46,
		1626.87,
		2218.44,
		2196.15,
		488.574,
		1063.57,
		1757.14,
		2185.38,
		454.651,
		1061.08,
		1756.18,
		454.433,
		1063.08,
		488.538
	],
	[
		478.858,
		1416.8,
		1991.94,
		2281.56,
		2637.84,
		1192.88,
		464.519,
		479.01,
		1345.63,
		2166.48,
		3501.74,
		2168.07,
		1345.71,
		464.688,
		1192.43,
		2639.13,
		2282.61,
		1991.86,
		457.526,
		1582.7,
		2064.91,
		2089.25,
		513.759,
		1662.02,
		2063.66,
		513.263,
		1580.81,
		457.495
	],
	[
		479.862,
		1426.66,
		2010.8,
		2267.04,
		2429.96,
		1203.45,
		466.246,
		480.018,
		1354.96,
		2174.59,
		3211.47,
		2175.63,
		1354.96,
		466.428,
		1203.17,
		2430.81,
		2267.36,
		2010.59,
		461.898,
		1485.1,
		2013,
		2100.6,
		504.893,
		1533.75,
		2012.3,
		504.579,
		1483.69,
		461.853
	],
	[
		480.585,
		1433.82,
		2024.61,
		2256.91,
		2299.68,
		1211.17,
		467.492,
		480.744,
		1361.74,
		2180.46,
		3030.73,
		2181.27,
		1361.69,
		467.685,
		1210.95,
		2300.19,
		2256.93,
		2024.3,
		465.053,
		1422.11,
		1977.89,
		2108.95,
		498.84,
		1454.48,
		1977.41,
		498.609,
		1421.06,
		465.005
	],
	[
		481.75,
		1445.48,
		2047.24,
		2241.4,
		2116.95,
		1223.75,
		469.504,
		481.913,
		1372.76,
		2190.11,
		2778.84,
		2190.71,
		1372.64,
		469.714,
		1223.6,
		2116.94,
		2241.17,
		2046.81,
		470.16,
		1331.23,
		1925.26,
		2122.82,
		489.46,
		1345.17,
		1924.94,
		489.35,
		1330.72,
		470.102
	],
	[
		483.25,
		1460.72,
		2077.21,
		2223.2,
		1920.07,
		1240.29,
		472.107,
		483.418,
		1387.16,
		2203.11,
		2509.74,
		2203.66,
		1386.98,
		472.33,
		1240.17,
		1919.68,
		2222.97,
		2076.71,
		476.786,
		1229.83,
		1864.25,
		2141.68,
		477.819,
		1230.46,
		1863.9,
		477.835,
		1229.78,
		476.709
	],
	[
		484.833,
		1477.07,
		2109.92,
		2206.55,
		1747.71,
		1258.21,
		474.869,
		485,
		1402.56,
		2217.76,
		2276.32,
		2218.52,
		1402.42,
		475.087,
		1258.02,
		1747.38,
		2206.7,
		2109.49,
		483.827,
		1138,
		1807.82,
		2163.1,
		465.867,
		1133.54,
		1807.2,
		465.88,
		1137.96,
		483.743
	],
	[
		486.188,
		1491.31,
		2138.95,
		2194.77,
		1621.84,
		1274.06,
		477.249,
		486.351,
		1415.95,
		2231.33,
		2107.3,
		2232.57,
		1415.93,
		477.444,
		1273.66,
		1621.96,
		2195.49,
		2138.73,
		489.889,
		1069.11,
		1765.71,
		2183.02,
		455.758,
		1065.65,
		1764.68,
		455.537,
		1068.57,
		489.845
	],
	[
		477.765,
		1322.45,
		1916.49,
		2238.52,
		2628.77,
		1199.89,
		468.64,
		477.89,
		1284.68,
		2026.39,
		3261.45,
		2027.87,
		1284.8,
		468.82,
		1199.63,
		2630.69,
		2240.32,
		1916.93,
		459.7,
		1595.36,
		2085.44,
		2090.32,
		515.103,
		1680.32,
		2084.05,
		514.603,
		1593.38,
		459.66
	],
	[
		478.853,
		1331.2,
		1934.01,
		2225.09,
		2421.01,
		1210.18,
		470.371,
		478.981,
		1293.74,
		2033.66,
		2989.08,
		2034.62,
		1293.79,
		470.563,
		1210.09,
		2422.45,
		2226.17,
		1934.32,
		464.066,
		1497.18,
		2032.35,
		2101.05,
		506.317,
		1549.33,
		2031.52,
		506,
		1495.7,
		464.012
	],
	[
		479.636,
		1337.56,
		1946.81,
		2215.71,
		2290.8,
		1217.69,
		471.619,
		479.767,
		1300.34,
		2038.92,
		2819.61,
		2039.66,
		1300.34,
		471.822,
		1217.66,
		2291.89,
		2216.49,
		1947.04,
		467.217,
		1433.8,
		1996.46,
		2108.95,
		500.318,
		1468.49,
		1995.85,
		500.084,
		1432.68,
		467.16
	],
	[
		480.899,
		1347.9,
		1967.82,
		2201.37,
		2108.19,
		1229.95,
		473.636,
		481.035,
		1311.07,
		2047.58,
		2583.6,
		2048.13,
		1310.99,
		473.855,
		1229.99,
		2108.76,
		2201.89,
		1967.93,
		472.316,
		1342.3,
		1942.67,
		2122.1,
		491.017,
		1357.14,
		1942.23,
		490.905,
		1341.72,
		472.25
	],
	[
		482.528,
		1361.41,
		1995.61,
		2184.55,
		1911.48,
		1246.05,
		476.247,
		482.667,
		1325.1,
		2059.27,
		2331.7,
		2059.77,
		1324.97,
		476.479,
		1246.12,
		1911.64,
		2185.06,
		1995.66,
		478.931,
		1240.15,
		1880.34,
		2140.01,
		479.467,
		1240.45,
		1879.88,
		479.482,
		1240.05,
		478.846
	],
	[
		484.248,
		1375.89,
		2025.92,
		2169.22,
		1739.3,
		1263.5,
		479.018,
		484.385,
		1340.12,
		2072.49,
		2113.39,
		2073.2,
		1340.03,
		479.245,
		1263.51,
		1739.47,
		2170.07,
		2026.04,
		485.958,
		1147.58,
		1822.69,
		2160.41,
		467.596,
		1141.98,
		1821.97,
		467.607,
		1147.49,
		485.866
	],
	[
		485.722,
		1388.49,
		2052.81,
		2158.43,
		1613.6,
		1278.95,
		481.409,
		485.854,
		1353.19,
		2084.79,
		1955.44,
		2085.94,
		1353.22,
		481.611,
		1278.76,
		1614.16,
		2159.83,
		2053.13,
		492.008,
		1078.1,
		1779.67,
		2179.45,
		457.544,
		1073.06,
		1778.53,
		457.319,
		1077.5,
		491.954
	],
	[
		476.451,
		1219.79,
		1828.77,
		2186.34,
		2617.48,
		1208.93,
		473.96,
		476.569,
		1214.84,
		1872.28,
		2999.26,
		1873.5,
		1214.83,
		474.144,
		1208.81,
		2619.86,
		2188.66,
		1829.5,
		462.493,
		1611.76,
		2112.2,
		2091.81,
		516.825,
		1704.23,
		2110.69,
		516.32,
		1609.72,
		462.448
	],
	[
		477.645,
		1227.41,
		1844.77,
		2174.18,
		2409.84,
		1218.86,
		475.694,
		477.767,
		1223.57,
		1878.61,
		2746.66,
		1879.35,
		1223.49,
		475.89,
		1218.91,
		2411.74,
		2175.8,
		1845.38,
		466.852,
		1512.86,
		2057.57,
		2101.77,
		508.142,
		1569.66,
		2056.64,
		507.822,
		1511.31,
		466.795
	],
	[
		478.506,
		1232.94,
		1856.46,
		2165.68,
		2279.73,
		1226.1,
		476.945,
		478.631,
		1229.92,
		1883.2,
		2589.62,
		1883.73,
		1229.8,
		477.151,
		1226.22,
		2281.27,
		2167.01,
		1857,
		469.998,
		1448.96,
		2020.66,
		2109.11,
		502.213,
		1486.75,
		2019.95,
		501.977,
		1447.79,
		469.938
	],
	[
		479.895,
		1241.93,
		1875.64,
		2152.69,
		2097.27,
		1237.91,
		478.967,
		480.024,
		1240.27,
		1890.76,
		2371.08,
		1891.11,
		1240.07,
		479.189,
		1238.11,
		2098.29,
		2153.77,
		1876.06,
		475.088,
		1356.67,
		1965.36,
		2121.34,
		493.018,
		1372.73,
		1964.83,
		492.904,
		1356.06,
		475.018
	],
	[
		481.689,
		1253.67,
		1900.99,
		2137.49,
		1900.76,
		1253.44,
		481.587,
		481.821,
		1253.8,
		1900.99,
		2138.07,
		1901.31,
		1253.55,
		481.821,
		1253.67,
		1901.35,
		2138.54,
		1901.35,
		481.689,
		1253.55,
		1901.31,
		2138.07,
		481.587,
		1253.44,
		1900.76,
		481.601,
		1253.43,
		481.601
	],
	[
		483.585,
		1266.26,
		1928.62,
		2123.7,
		1728.81,
		1270.28,
		484.37,
		483.715,
		1268.32,
		1912.62,
		1936.34,
		1913.14,
		1268.11,
		484.598,
		1270.46,
		1729.37,
		2125.06,
		1929.05,
		488.699,
		1160.04,
		1842.07,
		2157.21,
		469.822,
		1152.95,
		1841.27,
		469.832,
		1159.92,
		488.604
	],
	[
		485.213,
		1277.2,
		1953.1,
		2114.08,
		1603.3,
		1285.21,
		486.772,
		485.337,
		1280.96,
		1923.48,
		1790.51,
		1924.42,
		1280.87,
		486.975,
		1285.19,
		1604.21,
		2115.97,
		1953.73,
		494.733,
		1089.8,
		1797.85,
		2175.14,
		459.845,
		1082.69,
		1796.64,
		459.616,
		1089.17,
		494.675
	],
	[
		475.174,
		1129.47,
		1746.3,
		2135.09,
		2606.1,
		1218.45,
		479.569,
		475.202,
		1149.95,
		1735.21,
		2768.1,
		1736.25,
		1149.91,
		479.776,
		1218.36,
		2608.38,
		2137.24,
		1746.86,
		465.424,
		1629.11,
		2140.66,
		2093.41,
		518.625,
		1729.81,
		2139.2,
		518.118,
		1627.09,
		465.386
	],
	[
		476.48,
		1136.14,
		1760.92,
		2124.12,
		2398.58,
		1227.99,
		481.306,
		476.511,
		1158.32,
		1740.7,
		2533.13,
		1741.29,
		1158.22,
		481.525,
		1228.07,
		2400.4,
		2125.6,
		1761.37,
		469.777,
		1529.46,
		2084.39,
		2102.58,
		510.053,
		1591.37,
		2083.51,
		509.732,
		1527.94,
		469.728
	],
	[
		477.423,
		1140.99,
		1771.61,
		2116.45,
		2268.55,
		1234.94,
		482.559,
		477.456,
		1164.42,
		1744.68,
		2387.16,
		1745.07,
		1164.27,
		482.789,
		1235.1,
		2270.03,
		2117.66,
		1771.98,
		472.918,
		1465.03,
		2046.39,
		2109.34,
		504.199,
		1506.24,
		2045.73,
		503.963,
		1463.89,
		472.866
	],
	[
		478.944,
		1148.88,
		1789.13,
		2104.74,
		2086.24,
		1246.29,
		484.586,
		478.981,
		1174.36,
		1751.25,
		2184.18,
		1751.47,
		1174.13,
		484.832,
		1246.52,
		2087.22,
		2105.7,
		1789.39,
		477.998,
		1371.91,
		1989.48,
		2120.65,
		495.115,
		1389.34,
		1989,
		495.004,
		1371.34,
		477.938
	],
	[
		480.911,
		1159.17,
		1812.28,
		2091.07,
		1889.92,
		1261.2,
		487.213,
		480.95,
		1187.38,
		1760.17,
		1967.93,
		1760.37,
		1187.1,
		487.471,
		1261.47,
		1890.51,
		2092.01,
		1812.48,
		484.586,
		1267.78,
		1923.59,
		2136.18,
		483.813,
		1267.27,
		1923.1,
		483.83,
		1267.7,
		484.507
	],
	[
		482.993,
		1170.19,
		1837.49,
		2078.73,
		1718.18,
		1277.4,
		490.007,
		483.03,
		1201.36,
		1770.36,
		1780.88,
		1770.75,
		1201.11,
		490.26,
		1277.61,
		1718.73,
		2079.97,
		1837.75,
		491.58,
		1173.27,
		1862.67,
		2154.04,
		472.164,
		1164.61,
		1861.92,
		472.176,
		1173.2,
		491.492
	],
	[
		484.783,
		1179.77,
		1859.8,
		2070.2,
		1592.86,
		1291.77,
		492.421,
		484.813,
		1213.54,
		1779.93,
		1645.77,
		1780.72,
		1213.41,
		492.648,
		1291.78,
		1593.74,
		2071.96,
		1860.25,
		497.597,
		1102.24,
		1817.19,
		2170.85,
		462.269,
		1092.92,
		1816.01,
		462.04,
		1101.63,
		497.547
	],
	[
		474.163,
		1063.68,
		1682.83,
		2094.13,
		2596.81,
		1226.59,
		484.358,
		473.931,
		1100.16,
		1634.07,
		2598.88,
		1635.13,
		1100.34,
		484.633,
		1226.45,
		2598.46,
		2095.48,
		1682.91,
		467.922,
		1644.01,
		2165.19,
		2094.82,
		520.155,
		1752.03,
		2163.98,
		519.65,
		1642.11,
		467.903
	],
	[
		475.563,
		1069.71,
		1696.42,
		2084.08,
		2389.37,
		1235.78,
		486.096,
		475.333,
		1108.23,
		1638.93,
		2376.95,
		1639.56,
		1108.35,
		486.385,
		1235.82,
		2390.62,
		2084.8,
		1696.4,
		472.27,
		1543.72,
		2107.51,
		2103.33,
		511.678,
		1610.21,
		2106.87,
		511.361,
		1542.32,
		472.24
	],
	[
		476.574,
		1074.09,
		1706.36,
		2077.05,
		2259.42,
		1242.48,
		487.351,
		476.347,
		1114.12,
		1642.45,
		2239.15,
		1642.9,
		1114.19,
		487.651,
		1242.6,
		2260.35,
		2077.51,
		1706.26,
		475.407,
		1478.85,
		2068.56,
		2109.62,
		505.89,
		1523.12,
		2068.15,
		505.658,
		1477.82,
		475.374
	],
	[
		478.209,
		1081.21,
		1722.64,
		2066.32,
		2077.21,
		1253.42,
		489.381,
		477.983,
		1123.71,
		1648.29,
		2047.62,
		1648.57,
		1123.71,
		489.698,
		1253.61,
		2077.7,
		2066.56,
		1722.44,
		480.481,
		1385.02,
		2010.26,
		2120.17,
		496.904,
		1403.71,
		2010.02,
		496.797,
		1384.57,
		480.44
	],
	[
		480.323,
		1090.5,
		1744.16,
		2053.81,
		1881.04,
		1267.81,
		492.013,
		480.099,
		1136.28,
		1656.24,
		1843.72,
		1656.49,
		1136.24,
		492.345,
		1268.03,
		1881.18,
		2054.05,
		1743.89,
		487.058,
		1280.04,
		1942.79,
		2134.7,
		485.713,
		1279.22,
		1942.52,
		485.736,
		1280.08,
		486.998
	],
	[
		482.565,
		1100.45,
		1767.57,
		2042.58,
		1709.46,
		1283.44,
		494.814,
		482.336,
		1149.79,
		1665.36,
		1667.47,
		1665.8,
		1149.78,
		495.142,
		1283.59,
		1709.6,
		2043.13,
		1767.36,
		494.038,
		1184.68,
		1880.41,
		2151.5,
		474.166,
		1174.68,
		1879.86,
		474.184,
		1184.72,
		493.97
	],
	[
		484.493,
		1109.1,
		1788.28,
		2034.9,
		1584.29,
		1297.33,
		497.236,
		484.256,
		1161.58,
		1673.97,
		1540.22,
		1674.78,
		1161.69,
		497.54,
		1297.27,
		1584.76,
		2035.97,
		1788.24,
		500.042,
		1112.96,
		1833.84,
		2167.38,
		464.344,
		1101.76,
		1832.86,
		464.118,
		1112.46,
		500.011
	],
	[
		482.387,
		1552.32,
		2012.64,
		2216.65,
		2601.27,
		1195.05,
		463.759,
		482.711,
		1449.26,
		2372.42,
		3834.08,
		2373.54,
		1448.6,
		463.884,
		1194.21,
		2601.11,
		2216.3,
		2011.47,
		459.194,
		1562.53,
		1939.18,
		1964.04,
		513.798,
		1603.2,
		1938.3,
		513.318,
		1560.94,
		459.184
	],
	[
		483.355,
		1565.24,
		2034.33,
		2204.83,
		2393.02,
		1204.83,
		465.509,
		483.683,
		1459.46,
		2380.82,
		3513.38,
		2381.36,
		1458.72,
		465.648,
		1204.16,
		2392.54,
		2203.79,
		2033.01,
		463.337,
		1465.02,
		1897.22,
		1977.85,
		505.042,
		1487.43,
		1896.83,
		504.742,
		1463.87,
		463.312
	],
	[
		484.053,
		1574.67,
		2050.25,
		2196.55,
		2262.58,
		1211.98,
		466.775,
		484.386,
		1466.9,
		2386.9,
		3313.65,
		2387.2,
		1466.1,
		466.925,
		1211.37,
		2261.85,
		2195.24,
		2048.83,
		466.328,
		1402.1,
		1868.66,
		1987.98,
		499.065,
		1415.19,
		1868.45,
		498.845,
		1401.27,
		466.299
	],
	[
		485.18,
		1590.09,
		2076.46,
		2183.88,
		2079.74,
		1223.65,
		468.822,
		485.518,
		1479.02,
		2396.9,
		3035.26,
		2397,
		1478.12,
		468.989,
		1223.1,
		2078.65,
		2182.36,
		2074.91,
		471.169,
		1311.31,
		1825.54,
		2004.78,
		489.8,
		1314.68,
		1825.45,
		489.698,
		1310.97,
		471.132
	],
	[
		486.635,
		1610.35,
		2111.34,
		2169.04,
		1882.95,
		1239.01,
		471.48,
		486.979,
		1494.88,
		2410.41,
		2737.82,
		2410.48,
		1493.92,
		471.661,
		1238.48,
		1881.61,
		2167.56,
		2109.69,
		477.456,
		1210.03,
		1775.13,
		2027.44,
		478.295,
		1208.05,
		1775,
		478.315,
		1210.11,
		477.401
	],
	[
		488.174,
		1632.25,
		2149.59,
		2155.63,
		1710.89,
		1255.7,
		474.309,
		488.52,
		1511.93,
		2425.7,
		2479.83,
		2426.02,
		1510.98,
		474.488,
		1255.1,
		1709.66,
		2154.51,
		2148,
		484.146,
		1118.3,
		1728.1,
		2052.88,
		466.466,
		1117.02,
		1727.73,
		466.485,
		1118.4,
		484.085
	],
	[
		489.496,
		1651.44,
		2183.71,
		2146.34,
		1585.41,
		1270.52,
		476.755,
		489.839,
		1526.79,
		2439.95,
		2293.06,
		2440.76,
		1525.94,
		476.914,
		1269.71,
		1584.62,
		2145.77,
		2182.3,
		489.918,
		1049.5,
		1692.82,
		2076.24,
		456.446,
		1052.73,
		1692.07,
		456.236,
		1049.15,
		489.895
	],
	[
		481.613,
		1457.43,
		1949.92,
		2183.13,
		2591.1,
		1199.12,
		466.938,
		481.829,
		1386.04,
		2217.76,
		3566.81,
		2219.19,
		1385.89,
		467.095,
		1198.48,
		2591.54,
		2183.47,
		1949.4,
		461.066,
		1573.97,
		1958.26,
		1969.17,
		515.105,
		1620.43,
		1957.25,
		514.618,
		1572.27,
		461.04
	],
	[
		482.666,
		1469,
		1970.26,
		2171.88,
		2383.04,
		1208.66,
		468.693,
		482.886,
		1396.03,
		2225.27,
		3265.94,
		2226.14,
		1395.81,
		468.862,
		1208.19,
		2383.12,
		2171.54,
		1969.6,
		465.203,
		1475.93,
		1915.23,
		1982.42,
		506.429,
		1502.22,
		1914.72,
		506.125,
		1474.69,
		465.163
	],
	[
		483.426,
		1477.45,
		1985.19,
		2164,
		2252.73,
		1215.62,
		469.961,
		483.65,
		1403.32,
		2230.69,
		3078.73,
		2231.34,
		1403.03,
		470.142,
		1215.22,
		2252.54,
		2163.39,
		1984.44,
		468.189,
		1412.63,
		1885.95,
		1992.16,
		500.508,
		1428.55,
		1885.62,
		500.284,
		1411.72,
		468.146
	],
	[
		484.654,
		1491.24,
		2009.76,
		2151.94,
		2070.09,
		1226.99,
		472.014,
		484.883,
		1415.2,
		2239.64,
		2817.99,
		2240.08,
		1414.83,
		472.212,
		1226.65,
		2069.52,
		2151.11,
		2008.89,
		473.022,
		1321.27,
		1841.75,
		2008.3,
		491.326,
		1326.16,
		1841.56,
		491.221,
		1320.86,
		472.97
	],
	[
		486.241,
		1509.38,
		2042.44,
		2137.83,
		1873.55,
		1241.97,
		474.681,
		486.475,
		1430.77,
		2251.76,
		2539.73,
		2252.15,
		1430.35,
		474.891,
		1241.65,
		1872.69,
		2137.03,
		2041.49,
		479.297,
		1219.28,
		1790.1,
		2030.11,
		479.915,
		1217.69,
		1789.87,
		479.933,
		1219.3,
		479.228
	],
	[
		487.921,
		1528.95,
		2078.26,
		2125.1,
		1701.74,
		1258.24,
		477.521,
		488.156,
		1447.52,
		2265.52,
		2298.63,
		2266.14,
		1447.12,
		477.729,
		1257.85,
		1700.96,
		2124.63,
		2077.38,
		485.973,
		1126.87,
		1741.93,
		2054.65,
		468.171,
		1125.2,
		1741.45,
		468.187,
		1126.91,
		485.897
	],
	[
		489.364,
		1546.1,
		2110.19,
		2116.31,
		1576.47,
		1272.7,
		479.979,
		489.596,
		1462.14,
		2278.39,
		2124.25,
		2279.47,
		1461.86,
		480.166,
		1272.11,
		1576.08,
		2116.38,
		2109.49,
		491.731,
		1057.52,
		1705.77,
		2077.21,
		458.211,
		1059.93,
		1704.92,
		457.997,
		1057.1,
		491.693
	],
	[
		481.129,
		1396.65,
		1907.37,
		2159.68,
		2583.78,
		1202.01,
		469.226,
		481.292,
		1344.06,
		2118.37,
		3396.19,
		2119.86,
		1344.1,
		469.397,
		1201.53,
		2584.71,
		2160.56,
		1907.27,
		462.421,
		1582.31,
		1972.29,
		1972.98,
		516.05,
		1633.08,
		1971.18,
		515.56,
		1580.55,
		462.385
	],
	[
		482.244,
		1407.4,
		1926.82,
		2148.81,
		2375.86,
		1211.37,
		470.982,
		482.411,
		1353.9,
		2125.29,
		3108.11,
		2126.24,
		1353.86,
		471.167,
		1211.06,
		2376.41,
		2149.02,
		1926.59,
		466.554,
		1483.89,
		1928.47,
		1985.83,
		507.434,
		1513.08,
		1927.86,
		507.127,
		1482.58,
		466.505
	],
	[
		483.049,
		1415.24,
		1941.09,
		2141.21,
		2245.65,
		1218.2,
		472.253,
		483.22,
		1361.07,
		2130.29,
		2928.96,
		2131.02,
		1360.98,
		472.448,
		1217.95,
		2245.91,
		2141.14,
		1940.77,
		469.537,
		1420.33,
		1898.65,
		1995.28,
		501.554,
		1438.35,
		1898.23,
		501.327,
		1419.36,
		469.484
	],
	[
		484.35,
		1428.05,
		1964.57,
		2129.56,
		2063.16,
		1229.36,
		474.31,
		484.526,
		1372.77,
		2138.55,
		2679.6,
		2139.08,
		1372.6,
		474.522,
		1229.17,
		2063.01,
		2129.27,
		1964.14,
		474.364,
		1328.55,
		1853.67,
		2010.96,
		492.432,
		1334.58,
		1853.38,
		492.325,
		1328.08,
		474.303
	],
	[
		486.034,
		1444.89,
		1995.8,
		2115.94,
		1866.8,
		1244.04,
		476.982,
		486.213,
		1388.12,
		2149.76,
		2413.65,
		2150.24,
		1387.89,
		477.207,
		1243.89,
		1866.34,
		2115.67,
		1995.3,
		480.631,
		1226.05,
		1801.1,
		2032.16,
		481.091,
		1224.74,
		1800.79,
		481.108,
		1226.02,
		480.552
	],
	[
		487.817,
		1463.05,
		2030.02,
		2103.66,
		1695.17,
		1260.01,
		479.83,
		487.997,
		1404.64,
		2162.52,
		2183.38,
		2163.22,
		1404.44,
		480.052,
		1259.79,
		1694.75,
		2103.71,
		2029.58,
		487.297,
		1133.14,
		1752.08,
		2056.05,
		469.411,
		1131.18,
		1751.52,
		469.425,
		1133.13,
		487.211
	],
	[
		489.35,
		1478.95,
		2060.5,
		2095.22,
		1570.05,
		1274.21,
		482.296,
		489.526,
		1419.06,
		2174.49,
		2016.93,
		2175.64,
		1418.99,
		482.496,
		1273.79,
		1569.99,
		2095.79,
		2060.26,
		493.045,
		1063.39,
		1715.28,
		2078.04,
		459.496,
		1065.2,
		1714.35,
		459.278,
		1062.93,
		492.998
	],
	[
		480.426,
		1309.69,
		1843.05,
		2123.14,
		2572.12,
		1206.65,
		472.916,
		480.554,
		1281.94,
		1976,
		3153.41,
		1977.42,
		1282.04,
		473.099,
		1206.37,
		2573.74,
		2124.79,
		1843.47,
		464.613,
		1595.92,
		1995.33,
		1979.23,
		517.579,
		1653.89,
		1994.06,
		517.084,
		1594.05,
		464.565
	],
	[
		481.642,
		1319.32,
		1861.18,
		2112.86,
		2364.42,
		1215.71,
		474.676,
		481.774,
		1291.5,
		1982.07,
		2883.73,
		1982.97,
		1291.54,
		474.871,
		1215.61,
		2365.63,
		2113.84,
		1861.48,
		468.74,
		1496.88,
		1950.2,
		1991.44,
		509.061,
		1530.9,
		1949.45,
		508.75,
		1495.49,
		468.679
	],
	[
		482.521,
		1326.34,
		1874.48,
		2105.66,
		2234.35,
		1222.32,
		475.95,
		482.656,
		1298.48,
		1986.46,
		2716.16,
		1987.15,
		1298.46,
		476.155,
		1222.29,
		2235.26,
		2106.36,
		1874.7,
		471.718,
		1432.89,
		1919.51,
		2000.44,
		503.247,
		1454.43,
		1918.95,
		503.017,
		1431.84,
		471.654
	],
	[
		483.942,
		1337.8,
		1896.37,
		2094.63,
		2052.1,
		1233.12,
		478.013,
		484.081,
		1309.87,
		1993.72,
		2483.09,
		1994.22,
		1309.78,
		478.233,
		1233.16,
		2052.57,
		2095.11,
		1896.48,
		476.536,
		1340.44,
		1873.23,
		2015.37,
		494.226,
		1348.37,
		1872.81,
		494.116,
		1339.9,
		476.464
	],
	[
		485.782,
		1352.86,
		1925.45,
		2081.75,
		1856.03,
		1247.34,
		480.693,
		485.925,
		1324.84,
		2003.6,
		2234.76,
		2004.06,
		1324.69,
		480.927,
		1247.41,
		1856.15,
		2082.22,
		1925.5,
		482.79,
		1237.12,
		1819.16,
		2035.6,
		483,
		1236.3,
		1818.72,
		483.015,
		1237.03,
		482.701
	],
	[
		487.735,
		1369.09,
		1957.3,
		2070.16,
		1684.69,
		1262.82,
		483.553,
		487.877,
		1340.96,
		2014.92,
		2019.97,
		2015.58,
		1340.85,
		483.782,
		1262.82,
		1684.81,
		2070.93,
		1957.42,
		489.441,
		1143.4,
		1768.74,
		2058.45,
		471.424,
		1140.97,
		1768.07,
		471.436,
		1143.33,
		489.344
	],
	[
		489.415,
		1383.3,
		1985.66,
		2062.22,
		1559.81,
		1276.59,
		486.03,
		489.553,
		1355.06,
		2025.58,
		1864.84,
		2026.67,
		1355.07,
		486.236,
		1276.39,
		1560.25,
		2063.49,
		1985.97,
		495.174,
		1073,
		1730.88,
		2079.54,
		461.585,
		1073.82,
		1729.83,
		461.362,
		1072.47,
		495.115
	],
	[
		479.642,
		1213.86,
		1767.11,
		2078.27,
		2557.36,
		1212.59,
		477.681,
		479.757,
		1210.52,
		1819.24,
		2888.42,
		1820.45,
		1210.54,
		477.868,
		1212.48,
		2559.52,
		2080.48,
		1767.85,
		467.449,
		1613.71,
		2025.71,
		1987.39,
		519.557,
		1681.43,
		2024.31,
		519.056,
		1611.76,
		467.395
	],
	[
		480.989,
		1222.32,
		1783.73,
		2068.67,
		2349.94,
		1221.26,
		479.445,
		481.108,
		1219.72,
		1824.36,
		2639.07,
		1825.09,
		1219.67,
		479.643,
		1221.33,
		2351.67,
		2070.23,
		1784.36,
		471.569,
		1513.89,
		1978.86,
		1998.81,
		511.168,
		1554.45,
		1977.98,
		510.853,
		1512.42,
		471.503
	],
	[
		481.964,
		1228.48,
		1795.93,
		2061.95,
		2220.07,
		1227.58,
		480.721,
		482.085,
		1226.45,
		1828.07,
		2484.27,
		1828.6,
		1226.34,
		480.93,
		1227.72,
		2221.49,
		2063.23,
		1796.47,
		474.541,
		1449.35,
		1947.01,
		2007.21,
		505.442,
		1475.65,
		1946.33,
		505.209,
		1448.23,
		474.472
	],
	[
		483.542,
		1238.55,
		1815.98,
		2051.65,
		2038.12,
		1237.91,
		482.79,
		483.667,
		1237.43,
		1834.22,
		2269.15,
		1834.57,
		1237.26,
		483.014,
		1238.13,
		2039.08,
		2052.71,
		1816.42,
		479.349,
		1356.03,
		1899,
		2021.2,
		496.553,
		1366.56,
		1898.48,
		496.441,
		1355.43,
		479.273
	],
	[
		485.588,
		1251.77,
		1842.62,
		2039.63,
		1842.41,
		1251.53,
		485.481,
		485.716,
		1251.88,
		1842.62,
		2040.2,
		1842.94,
		1251.65,
		485.716,
		1251.77,
		1843.01,
		2040.67,
		1843.01,
		485.588,
		1251.65,
		1842.94,
		2040.2,
		485.481,
		1251.53,
		1842.41,
		485.494,
		1251.51,
		485.494
	],
	[
		487.763,
		1266.02,
		1871.79,
		2028.84,
		1671.44,
		1266.35,
		488.353,
		487.889,
		1267.47,
		1852.31,
		1842.39,
		1852.83,
		1267.27,
		488.583,
		1266.53,
		1671.99,
		2030.16,
		1872.24,
		492.22,
		1156.88,
		1790.68,
		2061.73,
		474.045,
		1153.86,
		1789.92,
		474.055,
		1156.76,
		492.118
	],
	[
		489.637,
		1278.49,
		1897.73,
		2021.48,
		1546.86,
		1279.56,
		490.844,
		489.758,
		1281.12,
		1861.52,
		1699.66,
		1862.43,
		1281.04,
		491.051,
		1279.55,
		1547.68,
		2023.28,
		1898.37,
		497.935,
		1085.63,
		1751.43,
		2081.66,
		464.307,
		1085.15,
		1750.28,
		464.079,
		1085.05,
		497.869
	],
	[
		478.958,
		1128.46,
		1694.55,
		2033.58,
		2542.2,
		1218.81,
		482.708,
		478.979,
		1143.95,
		1679.7,
		2654.7,
		1680.75,
		1143.95,
		482.917,
		1218.73,
		2544.28,
		2035.66,
		1695.14,
		470.451,
		1632.74,
		2058.49,
		1996.06,
		521.649,
		1711.35,
		2057.13,
		521.145,
		1630.8,
		470.403
	],
	[
		480.445,
		1135.94,
		1709.78,
		2024.63,
		2335.06,
		1227.05,
		484.474,
		480.468,
		1152.77,
		1683.96,
		2423.5,
		1684.56,
		1152.7,
		484.695,
		1227.16,
		2336.73,
		2026.08,
		1710.27,
		474.564,
		1532.1,
		2009.76,
		2006.63,
		513.399,
		1579.99,
		2008.93,
		513.083,
		1530.65,
		474.505
	],
	[
		481.522,
		1141.4,
		1720.95,
		2018.35,
		2205.39,
		1233.07,
		485.753,
		481.548,
		1159.22,
		1687.06,
		2280.09,
		1687.47,
		1159.1,
		485.984,
		1233.25,
		2206.76,
		2019.54,
		1721.36,
		477.531,
		1466.98,
		1976.66,
		2014.43,
		507.768,
		1498.64,
		1976.03,
		507.535,
		1465.88,
		477.47
	],
	[
		483.267,
		1150.3,
		1739.32,
		2008.74,
		2023.74,
		1242.9,
		487.826,
		483.297,
		1169.77,
		1692.2,
		2080.95,
		1692.44,
		1169.57,
		488.073,
		1243.15,
		2024.68,
		2009.71,
		1739.63,
		482.33,
		1372.75,
		1926.78,
		2027.43,
		499.024,
		1386.24,
		1926.31,
		498.913,
		1372.19,
		482.261
	],
	[
		485.534,
		1161.99,
		1763.72,
		1997.53,
		1828.4,
		1255.85,
		490.525,
		485.566,
		1183.65,
		1699.27,
		1869.2,
		1699.49,
		1183.41,
		490.785,
		1256.13,
		1828.99,
		1998.48,
		1763.97,
		488.554,
		1267.25,
		1868.57,
		2045.16,
		488.119,
		1267.97,
		1868.08,
		488.135,
		1267.15,
		488.467
	],
	[
		487.947,
		1174.59,
		1790.41,
		1987.49,
		1657.8,
		1269.98,
		493.41,
		487.976,
		1198.66,
		1707.49,
		1686.44,
		1707.9,
		1198.44,
		493.664,
		1270.19,
		1658.35,
		1988.71,
		1790.72,
		495.167,
		1171.36,
		1814.32,
		2065.32,
		476.838,
		1167.76,
		1813.6,
		476.85,
		1171.28,
		495.072
	],
	[
		490.031,
		1185.6,
		1814.14,
		1980.66,
		1533.53,
		1282.59,
		495.914,
		490.053,
		1211.81,
		1715.38,
		1554.68,
		1716.16,
		1211.71,
		496.145,
		1282.61,
		1534.33,
		1982.36,
		1814.62,
		500.863,
		1099.21,
		1773.55,
		2084.07,
		467.213,
		1097.37,
		1772.45,
		466.984,
		1098.65,
		500.805
	],
	[
		478.477,
		1065.62,
		1637.89,
		1997.4,
		2529.56,
		1224.09,
		487.001,
		478.242,
		1092.74,
		1576.64,
		2483.52,
		1577.71,
		1092.95,
		487.278,
		1223.92,
		2530.98,
		1998.7,
		1638.03,
		473.032,
		1649.26,
		2087.17,
		2003.53,
		523.447,
		1737.76,
		2086.06,
		522.944,
		1647.44,
		473.002
	],
	[
		480.085,
		1072.42,
		1652.07,
		1988.94,
		2322.66,
		1231.96,
		488.768,
		479.851,
		1101.24,
		1580.28,
		2265.75,
		1580.91,
		1101.37,
		489.058,
		1231.98,
		2323.71,
		1989.64,
		1652.1,
		477.14,
		1547.93,
		2036.78,
		2013.4,
		515.32,
		1602.48,
		2036.2,
		515.006,
		1546.6,
		477.1
	],
	[
		481.251,
		1077.38,
		1662.47,
		1983.01,
		2193.15,
		1237.7,
		490.047,
		481.019,
		1107.45,
		1582.91,
		2130.75,
		1583.36,
		1107.54,
		490.349,
		1237.8,
		2193.94,
		1983.46,
		1662.42,
		480.103,
		1482.31,
		2002.57,
		2020.69,
		509.773,
		1518.87,
		2002.19,
		509.543,
		1481.34,
		480.061
	],
	[
		483.141,
		1085.47,
		1679.57,
		1973.92,
		2011.75,
		1247.09,
		492.124,
		482.912,
		1117.62,
		1587.3,
		1943.4,
		1587.59,
		1117.64,
		492.442,
		1247.26,
		2012.16,
		1974.17,
		1679.42,
		484.894,
		1387.3,
		1951.05,
		2032.86,
		501.156,
		1403.53,
		1950.82,
		501.049,
		1386.87,
		484.845
	],
	[
		485.601,
		1096.1,
		1702.27,
		1963.32,
		1816.71,
		1259.48,
		494.829,
		485.371,
		1131.01,
		1593.38,
		1744.33,
		1593.64,
		1130.99,
		495.161,
		1259.68,
		1816.82,
		1963.57,
		1702.06,
		491.106,
		1280.83,
		1890.95,
		2049.51,
		490.4,
		1282.39,
		1890.7,
		490.422,
		1280.87,
		491.039
	],
	[
		488.222,
		1107.55,
		1727.1,
		1953.84,
		1646.41,
		1273,
		497.721,
		487.988,
		1145.51,
		1600.51,
		1572.63,
		1600.95,
		1145.51,
		498.051,
		1273.12,
		1646.52,
		1954.37,
		1726.94,
		497.704,
		1183.98,
		1834.95,
		2068.52,
		479.256,
		1179.94,
		1834.45,
		479.274,
		1184.03,
		497.629
	],
	[
		490.49,
		1117.57,
		1749.17,
		1947.42,
		1522.4,
		1285.08,
		500.235,
		490.247,
		1158.23,
		1607.41,
		1448.93,
		1608.2,
		1158.35,
		500.542,
		1285,
		1522.76,
		1948.43,
		1749.17,
		503.385,
		1111.06,
		1792.87,
		2086.27,
		469.733,
		1108.07,
		1791.96,
		469.507,
		1110.61,
		503.346
	]
];
// src/core/instruments/tank.ts
/** The 28 gel resistances for a filling, PHANTOM_PAIRS order. */
function phantomOhms(w) {
	const i = (f) => FILLS.indexOf(f);
	return FILL_OHMS[i(w.A) * 49 + i(w.B) * 7 + i(w.C)];
}
/** The electrode pairs in the .lib files' order: 1-2, 1-3, ... 1-8, 2-3, ... 7-8. */
var PHANTOM_PAIRS = Array.from({ length: 8 }, (_, a) => a + 1).flatMap((a) => Array.from({ length: 8 - a }, (_, k) => [a, a + 1 + k]));
/** Electrode-gel contact, charge-transfer R ∥ double-layer C (frontend_core.inc: illustrative, ~1.25 cm² steel in saline). */
var CONTACT = {
	rct: 1e3,
	cdl: 1e-5
};
/** The gel's 28 resistors for its filling, and with `contacts` an Rct ∥ Cdl from each jack to its gel node. Changing either rebuilds. */
function tankLines(t, node) {
	const id = t.id.toLowerCase();
	const jack = (k) => node(`${t.id}/E${k}`);
	const gel = (k) => t.contacts ? `g_${id}_${k}` : jack(k);
	const lines = [];
	const ohms = phantomOhms(t.wells);
	if (t.contacts) for (let k = 1; k <= 8; k++) lines.push(`r_${id}_ct${k} ${jack(k)} ${gel(k)} ${CONTACT.rct}`, `c_${id}_dl${k} ${jack(k)} ${gel(k)} ${CONTACT.cdl}`);
	for (const [n, [a, b]] of PHANTOM_PAIRS.entries()) {
		if (gel(a) === gel(b)) continue;
		lines.push(`r_${id}_${a}_${b} ${gel(a)} ${gel(b)} ${ohms[n]}`);
	}
	return {
		lines,
		controls: {},
		probes: []
	};
}
/** Frequency range buttons, in Hz (GFG-8216A p.14 Table 1). The knob spans 0.3 to 3 times the range. */
var FGEN_RANGES = [
	1,
	10,
	100,
	1e3,
	1e4,
	1e5,
	1e6
];
function emptyBench(drawError) {
	return {
		version: 1,
		ideal: false,
		boards: [],
		parts: [],
		wires: [],
		instruments: [
			{
				kind: "supply",
				id: "SUP1",
				on: false,
				out: {
					A: {
						v: 0,
						iLim: .5
					},
					B: {
						v: 0,
						iLim: .5
					}
				}
			},
			dmm("DMM1", drawError()),
			dmm("DMM2", drawError()),
			fgen("FG1"),
			scope("SCOPE1")
		]
	};
}
/** A scope as it comes out of the box: both channels on at 1 V/div with ×10 probes hanging free, 1 ms/div, run. */
function scope(id) {
	const ch = () => ({
		on: true,
		vdiv: 1,
		pos: 0,
		probe: 10,
		tip: null,
		clip: null
	});
	return {
		kind: "scope",
		id,
		ch: [ch(), ch()],
		sdiv: .001,
		mode: "YT",
		trigger: {
			source: 0,
			level: 0,
			slope: "rise",
			auto: true
		},
		run: true
	};
}
/** A generator as it comes out of the box: on, 1.000 kHz sine at mid-scale amplitude, every knob pushed in. */
function fgen(id) {
	return {
		kind: "fgen",
		id,
		on: true,
		range: 1e3,
		freq: 1e3,
		wave: "sine",
		amp: 11,
		ampPull: false,
		att: false,
		offset: 0,
		offsetPull: false,
		duty: .5,
		dutyPull: false,
		cmos: 5,
		cmosPull: false
	};
}
function dmm(id, error) {
	return {
		kind: "dmm",
		id,
		mode: "DCV",
		range: "auto",
		leads: {
			red: null,
			black: null
		},
		redJack: "VOhm",
		fuseBlown: false,
		error
	};
}
function instrumentJacks(inst) {
	switch (inst.kind) {
		case "supply": return [
			"A+",
			"A-",
			"B+",
			"B-",
			"5V+",
			"5V-",
			"GND"
		].map((j) => `${inst.id}/${j}`);
		case "dmm": return [
			"VOhm",
			"mA",
			"COM"
		].map((j) => `${inst.id}/${j}`);
		case "fgen": return [
			"OUT",
			"OUT_GND",
			"TTL",
			"TTL_GND"
		].map((j) => `${inst.id}/${j}`);
		case "arduino": return [...Array.from({ length: 12 }, (_, k) => `D${k + 2}`), "GND"].map((j) => `${inst.id}/${j}`);
		case "tank": return Array.from({ length: 8 }, (_, k) => `${inst.id}/E${k + 1}`);
		case "pbb509":
		case "scope": return [];
	}
}
function validate(b, partPins) {
	const errs = [];
	const boardIds = /* @__PURE__ */ new Set();
	const holeIds = /* @__PURE__ */ new Set();
	const otherTerminals = /* @__PURE__ */ new Set();
	for (const bd of b.boards) {
		if (boardIds.has(bd.id)) {
			errs.push(`duplicate board id ${bd.id}`);
			continue;
		}
		boardIds.add(bd.id);
		for (const h of holes(bd.id, bd.geometry)) holeIds.add(h.id);
		for (const t of boardTerminals(bd.id, bd.geometry)) otherTerminals.add(t);
	}
	for (const inst of b.instruments) for (const j of instrumentJacks(inst)) otherTerminals.add(j);
	const partPinTerminals = /* @__PURE__ */ new Set();
	for (const p of b.parts) for (const pin of Object.keys(p.pins)) partPinTerminals.add(`${p.id}#${pin}`);
	const physical = (t) => holeIds.has(t) || otherTerminals.has(t);
	const exists = (t) => physical(t) || partPinTerminals.has(t);
	const dupes = (kind, ids) => {
		const seen = /* @__PURE__ */ new Set();
		for (const id of ids) {
			if (seen.has(id)) errs.push(`duplicate ${kind} id ${id}`);
			seen.add(id);
		}
	};
	dupes("part", b.parts.map((p) => p.id));
	dupes("wire", b.wires.map((w) => w.id));
	dupes("instrument", b.instruments.map((i) => i.id));
	const users = /* @__PURE__ */ new Map();
	const use = (t, who) => {
		if (!holeIds.has(t)) return;
		const prev = users.get(t);
		if (prev === void 0) users.set(t, who);
		else errs.push(`hole ${t} used by ${prev} and by ${who}`);
	};
	for (const p of b.parts) {
		const want = partPins(p.partId);
		for (const pin of want) if (!(pin in p.pins)) errs.push(`part ${p.id} is missing pin ${pin}`);
		for (const pin of Object.keys(p.pins)) {
			if (!want.includes(pin)) {
				errs.push(`part ${p.id} has unknown pin ${pin}`);
				continue;
			}
			const t = p.pins[pin];
			if (!physical(t)) {
				errs.push(`part ${p.id} pin ${pin} is on unknown terminal ${t}`);
				continue;
			}
			use(t, `${p.id} pin ${pin}`);
		}
	}
	for (const w of b.wires) {
		if (w.a === w.b && holeIds.has(w.a)) {
			errs.push(`wire ${w.id} has both ends in hole ${w.a}`);
			use(w.a, w.id);
			continue;
		}
		for (const t of [w.a, w.b]) {
			if (!exists(t)) {
				errs.push(`wire ${w.id} ends on unknown terminal ${t}`);
				continue;
			}
			use(t, w.id);
		}
	}
	for (const inst of b.instruments) {
		if (inst.kind === "pbb509" || !("x" in inst) && !("y" in inst)) continue;
		if (!Number.isFinite(inst.x) || !Number.isFinite(inst.y)) errs.push(`${inst.id} position must be finite x and y numbers`);
	}
	const kicked = b.kick && b.parts.find((p) => p.id === b.kick?.part);
	if (kicked && !kicked.partId.startsWith("cap-")) errs.push(`kick part ${kicked.id} is not a capacitor`);
	for (const inst of b.instruments) {
		if (inst.kind !== "dmm") continue;
		for (const color of ["red", "black"]) {
			const t = inst.leads[color];
			if (t === null) continue;
			if (!exists(t)) {
				errs.push(`${inst.id} ${color} lead is on unknown terminal ${t}`);
				continue;
			}
			use(t, `${inst.id} ${color} lead`);
		}
	}
	for (const inst of b.instruments) {
		if (inst.kind !== "scope") continue;
		for (const [k, c] of inst.ch.entries()) {
			const name = `${inst.id} CH${k + 1}`;
			for (const end of ["tip", "clip"]) {
				const t = c[end];
				if (t === null) continue;
				if (!exists(t)) {
					errs.push(`${name} ${end} is on unknown terminal ${t}`);
					continue;
				}
				use(t, `${name} ${end}`);
			}
			if (c.probe !== 1 && c.probe !== 10) errs.push(`${name} probe must be ×1 or ×10`);
			if (!(c.vdiv > 0 && Number.isFinite(c.vdiv))) errs.push(`${name} V/div must be a positive number`);
		}
		if (!(inst.sdiv > 0 && Number.isFinite(inst.sdiv))) errs.push(`${inst.id} s/div must be a positive number`);
	}
	return errs;
}
// src/core/nets.ts
function buildNets(b, earthTerminals) {
	const parent = /* @__PURE__ */ new Map();
	const add = (t) => {
		if (!parent.has(t)) parent.set(t, t);
	};
	const find = (t) => {
		let r = t;
		while (parent.get(r) !== r) r = parent.get(r);
		for (let c = t; c !== r;) {
			const next = parent.get(c);
			parent.set(c, r);
			c = next;
		}
		return r;
	};
	const join = (x, y) => {
		add(x);
		add(y);
		parent.set(find(x), find(y));
	};
	for (const bd of b.boards) {
		const firstOfStrip = /* @__PURE__ */ new Map();
		for (const h of holes(bd.id, bd.geometry)) {
			add(h.id);
			const first = firstOfStrip.get(h.strip);
			if (first === void 0) firstOfStrip.set(h.strip, h.id);
			else join(first, h.id);
		}
		for (const t of boardTerminals(bd.id, bd.geometry)) add(t);
	}
	for (const inst of b.instruments) for (const j of instrumentJacks(inst)) add(j);
	for (const p of b.parts) for (const [pin, t] of Object.entries(p.pins)) join(`${p.id}#${pin}`, t);
	for (const w of b.wires) join(w.a, w.b);
	for (const inst of b.instruments) {
		if (inst.kind !== "dmm") continue;
		if (inst.leads.black !== null) join(`${inst.id}/COM`, inst.leads.black);
		if (inst.leads.red !== null) join(`${inst.id}/${inst.redJack}`, inst.leads.red);
	}
	for (const t of earthTerminals) join(earthTerminals[0], t);
	const groups = /* @__PURE__ */ new Map();
	for (const t of parent.keys()) {
		const r = find(t);
		const g = groups.get(r);
		if (g) g.push(t);
		else groups.set(r, [t]);
	}
	const earth = new Set(earthTerminals.map(find));
	const nameOfRoot = /* @__PURE__ */ new Map();
	const byName = /* @__PURE__ */ new Map();
	for (const [root, ms] of groups) {
		ms.sort((p, q) => p < q ? -1 : p > q ? 1 : 0);
		const name = earth.has(root) ? "0" : "n_" + ms[0].replace(/\+/g, "p").replace(/-/g, "m").replace(/[^A-Za-z0-9]/g, "_").toLowerCase();
		const clash = byName.get(name);
		if (clash) throw new Error(`net name clash "${name}": groups of ${clash[0]} and ${ms[0]}`);
		nameOfRoot.set(root, name);
		byName.set(name, ms);
	}
	return {
		netOf(t) {
			if (!parent.has(t)) throw new Error(`unknown terminal: ${t}`);
			return nameOfRoot.get(find(t));
		},
		members(net) {
			return [...byName.get(net) ?? []];
		},
		all() {
			return [...byName.keys()];
		}
	};
}
// src/core/instruments/supply.ts
/** True when the output current is within 2 % of the limit (the supply is in constant-current mode). */
function inCC(iOut, iLim) {
	return Math.abs(iOut) > .98 * iLim;
}
/** Width of the CV-to-CC transition, as a fraction of the current limit. */
var CC_SOFTNESS = .01;
/**
* Capacitance across each output. With `.tran ... uic` the output node otherwise has no dynamics and the first
* step does not converge ("timestep too small"); 1 pF cures that and is far below anything a bench circuit sees.
*/
var OUTPUT_CAP_F = 1e-12;
/** Floor on the current limit in the expression, so a limit knob at 0 gives about 0 A instead of 0/0. */
var MIN_ILIM = 1e-6;
/** Leakage from each distinct minus node to earth. Gives the floating pair a common-mode reference ngspice can converge on. */
var ISOLATION_OHMS$1 = 1e6;
/**
* Capacitance from each distinct minus node to earth, beside the leakage. Added only to a bench that holds a logic
* chip (NE555, CD4066B, CD4017B); every other bench has the leakage alone, as before. At the picosecond steps ngspice takes while
* a chip output switches, the circuit's own capacitors (2C/step) are so stiff that 1 MOhm no longer pins the common
* mode: rounding moves the whole floating circuit by volts from one Newton iteration to the next, and the step is
* rejected until it is too small. 1 pF scales with the step like those capacitors do; with the leakage it settles
* in 1 us, and it carries no DC current.
*/
var ISOLATION_F = 1e-12;
/**
* One floating output: a tanh current source into the output, a 0 V sense source in series, 1 MOhm across it.
* The source current is multiplied by the on control (0 or 1), so an off output is open.
*/
function outputLines(o) {
	const inner = `${o.name}_i`;
	const lim = `max(${o.ilim},${MIN_ILIM})`;
	const err = `(${o.vset} - V(${inner},${o.neg}))`;
	return [
		`b_${o.name} ${o.neg} ${inner} I = '${lim}*tanh(${err}/(${lim}*${CC_SOFTNESS}))*V(${o.on})'`,
		`vs_${o.name} ${inner} ${o.pos} 0`,
		`r_${o.name}_load ${o.pos} ${o.neg} 1e6`,
		`c_${o.name}_out ${o.pos} ${o.neg} ${OUTPUT_CAP_F}`
	];
}
var ctl = (name) => `ctl_${name}`;
var ctlSource = (name, value) => `vc_${name} ${ctl(name)} 0 dc ${value}`;
var vOf = (name) => `V(${ctl(name)})`;
/** A control-driven output: set voltage and limit are control sources, so knob changes need no rebuild. */
function adjustable(name, neg, pos, on, v, iLim) {
	return {
		lines: [
			ctlSource(`${name}_v`, v),
			ctlSource(`${name}_ilim`, iLim),
			...outputLines({
				name,
				neg,
				pos,
				vset: vOf(`${name}_v`),
				ilim: vOf(`${name}_ilim`),
				on
			})
		],
		controls: {
			[`vc_${name}_v`]: v,
			[`vc_${name}_ilim`]: iLim
		},
		probes: [`i(vs_${name})`]
	};
}
function fixed(name, neg, pos, on, v, iLim) {
	return {
		lines: outputLines({
			name,
			neg,
			pos,
			vset: String(v),
			ilim: String(iLim),
			on
		}),
		controls: {},
		probes: [`i(vs_${name})`]
	};
}
function join(parts, on, onValue, negs, chips) {
	const control = `vc_${on}`;
	const iso = [...new Set(negs)].flatMap((n, i) => [`r_${on}_iso${i} ${n} 0 ${ISOLATION_OHMS$1}`, ...chips ? [`c_${on}_iso${i} ${n} 0 ${ISOLATION_F}`] : []]);
	return {
		lines: [
			`${control} ctl_${on} 0 dc ${onValue}`,
			...parts.flatMap((p) => p.lines),
			...iso
		],
		controls: {
			[control]: onValue,
			...Object.assign({}, ...parts.map((p) => p.controls))
		},
		probes: parts.flatMap((p) => p.probes)
	};
}
/** Fixed 5V output current limit. Placeholder, not verified against the real supply. */
var SUPPLY_5V_ILIM = 1;
/** `chips`: the bench holds a logic chip, so each minus node also gets the 1 pF to earth. */
function supplyLines(s, node, chips = false) {
	const id = s.id.toLowerCase();
	const on = `${id}_on`;
	const j = (jack) => node(`${s.id}/${jack}`);
	return join([
		adjustable(`${id}_a`, j("A-"), j("A+"), `ctl_${on}`, s.out.A.v, s.out.A.iLim),
		adjustable(`${id}_b`, j("B-"), j("B+"), `ctl_${on}`, s.out.B.v, s.out.B.iLim),
		fixed(`${id}_5v`, j("5V-"), j("5V+"), `ctl_${on}`, 5, SUPPLY_5V_ILIM)
	], on, s.on ? 1 : 0, [
		j("A-"),
		j("B-"),
		j("5V-")
	], chips);
}
var POS_RANGE = [-.4732, 16.1];
var NEG_RANGE = [.4, -15.99];
var POST_5V = 5;
var PBB_ILIM = {
	pos: .5,
	neg: .5,
	v5: 1
};
var clamp01$1 = (k) => Math.min(1, Math.max(0, k));
var lerp$1 = (r, k) => r[0] + (r[1] - r[0]) * k;
function pbb509Lines(p, node, chips = false) {
	const id = p.id.toLowerCase();
	const on = `${id}_on`;
	const post = (n) => node(`${p.board}/post:${n}`);
	const com = post("COM");
	return join([
		adjustable(`${id}_pos`, com, post("+"), `ctl_${on}`, lerp$1(POS_RANGE, clamp01$1(p.vPos)), PBB_ILIM.pos),
		adjustable(`${id}_neg`, com, post("-"), `ctl_${on}`, lerp$1(NEG_RANGE, clamp01$1(p.vNeg)), PBB_ILIM.neg),
		fixed(`${id}_5v`, com, post("5V"), `ctl_${on}`, POST_5V, PBB_ILIM.v5)
	], on, p.on ? 1 : 0, [com], chips);
}
var FGEN_EDGE_S = 1e-7;
var FGEN_TTL_EDGE_S = 25e-9;
var WAVE_CODE = {
	sine: 0,
	triangle: 1,
	square: 2
};
var DB20 = .1;
/** The seven control values. The amplitude is the peak (Vpp / 2). Unpulled offset and duty read 0 and 0.5. */
function fgenControls(g) {
	const id = g.id.toLowerCase();
	const peak = g.amp / 2 * (g.ampPull ? DB20 : 1) * (g.att ? DB20 : 1);
	return {
		[`vc_${id}_f`]: g.freq,
		[`vc_${id}_amp`]: peak,
		[`vc_${id}_off`]: g.offsetPull ? g.offset : 0,
		[`vc_${id}_duty`]: g.dutyPull ? g.duty : .5,
		[`vc_${id}_wave`]: WAVE_CODE[g.wave],
		[`vc_${id}_ttl`]: g.cmosPull ? g.cmos : 5,
		[`vc_${id}_on`]: g.on ? 1 : 0
	};
}
/** Largest step: 10 points per period at 3 x the range, and never above 1 ms (Liam's call 2026-11-29 after the 1 kHz speed check). */
function fgenTmax(range) {
	return Math.min(.001, 1 / (30 * range));
}
/**
* The generator's lines. The phase core is always there; the OUT half (`b_<id>_o`, `r_<id>_out`) only when OUT is
* wired and the TTL half only when TTL is wired, so an unwired jack costs nothing.
*/
function fgenLines(g, node, wired) {
	const i = g.id.toLowerCase();
	const C = (x) => `V(ctl_${i}_${x})`;
	const controls = fgenControls(g);
	const d = C("duty");
	const fr = `V(fr_${i})`;
	const step = (x, w) => `(1+tanh((${x})/(${w})))/2`;
	const square = (edge) => {
		const w = `${C("f")}*${edge}/2.2`;
		return `-1+2*(${step(fr, w)}-${step(`${fr}-${d}`, w)}+${step(`${fr}-1`, w)})`;
	};
	const lines = [
		...Object.entries(controls).map(([name, v]) => `${name} ctl_${name.slice(3)} 0 dc ${v}`),
		`b_${i}_ph 0 ph_${i} i='${C("f")}'`,
		`c_${i}_ph ph_${i} 0 1`,
		`r_${i}_ph ph_${i} 0 1e15`,
		`b_${i}_fr fr_${i} 0 v='V(ph_${i})-floor(V(ph_${i}))'`,
		`b_${i}_tri tri_${i} 0 v='${fr}<${d} ? -1+2*${fr}/${d} : 1-2*(${fr}-${d})/(1-${d})'`,
		`b_${i}_sq sq_${i} 0 v='${square(FGEN_EDGE_S)}'`,
		`b_${i}_wv wv_${i} 0 v='${C("wave")}<0.5 ? sin(pi/2*V(tri_${i})) : ${C("wave")}<1.5 ? V(tri_${i}) : V(sq_${i})'`
	];
	if (wired.out) lines.push(`b_${i}_o o_${i} 0 v='${C("on")}*max(-10, min(10, ${C("amp")}*V(wv_${i})+${C("off")}))'`, `r_${i}_out o_${i} ${node(`${g.id}/OUT`)} 50`);
	if (wired.ttl) lines.push(`b_${i}_sqt sqt_${i} 0 v='${square(FGEN_TTL_EDGE_S)}'`, `b_${i}_t t_${i} 0 v='${C("on")}*${C("ttl")}*(1+V(sqt_${i}))/2'`, `r_${i}_ttl t_${i} ${node(`${g.id}/TTL`)} 50`);
	return {
		lines,
		controls,
		probes: [`v(ph_${i})`]
	};
}
// src/core/instruments/scope.ts
/** Probe input, tip to earth (robust_check.py:34-35): ×10 is 10 MΩ ‖ 15 pF, ×1 is 1 MΩ ‖ 100 pF. */
var PROBE$1 = {
	1: {
		r: 1e6,
		c: 1e-10
	},
	10: {
		r: 1e7,
		c: 15e-12
	}
};
/** Points the worker sends of each chunk: two screens of 10 divisions, all the browser's buffer holds (session.ts #fillTrace). */
var KEEP = 5e3;
/** R and C to earth at each attached tip. A tip on earth or hanging free adds nothing. */
function scopeLines(s, node) {
	const id = s.id.toLowerCase();
	const lines = [];
	for (const [k, c] of s.ch.entries()) {
		if (c.tip === null) continue;
		const n = node(c.tip);
		if (n === "0") continue;
		const p = PROBE$1[c.probe];
		lines.push(`r_${id}_ch${k + 1} ${n} 0 ${p.r}`, `c_${id}_ch${k + 1} ${n} 0 ${p.c}`);
	}
	return {
		lines,
		controls: {},
		probes: []
	};
}
/** The terminals the ground clips are on: they join earth. */
function scopeEarth(s) {
	return s.ch.flatMap((c) => c.clip === null ? [] : [c.clip]);
}
/**
* The tip nets of the channels that are on (none on earth: there is no v(0)), on a grid of s/div over 250, the last two
* screens of each chunk.
* When every channel that is on has its tip on earth, `grid` (any probe of the circuit) is traced for its time grid
* alone, so those channels still get their 0 V points.
*/
function traceSpec(s, node, grid) {
	const probes = [];
	let earthed = false;
	for (const c of s.ch) {
		if (!c.on || c.tip === null) continue;
		const n = node(c.tip);
		if (n === "0") earthed = true;
		else if (!probes.includes(`v(${n})`)) probes.push(`v(${n})`);
	}
	if (probes.length === 0 && earthed && grid !== void 0) probes.push(grid);
	return probes.length > 0 ? {
		probes,
		step: s.sdiv / 250,
		keep: KEEP
	} : null;
}
// src/core/instruments/arduino.ts
/** The sketch's PINS table: the A, B, C pins of U1 (drive +), U2 (drive -), U3 (measure +) and U4 (measure -). */
var ARD_MAP = [
	[
		2,
		3,
		4
	],
	[
		5,
		6,
		7
	],
	[
		8,
		9,
		10
	],
	[
		11,
		12,
		13
	]
];
/** The digital pins it drives, D2 to D13. */
var ARD_PINS = ARD_MAP.flat();
/** Leakage from GND to earth, as a supply's floating outputs have: a laptop on battery. */
var ISOLATION_OHMS = 1e6;
/** The sketch's setChip for all four chips: each Dn as 0 or 1 for the four electrode numbers (1-8). */
function arduinoPins(electrodes) {
	const out = {};
	for (const [chip, pins] of ARD_MAP.entries()) {
		const addr = electrodes[chip] - 1;
		for (const [bit, pin] of pins.entries()) out[pin] = addr >> bit & 1;
	}
	return out;
}
/** The twelve pin controls: 5 V for a high pin while the board is on, else 0. */
function arduinoControls(a) {
	const id = a.id.toLowerCase();
	const pins = arduinoPins(a.electrodes);
	return Object.fromEntries(ARD_PINS.map((p) => [`vc_${id}_d${p}`, a.on ? 5 * pins[p] : 0]));
}
function arduinoLines(a, node) {
	const id = a.id.toLowerCase();
	const gnd = node(`${a.id}/GND`);
	const controls = arduinoControls(a);
	const lines = [];
	for (const p of ARD_PINS) lines.push(`vc_${id}_d${p} ctl_${id}_d${p} 0 dc ${controls[`vc_${id}_d${p}`]}`, `b_${id}_d${p} o_${id}_d${p} ${gnd} v='V(ctl_${id}_d${p})'`, `r_${id}_d${p} o_${id}_d${p} ${node(`${a.id}/D${p}`)} 25`);
	if (gnd !== "0") lines.push(`r_${id}_iso ${gnd} 0 ${ISOLATION_OHMS}`);
	return {
		lines,
		controls,
		probes: []
	};
}
// src/core/netlist.ts
var STATE_MODEL = /^(\s*\.model\s+stm_(\S+)\s+\w+\(ic=)[^\s)]+/i;
/**
* For each line, whether it sits inside a custom part's wrapper (`.subckt cp_<ref>` to its own `.ends`). The vendor
* text there is kept exactly as given: no carry, start-from-rest or name scan touches it.
*/
function inWrapper(lines) {
	let depth = 0;
	return lines.map((l) => {
		const t = l.trim().toLowerCase();
		if (depth === 0) {
			if (/^\.subckt\s+cp_/.test(t)) {
				depth = 1;
				return true;
			}
			return false;
		}
		if (t.startsWith(".subckt")) depth++;
		else if (t.startsWith(".ends")) depth--;
		return true;
	});
}
/**
* Put carried state into a netlist text: `.ic v(net)=V` for each carried net that occurs in the text,
* and `ic=` on each `l_*` line. `v` is keyed by net name, `iL` by the inductor element name (`l_<ref>`).
* Any `.ic` line and `ic=` already there are replaced. A carried voltage is also copied across each 0 V
* `vs_*` sense source to the node behind it, so a capacitor behind its sense source does not restart at 0 V.
* A subcircuit's own node (`x_u1.6`, inside instance `x_u1`) is carried when that instance is in the text.
*/
function applyCarry(text, carry) {
	const lines = text.split("\n").filter((l) => !/^\.ic\b/i.test(l.trim()) && l.trim() !== "* start kick (numerical aid)");
	const wrapped = inWrapper(lines);
	const top = lines.slice(1).filter((l) => l.trim() !== "" && !l.trim().startsWith("*"));
	let depth = 0;
	const elements = top.filter((l) => {
		const t = l.trim().toLowerCase();
		if (t.startsWith(".subckt")) depth++;
		else if (t.startsWith(".ends")) depth--;
		return depth === 0 && !t.startsWith(".");
	});
	const present = new Set(elements.flatMap((l) => l.trim().split(/\s+/).slice(1)));
	const instances = new Set(elements.map((l) => l.trim().split(/\s+/)[0].toLowerCase()).filter((n) => n.startsWith("x")));
	const inSubckt = (n) => n.includes(".") && instances.has(n.slice(0, n.indexOf(".")).toLowerCase());
	const carried = /* @__PURE__ */ new Map();
	for (const [n, v] of Object.entries(carry.v)) if (n !== "0" && !n.startsWith("st_") && !n.startsWith("pw_") && (present.has(n) || inSubckt(n))) carried.set(n, n.startsWith("ph_") ? v - Math.floor(v) : v);
	for (const n of present) if (n.startsWith("ph_") && !carried.has(n)) carried.set(n, 0);
	for (const l of elements) {
		const [name, a, b, value] = l.trim().split(/\s+/);
		if (name.startsWith("vs_") && Number(value) === 0 && carried.has(a) && !carried.has(b) && b !== "0") carried.set(b, carried.get(a));
	}
	const out = lines.map((l, k) => {
		if (wrapped[k]) return l;
		const model = STATE_MODEL.exec(l);
		if (model) {
			const v = carry.v[`st_${model[2]}`] ?? carry.v[`st_${model[2].toLowerCase()}`];
			return v === void 0 ? l : `${model[1]}${v > .5 ? 1 : 0}${l.slice(model[0].length)}`;
		}
		const name = l.trim().split(/\s+/)[0]?.toLowerCase();
		if (!name?.startsWith("l_")) return l;
		const bare = l.replace(/\s+ic=\S+/gi, "");
		const i = carry.iL[name];
		return i === void 0 ? bare : `${bare} ic=${i}`;
	});
	if (carried.size > 0) {
		const ic = `.ic ${[...carried].map(([n, v]) => `v(${n})=${v}`).join(" ")}`;
		const at = out.findIndex((l) => /^\.(options|tran|end)\b/i.test(l.trim()));
		out.splice(at < 0 ? out.length : at, 0, ic);
	}
	return out.join("\n");
}
/**
* The netlist with `uic` taken off its `.tran` line. ngspice then solves the operating point first, holding each
* `.ic` node at its value, and releases those nodes at t = 0; an inductor's `ic=` is ignored in that mode.
*/
function withoutUic(text) {
	return text.split("\n").map((l) => /^\.tran\b/i.test(l.trim()) ? l.replace(/\s+uic\b/gi, "") : l).join("\n");
}
/**
* The netlist with no carried state: no `.ic` line and no `ic=` on any element (a chip's `stm_` state models go back
* to `ic=0`), so a `uic` run starts from rest. The start kick's `.ic` line (the one right after KICK_MARK) stays:
* starting from rest is when it applies.
*/
function withoutCarry(text) {
	const lines = text.split("\n");
	const wrapped = inWrapper(lines);
	return lines.flatMap((l, i) => {
		if (wrapped[i]) return [l];
		if (/^\.ic\b/i.test(l.trim()) && lines[i - 1]?.trim() !== "* start kick (numerical aid)") return [];
		return [STATE_MODEL.test(l) ? l.replace(STATE_MODEL, "$10") : l.replace(/\s+ic=\S+/gi, "")];
	}).join("\n");
}
/** Marks the start kick's `.ic` line, the next line. applyCarry drops both, so a rollover or rebuild never kicks again. */
var KICK_MARK = "* start kick (numerical aid)";
/**
* The nodes the start kick sets, with their values, or null when there is nothing to kick (no kick, or its part gone,
* burnt or not a capacitor). V(pin 1) - V(pin 2) = volts; pin 2 keeps its carried value (0 V at rest) unless it is
* earth, and the node behind the capacitor's sense source goes with pin 1.
*/
function kickNodes(b, nets, carry) {
	const k = b.kick;
	const p = k && b.parts.find((x) => x.id === k.part);
	if (!k || !p || p.damaged || !p.partId.startsWith("cap-")) return null;
	const [pin1, pin2] = part(p.partId).pins;
	const na = nets.netOf(`${p.id}#${pin1}`);
	const nb = nets.netOf(`${p.id}#${pin2}`);
	if (na === "0" && nb === "0") return null;
	const m = `n_${p.id.toLowerCase()}_m`;
	if (na === "0") return [[m, 0], [nb, -k.volts]];
	const vb = nb === "0" ? 0 : carry?.v[nb] ?? 0;
	return [
		[na, vb + k.volts],
		[m, vb + k.volts],
		...nb === "0" ? [] : [[nb, vb]]
	];
}
/**
* The carry without non-finite values and without bench-net voltages beyond ±CARRY_MAX_V. `nets` are the bench
* nets; other carried nodes (a bulb's temperature rise, in kelvin) keep any finite value.
*/
function saneCarry(c, nets) {
	const keep = (n, x) => Number.isFinite(x) && !(nets.has(n) && Math.abs(x) > 1e3);
	return {
		v: Object.fromEntries(Object.entries(c.v).filter(([n, x]) => keep(n, x))),
		iL: Object.fromEntries(Object.entries(c.iL).filter(([, x]) => Number.isFinite(x)))
	};
}
/** The bench nets of a netlist built by buildNetlist: every bench net has its `r_e_<net>` leak to earth. */
function benchNets$1(text) {
	const nets = /* @__PURE__ */ new Set();
	for (const line of text.split("\n")) {
		const [name, node] = line.trim().split(/\s+/);
		if (name?.toLowerCase().startsWith("r_e_") && node) nets.add(node);
	}
	return nets;
}
/** Burnt-short resistance (a failed electrolytic, a shorted diode). */
var BURNT_SHORT_OHMS = .1;
/**
* Absolute current tolerance of each Newton iteration (ngspice's default is 1 pA); it also floors the capacitor-current
* tolerance of the timestep control. While a chip output switches, ngspice steps in picoseconds, and the circuit's own
* capacitors (2C/step, about 1 MS for 10 uF at 20 ps) make the rounding in any current about 1 nA. A branch that
* carries next to nothing, such as an output into an open pin, could then never meet 1 pA, and every step was rejected
* until it was too small. 1 nA is a tenth of one count on the DMM's 200 uA range in real mode; in ideal mode the
* count is 0.1 nA, so there 1 nA is ten counts. Applied only to a bench that holds a logic chip (NE555, CD4066B,
* CD4017B): any other bench keeps ngspice's default and runs as before.
*/
var ABSTOL_A = 1e-9;
/** The terminals tied to earth: supplies' GND, scope ground clips, each generator's OUT_GND and TTL_GND. */
function earthTerminals(b) {
	return b.instruments.flatMap((i) => {
		switch (i.kind) {
			case "supply": return [`${i.id}/GND`];
			case "scope": return scopeEarth(i);
			case "fgen": return [`${i.id}/OUT_GND`, `${i.id}/TTL_GND`];
			default: return [];
		}
	});
}
/** With `opts.kick`, the bench's start kick goes in (see KICK_MARK); its nodes leave the carry. */
function buildNetlist(b, carry, opts) {
	const nets = buildNets(b, earthTerminals(b));
	const usedNets = /* @__PURE__ */ new Set();
	const node = (t) => {
		const n = nets.netOf(t);
		if (n !== "0") usedNets.add(n);
		return n;
	};
	const lines = [];
	const instruments = [];
	const chips = b.parts.some((p) => part(p.partId).logic !== void 0);
	for (const p of b.parts) {
		const def = part(p.partId);
		const pinNet = (pin) => node(`${p.id}#${pin}`);
		if (p.damaged) {
			if (def.fail === "short" && def.pins.length >= 2) lines.push(`r_${p.id.toLowerCase()}_burnt ${pinNet(def.pins[0])} ${pinNet(def.pins[1])} ${BURNT_SHORT_OHMS}`);
			continue;
		}
		const nodes = Object.fromEntries(def.pins.map((pin) => [pin, pinNet(pin)]));
		const ref = p.id;
		const partLines = def.spice({
			ref,
			nodes,
			v: effectiveValues(p, def, b.ideal),
			ctl: (c) => `ctl_${ref.toLowerCase()}_${c}`
		});
		lines.push(...partLines);
	}
	const tips = b.instruments.flatMap((i) => i.kind === "scope" ? i.ch.flatMap((c) => c.tip === null ? [] : [c.tip]) : []);
	const wiredJack = (t) => {
		const ms = nets.members(nets.netOf(t));
		return ms.some((x) => x !== t) || tips.some((x) => ms.includes(x));
	};
	let tmax = null;
	for (const inst of b.instruments) switch (inst.kind) {
		case "fgen": {
			const wired = {
				out: wiredJack(`${inst.id}/OUT`),
				ttl: wiredJack(`${inst.id}/TTL`)
			};
			if (wired.out || wired.ttl) {
				instruments.push(fgenLines(inst, node, wired));
				tmax = Math.min(tmax ?? Infinity, fgenTmax(inst.range));
			}
			break;
		}
		case "supply":
			instruments.push(supplyLines(inst, node, chips));
			break;
		case "pbb509":
			instruments.push(pbb509Lines(inst, node, chips));
			break;
		case "dmm":
			instruments.push(dmmLines(inst, node));
			break;
		case "scope":
			instruments.push(scopeLines(inst, node));
			break;
		case "arduino":
			instruments.push(arduinoLines(inst, node));
			break;
		case "tank": instruments.push(tankLines(inst, node));
	}
	for (const i of instruments) lines.push(...i.lines);
	const netList = [...usedNets].sort();
	for (const n of netList) lines.push(`r_e_${n} ${n} 0 1e12`);
	const wrapped = inWrapper(lines);
	const own = lines.filter((_, i) => !wrapped[i]);
	const controls = {};
	for (const l of own) {
		const tok = l.split(/\s+/);
		if (tok[0].startsWith("vc_")) controls[tok[0]] = Number(tok[tok.length - 1]);
	}
	for (const i of instruments) Object.assign(controls, i.controls);
	const probes = netList.map((n) => `v(${n})`);
	const senses = /* @__PURE__ */ new Set();
	for (const l of own) {
		const name = l.split(/\s+/)[0];
		if (name.startsWith("vs_")) {
			senses.add(name);
			probes.push(`i(${name})`);
		}
	}
	const partCurrent = {};
	for (const p of b.parts) {
		if (p.damaged) continue;
		for (const pr of part(p.partId).probes?.(p.id) ?? []) if (!probes.includes(pr)) probes.push(pr);
		const s = `vs_${p.id.toLowerCase()}`;
		if (senses.has(s)) partCurrent[p.id] = `i(${s})`;
	}
	for (const i of instruments) for (const pr of i.probes) if (!probes.includes(pr)) probes.push(pr);
	for (const p of b.parts) {
		if (p.damaged) continue;
		const def = part(p.partId);
		const member = (pin) => {
			const net = nets.netOf(`${p.id}#${pin}`);
			return net === "0" ? "0" : probes.includes(`v(${net})`) ? `v(${net})` : null;
		};
		for (const [pos, neg] of stressPairs(def)) {
			const a = member(pos), c = member(neg);
			if (a === null || c === null || a === c) continue;
			const pr = pairProbe(a, c);
			if (!probes.includes(pr)) probes.push(pr);
		}
	}
	const sc = b.instruments.find((i) => i.kind === "scope");
	const trace = sc ? traceSpec(sc, node, probes[0]) : null;
	const plain = [
		"virtual lab bench",
		...lines,
		...probes.filter((p) => p.startsWith("v(ph_")).length > 0 ? [`.ic ${probes.filter((p) => p.startsWith("v(ph_")).map((p) => `${p}=0`).join(" ")}`] : [],
		chips ? `.options reltol=1e-4 abstol=${ABSTOL_A}` : ".options reltol=1e-4",
		tmax === null ? ".tran 100u 1e9 0 1m uic" : `.tran ${tmax / 10} 1e9 0 ${tmax} uic`,
		".end"
	].join("\n");
	const kick = opts?.kick ? kickNodes(b, nets, carry) : null;
	const kicked = new Set(kick?.map(([n]) => n));
	const v = carry && Object.fromEntries(Object.entries(carry.v).filter(([n]) => !kicked.has(n)));
	let text = carry && v ? applyCarry(plain, {
		v,
		iL: Object.fromEntries(Object.entries(carry.iL).map(([id, a]) => [`l_${id.toLowerCase()}`, a]))
	}) : plain;
	if (kick) {
		const out = text.split("\n");
		out.splice(out.findIndex((l) => l.startsWith(".options")), 0, KICK_MARK, `.ic ${kick.map(([n, x]) => `v(${n})=${x}`).join(" ")}`);
		text = out.join("\n");
	}
	const dialect = b.parts.some((p) => !p.damaged && part(p.partId).custom?.dialect) ? DIALECT : void 0;
	return {
		text,
		probes,
		controls,
		nets,
		partCurrent,
		trace,
		...dialect ? { dialect } : {}
	};
}
var hashes = /* @__PURE__ */ new WeakMap();
/** A custom part's text as a short hash (FNV-1a), worked out once per registration. */
function textHash(def) {
	let h = hashes.get(def);
	if (h === void 0) {
		let x = 2166136261;
		const t = def.custom.text;
		for (let i = 0; i < t.length; i++) x = Math.imul(x ^ t.charCodeAt(i), 16777619) >>> 0;
		h = `${x.toString(16)}:${t.length}`;
		hashes.set(def, h);
	}
	return h;
}
/**
* Changes iff the netlist must be rebuilt: not on control values (pot position, switch state), supply settings, DMM
* range or the scope's knobs (only where its probes are, and their ×1/×10 switches, change the circuit).
*/
function topologyKey(b) {
	const notControl = (rec, controls) => Object.fromEntries(Object.entries(rec).filter(([k]) => !controls.has(k)).sort(([x], [y]) => x < y ? -1 : 1));
	return JSON.stringify({
		ideal: b.ideal,
		boards: b.boards.map((bd) => [bd.id, bd.geometry]),
		parts: b.parts.map((p) => {
			const def = LIBRARY[p.partId];
			const controls = new Set((def?.controls ?? []).map((c) => c.name));
			return [
				p.id,
				p.partId,
				p.pins,
				p.damaged,
				notControl(p.params, controls),
				notControl(p.actual, controls),
				...def?.custom ? [textHash(def)] : []
			];
		}),
		wires: b.wires.map((w) => [
			w.id,
			w.a,
			w.b
		]),
		instruments: b.instruments.map((i) => {
			switch (i.kind) {
				case "dmm": return [
					i.id,
					i.kind,
					i.mode,
					i.redJack,
					i.leads.red,
					i.leads.black,
					i.fuseBlown
				];
				case "pbb509": return [
					i.id,
					i.kind,
					i.board
				];
				case "supply": return [i.id, i.kind];
				case "fgen": return [
					i.id,
					i.kind,
					i.range
				];
				case "scope": return [
					i.id,
					i.kind,
					i.ch.map((c) => [
						c.tip,
						c.clip,
						c.probe
					])
				];
				case "arduino": return [i.id, i.kind];
				case "tank": return [
					i.id,
					i.kind,
					i.wells.A,
					i.wells.B,
					i.wells.C,
					i.contacts
				];
			}
		})
	});
}
// src/engine/netlist-policy.ts
var TITLE = "virtual lab bench";
var DIRECTIVES = /* @__PURE__ */ new Set([
	".ic",
	".model",
	".subckt",
	".ends",
	".param",
	".func",
	".option",
	".options",
	".tran",
	".end"
]);
var CONTROL_CHARS = /[\x00-\x08\x0b-\x1f\x7f\u0085\u2028\u2029]/;
/** The netlist with a fixed title and no comments or blank lines, or the reason it is refused. */
function checkNetlist(netlist) {
	if (CONTROL_CHARS.test(netlist.replace(/\r?\n/g, ""))) return {
		ok: false,
		message: "netlist rejected: control characters"
	};
	const [, ...rest] = netlist.split(/\r?\n/);
	const out = [TITLE];
	for (const raw of rest) {
		const line = raw.trim();
		if (line === "* start kick (numerical aid)") {
			out.push(line);
			continue;
		}
		if (line === "" || line.startsWith("*")) continue;
		const first = line[0];
		if (/[a-z]/i.test(first) || first === "+") {
			out.push(line);
			continue;
		}
		if (first === ".") {
			const directive = line.split(/\s/)[0].toLowerCase();
			if (DIRECTIVES.has(directive)) {
				out.push(line);
				continue;
			}
			return {
				ok: false,
				message: `netlist rejected: ${directive} is not allowed`
			};
		}
		return {
			ok: false,
			message: `netlist rejected: unexpected line starting with ${JSON.stringify(first)}`
		};
	}
	return {
		ok: true,
		text: out.join("\n")
	};
}
/** Longest slice of sim time one tick may advance; a longer stall is dropped and flagged `behind`. */
var MAX_STEP = .25;
/** Runs the sim's speed is taken from, the last this many: the engine's own wall time for each and its sim time. */
var SPEED_RUNS = 8;
/**
* Sim time of the first run after a load, timed before the rest of that tick, since the new circuit's speed is not
* known yet. A run this short costs a few tenths of a millisecond of wall time on its own, so a bench that keeps real
* time can time slower than that on it.
*/
var PROBE = .001;
/**
* Until the runs tell apart the part of a run's time that does not grow with dt from the part that does, only a sim that
* runs more than this many times slower than real time is cut, by its plain speed: the first 1 ms, then each tick.
*/
var SLOW = 20;
/** The run after a 1 ms that took a tick or more is at most this part of it, so a part that does not grow with dt shows. */
var APART = 1 / 4;
/** Sim time per engine run before the circuit is reloaded with its state carried over (see docs/engine-notes.md). */
var DEFAULT_ROLLOVER = 60;
/**
* Values ngspice may hold since a load before the runner reloads, whatever the sim time. It keeps every accepted point
* of every vector until the next load, and a generator wired in puts 10 points in each of its periods at 3 x range,
* so memory follows points, not sim time. The budget is the size the 60 s rollover was sized for: a 100-vector bench
* for 60 s at 8.5 kB (1,063 doubles) per vector per sim second (docs/engine-notes.md:139 and :147), that is
* 100 x 60 x 8500 / 8 = 6.375e6 values.
*/
var ROLLOVER_VALUES = 6375e3;
/**
* Sim time of the step taken right after a load. ngspice only parses on load and fails a circuit that cannot start
* at its first step, so the runner takes that step itself, while it can still try the next way of starting.
*/
var START_DT = 1e-6;
/**
* The ways of starting a netlist, in order (docs/engine-notes.md, "Starting a circuit"): as given; without `uic`, so
* the operating point is solved with the carried nodes held; from rest, with `uic` and nothing carried.
*/
function startModes(text) {
	const modes = [
		{ text },
		{
			text: withoutUic(text),
			restart: "op"
		},
		{
			text: withoutCarry(text),
			restart: "fresh"
		}
	];
	return modes.filter((m, i) => modes.findIndex((o) => o.text === m.text) === i);
}
var Runner = class {
	tickMs;
	#engine;
	#now;
	#send;
	#rolloverAt;
	#rolloverValues;
	#netlist;
	#dialect;
	#probes = [];
	#controls = {};
	#unstepped = /* @__PURE__ */ new Set();
	#waiting = /* @__PURE__ */ new Map();
	#waitingSeq = /* @__PURE__ */ new Map();
	#seq;
	#trace = null;
	#startTrace;
	#last;
	#restart;
	#base = 0;
	#paused = false;
	#lastWall = 0;
	#runs = [];
	#fit;
	#ticking = false;
	#due = false;
	#active = 0;
	#chain = Promise.resolve();
	/** `now` returns wall-clock milliseconds; `opts.tick` is in milliseconds and `opts.rolloverAt` in sim seconds, `opts.rolloverValues` in saved values. */
	constructor(engine, now, send, opts = {}) {
		this.#engine = engine;
		this.#now = now;
		this.#send = send;
		this.tickMs = opts.tick ?? 50;
		this.#rolloverAt = opts.rolloverAt ?? DEFAULT_ROLLOVER;
		this.#rolloverValues = opts.rolloverValues ?? ROLLOVER_VALUES;
	}
	handle(m) {
		return this.#exclusive(() => this.#handle(m));
	}
	/**
	* Advance by the elapsed wall time: at most 0.25 s, and when the sim runs slower than real time, only what it runs in
	* one tick (#paced). A tick that comes due while one runs goes right after it, behind any message that came meanwhile,
	* so a slow sim runs back to back and still takes knob changes between ticks. One that comes due while another
	* operation runs is skipped.
	*/
	async tick() {
		if (this.#ticking) {
			this.#due = true;
			return;
		}
		if (this.#active > 0 || this.#paused || this.#netlist === void 0) return;
		this.#due = true;
		while (this.#due) await this.#exclusive(async () => {
			const go = this.#due && !this.#paused && this.#netlist !== void 0;
			this.#due = false;
			if (!go) return;
			this.#ticking = true;
			try {
				await this.#tick();
			} finally {
				this.#ticking = false;
			}
		});
	}
	#exclusive(fn) {
		this.#active++;
		const run = this.#chain.then(fn);
		this.#chain = run.catch(() => {});
		return run.finally(() => {
			this.#active--;
		});
	}
	async #handle(m) {
		switch (m.type) {
			case "pause":
				this.#paused = true;
				return;
			case "resume":
				this.#paused = false;
				this.#lastWall = this.#now();
				return;
			case "control":
				if (m.seq !== void 0) this.#seq = m.seq;
				if (this.#netlist === void 0) return;
				if (!Number.isFinite(m.value)) {
					this.#send({
						type: "error",
						message: `control ${m.name}: value must be finite`
					});
					return;
				}
				if (this.#unstepped.has(m.name)) {
					this.#waiting.set(m.name, m.value);
					if (m.seq !== void 0 && !this.#waitingSeq.has(m.name)) this.#waitingSeq.set(m.name, m.seq);
				} else await this.#setControl(m.name, m.value);
				return;
			case "trace":
				if (this.#netlist === void 0) return;
				try {
					await this.#engine.setTrace(m.trace, this.#base);
					this.#trace = m.trace;
					this.#startTrace = void 0;
				} catch (err) {
					if (this.#engine.hasCircuit()) this.#send({
						type: "error",
						message: err instanceof Error ? err.message : String(err)
					});
					else await this.#fail(err);
				}
				return;
			case "load": return this.#load(m);
		}
	}
	async #setControl(name, value) {
		try {
			await this.#engine.setControl(name, value);
			this.#controls[name] = value;
			this.#unstepped.add(name);
		} catch (err) {
			if (this.#engine.hasCircuit()) this.#send({
				type: "error",
				message: err instanceof Error ? err.message : String(err)
			});
			else await this.#fail(err);
		}
	}
	async #load(m) {
		const checked = checkNetlist(m.netlist);
		if (!checked.ok) {
			this.#send({
				type: "error",
				message: checked.message
			});
			return;
		}
		let replaced = false;
		let started;
		try {
			started = await this.#start(checked.text, m.probes, m.controls, m.trace ?? null, m.dialect, () => this.#base, () => {
				if (replaced) return;
				replaced = true;
				this.#base += this.#last?.t ?? 0;
				if (this.#last) this.#last = {
					...this.#last,
					t: 0
				};
			});
		} catch (err) {
			await this.#fail(err, replaced);
			return;
		}
		this.#last = started.first;
		this.#startTrace = started.first.trace;
		this.#restart = void 0;
		this.#netlist = checked.text;
		this.#dialect = m.dialect;
		this.#probes = m.probes;
		this.#controls = { ...m.controls };
		this.#unstepped.clear();
		this.#waiting.clear();
		this.#waitingSeq.clear();
		if (m.seq !== void 0) this.#seq = m.seq;
		this.#trace = m.trace ?? null;
		this.#runs = [];
		this.#fit = void 0;
		this.#due = false;
		this.#lastWall = this.#now();
		this.#send(started.restart ? {
			type: "loaded",
			restart: started.restart
		} : { type: "loaded" });
	}
	/**
	* Load `text` (in `dialect`, if any, on every try), set the controls and the trace (its grid counted from `origin()`,
	* the reported time of the new run's time 0) and take the start step, trying each start mode in turn while that step
	* fails with an EngineError (a load, control or trace error is thrown at once). `onLoaded` runs after each
	* successful load. When no mode starts, the first mode's error is thrown, also when a later mode's load or controls
	* fail: that later error comes from a text the user never wrote, so it would only hide what went wrong with the
	* circuit as given.
	*/
	async #start(text, probes, controls, trace, dialect, origin, onLoaded) {
		let firstErr;
		for (const mode of startModes(text)) {
			try {
				await this.#engine.load(mode.text, probes, dialect ? { dialect } : void 0);
				onLoaded?.();
				for (const [name, value] of Object.entries(controls)) await this.#engine.setControl(name, value);
				await this.#engine.setTrace(trace, origin());
			} catch (err) {
				throw firstErr ?? err;
			}
			try {
				return {
					first: await this.#engine.advance(START_DT),
					restart: mode.restart
				};
			} catch (err) {
				if (!(err instanceof EngineError)) throw err;
				firstErr ??= err;
			}
		}
		throw firstErr;
	}
	/** The highest control change number whose value, and every earlier one's, is in the circuit now (ClientMsg seq). */
	#covered() {
		if (this.#seq === void 0) return void 0;
		let c = this.#seq;
		for (const s of this.#waitingSeq.values()) c = Math.min(c, s - 1);
		return c;
	}
	async #tick() {
		const ctl = this.#covered();
		const wall = this.#now();
		const gap = (wall - this.#lastWall) / 1e3;
		this.#lastWall = wall;
		if (gap <= 0) return;
		let dt = Math.min(gap, MAX_STEP);
		let s;
		try {
			if (this.#runs.length === 0 && dt > PROBE) ({s, dt} = await this.#firstRun(dt));
			else s = await this.#advance(dt = this.#paced(dt));
		} catch (err) {
			await this.#fail(err);
			return;
		}
		const behind = dt < gap;
		this.#last = s;
		const restart = this.#restart;
		this.#restart = void 0;
		const trace = joined(this.#startTrace, s.trace);
		this.#startTrace = void 0;
		this.#send({
			type: "sample",
			t: this.#base + s.t,
			dt,
			last: s.last,
			mean: s.mean,
			ms: s.ms,
			lo: s.lo,
			hi: s.hi,
			behind,
			...restart ? { restart } : {},
			...ctl !== void 0 ? { ctl } : {},
			run: this.#base,
			...trace ? { trace: encodeTrace({
				...trace,
				t0: this.#base + trace.t0
			}) } : {}
		});
		this.#unstepped.clear();
		const waiting = [...this.#waiting];
		this.#waiting.clear();
		this.#waitingSeq.clear();
		for (const [name, value] of waiting) {
			await this.#setControl(name, value);
			if (this.#netlist === void 0) return;
		}
		if (this.#engine.simTime() > this.#rolloverAt || (s.saved ?? 0) > this.#rolloverValues) try {
			await this.#restore();
		} catch (err) {
			await this.#fail(err);
		}
	}
	/**
	* engine.advance, timed for the sim's speed by the engine's own run (Sample.runMs), not the round trip. A delay that
	* does not grow with dt (passing the messages, a busy server) would make each cut run look slower than the last and
	* cut the next one deeper, to nothing once the delay nears a tick. The time is never taken as more than the round trip
	* on the runner's clock: on the wall clock the run is always the shorter, and a test's clock that stands still during
	* an advance gives 0, as before.
	*/
	async #advance(dt) {
		const w0 = this.#now();
		const s = await this.#engine.advance(dt);
		this.#runs.push([Math.min(this.#now() - w0, s.runMs ?? Infinity), dt]);
		if (this.#runs.length > SPEED_RUNS) this.#runs.shift();
		return s;
	}
	/**
	* `dt` cut so the next run takes a tick, by the fit of the last runs (#fitted): only as far as the part that grows with
	* dt needs, and never so far that the part that does not is more than half the run. That part takes no less time on a
	* shorter slice, so it can't cut dt tick after tick; when it is half a tick or more, the run is cut only where the part
	* that grows with dt would take longer, so a fast bench is not cut. Before there is a fit, only a sim more than SLOW
	* times slower than real time is cut, to a tick at its plain speed.
	*/
	#paced(dt) {
		const fit = this.#fitted();
		if (fit) return fit.b > 0 ? Math.min(dt, Math.max(this.tickMs - fit.a, fit.a) / fit.b) : dt;
		const rate = this.#rate();
		if (rate === void 0 || rate <= SLOW) return dt;
		dt = Math.min(dt, this.tickMs / 1e3 / rate);
		return this.#runs.length === 1 ? Math.min(dt, this.#runs[0][1] * APART) : dt;
	}
	/**
	* The last runs' wall times as a part that does not grow with dt and a part per sim second, both at least 0, fitted by
	* least squares. The runs tell the two apart only when they are spread so far in sim time that, at their own speed,
	* the longest would take a tick more than the shortest if all of it grew with dt; runs of a few ms that took about
	* the same could fit a steep slope from noise alone. The 1 ms after a load and the runs after it give that spread.
	* Without it, the last fit's split between the two stays, scaled to what the runs took, so the pacing follows the
	* circuit's speed as it changes (a knob can change it). Undefined until the runs have told the two apart.
	*/
	#fitted() {
		const n = this.#runs.length;
		let wall = 0;
		let sim = 0;
		let lo = Infinity;
		let hi = 0;
		for (const [w, t] of this.#runs) {
			wall += w;
			sim += t;
			lo = Math.min(lo, t);
			hi = Math.max(hi, t);
		}
		if (n >= 2 && wall / sim * (hi - lo) >= this.tickMs) return this.#fit = leastSquares(this.#runs);
		if (!this.#fit) return void 0;
		const k = wall / (n * this.#fit.a + this.#fit.b * sim);
		return {
			a: this.#fit.a * k,
			b: this.#fit.b * k
		};
	}
	/** Wall seconds per sim second over the last runs, above 1 when the sim is slower than real time; undefined before the first. */
	#rate() {
		if (this.#runs.length === 0) return void 0;
		let wall = 0;
		let sim = 0;
		for (const [w, t] of this.#runs) {
			wall += w / 1e3;
			sim += t;
		}
		return wall / sim;
	}
	/**
	* The first tick after a load: PROBE of sim, timed, then the rest of `dt`, which is cut to what fits in the time left
	* of the tick if the first run was more than SLOW times slower than real time. The two make one sample; `dt` comes
	* back as the sim time it covers.
	*/
	async #firstRun(dt) {
		const t0 = this.#last?.t ?? 0;
		const a = await this.#advance(PROBE);
		this.#last = a;
		const rate = this.#rate();
		let rest = dt - PROBE;
		if (rate > SLOW) rest = Math.min(rest, Math.max(0, this.tickMs / 1e3 - rate * PROBE) / rate);
		if (!(rest > 0)) return {
			s: a,
			dt: PROBE
		};
		const cut = rest < dt - PROBE;
		const b = await this.#advance(rest);
		return {
			s: merged(a, a.t - t0, b, b.t - a.t),
			dt: cut ? PROBE + rest : dt
		};
	}
	/** Report an error, then put the last good circuit back with its state. */
	async #fail(err, force = false) {
		this.#send({
			type: "error",
			message: err instanceof Error ? err.message : String(err)
		});
		if (this.#netlist === void 0 || !force && this.#engine.hasCircuit()) return;
		try {
			await this.#restore();
		} catch (err2) {
			this.#netlist = void 0;
			this.#send({
				type: "error",
				message: `could not restore the previous circuit: ${err2 instanceof Error ? err2.message : String(err2)}`
			});
		}
	}
	/**
	* Reload the last good netlist with the state of the last sample and re-apply the control values, by the same start
	* modes as a load. A restart other than as given is told with the next sample.
	*/
	async #restore() {
		const netlist = this.#netlist;
		const s = this.#last;
		const text = s ? applyCarry(netlist, saneCarry(carryFrom(netlist, s), benchNets$1(netlist))) : netlist;
		const origin = this.#base + (s?.t ?? 0);
		const started = await this.#start(text, this.#probes, this.#controls, this.#trace, this.#dialect, () => origin);
		this.#base = origin;
		this.#last = started.first;
		this.#startTrace = started.first.trace;
		this.#restart = started.restart;
		this.#lastWall = this.#now();
	}
};
/**
* The start step's trace followed by the first chunk's, which continues its grid. Only the chunk's if the step changed,
* or if the chunk does not carry on from the start step's last point (a trace with `keep` cuts a long chunk to its end).
*/
function joined(start, chunk) {
	if (!chunk || !start || start.step !== chunk.step) return chunk;
	const n = Object.values(start.v)[0]?.length ?? 0;
	if (n > 0 && Math.abs(chunk.t0 - (start.t0 + n * start.step)) > start.step * .001) return chunk;
	const v = {};
	for (const [name, b] of Object.entries(chunk.v)) {
		const a = start.v[name] ?? /* @__PURE__ */ new Float64Array(0);
		v[name] = new Float64Array(a.length + b.length);
		v[name].set(a);
		v[name].set(b, a.length);
	}
	return {
		t0: n > 0 ? start.t0 : chunk.t0,
		step: chunk.step,
		v
	};
}
/** Least squares of wall ms on sim seconds over runs at more than one dt, with neither part below 0. */
function leastSquares(runs) {
	let mw = 0;
	let mt = 0;
	for (const [w, t] of runs) {
		mw += w / runs.length;
		mt += t / runs.length;
	}
	let tt = 0;
	let tw = 0;
	for (const [w, t] of runs) {
		tt += (t - mt) ** 2;
		tw += (t - mt) * (w - mw);
	}
	const b = tw / tt;
	if (!(b > 0)) return {
		a: mw,
		b: 0
	};
	if (mw - b * mt >= 0) return {
		a: mw - b * mt,
		b
	};
	let t2 = 0;
	let wt = 0;
	for (const [w, t] of runs) {
		t2 += t * t;
		wt += w * t;
	}
	return {
		a: 0,
		b: wt / t2
	};
}
/** One sample for two runs back to back, `a` over `da` s of sim and then `b` over `db`. */
function merged(a, da, b, db) {
	const each = (x, y, f) => Object.fromEntries(Object.entries(y).map(([k, q]) => [k, k in x ? f(x[k], q) : q]));
	const weighted = (p, q) => p + (q - p) * db / (da + db);
	const trace = joined(a.trace, b.trace);
	return {
		...b,
		mean: each(a.mean, b.mean, weighted),
		ms: each(a.ms, b.ms, weighted),
		lo: each(a.lo, b.lo, Math.min),
		hi: each(a.hi, b.hi, Math.max),
		...trace ? { trace } : {}
	};
}
/** Node voltages from the `v(<net>)` probes, inductor currents from `i(vs_<x>)` for each `l_<x>` line. */
function carryFrom(netlist, s) {
	const v = {};
	for (const [probe, value] of Object.entries(s.last)) {
		const m = /^v\((.+)\)$/i.exec(probe);
		if (m) v[m[1]] = value;
	}
	const iL = {};
	for (const line of netlist.split("\n")) {
		const name = line.trim().split(/\s+/)[0]?.toLowerCase();
		if (!name?.startsWith("l_")) continue;
		const i = s.last[`i(vs_${name.slice(2)})`];
		if (i !== void 0) iL[name] = i;
	}
	return {
		v,
		iL
	};
}
// src/engine/sim-host.ts
/** Runs the engine (still starting, maybe) behind a Runner that ticks every TICK_MS. `now` is wall-clock ms. */
function startSimHost(engine, post, now = Date.now) {
	let stopped = false;
	let timer;
	const send = (m) => {
		if (!stopped) post(m);
	};
	const ready = engine.then((e) => {
		const runner = new Runner(e, now, send, { tick: 50 });
		if (!stopped) timer = setInterval(() => {
			runner.tick().catch((err) => console.error("tick failed", err));
		}, runner.tickMs);
		return {
			engine: e,
			runner
		};
	});
	ready.catch((err) => send({
		type: "error",
		message: `${NOT_STARTED}: ${err instanceof Error ? err.message : String(err)}`
	}));
	return {
		handle(text) {
			const msg = parseClientMsg(text);
			if (!msg) {
				send({
					type: "error",
					message: "bad message"
				});
				return;
			}
			ready.then(({ runner }) => runner.handle(msg).catch((err) => console.error("message failed", err)), () => {});
		},
		async stop() {
			stopped = true;
			clearInterval(timer);
			await (await ready.catch(() => void 0))?.engine.stop();
		}
	};
}
// src/engine/loopback.ts
var loaded;
/**
* A transport to a new SimHost. `ready` resolves once its engine is up; `close` closes the channel (both ends) and
* stops the engine. `load` reads the engine's files (the first call's is the one used).
*/
function loopback(load = loadWasmBuildNode) {
	const { port1: page, port2: worker } = new MessageChannel();
	const engine = (loaded ??= load()).then((b) => createLocalEngine(wasmHost(b)));
	const host = startSimHost(engine, (m) => worker.postMessage(m));
	worker.onmessage = (e) => host.handle(e.data);
	const t = new WorkerTransport({
		postMessage: (m) => page.postMessage(m),
		addEventListener: (type, cb) => {
			if (type === "message") page.onmessage = cb;
		},
		terminate: () => page.close()
	});
	return {
		ready: engine.then(() => {}),
		send: (m) => t.send(m),
		onMessage: (cb) => t.onMessage(cb),
		async close() {
			t.close();
			await host.stop();
		}
	};
}
// src/core/logic.ts
var lc = (s) => s.toLowerCase();
function logicWarnings(b, nl, s) {
	const out = [];
	const volts = (vals, terminal) => {
		const net = nl.nets.netOf(terminal);
		return net === "0" ? 0 : vals[`v(${net})`] ?? 0;
	};
	const jacks = new Set(b.instruments.flatMap(instrumentJacks));
	for (const p of b.parts) {
		const def = part(p.partId).logic;
		if (!def || p.damaged) continue;
		const at = (vals, pin) => volts(vals, `${p.id}#${pin}`);
		const supply = (vals) => at(vals, def.vdd) - at(vals, def.vss);
		if (supply(s.last) < 1.5) continue;
		const level = (vals, l) => "frac" in l ? l.frac * supply(vals) : l.volts;
		const above = (vals, pin) => at(vals, pin) - at(vals, def.vss);
		const ref = p.id;
		if (def.minSupply !== void 0 && supply(s.last) < def.minSupply) out.push(`${ref} supply is ${supply(s.last).toFixed(2)} V, below the ${def.minSupply} V minimum`);
		for (const i of def.inputs) {
			const label = `${ref} pin ${i.pin} (${i.name})`;
			const net = nl.nets.netOf(`${p.id}#${i.pin}`);
			const joined = nl.nets.members(net).some((t) => t.includes("#") ? t !== `${p.id}#${i.pin}` : jacks.has(t));
			if (!joined && def.floatsHigh) {
				out.push(`${label} is not connected (reads HIGH)`);
				continue;
			}
			if (!joined) out.push(`${label} is not connected`);
			const between = (vals) => above(vals, i.pin) > level(vals, i.low) && above(vals, i.pin) < level(vals, i.high);
			if (between(s.last) && between(s.mean)) out.push(`${label} is between logic levels (${above(s.last, i.pin).toFixed(2)} V)`);
		}
		for (const pin of def.sensed) {
			const a = Math.abs(s.mean[`i(vs_${lc(ref)}_p${pin})`] ?? 0);
			if (a > .01) out.push(`${ref} pin ${pin} carries ${(a * 1e3).toFixed(1)} mA, over the 10 mA maximum`);
		}
		for (const f of def.flags) if ((s.last[`v(st_${lc(ref)}_${f.state})`] ?? 0) > .5 !== (f.whenLow === true)) out.push(`${ref}: ${f.text}`);
	}
	return out;
}
// src/core/readings/dmm.ts
var COUNTS = 19999;
var IDEAL_COUNTS = 1999999;
var NOISE_COUNTS_RMS = .3;
/** Autorange steps down when the reading falls below this fraction of full scale. */
var DOWN_FRACTION = .09;
var spec = (fulls, pct) => fulls.map((full) => ({
	full,
	counts: COUNTS,
	pct,
	digits: 3
}));
var DCV_SPEC = [...spec([
	.2,
	2,
	20,
	200
], .1), {
	full: 1e3,
	counts: 1e4,
	pct: .1,
	digits: 3,
	step: .1
}];
var DCA_SPEC = spec(DCA_RANGES, .2);
var DMM_SPEC = {
	DCV: DCV_SPEC,
	ACV: DCV_SPEC,
	DCA: DCA_SPEC,
	ACA: DCA_SPEC,
	OHM: spec(OHM_RANGES, .2),
	DIODE: spec([2], .1)
};
/** The meter's error key: AC modes share the DC ranges' error, so saved files carry no AC keys. */
var errKey = (mode, full) => `${mode === "ACV" ? "DCV" : mode === "ACA" ? "DCA" : mode}:${full}`;
/** True RMS with the DC part taken out, from a window's mean and mean square. Rounding never gives NaN. */
function acRms(mean, ms) {
	return Math.sqrt(Math.max(0, ms - mean * mean));
}
/** Quantization step: explicit if the range has one, else full / (counts + 1). */
var stepOf = (s, counts = s.counts) => s.step ?? s.full / (counts + 1);
/** Draw the meter's own gain (fraction) and offset (counts) errors once per range: normal, sigma = limit/3, clipped at the limit. */
function drawMeterError(rng) {
	const err = {
		gain: {},
		offset: {}
	};
	const clipped = (limit) => Math.max(-limit, Math.min(limit, normal(rng) * limit / 3));
	for (const [mode, specs] of Object.entries(DMM_SPEC)) {
		if (mode === "ACV" || mode === "ACA") continue;
		for (const s of specs) {
			err.gain[errKey(mode, s.full)] = clipped(s.pct / 100);
			err.offset[errKey(mode, s.full)] = clipped(s.digits);
		}
	}
	return err;
}
/** The range to use next: up as soon as the reading overflows, down when it is below 9 % of full scale. */
function autorange(current, rawAbs, specs) {
	let i = specs.findIndex((s) => s.full >= current);
	if (i < 0) i = specs.length - 1;
	const top = (s) => s.counts * stepOf(s);
	if (rawAbs > top(specs[i])) while (i < specs.length - 1 && rawAbs > top(specs[i])) i++;
	else while (i > 0 && rawAbs < DOWN_FRACTION * specs[i].full) i--;
	return specs[i].full;
}
/** Natural unit for a range: scale divides base units into the shown unit. */
function unitFor(mode, full) {
	if (mode === "DCV" || mode === "ACV" || mode === "DIODE") return full < 1 ? {
		unit: "mV",
		scale: .001
	} : {
		unit: "V",
		scale: 1
	};
	if (mode === "DCA" || mode === "ACA") return full < .001 ? {
		unit: "µA",
		scale: 1e-6
	} : {
		unit: "mA",
		scale: .001
	};
	if (full < 1e3) return {
		unit: "Ω",
		scale: 1
	};
	return full < 1e6 ? {
		unit: "kΩ",
		scale: 1e3
	} : {
		unit: "MΩ",
		scale: 1e6
	};
}
function display(raw, mode, range, err, ideal, rng) {
	const specs = DMM_SPEC[mode];
	const s = specs.find((x) => x.full === range) ?? specs[specs.length - 1];
	const counts = ideal ? IDEAL_COUNTS : s.counts;
	const step = ideal ? s.full / (counts + 1) : stepOf(s);
	const { unit, scale } = unitFor(mode, s.full);
	let shown = raw;
	if (!ideal) {
		const key = errKey(mode, s.full);
		const noise = NOISE_COUNTS_RMS * normal(rng);
		shown = raw * (1 + (err.gain[key] ?? 0)) + ((err.offset[key] ?? 0) + noise) * step;
	}
	const n = Math.round(shown / step);
	if (!(Math.abs(n) <= counts)) return {
		text: "OL",
		value: null,
		range: s.full,
		overload: true,
		unit
	};
	const value = n * step + 0;
	const decimals = Math.max(0, Math.round(-Math.log10(step / scale)));
	return {
		text: (value / scale).toFixed(decimals),
		value,
		range: s.full,
		overload: false,
		unit
	};
}
/** Time-weighted mean of the per-tick means, released once per display period. */
var Averager = class {
	sum = 0;
	time = 0;
	push(mean, dt) {
		this.sum += mean * dt;
		this.time += dt;
	}
	ready(period = 1 / 3) {
		if (this.time + 1e-9 < period) return null;
		const mean = this.sum / this.time;
		this.sum = 0;
		this.time = 0;
		return mean;
	}
};
// src/core/scope.ts
/**
* The newest `seconds` of each channel's trace, on one even grid. A channel that is not traced is null. A chunk that
* does not carry on from the last point (a gap, a new step, a channel that comes or goes) starts the buffer again.
*/
var TraceBuffer = class {
	seconds;
	#step = 0;
	#end = 0;
	#n = 0;
	#ch = [];
	constructor(seconds) {
		this.seconds = seconds;
	}
	push(t0, step, ch) {
		const n = ch.find((c) => c !== null)?.length ?? 0;
		if (n === 0) return;
		if (!(this.#n > 0 && step === this.#step && ch.length === this.#ch.length && ch.every((c, i) => c === null === (this.#ch[i] === null)) && Math.abs(t0 - (this.#end + step)) <= step * .001)) {
			const room = Math.max(1, Math.round(this.seconds / step));
			this.#ch = ch.map((c) => c === null ? null : new Float32Array(room));
			this.#step = step;
			this.#n = 0;
		}
		const room = this.#ch.find((c) => c !== null).length;
		const drop = Math.max(0, this.#n + n - room);
		for (const [i, buf] of this.#ch.entries()) {
			if (buf === null) continue;
			const src = ch[i];
			if (n >= room) buf.set(src.subarray(n - room));
			else {
				if (drop > 0) buf.copyWithin(0, drop, this.#n);
				buf.set(src, this.#n - drop);
			}
		}
		this.#n = Math.min(room, this.#n + n);
		this.#end = t0 + (n - 1) * step;
	}
	/** The newest `seconds` (all there is, if less), with the time of its first point. */
	window(seconds) {
		const k = Math.min(this.#n, Math.max(1, Math.round(seconds / this.#step)));
		return {
			t0: this.#end - (k - 1) * this.#step,
			step: this.#step,
			ch: this.#ch.map((c) => c === null ? null : c.slice(this.#n - k, this.#n))
		};
	}
	clear() {
		this.#n = 0;
		this.#ch = [];
	}
};
// src/core/session.ts
var CONNECTION_LOST = "connection lost";
/** LED current for full glow. */
var LED_FULL_AMPS = .02;
function ledGlow(amps) {
	return Math.sqrt(clamp01(amps / LED_FULL_AMPS));
}
/** Bulb filament temperature (K) where glow starts, and the span to full glow. */
var BULB_GLOW_FROM_K = 900;
var BULB_GLOW_SPAN_K = 2e3;
/**
* Samples a meter drops after its burden or test current changes. The server may already have stepped the
* circuit with the old value when the control arrives, and a reading must not mix the two (ohms divides by Itest).
*/
var SETTLE_SAMPLES = 2;
/** This long with no sample or `loaded` after an error means the server has no circuit (and a load in flight failed). */
var QUIET_MS = 1e3;
var clamp01 = (x) => Math.min(1, Math.max(0, x));
var dmms = (b) => b.instruments.filter((i) => i.kind === "dmm");
/** The range a meter starts on or is set to: the given one (next up if not on the list), or the highest for 'auto'. */
function rangeOf(specs, range) {
	const top = specs[specs.length - 1].full;
	return range === "auto" ? top : specs.find((s) => s.full >= range)?.full ?? top;
}
/** The DMM's burden/Itest control values on a given range (absent ones, e.g. the burden with the fuse blown, are left out). */
var meterControls = (d, range) => dmmLines({
	...d,
	range
}, () => "0").controls;
var sameValues$1 = (a, b) => Object.keys(a).length === Object.keys(b).length && Object.entries(a).every(([k, v]) => b[k] === v);
var Session = class {
	#t;
	#rng;
	#bench;
	#current;
	#inflight;
	#doubt = false;
	#heldKey = null;
	#quiet;
	#syncWanted = false;
	#serverEmpty = false;
	#kickWanted = false;
	#freshWanted = false;
	#sent = {};
	#seq = 0;
	#sentTrace;
	#trace = null;
	#last;
	#meters = /* @__PURE__ */ new Map();
	#readings = {};
	#heat = { heat: {} };
	#closed = false;
	#tickError = false;
	#live = {
		readings: {},
		glow: {},
		warning: [],
		cc: {},
		supply: {},
		behind: false,
		error: null,
		errorOnLoad: false,
		simTime: 0,
		restart: null,
		recovered: false,
		logic: [],
		trace: null,
		ctl: null,
		run: null
	};
	#subs = /* @__PURE__ */ new Set();
	constructor(t, rng) {
		this.#t = t;
		this.#rng = rng;
		this.#bench = emptyBench(() => drawMeterError(rng));
		this.#syncMeters(this.#bench);
		t.onMessage((m) => this.#receive(m));
		t.onClose?.(() => this.#onClosed());
	}
	/** The bench document. Treat it as immutable: edit a copy and pass that to setBench. */
	get bench() {
		return this.#bench;
	}
	/**
	* Throws (and changes nothing) if the bench cannot be turned into a netlist. With `start` (a bench file just
	* opened), or when a supply or PBB-509 comes on on a bench with a kick, the circuit rebuilds with its start kick.
	* With `start` it also carries nothing over from the circuit before: it starts from rest.
	*/
	/**
	* `opts.held`: after the simulator stalled on this bench, keep it but send nothing until it changes in a way that
	* changes the circuit, or until runAgain.
	*/
	setBench(b, opts) {
		const next = structuredClone(b);
		const nl = buildNetlist(next);
		if (opts?.held) this.#heldKey = topologyKey(next);
		if (opts?.start || next.kick && poweredOn(this.#bench, next)) this.#kickWanted = true;
		if (opts?.start) this.#freshWanted = true;
		this.#commit(next, nl);
	}
	live() {
		return this.#live;
	}
	/** True while the bench is held after a stall (setBench's `held`). */
	get held() {
		return this.#heldKey !== null;
	}
	/** Sends the held bench after all (Run again). */
	runAgain() {
		this.#heldKey = null;
		this.#sync();
	}
	/** The number of the last control change sent; Live.ctl says when the circuit has it. */
	controlSeq() {
		return this.#seq;
	}
	subscribe(cb) {
		const entry = (l) => cb(l);
		this.#subs.add(entry);
		return () => {
			this.#subs.delete(entry);
		};
	}
	#commit(next, nl) {
		this.#forgetHeat(this.#bench, next);
		this.#syncMeters(next);
		this.#bench = next;
		const shown = this.#shownReadings();
		if (this.#live.readings !== shown) this.#live = {
			...this.#live,
			readings: shown
		};
		this.#sync(nl);
	}
	/**
	* Bring the server to the bench: rebuild if the topology differs from the circuit it has (or is getting), else
	* send changed controls. One load is in flight at a time; a rebuild, or anything while it is in doubt, waits for it.
	*/
	#sync(nl) {
		const b = this.#bench;
		const key = topologyKey(b);
		if (this.#heldKey !== null) {
			if (key === this.#heldKey) return;
			this.#heldKey = null;
		}
		if (this.#inflight && (this.#doubt || key !== this.#inflight.key || this.#kickWanted)) {
			this.#syncWanted = true;
			return;
		}
		this.#syncWanted = false;
		const target = this.#inflight ?? this.#current;
		if (!target || key !== target.key || !this.#inflight && this.#serverEmpty || this.#kickWanted) {
			this.#load();
			return;
		}
		target.bench = b;
		target.nl = nl ?? buildNetlist(b);
		this.#sendControls(this.#controls(b, target.nl));
		this.#sendTrace(target.nl.trace);
	}
	/** Sends the bench as a new circuit, with its start kick if it starts from rest: no carry, or a kick is wanted. */
	#load() {
		const b = this.#bench;
		const carry = this.#freshWanted ? void 0 : this.#carry();
		const nl = buildNetlist(b, carry, { kick: this.#kickWanted || carry === void 0 });
		this.#kickWanted = false;
		this.#freshWanted = false;
		const controls = this.#controls(b, nl);
		this.#t.send({
			type: "load",
			netlist: nl.text,
			probes: nl.probes,
			controls,
			...nl.trace ? { trace: nl.trace } : {},
			...nl.dialect ? { dialect: nl.dialect } : {},
			seq: this.#seq
		});
		this.#sent = { ...controls };
		this.#sentTrace = JSON.stringify(nl.trace);
		this.#inflight = {
			bench: b,
			nl,
			key: topologyKey(b)
		};
	}
	/**
	* Node voltages from the last sample's v() probes (by net name) and each inductor's current, without values that
	* would poison the rebuild (saneCarry: non-finite, or a bench net beyond ±1000 V).
	*/
	#carry() {
		const s = this.#last;
		const c = this.#current;
		if (!s || !c) return void 0;
		const v = {};
		for (const [probe, value] of Object.entries(s.last)) {
			const m = /^v\((.+)\)$/.exec(probe);
			if (m) v[m[1]] = value;
		}
		const iL = {};
		for (const p of c.bench.parts) {
			const i = s.last[`i(vs_${p.id.toLowerCase()})`];
			if (p.partId === "inductor" && !p.damaged && i !== void 0) iL[p.id] = i;
		}
		return saneCarry({
			v,
			iL
		}, new Set(c.nl.nets.all()));
	}
	/** The netlist's controls, with each DMM's burden/Itest set for the range the session has it on. */
	#controls(b, nl) {
		const out = { ...nl.controls };
		for (const d of dmms(b)) {
			const m = this.#meters.get(d.id);
			if (m && m.mode === d.mode) Object.assign(out, meterControls(d, m.range));
		}
		return out;
	}
	/** Sends each changed value whose control exists in the circuit the server has or is getting. */
	#sendControls(values) {
		if (this.#doubt) {
			this.#syncWanted = true;
			return;
		}
		const target = this.#inflight ?? this.#current;
		if (!target) return;
		for (const [name, value] of Object.entries(values)) {
			if (!(name in target.nl.controls) || this.#sent[name] === value) continue;
			this.#t.send({
				type: "control",
				name,
				value,
				seq: ++this.#seq
			});
			this.#sent[name] = value;
		}
	}
	/** Sends the scope's trace spec when it changed without a rebuild (s/div, a channel turned on or off). */
	#sendTrace(trace) {
		if (this.#doubt) {
			this.#syncWanted = true;
			return;
		}
		const sent = JSON.stringify(trace);
		if (sent === this.#sentTrace) return;
		this.#t.send({
			type: "trace",
			trace
		});
		this.#sentTrace = sent;
	}
	/** Meter state follows the bench: a new DMM or mode starts over, a manual range is taken as set. */
	#syncMeters(b) {
		const ids = /* @__PURE__ */ new Set();
		for (const d of dmms(b)) {
			ids.add(d.id);
			const m = this.#meters.get(d.id);
			const auto = d.range === "auto";
			if (!m || m.mode !== d.mode) {
				this.#meters.set(d.id, {
					mode: d.mode,
					auto,
					range: rangeOf(DMM_SPEC[d.mode], d.range),
					avg: new Averager(),
					sq: new Averager(),
					skip: 0
				});
				this.#dropReading(d.id);
				continue;
			}
			m.auto = auto;
			if (!auto) this.#setRange(d, m, rangeOf(DMM_SPEC[d.mode], d.range));
		}
		for (const id of [...this.#meters.keys()]) if (!ids.has(id)) {
			this.#meters.delete(id);
			this.#dropReading(id);
		}
	}
	/** A range change restarts the averaging; if it changes the meter's controls, the next samples are dropped. */
	#setRange(d, m, range) {
		if (range === m.range) return;
		if (!sameValues$1(meterControls(d, m.range), meterControls(d, range))) m.skip = SETTLE_SAMPLES;
		m.range = range;
		m.avg = new Averager();
		m.sq = new Averager();
	}
	#dropReading(id) {
		if (!(id in this.#readings)) return;
		const rest = { ...this.#readings };
		delete rest[id];
		this.#readings = rest;
	}
	/** Heat belongs to a part (or fuse) that stays on the bench unrepaired; anything removed, added or repaired starts cold. */
	#forgetHeat(prev, next) {
		const keep = /* @__PURE__ */ new Set();
		for (const p of prev.parts) {
			const q = next.parts.find((x) => x.id === p.id);
			if (q && !(p.damaged && !q.damaged)) keep.add(p.id);
		}
		for (const d of dmms(prev)) {
			const e = dmms(next).find((x) => x.id === d.id);
			if (e && !(d.fuseBlown && !e.fuseBlown)) keep.add(`${d.id}/fuse`);
		}
		const heat = Object.entries(this.#heat.heat).filter(([k]) => keep.has(k.slice(0, k.lastIndexOf(":"))));
		this.#heat = { heat: Object.fromEntries(heat) };
	}
	#onClosed() {
		this.#closed = true;
		this.#calm();
		this.#live = {
			...this.#live,
			error: CONNECTION_LOST,
			errorOnLoad: false,
			recovered: false,
			readings: this.#shownReadings(),
			supply: {},
			glow: {},
			cc: {},
			warning: [],
			logic: []
		};
		for (const cb of [...this.#subs]) cb(this.#live);
	}
	#receive(m) {
		if (this.#closed) return;
		switch (m.type) {
			case "sample":
				this.#onSample(m);
				break;
			case "loaded":
				this.#onLoaded(m.restart);
				break;
			case "error": this.#onError(m.message);
		}
		for (const cb of [...this.#subs]) cb(this.#live);
	}
	#onLoaded(restart) {
		this.#calm();
		if (this.#inflight) this.#current = this.#inflight;
		this.#inflight = void 0;
		this.#serverEmpty = false;
		this.#tickError = false;
		this.#live = {
			...this.#live,
			error: null,
			errorOnLoad: false,
			recovered: false,
			restart: restart ?? null,
			readings: this.#shownReadings()
		};
		if (this.#syncWanted) this.#sync();
	}
	/**
	* A failed load is answered with `error` and then samples of the previous circuit (or nothing, if it could
	* not be restored); a good one with `loaded`. An error can also come from a tick or a control while a load
	* is in flight, so an error alone does not settle it: `loaded`, a sample or a quiet spell does. A tick
	* error with no load in flight is followed by samples too, unless the restore failed and nothing runs.
	*/
	#onError(message) {
		const tick = this.#inflight === void 0;
		const standing = tick && this.#live.errorOnLoad;
		this.#tickError = tick && !standing;
		this.#live = standing ? {
			...this.#live,
			recovered: false,
			restart: null
		} : {
			...this.#live,
			error: message,
			errorOnLoad: !tick,
			recovered: false,
			restart: null
		};
		if (this.#inflight && !this.#current) {
			this.#loadFailed();
			return;
		}
		this.#calm();
		this.#doubt = this.#inflight !== void 0;
		this.#quiet = setTimeout(() => this.#onQuiet(), QUIET_MS);
	}
	/** No sample or `loaded` since an error: the server has no circuit. Keep #current and #last so the next load carries state. */
	#onQuiet() {
		this.#quiet = void 0;
		this.#serverEmpty = true;
		this.#readings = {};
		for (const m of this.#meters.values()) {
			m.avg = new Averager();
			m.sq = new Averager();
		}
		this.#live = {
			...this.#live,
			readings: this.#shownReadings(),
			restart: null,
			recovered: false
		};
		if (this.#inflight) this.#loadFailed();
		else this.#sent = {};
		for (const cb of [...this.#subs]) cb(this.#live);
	}
	/** The readings live() shows: every DMM null while the server has no circuit or the connection is gone, else the meters' readings. */
	#shownReadings() {
		return this.#serverEmpty || this.#closed ? Object.fromEntries(dmms(this.#bench).map((d) => [d.id, null])) : this.#readings;
	}
	#loadFailed() {
		this.#calm();
		this.#inflight = void 0;
		this.#sent = {};
		this.#sentTrace = void 0;
		if (this.#syncWanted) this.#sync();
	}
	#calm() {
		this.#doubt = false;
		if (this.#quiet !== void 0) clearTimeout(this.#quiet);
		this.#quiet = void 0;
	}
	#onSample(s) {
		const afterFailedLoad = this.#doubt;
		if (this.#doubt) this.#loadFailed();
		else this.#calm();
		const c = this.#current;
		if (!c) return;
		this.#last = s;
		this.#readMeters(c, s);
		const dmg = stepDamage(this.#heat, stresses(c.bench, c.nl, s), taus(c.bench), s.dt);
		this.#heat = dmg.state;
		const settled = this.#tickError && !afterFailedLoad;
		this.#tickError = false;
		this.#live = {
			readings: this.#shownReadings(),
			glow: glow(c, s),
			warning: dmg.warning,
			cc: cc(c, s),
			supply: supply(c, s),
			behind: s.behind,
			simTime: s.t,
			restart: s.restart ?? null,
			recovered: settled,
			logic: logicWarnings(c.bench, c.nl, s),
			trace: this.#fillTrace(c, s),
			ctl: s.ctl ?? null,
			run: s.run ?? null,
			error: settled ? null : this.#live.error,
			errorOnLoad: settled ? false : this.#live.errorOnLoad
		};
		this.#burn(dmg.burnt);
	}
	/**
	* The scope's buffer with the sample's trace added, while the scope runs. The circuit the sample came from says which
	* net each channel's tip is on; a channel on an earthed tip gets 0 V. Two screens are kept.
	*/
	#fillTrace(c, s) {
		const sc = c.bench.instruments.find((i) => i.kind === "scope");
		if (!sc) return this.#trace = null;
		const seconds = 20 * sc.sdiv;
		if (this.#trace?.seconds !== seconds) this.#trace = new TraceBuffer(seconds);
		if (!s.trace || !sc.run) return this.#trace;
		const d = decodeTrace(s.trace);
		const ch = sc.ch.map((x) => {
			if (!x.on || x.tip === null) return null;
			const net = c.nl.nets.netOf(x.tip);
			return net === "0" ? new Float32Array(s.trace.n) : d.v[`v(${net})`] ?? null;
		});
		this.#trace.push(d.t0, d.step, ch);
		return this.#trace;
	}
	#readMeters(c, s) {
		for (const d of dmms(c.bench)) {
			const m = this.#meters.get(d.id);
			if (!m || m.mode !== d.mode) continue;
			if (m.skip > 0) {
				m.skip--;
				continue;
			}
			const key = acProbe(c, d);
			if (key) {
				const dead = d.mode === "ACA" && d.fuseBlown;
				m.avg.push(dead ? 0 : s.mean[key] ?? 0, s.dt);
				m.sq.push(dead ? 0 : s.ms[key] ?? 0, s.dt);
			} else m.avg.push(raw(c, d, m, s), s.dt);
			let mean = m.avg.ready();
			if (mean === null) continue;
			if (key) mean = acRms(mean, m.sq.ready() ?? 0);
			if (m.auto) {
				this.#setRange(d, m, autorange(m.range, Math.abs(mean), DMM_SPEC[m.mode]));
				this.#sendControls(meterControls(d, m.range));
			}
			this.#readings = {
				...this.#readings,
				[d.id]: display(mean, m.mode, m.range, d.error, c.bench.ideal, this.#rng)
			};
		}
	}
	/** Burnt parts open or short and a blown fuse opens the mA jack: mark them on the bench and rebuild. Repeats are no-ops. */
	#burn(owners) {
		const b = this.#bench;
		const fuseOf = (o) => o.endsWith("/fuse") ? dmms(b).find((d) => d.id === o.slice(0, -5)) : void 0;
		const fresh = owners.filter((o) => {
			const fuse = fuseOf(o);
			if (fuse) return !fuse.fuseBlown;
			const p = b.parts.find((x) => x.id === o);
			return p !== void 0 && !p.damaged;
		});
		if (fresh.length === 0) return;
		const next = structuredClone(b);
		for (const o of fresh) {
			const fuse = fuseOf(o);
			if (fuse) dmms(next).find((d) => d.id === fuse.id).fuseBlown = true;
			else next.parts.find((x) => x.id === o).damaged = true;
		}
		this.#commit(next);
	}
};
/** True if a supply or PBB-509 that was off in `prev` is on in `next`. */
function poweredOn(prev, next) {
	return next.instruments.some((i) => (i.kind === "supply" || i.kind === "pbb509") && i.on && prev.instruments.some((p) => p.id === i.id && p.kind === i.kind && !p.on));
}
/** Mean voltage of a terminal's net over the sample (earth reads 0, a net with no probe too). */
function nodeV(c, s, t) {
	const net = c.nl.nets.netOf(t);
	return net === "0" ? 0 : s.mean[`v(${net})`] ?? 0;
}
/** The probe an AC mode reads the mean and mean square of: the VOhm to COM pair (ACV) or the mA shunt current (ACA). */
function acProbe(c, d) {
	if (d.mode === "ACV") return acvProbe(c.nl.nets.netOf(`${d.id}/VOhm`), c.nl.nets.netOf(`${d.id}/COM`));
	if (d.mode === "ACA") return `i(vs_${d.id.toLowerCase()}_a)`;
	return null;
}
/** What the meter measures: volts (DCV, DIODE), amps through the mA jack (DCA), or volts over the test current (OHM). */
function raw(c, d, m, s) {
	const volts = nodeV(c, s, `${d.id}/VOhm`) - nodeV(c, s, `${d.id}/COM`);
	switch (d.mode) {
		case "DCV":
		case "DIODE":
		case "ACV":
		case "ACA": return volts;
		case "DCA": return d.fuseBlown ? 0 : s.mean[`i(vs_${d.id.toLowerCase()}_a)`] ?? 0;
		case "OHM": return volts / meterControls(d, m.range)[`vc_${d.id.toLowerCase()}_itest`];
	}
}
/**
* LEDs: sqrt(|i| / 20 mA) (the brightest die of an RGB or bicolor LED). The LTS-4801B: each segment its own, under
* '<part id>:<segment>'. Bulb: filament temperature from 900 K to 2900 K.
*/
function glow(c, s) {
	const out = {};
	for (const p of c.bench.parts) {
		const def = LIBRARY[p.partId];
		if (def?.id === "lts-4801b") {
			const id = p.id.toLowerCase();
			for (const seg of DISPLAY_SEGMENTS) out[segmentGlowKey(p.id, seg)] = p.damaged ? 0 : ledGlow(Math.abs(s.mean[`i(vs_${id}_${seg})`] ?? 0));
		} else if (def?.category === "LED") {
			const id = p.id.toLowerCase();
			const senses = def.pins.includes("g") ? [
				"r",
				"g",
				"b"
			].map((ch) => `i(vs_${id}_${ch})`) : [`i(vs_${id})`];
			const i = p.damaged ? 0 : Math.max(...senses.map((n) => Math.abs(s.mean[n] ?? 0)));
			out[p.id] = ledGlow(i);
		} else if (def?.category === "Lamp") {
			const tk = def.probes?.(p.id)[0];
			const rise = p.damaged || tk === void 0 ? void 0 : s.mean[tk];
			out[p.id] = rise === void 0 ? 0 : clamp01((BULB.T0 + rise - BULB_GLOW_FROM_K) / BULB_GLOW_SPAN_K);
		}
	}
	return out;
}
/** Constant-current lamps for the outputs with a current-limit control: supply A and B, PBB-509 + and -. */
function cc(c, s) {
	const out = {};
	for (const inst of c.bench.instruments) {
		const outputs = inst.kind === "supply" ? [["A", "a"], ["B", "b"]] : inst.kind === "pbb509" ? [["+", "pos"], ["-", "neg"]] : [];
		for (const [label, suffix] of outputs) {
			const name = `${inst.id.toLowerCase()}_${suffix}`;
			const iLim = c.nl.controls[`vc_${name}_ilim`];
			const iOut = s.mean[`i(vs_${name})`];
			if (iLim !== void 0 && iOut !== void 0) out[`${inst.id}/${label}`] = inCC(iOut, iLim);
		}
	}
	return out;
}
/** The supply's own displays: each output's volts (pos minus neg) and the current through its source. */
function supply(c, s) {
	const out = {};
	for (const inst of c.bench.instruments) {
		if (inst.kind !== "supply" && inst.kind !== "pbb509") continue;
		const id = inst.id.toLowerCase();
		const outputs = inst.kind === "supply" ? [
			[
				"A",
				"a",
				"A+",
				"A-"
			],
			[
				"B",
				"b",
				"B+",
				"B-"
			],
			[
				"5V",
				"5v",
				"5V+",
				"5V-"
			]
		] : [
			[
				"+",
				"pos",
				"post:+",
				"post:COM"
			],
			[
				"-",
				"neg",
				"post:-",
				"post:COM"
			],
			[
				"5V",
				"5v",
				"post:5V",
				"post:COM"
			]
		];
		const at = (j) => inst.kind === "supply" ? `${inst.id}/${j}` : `${inst.board}/${j}`;
		for (const [label, suffix, pos, neg] of outputs) out[`${inst.id}/${label}`] = {
			v: nodeV(c, s, at(pos)) - nodeV(c, s, at(neg)),
			i: s.mean[`i(vs_${id}_${suffix})`] ?? 0
		};
	}
	return out;
}
// src/ui/bench/viewport.ts
/** A board-local point in bench coordinates, for a board at (x, y) turned 0 or 90 degrees clockwise. */
function boardToBench(b, p) {
	return b.rotation === 90 ? {
		x: b.x - p.y,
		y: b.y + p.x
	} : {
		x: b.x + p.x,
		y: b.y + p.y
	};
}
// src/ui/bench/outline.ts
/** Body margin around the outermost holes. */
var PAD = 1.5;
/** How far the body starts inside the label strip, top and bottom. */
var BODY_INSET = .4;
/** Overlaps smaller than this are rounding, not overlap: butted edges meet at sums of tenths. */
var EPS = 1e-6;
/** The columns a board spans, rails included (board-local x of the outermost holes). */
function xRange(g) {
	return [g.railsPerSide === 0 ? 0 : -(g.railsPerSide + 1), g.railsPerSide === 2 ? 13 : g.railsPerSide === 1 ? 12 : 10];
}
/** Board-local body rectangle: the plastic with the holes in it. */
function boardBody(g) {
	const [lo, hi] = xRange(g);
	const top = -2.3000000000000003;
	return {
		minX: lo - PAD - .5,
		minY: top,
		maxX: hi + PAD + .5,
		maxY: top + g.rows - 1 + 5.4 - 2 * BODY_INSET
	};
}
/** Board-local outline: the body, or for a PBB-509 the base plate around the board and its posts. */
function boardOutline(g) {
	if (g.preset !== "pbb509") return boardBody(g);
	const y0 = -4.7;
	return {
		minX: -8,
		minY: y0,
		maxX: 34,
		maxY: y0 + g.rows - 1 + 5.4 + 4
	};
}
/** The outline on the bench, at the board's position and rotation (bench units). */
function footprint$1(p) {
	const o = boardOutline(p.geometry);
	const a = boardToBench(p, {
		x: o.minX,
		y: o.minY
	});
	const c = boardToBench(p, {
		x: o.maxX,
		y: o.maxY
	});
	return {
		minX: Math.min(a.x, c.x),
		minY: Math.min(a.y, c.y),
		maxX: Math.max(a.x, c.x),
		maxY: Math.max(a.y, c.y)
	};
}
/** True when the two boxes share some area; touching edges or corners do not count. */
function overlaps(a, b) {
	return Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX) > EPS && Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY) > EPS;
}
/** The first other board that `p` would overlap, or null. */
function boardInTheWay(boards, p) {
	const f = footprint$1(p);
	return boards.find((o) => o.id !== p.id && overlaps(f, footprint$1(o)))?.id ?? null;
}
// src/ui/edit.ts
function pair(def, span) {
	return {
		[def.pins[0]]: [0, 0],
		[def.pins[1]]: [0, span]
	};
}
function line(def, pitch) {
	return Object.fromEntries(def.pins.map((p, i) => [p, [0, i * pitch]]));
}
function footprint(def, span, lead) {
	const pk = def.package;
	switch (pk.kind) {
		case "axial":
		case "radial": return lead ? {
			[def.pins[0]]: [0, 0],
			[def.pins[1]]: lead
		} : pair(def, span ?? pk.span);
		case "led5mm":
		case "pot3":
		case "to92":
		case "to220":
		case "sip": return line(def, 1);
		case "battery": return pair(def, 3);
		case "bulb": return pair(def, 2);
		case "dip": return Object.fromEntries(def.pins.map((p, i) => [p, i < pk.pins / 2 ? [0, i] : [2, pk.pins - 1 - i]]));
		case "dip-switch": return Object.fromEntries(def.pins.map((p, i) => [p, [i < pk.n ? 0 : 2, i % pk.n]]));
		case "switch":
			if (pk.pins === 2) return pair(def, 2);
			if (pk.pins === 3) return line(def, 1);
			if (pk.pins === 4) return Object.fromEntries(def.pins.map((p, i) => [p, [i < 2 ? 0 : 2, i % 2 * 2]]));
			if (pk.pins === 16) return Object.fromEntries(def.pins.map((p, i) => [p, i < 8 ? [0, i] : [2, 15 - i]]));
			throw new Error(`no footprint for a ${pk.pins}-pin switch`);
	}
}
function turn([dx, dy], rotation) {
	switch ((rotation % 360 + 360) % 360) {
		case 0: return [dx, dy];
		case 90: return [-dy, dx];
		case 180: return [-dx, -dy];
		case 270: return [dy, -dx];
		default: throw new Error(`rotation must be 0, 90, 180 or 270, got ${rotation}`);
	}
}
/** Where each pin sits relative to pin 1, in 0.1" board units, for a rotation (and a two-lead part's own span or lead). */
function pinOffsets(def, rotation, span, lead) {
	return Object.fromEntries(Object.entries(footprint(def, span, lead)).map(([p, o]) => [p, turn(o, rotation)]));
}
/** Why `span` cannot be this part's lead span, or null (no span is always fine). */
function spanProblem(def, span) {
	if (span === void 0) return null;
	if (def.package.kind !== "axial" && def.package.kind !== "radial") return `${def.name} has a fixed footprint: only two-lead parts take a lead span`;
	return Number.isInteger(span) && span >= 1 ? null : "a lead span must be a whole number of rows, 1 or more";
}
/**
* How far apart, in 0.1" holes, a part's two leads can be bent (pin 1 to pin 2, straight line).
*/
function leadReach(def) {
	return Infinity;
}
/** Why `lead` cannot be this part's diagonal lead, or null (no lead is always fine). */
function leadProblem(def, lead) {
	if (lead === void 0) return null;
	if (def.package.kind !== "axial" && def.package.kind !== "radial") return `${def.name} has a fixed footprint: only two-lead parts bend their leads`;
	if (!lead.every((v) => Number.isInteger(v)) || lead[0] === 0 && lead[1] === 0) return "a bent lead must end a whole number of holes away";
	const reach = leadReach(def);
	return Math.hypot(lead[0], lead[1]) <= reach ? null : `${def.name} leads reach ${reach} holes at most`;
}
/** The rotation and span, or (off pin 1's row and column) the diagonal lead, that put pin 2 at `off` from pin 1. */
function shapeFor([dx, dy]) {
	if (dx === 0) return dy > 0 ? {
		rotation: 0,
		span: dy
	} : {
		rotation: 180,
		span: -dy
	};
	if (dy === 0) return dx < 0 ? {
		rotation: 90,
		span: -dx
	} : {
		rotation: 270,
		span: dx
	};
	return {
		rotation: 0,
		lead: [dx, dy]
	};
}
var holeCache = /* @__PURE__ */ new Map();
/** Hole id by "x,y" for one board. */
function holeGrid(boardId, g) {
	const key = `${boardId}|${g.preset}|${g.rows}|${g.railsPerSide}|${g.splitRails}`;
	let m = holeCache.get(key);
	if (!m) {
		m = new Map(holes(boardId, g).map((h) => [`${h.x},${h.y}`, h.id]));
		holeCache.set(key, m);
	}
	return m;
}
/** The hole each pin lands in, ignoring the DIP rules, or null if a pin would be off the board. */
function landing(def, pin1, rotation, g, span, lead) {
	const slash = pin1.indexOf("/");
	if (slash < 1) return null;
	const boardId = pin1.slice(0, slash);
	const grid = holeGrid(boardId, g);
	const origin = holes(boardId, g).find((h) => h.id === pin1);
	if (!origin) return null;
	const out = {};
	for (const [pin, [dx, dy]] of Object.entries(pinOffsets(def, rotation, span, lead))) {
		const id = grid.get(`${origin.x + dx},${origin.y + dy}`);
		if (id === void 0) return null;
		out[pin] = id;
	}
	return out;
}
var DIP_TURNS = [0, 180];
/** Side of the centre channel a main-area hole is on (columns a-e left, f-j right); null for a rail hole. */
var side = (hole) => {
	const m = /\/\d+([a-j])$/.exec(hole);
	return m ? m[1] <= "e" ? "L" : "R" : null;
};
/** A DIP's first half of pins on one side of the channel and the second half on the other. */
function straddles(def, pins) {
	const half = def.pins.length / 2;
	const sides = def.pins.map((p) => side(pins[p]));
	const a = sides[0];
	return a !== null && sides.every((s, i) => s === (i < half ? a : a === "L" ? "R" : "L"));
}
/**
* The hole each pin lands in with pin 1 at `pin1` (a two-lead part `span` rows long, or bent to `lead`, if given), or
* null if any pin would be off the board (or a DIP is not across the channel).
*/
function pinHoles(def, pin1, rotation, g, span, lead) {
	if (def.package.kind === "dip" && !DIP_TURNS.includes((rotation % 360 + 360) % 360)) return null;
	const out = landing(def, pin1, rotation, g, span, lead);
	if (out && def.package.kind === "dip" && !straddles(def, out)) return null;
	return out;
}
/** The rotation after one press of R: a quarter turn, or a half turn for a DIP chip. */
function nextRotation(def, rotation) {
	return (rotation + (def.package.kind === "dip" ? 180 : 90)) % 360;
}
/**
* Part id prefixes: resistor R, pots RV, capacitors C, inductor L, diodes D (the BPW34 photodiode too), LEDs LED,
* bulb LA, batteries BT (boards are B<n>), switches SW, op-amps and other chips U, LDR LDR, thermistor RT, speaker LS;
* the number is the lowest one not in use. Wires are W<n>, boards B<n> (as Task 13 numbered them).
*/
function prefixOf(def) {
	if (def.pins.includes("w")) return "RV";
	const byId = {
		resistor: "R",
		inductor: "L",
		ldr: "LDR",
		"ntc-10k": "RT",
		"speaker-8r": "LS",
		bpw34: "D"
	};
	if (byId[def.id]) return byId[def.id];
	if (def.id.startsWith("cap-")) return "C";
	return {
		Diode: "D",
		LED: "LED",
		Lamp: "LA",
		Source: "BT",
		Switch: "SW",
		"Op-amp": "U"
	}[def.category] ?? "U";
}
function freeId(prefix, taken) {
	const used = new Set([...taken].map((t) => t.toLowerCase()));
	let n = 1;
	while (used.has(`${prefix}${n}`.toLowerCase())) n++;
	return `${prefix}${n}`;
}
var ROTATIONS = [
	0,
	90,
	180,
	270
];
var findPart = (b, id) => b.parts.find((p) => p.id === id);
var partPins = (id) => part(id).pins;
/** A new PBB-509's knobs (0-1): about +4.5 V and -4.5 V. */
var PBB_KNOB_START = .3;
function defOf(partId) {
	const def = LIBRARY[partId];
	if (def) return def;
	const pending = PENDING.find((x) => x.id === partId);
	return pending ? `${pending.name}: ${pending.reason}` : `unknown part "${partId}"`;
}
/** Defaults for a fresh part: every param at its nominal, every control at its initial value. */
function defaultParams(def) {
	return {
		...Object.fromEntries(def.params.map((d) => [d.name, d.nominal])),
		...Object.fromEntries(def.controls.map((c) => [c.name, c.initial]))
	};
}
var finite = (p) => Number.isFinite(p.x) && Number.isFinite(p.y);
var overlapText = (other) => `Boards can sit edge to edge but cannot overlap: ${other} is in the way.`;
/** A custom board's geometry, checked as boards.ts checks every geometry, or the reason it cannot be built. */
function customGeometry(g) {
	if (!g) return "a custom board needs its rows, rails per side and split rails";
	if (typeof g.splitRails !== "boolean") return "split rails must be on or off";
	const out = {
		preset: "custom",
		rows: g.rows,
		railsPerSide: g.railsPerSide,
		splitRails: g.splitRails
	};
	try {
		validate$1(out);
	} catch (e) {
		return e.message;
	}
	return out;
}
/**
* Puts `p` with pin 1 at `pin1`. `shape` is its lead span or diagonal lead (it keeps its own when none is given); the
* package span is not stored.
*/
function place$1(b, p, pin1, rotation, shape = {
	span: p.span,
	lead: p.lead
}) {
	const def = part(p.partId);
	const { span, lead } = shape;
	const bd = b.boards.find((x) => pin1.startsWith(`${x.id}/`));
	if (!bd) return `no board holds hole ${pin1}`;
	if (def.package.kind === "dip" && !DIP_TURNS.includes(rotation)) return `${def.name} turns 0 or 180 only, got ${rotation}`;
	if (span !== void 0 && lead !== void 0) return "a part has a lead span or a bent lead, not both";
	const bad = spanProblem(def, span) ?? leadProblem(def, lead);
	if (bad) return bad;
	const pins = pinHoles(def, pin1, rotation, bd.geometry, span, lead);
	if (!pins) return def.package.kind === "dip" && landing(def, pin1, rotation, bd.geometry) ? `${def.name} must straddle the centre channel: pin 1 in column e (or f when turned)` : `${def.name} does not fit there: a pin would hang off the board`;
	p.pins = pins;
	p.rotation = rotation;
	const pk = def.package;
	if (span === void 0 || (pk.kind === "axial" || pk.kind === "radial") && span === pk.span) delete p.span;
	else p.span = span;
	if (lead === void 0) delete p.lead;
	else p.lead = [lead[0], lead[1]];
	return null;
}
/** Runs one command on a copy of the bench (the input is never changed) and validates the result. */
function apply(b, c, rng) {
	const next = structuredClone(b);
	const fail = (error) => ({ error });
	const partOf = (id) => findPart(next, id);
	switch (c.op) {
		case "addBoard": {
			const g = c.preset === "custom" ? customGeometry(c.geometry) : presetGeometry(c.preset);
			if (typeof g === "string") return fail(g);
			if (!finite(c.at)) return fail("a board position must be two numbers");
			const board = freeId("B", next.boards.map((x) => x.id));
			const placed = {
				id: board,
				geometry: g,
				x: c.at.x,
				y: c.at.y,
				rotation: 0
			};
			const hit = boardInTheWay(next.boards, placed);
			if (hit) return fail(overlapText(hit));
			next.boards.push(placed);
			if (c.preset === "pbb509") next.instruments.push({
				kind: "pbb509",
				id: freeId("PBB", next.instruments.map((x) => x.id)),
				board,
				on: false,
				vPos: PBB_KNOB_START,
				vNeg: PBB_KNOB_START
			});
			break;
		}
		case "moveBoard": {
			const bd = next.boards.find((x) => x.id === c.id);
			if (!bd) return fail(`no board ${c.id}`);
			if (!finite(c.at)) return fail("a board position must be two numbers");
			bd.x = c.at.x;
			bd.y = c.at.y;
			const hit = boardInTheWay(next.boards, bd);
			if (hit) return fail(overlapText(hit));
			break;
		}
		case "rotateBoard": {
			const bd = next.boards.find((x) => x.id === c.id);
			if (!bd) return fail(`no board ${c.id}`);
			const o = boardOutline(bd.geometry);
			const cx = (o.minX + o.maxX) / 2;
			const cy = (o.minY + o.maxY) / 2;
			const dx = Math.round(cx + cy);
			const dy = Math.round(cy - cx);
			if (bd.rotation === 0) {
				bd.rotation = 90;
				bd.x += dx;
				bd.y += dy;
			} else {
				bd.rotation = 0;
				bd.x -= dx;
				bd.y -= dy;
			}
			const hit = boardInTheWay(next.boards, bd);
			if (hit) return fail(overlapText(hit));
			break;
		}
		case "deleteBoard": {
			if (!next.boards.some((x) => x.id === c.id)) return fail(`no board ${c.id}`);
			const onBoard = (t) => t.startsWith(`${c.id}/`);
			const gone = new Set(next.parts.filter((p) => Object.values(p.pins).some(onBoard)).map((p) => p.id));
			const lost = (t) => t !== null && (onBoard(t) || t.includes("#") && gone.has(t.slice(0, t.indexOf("#"))));
			next.boards = next.boards.filter((x) => x.id !== c.id);
			next.parts = next.parts.filter((p) => !gone.has(p.id));
			next.wires = next.wires.filter((w) => !lost(w.a) && !lost(w.b));
			next.instruments = next.instruments.filter((i) => !(i.kind === "pbb509" && i.board === c.id));
			for (const inst of next.instruments) {
				if (inst.kind === "dmm") {
					for (const lead of ["red", "black"]) if (lost(inst.leads[lead])) inst.leads[lead] = null;
				}
				if (inst.kind === "scope") {
					for (const c of inst.ch) for (const end of ["tip", "clip"]) if (lost(c[end])) c[end] = null;
				}
			}
			break;
		}
		case "addPart": {
			const def = defOf(c.partId);
			if (typeof def === "string") return fail(def);
			if (!ROTATIONS.includes(c.rotation)) return fail(`rotation must be 0, 90, 180 or 270, got ${c.rotation}`);
			if (c.id !== void 0) {
				if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(c.id)) return fail(`"${c.id}" is not a part name: letters, digits and _, starting with a letter`);
				if (next.parts.some((x) => x.id.toLowerCase() === c.id?.toLowerCase())) return fail(`there is already a part ${c.id}`);
			}
			const params = defaultParams(def);
			const p = {
				id: c.id ?? freeId(prefixOf(def), next.parts.map((x) => x.id)),
				partId: def.id,
				pins: {},
				rotation: 0,
				params,
				actual: drawActual(def, params, rng),
				damaged: false
			};
			const err = place$1(next, p, c.pin1, c.rotation, {
				span: c.span,
				lead: c.lead
			});
			if (err) return fail(err);
			next.parts.push(p);
			break;
		}
		case "move":
		case "rotate": {
			const p = partOf(c.id);
			if (!p) return fail(`no part ${c.id}`);
			const def = part(p.partId);
			const pivot = c.op === "rotate" && def.package.kind === "dip" ? def.pins[def.pins.length / 2] : def.pins[0];
			const pin1 = c.op === "move" ? c.pin1 : p.pins[pivot];
			const shape = c.op === "move" && c.span !== void 0 ? { span: c.span } : void 0;
			const err = place$1(next, p, pin1, c.op === "move" ? p.rotation : nextRotation(def, p.rotation), shape);
			if (err) return fail(err);
			break;
		}
		case "bend": {
			const p = partOf(c.id);
			if (!p) return fail(`no part ${c.id}`);
			const def = part(p.partId);
			if (def.package.kind !== "axial" && def.package.kind !== "radial") return fail(`${def.name} has a fixed footprint: only two-lead parts bend their leads`);
			const [a, z] = def.pins;
			if (c.pin !== a && c.pin !== z) return fail(`${def.name} has no pin ${c.pin}`);
			const pin1 = c.pin === a ? c.to : p.pins[a];
			const pin2 = c.pin === a ? p.pins[z] : c.to;
			if (pin1 === pin2) return fail("both leads cannot go in one hole");
			const bd = next.boards.find((x) => pin1.startsWith(`${x.id}/`));
			if (!bd || !pin2.startsWith(`${bd.id}/`)) return fail("both leads must go in holes on the same board");
			const at = (id) => holes(bd.id, bd.geometry).find((h) => h.id === id);
			const h1 = at(pin1);
			const h2 = at(pin2);
			if (!h1 || !h2) return fail(`no hole ${h1 ? pin2 : pin1} on ${bd.id}`);
			const { rotation, ...shape } = shapeFor([h2.x - h1.x, h2.y - h1.y]);
			const err = place$1(next, p, pin1, rotation, shape);
			if (err) return fail(err);
			break;
		}
		case "delete":
			if (partOf(c.id)) {
				next.parts = next.parts.filter((p) => p.id !== c.id);
				next.wires = next.wires.filter((w) => !w.a.startsWith(`${c.id}#`) && !w.b.startsWith(`${c.id}#`));
				const onIt = (t) => t?.startsWith(`${c.id}#`) ?? false;
				for (const inst of next.instruments) {
					if (inst.kind === "dmm") {
						for (const lead of ["red", "black"]) if (onIt(inst.leads[lead])) inst.leads[lead] = null;
					}
					if (inst.kind === "scope") {
						for (const ch of inst.ch) for (const end of ["tip", "clip"]) if (onIt(ch[end])) ch[end] = null;
					}
				}
			} else if (next.wires.some((w) => w.id === c.id)) next.wires = next.wires.filter((w) => w.id !== c.id);
			else return fail(`nothing to delete with id ${c.id}`);
			break;
		case "wire":
			if (c.a === c.b) return fail("a wire needs two different ends");
			next.wires.push({
				id: freeId("W", next.wires.map((w) => w.id)),
				a: c.a,
				b: c.b,
				color: c.color
			});
			break;
		case "setParam": {
			const p = partOf(c.id);
			if (!p) return fail(`no part ${c.id}`);
			const def = part(p.partId);
			if (!Number.isFinite(c.value)) return fail(`${c.name} must be a number`);
			const control = def.controls.find((k) => k.name === c.name);
			const d = def.params.find((k) => k.name === c.name);
			if (!control && !d) return fail(`${def.name} has no setting ${c.name}`);
			if (d && (d.min !== void 0 && c.value < d.min || d.max !== void 0 && c.value > d.max)) return fail(`${c.name} must be within ${d.min ?? "-inf"} to ${d.max ?? "inf"}`);
			p.params[c.name] = control ? Math.min(control.max ?? Infinity, Math.max(control.min ?? -Infinity, c.value)) : c.value;
			if (!control) p.actual = drawActual(def, p.params, rng);
			break;
		}
		case "setActual": {
			const p = partOf(c.id);
			if (!p) return fail(`no part ${c.id}`);
			if (!part(p.partId).params.some((k) => k.name === c.name)) return fail(`${part(p.partId).name} has no value ${c.name}`);
			if (!Number.isFinite(c.value) || c.value <= 0) return fail(`${c.name} must be a positive number`);
			p.actual[c.name] = c.value;
			break;
		}
		case "replace": {
			const p = partOf(c.id);
			if (!p) return fail(`no part ${c.id}`);
			p.damaged = false;
			p.actual = drawActual(part(p.partId), p.params, rng);
			break;
		}
		case "setIdeal":
			next.ideal = c.on;
			break;
		case "setLead":
		case "setMode":
		case "setRange":
		case "setRedJack":
		case "replaceFuse": {
			const d = next.instruments.find((x) => x.id === c.id);
			if (d?.kind !== "dmm") return fail(`no DMM ${c.id}`);
			if (c.op === "setLead") {
				if (c.to?.startsWith(`${d.id}/`)) return fail(`a ${d.id} lead cannot go into its own jacks`);
				d.leads[c.lead] = c.to;
			} else if (c.op === "setMode") {
				d.mode = c.mode;
				d.range = "auto";
			} else if (c.op === "setRange") {
				if (c.range !== "auto" && !(Number.isFinite(c.range) && c.range > 0)) return fail("a range must be auto or a positive number");
				d.range = c.range;
			} else if (c.op === "setRedJack") d.redJack = c.jack;
			else d.fuseBlown = false;
			break;
		}
		case "setProbe":
		case "setProbeX": {
			const sc = next.instruments.find((x) => x.id === c.id);
			if (sc?.kind !== "scope") return fail(`no scope ${c.id}`);
			if (c.ch !== 0 && c.ch !== 1) return fail("a scope has channels 0 and 1");
			if (c.op === "setProbe") sc.ch[c.ch][c.end] = c.to;
			else sc.ch[c.ch].probe = c.x;
			break;
		}
	}
	let errs;
	try {
		errs = validate(next, partPins);
	} catch (e) {
		return fail(e.message);
	}
	return errs.length > 0 ? fail(errs.join("; ")) : { bench: next };
}
// src/ui/circuit/layout.ts
/** Columns a part's pins try, nearest the channel first; jumpers and leads take the outer holes first. */
var PIN_COLS = {
	L: [
		3,
		2,
		1,
		0,
		4
	],
	R: [
		7,
		8,
		9,
		10,
		6
	]
};
var WIRE_COLS = {
	L: [
		0,
		1,
		2,
		3,
		4
	],
	R: [
		10,
		9,
		8,
		7,
		6
	]
};
var RAIL_SIDE = {
	L1: "L",
	L2: "L",
	R2: "R",
	R1: "R"
};
var Layout = class {
	slots = [];
	/** The net (or an nc key) each strip belongs to; a strip with no entry is free. */
	owner = /* @__PURE__ */ new Map();
	/** Part pins plus covered holes in each main strip. */
	load = /* @__PURE__ */ new Map();
	used = /* @__PURE__ */ new Set();
	covered = /* @__PURE__ */ new Set();
	/** Rail strips something is plugged into. */
	railUsed = /* @__PURE__ */ new Set();
	/** Each net's main strips, in the order they were claimed. */
	netStrips = /* @__PURE__ */ new Map();
	/** Linear row (rows of the boards to the left, then this row) of the lowest part pin so far; 0 for none. */
	lowest = 0;
	#at = /* @__PURE__ */ new Map();
	#grid = /* @__PURE__ */ new Map();
	#strips = /* @__PURE__ */ new Map();
	railNet;
	constructor(railNet) {
		this.railNet = railNet;
	}
	/** Adds a board on the right (ids B1, B2, ... in order, as addBoard numbers them). */
	addBoard(preset) {
		const g = presetGeometry(preset);
		const last = this.slots.at(-1);
		const slot = {
			id: `B${this.slots.length + 1}`,
			preset,
			g,
			first: last ? last.first + last.g.rows : 0
		};
		const board = this.slots.length;
		this.slots.push(slot);
		for (const h of holes(slot.id, g)) {
			const rail = /\/(L1|L2|R2|R1)\.\d+$/.exec(h.id)?.[1];
			const at = {
				id: h.id,
				board,
				x: h.x,
				row: h.y + 1,
				strip: h.strip,
				rail: rail ?? null
			};
			this.#at.set(h.id, at);
			this.#grid.set(`${board},${h.x},${at.row}`, at);
			const list = this.#strips.get(h.strip);
			if (list) list.push(at);
			else this.#strips.set(h.strip, [at]);
			if (rail) {
				const net = this.railNet[rail];
				if (net !== void 0) this.owner.set(h.strip, net);
			}
		}
		return slot;
	}
	hole(id) {
		return this.#at.get(id);
	}
	holeAt(board, x, row) {
		return this.#grid.get(`${board},${x},${row}`);
	}
	linear(h) {
		return this.slots[h.board].first + h.row;
	}
	stripHoles(strip) {
		return this.#strips.get(strip) ?? [];
	}
	/** The main strip at a board's row and side. */
	mainStrip(board, row, side) {
		return `${this.slots[board].id}/s${row}${side}`;
	}
	isFree(h) {
		return !this.used.has(h.id) && !this.covered.has(h.id);
	}
	loadOf(strip) {
		return this.load.get(strip) ?? 0;
	}
	/** A free strip (no owner, nothing in or over it) now belongs to `net`. */
	claim(strip, net) {
		this.owner.set(strip, net);
		if (!this.#strips.get(strip)?.[0].rail) {
			const list = this.netStrips.get(net);
			if (list) list.push(strip);
			else this.netStrips.set(net, [strip]);
		}
	}
	/** A part pin goes into `h` for `net`: the strip is claimed if it was free. */
	putPin(h, net) {
		if (!this.owner.has(h.strip)) this.claim(h.strip, net);
		this.used.add(h.id);
		if (h.rail) this.railUsed.add(h.strip);
		else this.load.set(h.strip, this.loadOf(h.strip) + 1);
		this.lowest = Math.max(this.lowest, this.linear(h));
	}
	cover(h) {
		this.covered.add(h.id);
		if (!h.rail) this.load.set(h.strip, this.loadOf(h.strip) + 1);
	}
	/** Takes the first free hole of a strip (outer columns first, rails from the top, or nearest `row`). */
	take(strip, row) {
		const h = this.peek(strip, row);
		if (h) {
			this.used.add(h.id);
			if (h.rail) this.railUsed.add(h.strip);
		}
		return h;
	}
	peek(strip, row) {
		const list = this.#strips.get(strip) ?? [];
		if (list.length === 0) return null;
		if (list[0].rail) {
			const free = list.filter((h) => this.isFree(h));
			if (row === void 0) return free[0] ?? null;
			let best = null;
			for (const h of free) if (!best || Math.abs(h.row - row) < Math.abs(best.row - row)) best = h;
			return best;
		}
		const side = list[0].x <= 4 ? "L" : "R";
		for (const x of WIRE_COLS[side]) {
			const h = list.find((k) => k.x === x);
			if (h && this.isFree(h)) return h;
		}
		return null;
	}
	freeCount(strip) {
		return (this.#strips.get(strip) ?? []).filter((h) => this.isFree(h)).length;
	}
	/** The rail strips of a net on a board, its own side first. */
	railsOf(net, board, side) {
		const id = this.slots[board].id;
		const names = Object.keys(this.railNet).filter((r) => this.railNet[r] === net);
		names.sort((a, b) => Number(RAIL_SIDE[a] !== side) - Number(RAIL_SIDE[b] !== side));
		return names.map((r) => `${id}/${r}`);
	}
	/** Free main strips (no owner, nothing in or over them), nearest the linear row `near` first. */
	freeStrips(near) {
		const out = [];
		for (const [i, s] of this.slots.entries()) for (let row = 1; row <= s.g.rows; row++) for (const side of ["L", "R"]) {
			const strip = this.mainStrip(i, row, side);
			if (!this.owner.has(strip) && this.loadOf(strip) === 0 && this.freeCount(strip) === 5) out.push({
				strip,
				d: Math.abs(s.first + row - near)
			});
		}
		return out.sort((a, b) => a.d - b.d).map((o) => o.strip);
	}
	/** The main strips there are room for on these boards. */
	static capacity(presets) {
		return presets.reduce((n, p) => n + 2 * presetGeometry(p).rows, 0);
	}
};
// src/ui/circuit/netcheck.ts
/** The bench terminals a point of the file stands for; [] when the bench leaves it unconnected. */
function terminalOf(b, at) {
	if (at.kind === "pin") return b.parts.some((p) => p.id === at.part) ? [`${at.part}#${at.pin}`] : [];
	const kind = {
		SUP1: "supply",
		FG1: "fgen",
		PBB1: "pbb509",
		SCOPE1: "scope"
	}[at.inst] ?? "dmm";
	const inst = b.instruments.find((i) => i.kind === kind && (kind !== "dmm" || i.id === at.inst));
	switch (inst?.kind) {
		case "supply":
		case "fgen": return [`${inst.id}/${at.term}`];
		case "pbb509": return [`${inst.board}/post:${at.term}`];
		case "dmm": {
			const t = at.term === "red" ? inst.leads.red : inst.leads.black;
			return t === null ? [] : [t];
		}
		case "scope": {
			const [c1, c2] = inst.ch;
			return (at.term === "CH1" ? [c1.tip] : at.term === "CH2" ? [c2.tip] : [c1.clip, c2.clip]).filter((t) => t !== null);
		}
		default: return [];
	}
}
function spots(c) {
	const out = [];
	for (const p of c.parts) {
		const def = LIBRARY[p.partId];
		for (const pin of def.pins) {
			const net = p.pins[pin];
			const who = `${p.name} pin ${def.pinNames ? `${pin} (${pinLabel(def, pin)})` : pin}`;
			out.push({
				at: {
					kind: "pin",
					part: p.name,
					pin
				},
				who,
				net: net ?? `nc:${who}`,
				shown: net ? c.netNames[net] : "nc"
			});
		}
	}
	for (const i of c.insts) for (const [term, net] of Object.entries(i.terms)) if (net) out.push({
		at: {
			kind: "inst",
			inst: i.id,
			term
		},
		who: `${i.id} ${term}`,
		net,
		shown: c.netNames[net]
	});
	return out;
}
/**
* Null when the bench joins the file's points exactly as the file does (earth joined, as the engine sees it); else one
* sentence naming two points that differ, or a point the bench leaves unconnected.
*/
function netMismatch(c, b) {
	const nets = buildNets(b, earthTerminals(b));
	const netOf = (t) => {
		try {
			return nets.netOf(t);
		} catch {
			return null;
		}
	};
	const byFile = /* @__PURE__ */ new Map();
	const byBench = /* @__PURE__ */ new Map();
	for (const s of spots(c)) {
		const ts = terminalOf(b, s.at).map(netOf);
		if (ts.length === 0 || ts.includes(null)) return `${s.who} is not connected on the bench.`;
		for (const bench of ts) {
			const f = byFile.get(s.net);
			if (f && f.bench !== bench) return `${f.s.who} and ${s.who} are both on ${s.shown} in the file but not joined on the bench.`;
			if (!f) byFile.set(s.net, {
				bench,
				s
			});
			const other = byBench.get(bench);
			if (other && other.net !== s.net) return `${other.who} (${other.shown}) and ${s.who} (${s.shown}) are joined on the bench but not in the file.`;
			if (!other) byBench.set(bench, s);
		}
	}
	return null;
}
// src/ui/panels/scopeScreen.ts
/** The V/div and s/div settings, 1-2-5. */
var V_DIVS = [
	.002,
	.005,
	.01,
	.02,
	.05,
	.1,
	.2,
	.5,
	1,
	2,
	5,
	10
];
var S_DIVS = [
	1e-7,
	2e-7,
	5e-7,
	1e-6,
	2e-6,
	5e-6,
	1e-5,
	2e-5,
	5e-5,
	1e-4,
	2e-4,
	5e-4,
	.001,
	.002,
	.005,
	.01,
	.02,
	.05,
	.1,
	.2,
	.5,
	1
];
// src/ui/circuit/types.ts
/** The terminals the instruments tie to earth inside them: a file must put them all on one net. */
var EARTH_TERMS = [
	{
		inst: "SUP1",
		term: "GND"
	},
	{
		inst: "SCOPE1",
		term: "GND"
	},
	{
		inst: "FG1",
		term: "OUT_GND"
	},
	{
		inst: "FG1",
		term: "TTL_GND"
	}
];
/**
* Every connection in the file, in file order: its net, where it is, how a problem names it ("R1 pin b", "U1 pin 3
* (OUT)", "SCOPE1 CH1") and its line.
*/
function points(c) {
	const out = [];
	for (const p of c.parts) {
		const def = LIBRARY[p.partId];
		for (const [pin, net] of Object.entries(p.pins)) {
			if (net === null) continue;
			const name = def?.pinNames ? ` (${pinLabel(def, pin)})` : "";
			out.push({
				net,
				at: {
					kind: "pin",
					part: p.name,
					pin
				},
				who: `${p.name} pin ${pin}${name}`,
				line: p.line
			});
		}
	}
	for (const i of c.insts) for (const [term, net] of Object.entries(i.terms)) {
		if (net === void 0) continue;
		out.push({
			net,
			at: {
				kind: "inst",
				inst: i.id,
				term
			},
			who: `${i.id} ${term}`,
			line: i.line
		});
	}
	return out;
}
// src/ui/circuit/read.ts
var VERSION = "vlab circuit 1";
var NAME = /^[A-Za-z][A-Za-z0-9_]*$/;
var NET$1 = /^[A-Za-z0-9_]+$/;
var BOARDS = {
	half: "half",
	half400: "half",
	full: "full",
	full830: "full",
	pbb509: "pbb509"
};
var DMM_MODES = [
	"DCV",
	"ACV",
	"DCA",
	"ACA",
	"OHM",
	"DIODE"
];
var RANGE_UNIT = {
	DCV: "V",
	ACV: "V",
	DCA: "A",
	ACA: "A",
	OHM: "Ω",
	DIODE: "V"
};
var WAVES = [
	"sine",
	"square",
	"triangle"
];
/** The generator's reach: the knob spans 0.3 to 3 times its range button; AMPL 2 to 20 Vpp less two -20 dB steps. */
var FREQ_MIN = .3;
var FREQ_MAX = 3e6;
var VPP_MIN = .02;
var VPP_MAX = 20;
/** Each instrument kind: the names it may have and how a problem says them. */
var INSTRUMENTS = {
	supply: {
		ids: ["SUP1"],
		is: "The supply is SUP1",
		what: "the supply"
	},
	pbb509: {
		ids: ["PBB1"],
		is: "The PBB-509 supply is PBB1",
		what: "the PBB-509 board's supply"
	},
	dmm: {
		ids: ["DMM1", "DMM2"],
		is: "The meters are DMM1 and DMM2",
		what: "a meter"
	},
	scope: {
		ids: ["SCOPE1"],
		is: "The scope is SCOPE1",
		what: "the scope"
	},
	generator: {
		ids: ["FG1"],
		is: "The generator is FG1",
		what: "the generator"
	}
};
var INSTRUMENT_IDS = new Set(Object.values(INSTRUMENTS).flatMap((k) => k.ids.map((i) => i.toLowerCase())));
/** A table's own entry for a key the file gave (never one of Object's, like "constructor"). */
var own = (table, key) => Object.hasOwn(table, key) ? table[key] : void 0;
/** A number with nothing after it, alone or after `key=`; then a token that is only a prefix and/or a unit. */
var SPLIT_NUMBER = /(^|=)[+-]?(\d+\.?\d*|\.\d+)$/;
var SPLIT_UNIT = /^(?=.)(meg|[pnuµmkKMG])?(Ω|Ω|ohms?|F|H|V|A|Hz|s|%|Vpp)?$/i;
/** "a", "a and b", "a, b and c". */
var list = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
/** "a", "a or b", "a, b or c". */
var either = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`;
/** The lines of the file: inside the first fenced code block if there is one, else all of them. */
function fileLines(text) {
	const lines = text.split("\n");
	const fence = lines.findIndex((l) => /^\s*```/.test(l));
	if (fence < 0) return lines;
	const end = lines.findIndex((l, i) => i > fence && /^\s*```/.test(l));
	return lines.slice(fence + 1, end < 0 ? void 0 : end);
}
/** A line as typed in a chat window, made plain: no comment, plain spaces, plain dashes, no quotes. */
function plainLine(l) {
	return l.replace(/#.*/, "").replace(/\r/g, "").replace(/[\t\p{Zs}]/gu, " ").replace(/[\u2010-\u2015\u2212]/g, "-").replace(/[“”‘’"']/g, "").replace(/Ω/g, "Ω").replace(/μ/g, "µ").trim();
}
/** "pin 4, RESET," on a part with pin names; "pin b" otherwise. */
var pinWords = (def, pin) => def.pinNames ? `pin ${pin}, ${pinLabel(def, pin)},` : `pin ${pin}`;
var Reader = class {
	problems = [];
	parts = [];
	insts = [];
	boards = null;
	boardLine = 0;
	netNames = Object.create(null);
	/** Nets named on a line whose part could not be read: they count as connections, so no one-connection problem follows. */
	ghosts = /* @__PURE__ */ new Set();
	names = /* @__PURE__ */ new Map();
	say(line, text) {
		this.problems.push({
			line,
			text
		});
	}
	/** The net a value names (null for nc), or undefined after saying why it is not a net. */
	net(line, who, v) {
		if (v.toLowerCase() === "nc") return null;
		if (!NET$1.test(v)) {
			this.say(line, `${who}: "${v}" is not a net name. Net names use letters, digits and _.`);
			return;
		}
		const key = v.toLowerCase();
		this.netNames[key] ??= v;
		return key;
	}
	/** Checks a name is a name and not used before; returns false after saying why not. */
	claim(line, name) {
		if (!NAME.test(name)) {
			this.say(line, `"${name}" is not a name: names start with a letter and use letters, digits and _.`);
			return false;
		}
		const prev = this.names.get(name.toLowerCase());
		if (prev !== void 0) {
			this.say(line, `${name} is named twice (lines ${prev} and ${line}).`);
			return false;
		}
		this.names.set(name.toLowerCase(), line);
		return true;
	}
	/** A value in range, or undefined after saying why not. `what` is "R5's value" or "SUP1 A". */
	value(line, what, v, unit, lo, hi) {
		const r = readValue(v, unit);
		if ("why" in r) {
			this.say(line, `${what} "${v}" ${r.why}`);
			return;
		}
		const slack = (x) => 1e-9 * Math.abs(x) + 1e-15;
		if (lo !== void 0 && r.value < lo - slack(lo) || hi !== void 0 && r.value > hi + slack(hi)) {
			const from = lo === void 0 ? "any value" : showValue(lo, unit, true);
			this.say(line, `${what} "${v}" is out of range: it goes from ${from} to ${hi === void 0 ? "any value" : showValue(hi, unit, true)}.`);
			return;
		}
		return r.value;
	}
	/**
	* One line. A line that could not be read (no part or instrument came of it) still names nets: they count as
	* connections, so the other end of each is not then said to be misspelled.
	*/
	line(n, raw) {
		const tokens = this.joinSpaced(n, raw);
		const before = this.parts.length + this.insts.length;
		this.lineBody(n, tokens);
		if (tokens[0].toLowerCase() !== "board" && this.parts.length + this.insts.length === before) this.ghostNets(tokens.slice(1));
	}
	/** "10 k", "A=9 V": a number and its prefix or unit split by a space are joined again, after saying so. */
	joinSpaced(n, tokens) {
		const out = [...tokens];
		for (let i = 1; i < out.length; i++) {
			if (!SPLIT_NUMBER.test(out[i - 1]) || !SPLIT_UNIT.test(out[i])) continue;
			const joined = out[i - 1] + out[i];
			this.say(n, `${out[0]}: "${out[i - 1]} ${out[i]}" has a space in it. Write it with no space: ${joined}.`);
			out.splice(i - 1, 2, joined);
			i--;
		}
		return out;
	}
	lineBody(n, tokens) {
		const [first] = tokens;
		if (first.toLowerCase() === "board") {
			this.board(n, tokens.slice(1));
			return;
		}
		if (first.toLowerCase() === "vlab") {
			this.say(n, "The version line must be the first line.");
			return;
		}
		if (tokens.length < 2) {
			this.say(n, `"${tokens.join(" ")}" is not a part or instrument line. Write it as: name part-id value pin=net …`);
			return;
		}
		const kind = tokens[1].toLowerCase();
		const inst = own(INSTRUMENTS, kind);
		if (inst) {
			if (!inst.ids.some((id) => id.toLowerCase() === first.toLowerCase())) {
				this.say(n, `${first} is not an instrument on this bench. ${inst.is}.`);
				return;
			}
			if (!this.claim(n, first)) return;
			this.instrument(n, kind, inst.ids.find((id) => id.toLowerCase() === first.toLowerCase()), tokens.slice(2));
			return;
		}
		const def = own(LIBRARY, kind);
		if (INSTRUMENT_IDS.has(first.toLowerCase())) {
			const [k, is] = Object.entries(INSTRUMENTS).find(([, v]) => v.ids.some((id) => id.toLowerCase() === first.toLowerCase()));
			const id = is.ids.find((x) => x.toLowerCase() === first.toLowerCase());
			this.say(n, def ? `${first} is an instrument's name; give the part another name.` : `${id} is ${is.what}. Write its line as ${id} ${k}, then its settings and terminals.`);
			return;
		}
		if (!def) {
			const pending = PENDING.find((p) => p.id === kind);
			this.say(n, pending ? `"${tokens[1]}" (${pending.name}) is not available yet: ${pending.reason}.` : `"${tokens[1]}" is not a part this lab has. Use a part id from the instructions.`);
			this.claim(n, first);
			return;
		}
		if (!this.claim(n, first)) return;
		this.part(n, first, def, tokens.slice(2));
	}
	ghostNets(tokens) {
		for (const t of tokens) {
			const v = t.slice(t.indexOf("=") + 1);
			if (t.includes("=") && NET$1.test(v) && v.toLowerCase() !== "nc") this.ghosts.add(v.toLowerCase());
		}
	}
	board(n, tokens) {
		if (this.boards) {
			this.say(n, `The board is given twice (lines ${this.boardLine} and ${n}).`);
			return;
		}
		const out = [];
		for (const t of tokens) {
			const b = own(BOARDS, t.toLowerCase());
			if (b) out.push(b);
			else this.say(n, `"${t}" is not a board. Use half, full or pbb509.`);
		}
		if (tokens.length === 0) this.say(n, "The board line names no board. Use half, full or pbb509.");
		this.boards = out;
		this.boardLine = n;
	}
	part(n, name, def, tokens) {
		const tag = `${name} (${def.id})`;
		const pins = {};
		const given = /* @__PURE__ */ new Set();
		const params = {};
		let sawValue = false;
		for (const t of tokens) {
			const eq = t.indexOf("=");
			if (eq < 0) {
				if (def.params.length === 0) {
					this.say(n, `${tag} takes no value, but "${t}" was given.`);
					continue;
				}
				if (sawValue) {
					this.say(n, `${name} has a second value "${t}". Settings other than the value go as name=value, like tol=1%.`);
					continue;
				}
				sawValue = true;
				const p = def.params[0];
				const x = this.value(n, `${name}'s value`, t, unitOf(p), p.min, p.max);
				if (x !== void 0) params[p.name] = x;
				continue;
			}
			const key = t.slice(0, eq);
			const v = t.slice(eq + 1);
			const pin = findPin(def, key);
			if (pin !== null) {
				if (given.has(pin)) {
					this.say(n, `${tag} ${pinWords(def, pin)} is given twice.`);
					this.ghostNets([t]);
					continue;
				}
				given.add(pin);
				const net = this.net(n, `${tag} ${pinWords(def, pin).replace(/,$/, "")}`, v);
				if (net !== void 0) pins[pin] = net;
				continue;
			}
			const param = def.params.find((p) => p.name.toLowerCase() === key.toLowerCase());
			if (param) {
				const x = this.value(n, `${name}'s ${param.name}`, v, unitOf(param), param.min, param.max);
				if (x !== void 0) params[param.name] = x;
				if (param === def.params[0]) sawValue = true;
				continue;
			}
			const control = def.controls.find((c) => c.name.toLowerCase() === key.toLowerCase());
			if (control) {
				const word = v.toLowerCase();
				const { lo, hi, steps } = controlSteps(def.id, control);
				const x = control.kind !== "position" && (word === "on" || word === "off") ? word === "on" ? 1 : 0 : this.value(n, `${name}'s ${control.name}`, v, "", lo, hi);
				if (x !== void 0 && steps && !steps.includes(x)) this.say(n, `${name}'s ${control.name} "${v}" must be ${either(steps.map(String))}.`);
				else if (x !== void 0) params[control.name] = x;
				continue;
			}
			const settings = [...def.params.map((p) => p.name), ...def.controls.map((c) => c.name)];
			this.ghostNets([t]);
			this.say(n, `${tag} has no pin or setting "${key}". Its pins are ${list(def.pins.map((p) => pinLabel(def, p)))}${settings.length ? `; its settings ${list(settings)}` : ""}.`);
		}
		for (const pin of def.pins) {
			if (given.has(pin) || def.optionalPins?.includes(pin)) continue;
			const label = pinLabel(def, pin);
			this.say(n, `${tag} ${pinWords(def, pin)} is not given. Write ${label}=<net>, or ${label}=nc if it is not used.`);
		}
		if (!sawValue && def.category === "Passive" && def.params.length > 0) {
			const p = def.params[0];
			const like = {
				Ω: "4.7k",
				F: "100n",
				H: "10m"
			}[unitOf(p)] ?? "1";
			this.say(n, `${tag} has no value. Write it after the part id, like ${name} ${def.id} ${like}.`);
		}
		this.parts.push({
			name,
			partId: def.id,
			line: n,
			params,
			pins
		});
	}
	instrument(n, kind, id, tokens) {
		switch (kind) {
			case "supply": return this.supply(n, tokens);
			case "pbb509": return this.pbb(n, tokens);
			case "dmm": return this.dmm(n, id, tokens);
			case "scope": return this.scope(n, tokens);
			default: return this.fgen(n, tokens);
		}
	}
	/**
	* The common part of an instrument line: `terms` are its terminals, `set` reads a `key=value` setting (true when it
	* knew the key), `bare` a token without `=` (true when it knew it). Unknown tokens are problems.
	*/
	terms(n, id, tokens, termNames, setNames, set, bare) {
		const out = {};
		const seen = /* @__PURE__ */ new Set();
		for (const t of tokens) {
			const eq = t.indexOf("=");
			if (eq < 0) {
				if (!bare(t)) this.say(n, `${id} has no setting "${t}".`);
				continue;
			}
			const key = t.slice(0, eq);
			const v = t.slice(eq + 1);
			const term = termNames.find((x) => x.toLowerCase() === key.toLowerCase());
			if (term) {
				if (seen.has(term)) {
					this.say(n, `${id} ${term} is given twice.`);
					this.ghostNets([t]);
					continue;
				}
				seen.add(term);
				const net = this.net(n, `${id} ${term}`, v);
				if (net) out[term] = net;
				continue;
			}
			if (set(key.toLowerCase(), v)) continue;
			this.ghostNets([t]);
			this.say(n, `${id} has no terminal or setting "${key}". Its terminals are ${list([...termNames])}${setNames.length ? `; its settings ${list(setNames)}` : ""}.`);
		}
		return out;
	}
	onOff(t, inst) {
		const w = t.toLowerCase();
		if (w !== "on" && w !== "off") return false;
		inst.on = w === "on";
		return true;
	}
	supply(n, tokens) {
		const s = {
			kind: "supply",
			id: "SUP1",
			line: n,
			on: true,
			Alim: .5,
			Blim: .5,
			terms: {}
		};
		const tried = /* @__PURE__ */ new Set();
		s.terms = this.terms(n, "SUP1", tokens, [
			"A+",
			"A-",
			"B+",
			"B-",
			"5V+",
			"5V-",
			"GND"
		], [
			"A=",
			"B=",
			"Alim=",
			"Blim=",
			"off"
		], (key, v) => {
			if (key === "a" || key === "b") {
				tried.add(key.toUpperCase());
				const x = this.value(n, `SUP1 ${key.toUpperCase()}`, v, "V", 0, 30);
				if (x !== void 0) s[key === "a" ? "A" : "B"] = x;
				return true;
			}
			if (key === "alim" || key === "blim") {
				const x = this.value(n, `SUP1 ${key === "alim" ? "Alim" : "Blim"}`, v, "A", 1e-6, 1);
				if (x !== void 0) s[key === "alim" ? "Alim" : "Blim"] = x;
				return true;
			}
			return false;
		}, (t) => this.onOff(t, s));
		for (const out of ["A", "B"]) if ((s.terms[`${out}+`] || s.terms[`${out}-`]) && !tried.has(out)) this.say(n, `SUP1 output ${out} is used but has no voltage. Write ${out}=<volts>, like ${out}=9V.`);
		this.insts.push(s);
	}
	pbb(n, tokens) {
		const p = {
			kind: "pbb509",
			id: "PBB1",
			line: n,
			on: true,
			terms: {}
		};
		const tried = /* @__PURE__ */ new Set();
		p.terms = this.terms(n, "PBB1", tokens, [
			"+",
			"-",
			"COM",
			"5V"
		], [
			"pos=",
			"neg=",
			"off"
		], (key, v) => {
			if (key === "pos") {
				tried.add("pos");
				p.pos = this.value(n, "PBB1 pos", v, "V", POS_RANGE[0], POS_RANGE[1]);
				return true;
			}
			if (key === "neg") {
				tried.add("neg");
				p.neg = this.value(n, "PBB1 neg", v, "V", NEG_RANGE[1], NEG_RANGE[0]);
				return true;
			}
			return false;
		}, (t) => this.onOff(t, p));
		if (p.terms["+"] && !tried.has("pos")) this.say(n, "PBB1 + is used but has no voltage. Write pos=<volts>, like pos=12V.");
		if (p.terms["-"] && !tried.has("neg")) this.say(n, "PBB1 - is used but has no voltage. Write neg=<volts>, like neg=-12V.");
		this.insts.push(p);
	}
	dmm(n, id, tokens) {
		let mode;
		let range = "auto";
		let rangeText;
		let badDial = false;
		const terms = this.terms(n, id, tokens, ["red", "black"], ["range="], (key, v) => {
			if (key !== "range") return false;
			rangeText = v;
			return true;
		}, (t) => {
			const m = DMM_MODES.find((x) => x.toLowerCase() === t.toLowerCase());
			if (!m) {
				this.say(n, `${id} has no dial position "${t}". Use one of ${either(DMM_MODES)}.`);
				badDial = true;
				return true;
			}
			mode = m;
			return true;
		});
		if (!mode) {
			if (!badDial) this.say(n, `${id} needs its dial: one of ${either(DMM_MODES)}.`);
			return;
		}
		if (rangeText !== void 0 && rangeText.toLowerCase() !== "auto") {
			const x = this.value(n, `${id} range`, rangeText, RANGE_UNIT[mode], 1e-12);
			if (x !== void 0) range = x;
		}
		this.insts.push({
			kind: "dmm",
			id,
			line: n,
			mode,
			range,
			terms
		});
	}
	/** A knob setting that must be one of its steps. */
	step(n, what, v, unit, steps) {
		const x = this.value(n, what, v, unit);
		if (x === void 0) return void 0;
		const hit = steps.find((s) => Math.abs(s - x) <= 1e-9 * s);
		if (hit !== void 0) return hit;
		const near = steps.reduce((best, s, i) => Math.abs(Math.log(s / x)) < Math.abs(Math.log(steps[best] / x)) ? i : best, 0);
		const show = steps.slice(Math.max(0, near - 2), near + 3).map((s) => showValue(s, unit, true));
		this.say(n, `${what} "${v}" is not a step of its knob. Use one of ${list(show)}.`);
	}
	scope(n, tokens) {
		const s = {
			kind: "scope",
			id: "SCOPE1",
			line: n,
			vdiv: [void 0, void 0],
			terms: {}
		};
		s.terms = this.terms(n, "SCOPE1", tokens, [
			"CH1",
			"CH2",
			"GND"
		], [
			"time=",
			"v1=",
			"v2="
		], (key, v) => {
			if (key === "time") {
				s.sdiv = this.step(n, "SCOPE1 time", v, "s", S_DIVS);
				return true;
			}
			if (key === "v1" || key === "v2") {
				s.vdiv[key === "v1" ? 0 : 1] = this.step(n, `SCOPE1 ${key}`, v, "V", V_DIVS);
				return true;
			}
			return false;
		}, () => false);
		this.insts.push(s);
	}
	fgen(n, tokens) {
		let wave;
		let freq;
		const g = {
			kind: "fgen",
			id: "FG1",
			line: n,
			terms: {}
		};
		const tried = /* @__PURE__ */ new Set();
		g.terms = this.terms(n, "FG1", tokens, [
			"OUT",
			"OUT_GND",
			"TTL",
			"TTL_GND"
		], ["offset=", "duty="], (key, v) => {
			if (key === "offset") {
				g.offset = this.value(n, "FG1 offset", v, "V", -10, 10);
				return true;
			}
			if (key === "duty") {
				g.duty = this.value(n, "FG1 duty", v, "%", .2, .8);
				return true;
			}
			return false;
		}, (t) => {
			const w = WAVES.find((x) => x === t.toLowerCase());
			if (w) {
				wave = w;
				return true;
			}
			if (/hz$/i.test(t)) {
				tried.add("freq");
				freq = this.value(n, "FG1 frequency", t, "Hz", FREQ_MIN, FREQ_MAX);
				return true;
			}
			if (/vpp$/i.test(t)) {
				tried.add("vpp");
				g.vpp = this.value(n, "FG1 amplitude", t, "Vpp", VPP_MIN, VPP_MAX);
				return true;
			}
			this.say(n, `FG1: "${t}" is not a wave, a frequency or an amplitude. Write them like sine 1kHz 2Vpp.`);
			tried.add("bad");
			return true;
		});
		if (!wave || freq === void 0) {
			if (!tried.has("bad") && !(wave && tried.has("freq"))) this.say(n, "FG1 needs its wave and frequency, like: FG1 generator sine 1kHz 2Vpp OUT=in OUT_GND=gnd.");
			return;
		}
		if (g.terms.OUT && !tried.has("vpp")) this.say(n, "FG1 OUT is used but has no amplitude. Write it like 2Vpp.");
		this.insts.push({
			...g,
			wave,
			freq
		});
	}
	/** The checks across lines: nets with one connection, earth on one net, a PBB-509 line with its board. */
	finish(c) {
		const pts = points(c);
		const count = /* @__PURE__ */ new Map();
		for (const p of pts) count.set(p.net, [...count.get(p.net) ?? [], p]);
		for (const [net, ps] of count) {
			if (ps.length !== 1 || this.ghosts.has(net)) continue;
			const [p] = ps;
			const fix = p.at.kind === "pin" ? `write ${pinLabel(LIBRARY[c.parts.find((x) => x.name === p.at.part).partId], p.at.pin)}=nc` : `leave ${p.at.term} out`;
			this.say(p.line, `"${this.netNames[net]}" is a net with only ${p.who} on it. Check the spelling, or ${fix} if it is not used.`);
		}
		const earths = EARTH_TERMS.flatMap((e) => pts.filter((p) => p.at.kind === "inst" && p.at.inst === e.inst && p.at.term === e.term));
		const first = earths[0];
		const told = /* @__PURE__ */ new Set();
		for (const e of earths.slice(1)) {
			if (e.net === first.net || told.has(e.net)) continue;
			told.add(e.net);
			const [a, b] = [this.netNames[first.net], this.netNames[e.net]];
			this.say(e.line, `${first.who} is on ${a} but ${e.who} is on ${b}. Both are earth inside the instruments, so this would join ${a} and ${b}.`);
		}
		const pbb = c.insts.find((i) => i.kind === "pbb509");
		if (pbb && !c.boards?.includes("pbb509")) this.say(pbb.line, "PBB1 needs a PBB-509 board: put pbb509 in the board line, like board pbb509.");
	}
};
/** Reads a circuit file: the circuit, or every problem with it. */
function readCircuit(text) {
	const r = new Reader();
	const lines = fileLines(text.replace(/[\u200B-\u200D\u2060\uFEFF]/g, "")).map((l, i) => ({
		n: i + 1,
		tokens: plainLine(l).split(" ").filter((t) => t !== "")
	})).filter((l) => l.tokens.length > 0);
	if (lines.length === 0) return { problems: [{
		line: null,
		text: "There is nothing to read. Paste the circuit file from your chatbot."
	}] };
	const [head, ...rest] = lines;
	const h = head.tokens.map((t) => t.toLowerCase());
	if (h[0] === "vlab") {
		if (h.join(" ") !== VERSION) {
			const v = h[1] === "circuit" && h[2] && h[2] !== "1" ? `This file is version ${h[2]}; this site reads version 1. ` : "";
			r.say(head.n, `${v}The first line must be "${VERSION}".`);
		}
	} else {
		r.say(head.n, `The first line must be "${VERSION}".`);
		r.line(head.n, head.tokens);
	}
	for (const l of rest) r.line(l.n, l.tokens);
	const circuit = {
		boards: r.boards,
		parts: r.parts,
		insts: r.insts,
		netNames: r.netNames
	};
	if (circuit.parts.length === 0 && circuit.insts.length === 0 && r.problems.length === 0) r.say(null, "The file has no parts.");
	r.finish(circuit);
	if (r.problems.length === 0) return { circuit };
	const order = (p) => p.line ?? Infinity;
	return { problems: r.problems.map((p, i) => ({
		p,
		i
	})).sort((a, b) => order(a.p) - order(b.p) || a.i - b.i).map(({ p }) => p) };
}
/** A problem as the import card lists it: "Line 4: …", or the text alone for the whole file. */
function problemLine(p) {
	return p.line === null ? p.text : `Line ${p.line}: ${p.text}`;
}
// src/ui/circuit/write.ts
var NET = /^[A-Za-z0-9_]+$/;
var PRESET$1 = {
	half400: "half",
	full830: "full",
	pbb509: "pbb509"
};
var BUILD_NET_EARTH = "0";
var sameValue = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(Math.abs(x), Math.abs(y));
var lerp = ([a, b], t) => a + (b - a) * Math.min(1, Math.max(0, t));
/** The standard boards, left to right, and the custom ones (which the file can't say). */
function boardsInOrder(b) {
	const sorted = [...b.boards].sort((p, q) => p.x - q.x || p.y - q.y);
	const std = sorted.filter((d) => PRESET$1[d.geometry.preset]);
	return {
		presets: std.map((d) => PRESET$1[d.geometry.preset]),
		firstPbb: std.find((d) => d.geometry.preset === "pbb509")?.id ?? null,
		custom: sorted.filter((d) => !PRESET$1[d.geometry.preset]).map((d) => d.id)
	};
}
function shelf(b, firstPbb) {
	const s = {
		dmms: [],
		unsaid: []
	};
	for (const i of b.instruments) if (i.kind === "supply" && !s.supply) s.supply = i;
	else if (i.kind === "pbb509" && !s.pbb && i.board === firstPbb) s.pbb = i;
	else if (i.kind === "dmm" && s.dmms.length < 2) s.dmms.push([`DMM${s.dmms.length + 1}`, i]);
	else if (i.kind === "scope" && !s.scope) s.scope = i;
	else if (i.kind === "fgen" && !s.fgen) s.fgen = i;
	else s.unsaid.push(unsaidInstrument(i));
	return s;
}
function unsaidInstrument(i) {
	switch (i.kind) {
		case "arduino": return `${i.id} (the Arduino) and what is wired to it`;
		case "tank": return `${i.id} (the phantom tank) and what is wired to it`;
		default: return `${i.id}, a second ${i.kind === "fgen" ? "generator" : i.kind}`;
	}
}
/** The instrument terminals the file may write, in file order, each with the bench terminal it stands for. */
function instrumentPoints(s) {
	const out = [];
	const add = (line, key, at) => {
		if (at !== null) out.push({
			line,
			key,
			at
		});
	};
	if (s.supply) for (const j of [
		"A+",
		"A-",
		"B+",
		"B-",
		"5V+",
		"5V-",
		"GND"
	]) add("SUP1", j, `${s.supply.id}/${j}`);
	if (s.pbb) for (const j of [
		"+",
		"-",
		"COM",
		"5V"
	]) add("PBB1", j, `${s.pbb.board}/post:${j}`);
	for (const [name, d] of s.dmms) {
		add(name, "red", `${d.id}/${d.redJack}`);
		add(name, "black", `${d.id}/COM`);
	}
	if (s.scope) {
		const [c1, c2] = s.scope.ch;
		add("SCOPE1", "CH1", c1.tip);
		add("SCOPE1", "CH2", c2.tip);
		add("SCOPE1", "GND", c1.clip ?? c2.clip);
	}
	if (s.fgen) for (const j of [
		"OUT",
		"OUT_GND",
		"TTL",
		"TTL_GND"
	]) add("FG1", j, `${s.fgen.id}/${j}`);
	return out;
}
/** Terminals something is attached to: a wire end, a meter lead, a probe tip or clip, a part pin. */
function attached(b) {
	const out = /* @__PURE__ */ new Set();
	for (const w of b.wires) {
		out.add(w.a);
		out.add(w.b);
	}
	for (const p of b.parts) for (const t of Object.values(p.pins)) out.add(t);
	for (const i of b.instruments) {
		if (i.kind === "dmm") {
			if (i.leads.red !== null) out.add(`${i.id}/${i.redJack}`);
			if (i.leads.black !== null) out.add(`${i.id}/COM`);
		}
		if (i.kind === "scope") for (const c of i.ch) {
			if (c.tip !== null) out.add(c.tip);
			if (c.clip !== null) out.add(c.clip);
		}
	}
	return out;
}
/** Every point the file may write, in file order: part pins (all of them), then the instrument terminals in use. */
function filePoints(b, s) {
	const used = attached(b);
	const pins = b.parts.flatMap((p) => (LIBRARY[p.partId]?.pins ?? []).map((pin) => ({
		line: p.id,
		key: pin,
		at: `${p.id}#${pin}`
	})));
	const probes = new Set([
		"CH1",
		"CH2",
		"GND"
	].map((k) => `SCOPE1 ${k}`));
	return [...pins, ...instrumentPoints(s).filter((p) => probes.has(`${p.line} ${p.key}`) || used.has(p.at))];
}
/**
* The bench's nets as a circuit file names them: `netOf` is the buildNets net of a terminal (earth joined, as the
* engine sees it; '' for a terminal the bench doesn't have), and `nameOf` its name: a kept name, else `gnd` for earth,
* else `n1`, `n2`, … in order of first use in the file.
*/
function benchNets(b) {
	const nets = buildNets(b, earthTerminals(b));
	const netOf = (t) => {
		try {
			return nets.netOf(t);
		} catch {
			return "";
		}
	};
	const names = /* @__PURE__ */ new Map();
	const taken = /* @__PURE__ */ new Set();
	const give = (net, name) => {
		names.set(net, name);
		taken.add(name.toLowerCase());
	};
	for (const k of b.nets ?? []) {
		const net = netOf(k.at);
		if (net === "" || names.has(net) || !NET.test(k.name) || k.name.toLowerCase() === "nc" || taken.has(k.name.toLowerCase())) continue;
		give(net, k.name);
	}
	if (nets.all().includes(BUILD_NET_EARTH) && !names.has(BUILD_NET_EARTH) && !taken.has("gnd")) give(BUILD_NET_EARTH, "gnd");
	let next = 1;
	const nameOf = (net) => {
		const had = names.get(net);
		if (had !== void 0) return had;
		while (taken.has(`n${next}`)) next++;
		give(net, `n${next}`);
		return `n${next}`;
	};
	const { firstPbb } = boardsInOrder(b);
	const counts = netCounts(filePoints(b, shelf(b, firstPbb)), netOf);
	for (const p of filePoints(b, shelf(b, firstPbb))) {
		const n = netOf(p.at);
		if ((counts.get(n) ?? 0) >= 2) nameOf(n);
	}
	return {
		netOf,
		nameOf
	};
}
function netCounts(points, netOf) {
	const out = /* @__PURE__ */ new Map();
	for (const p of points) {
		const n = netOf(p.at);
		if (n !== "") out.set(n, (out.get(n) ?? 0) + 1);
	}
	return out;
}
/** A part's value and the settings not at their defaults: the first parameter bare, the rest as name=value. */
function partSettings(def, params) {
	const out = [];
	def.params.forEach((p, k) => {
		const x = params[p.name] ?? p.nominal;
		if (k === 0) out.push(showValue(x, unitOf(p)));
		else if (!sameValue(x, p.nominal)) out.push(`${p.name}=${showValue(x, unitOf(p), true)}`);
	});
	for (const c of def.controls) {
		const x = params[c.name] ?? c.initial;
		if (!sameValue(x, c.initial)) out.push(`${c.name}=${showValue(x, "")}`);
	}
	return out;
}
/** The nearest step of a knob (a bench edited by hand may hold a value between steps). */
var nearestStep = (x, steps) => steps.reduce((best, s) => Math.abs(Math.log(s / x)) < Math.abs(Math.log(best / x)) ? s : best, steps[0]);
/** The settings on an instrument's line, before its terminals; `inUse` holds the terminals it writes. */
function instrumentSettings(s, line, inUse, unsaid) {
	if (line === "SUP1" && s.supply) {
		const { out, on } = s.supply;
		const set = [];
		for (const o of ["A", "B"]) if (inUse.has(`${o}+`) || inUse.has(`${o}-`)) set.push(`${o}=${showValue(out[o].v, "V", true)}`);
		for (const o of ["A", "B"]) if (!sameValue(out[o].iLim, .5)) set.push(`${o}lim=${showValue(out[o].iLim, "A", true)}`);
		if (!on) set.push("off");
		return set;
	}
	if (line === "PBB1" && s.pbb) {
		const set = [];
		if (inUse.has("+")) set.push(`pos=${showValue(lerp(POS_RANGE, s.pbb.vPos), "V", true)}`);
		if (inUse.has("-")) set.push(`neg=${showValue(lerp(NEG_RANGE, s.pbb.vNeg), "V", true)}`);
		if (!s.pbb.on) set.push("off");
		return set;
	}
	const dmm = s.dmms.find(([name]) => name === line)?.[1];
	if (dmm) {
		const amps = dmm.mode === "DCA" || dmm.mode === "ACA";
		if (inUse.has("red") && dmm.redJack === "mA" !== amps) unsaid.push(`${line}'s red lead is in the ${dmm.redJack === "mA" ? "mA" : "VΩ"} jack with the dial on ${dmm.mode}; the import puts it in the ${amps ? "mA" : "VΩ"} jack`);
		return [dmm.mode, ...dmm.range === "auto" ? [] : [`range=${showValue(dmm.range, {
			DCV: "V",
			ACV: "V",
			DCA: "A",
			ACA: "A",
			OHM: "Ω",
			DIODE: "V"
		}[dmm.mode], true)}`]];
	}
	if (line === "SCOPE1" && s.scope) {
		const set = [];
		const sdiv = nearestStep(s.scope.sdiv, S_DIVS);
		if (!sameValue(sdiv, .001)) set.push(`time=${showValue(sdiv, "s", true)}`);
		s.scope.ch.forEach((c, k) => {
			const v = nearestStep(c.vdiv, V_DIVS);
			if (!sameValue(v, 1)) set.push(`v${k + 1}=${showValue(v, "V", true)}`);
		});
		return set;
	}
	if (line === "FG1" && s.fgen) {
		const g = s.fgen;
		const vpp = g.amp * (g.ampPull ? .1 : 1) * (g.att ? .1 : 1);
		const set = [
			g.wave,
			showValue(g.freq, "Hz", true),
			showValue(vpp, "Vpp", true)
		];
		if (g.offsetPull) set.push(`offset=${showValue(g.offset, "V", true)}`);
		if (g.dutyPull) set.push(`duty=${showValue(g.duty, "%", true)}`);
		if (!g.on) unsaid.push("FG1 is switched off; the import switches it on");
		if (g.cmosPull && (inUse.has("TTL") || inUse.has("TTL_GND"))) unsaid.push("FG1's TTL level knob is pulled; the import leaves TTL at 5 V");
		return set;
	}
	return [];
}
var KIND = {
	SUP1: "supply",
	PBB1: "pbb509",
	DMM1: "dmm",
	DMM2: "dmm",
	SCOPE1: "scope",
	FG1: "generator"
};
/** The bench as a circuit file. */
function writeCircuit(b) {
	const boards = boardsInOrder(b);
	const s = shelf(b, boards.firstPbb);
	const nets = benchNets(b);
	const points = filePoints(b, s);
	const counts = netCounts(points, nets.netOf);
	const netText = (at) => {
		const n = nets.netOf(at);
		return n !== "" && (counts.get(n) ?? 0) >= 2 ? nets.nameOf(n) : null;
	};
	const unsaid = [...boards.custom.map((id) => `board ${id} is a custom board; the import uses standard boards`), ...s.unsaid];
	if (b.kick) unsaid.push(`the start kick on ${b.kick.part}`);
	const rows = [];
	for (const p of b.parts) {
		const def = LIBRARY[p.partId];
		if (!def) {
			unsaid.push(`${p.id}, a ${p.partId} this build doesn't have`);
			continue;
		}
		const pins = [];
		for (const pin of def.pins) {
			const net = netText(`${p.id}#${pin}`);
			if (net === null && def.optionalPins?.includes(pin)) continue;
			pins.push(`${pinLabel(def, pin)}=${net ?? "nc"}`);
		}
		rows.push([
			p.id,
			p.partId,
			[...partSettings(def, p.params), ...pins]
		]);
	}
	for (const line of [
		"SUP1",
		"PBB1",
		"DMM1",
		"DMM2",
		"SCOPE1",
		"FG1"
	]) {
		const terms = points.filter((p) => p.line === line).flatMap((p) => {
			const n = netText(p.at);
			return n === null ? [] : [[p.key, n]];
		});
		if (terms.length === 0) continue;
		const set = instrumentSettings(s, line, new Set(terms.map(([k]) => k)), unsaid);
		rows.push([
			line,
			KIND[line],
			[...set, ...terms.map(([k, n]) => `${k}=${n}`)]
		]);
	}
	const nameW = Math.max(0, ...rows.map(([n]) => n.length));
	const kindW = Math.max(0, ...rows.map(([, k]) => k.length));
	const out = ["vlab circuit 1"];
	if (boards.presets.length) out.push(`board ${boards.presets.join(" ")}`);
	for (const u of unsaid) out.push(`# not exported: ${u}.`);
	for (const [n, k, rest] of rows) out.push([
		n.padEnd(nameW),
		k.padEnd(kindW),
		...rest
	].join(" ").trimEnd());
	return out.join("\n") + "\n";
}
// src/ui/circuit/place.ts
var TOO_BIG = "This circuit needs more than four boards; try it in parts.";
var MAX_BOARDS = 4;
/** Holes a rail keeps free of part pins, for the jumpers and leads that join it. */
var RAIL_SPARE = 2;
/** Cost of each row a part crowds a wide body by: less than claiming a strip, so it moves over a column first. */
var CROWD = 3;
var PRESET = {
	half: "half400",
	full: "full830",
	pbb509: "pbb509"
};
var SIGNAL_COLORS = [
	"yellow",
	"green",
	"orange",
	"white"
];
function mostCommon(nets) {
	const n = /* @__PURE__ */ new Map();
	for (const k of nets) if (k) n.set(k, (n.get(k) ?? 0) + 1);
	let best;
	for (const [k, v] of n) if (best === void 0 || v > (n.get(best) ?? 0)) best = k;
	return best;
}
function power(c) {
	const sup = c.insts.find((i) => i.kind === "supply");
	const pbb = c.insts.find((i) => i.kind === "pbb509");
	const supply = /* @__PURE__ */ new Set();
	for (const i of [sup, pbb]) for (const n of Object.values(i?.terms ?? {})) if (n) supply.add(n);
	const termOf = (inst, term) => (c.insts.find((i) => i.id === inst)?.terms)?.[term];
	const ground = (sup?.kind === "supply" ? sup.terms.GND : void 0) ?? (pbb?.kind === "pbb509" ? pbb.terms.COM : void 0) ?? (sup?.kind === "supply" ? mostCommon([
		sup.terms["A-"],
		sup.terms["B-"],
		sup.terms["5V-"]
	]) : void 0) ?? EARTH_TERMS.map((e) => termOf(e.inst, e.term)).find((n) => n !== void 0);
	const pos = [];
	const neg = [];
	const add = (list, n) => {
		if (n && n !== ground && !pos.includes(n) && !neg.includes(n)) list.push(n);
	};
	for (const i of c.insts) {
		if (i.kind === "supply") for (const o of [
			"A",
			"B",
			"5V"
		]) {
			const p = i.terms[`${o}+`];
			const m = i.terms[`${o}-`];
			if (p !== void 0 && p === ground) add(neg, m);
			else add(pos, p);
		}
		if (i.kind === "pbb509") {
			add(pos, i.terms["+"]);
			add(neg, i.terms["-"]);
			add(pos, i.terms["5V"]);
		}
	}
	const rail = {
		L1: ground,
		L2: pos[0],
		R1: neg[0] ?? ground,
		R2: pos[1] ?? pos[0]
	};
	for (const k of Object.keys(rail)) if (rail[k] === void 0) delete rail[k];
	if (ground) supply.add(ground);
	const color = /* @__PURE__ */ new Map();
	for (const n of pos) color.set(n, "red");
	for (const n of neg) color.set(n, "blue");
	if (ground) color.set(ground, "black");
	let k = 0;
	for (const n of Object.keys(c.netNames)) if (!color.has(n)) color.set(n, SIGNAL_COLORS[k++ % SIGNAL_COLORS.length]);
	const fg = c.insts.find((i) => i.kind === "fgen");
	return {
		rail,
		rails: new Set(Object.values(rail)),
		supply,
		color,
		start: (fg?.kind === "fgen" ? fg.terms.OUT : void 0) ?? pos[0]
	};
}
var chipLike = (def) => {
	const pk = def.package;
	return pk.kind === "dip" || pk.kind === "dip-switch" || pk.kind === "switch" && (pk.pins === 4 || pk.pins === 16);
};
/** A pin's net, or a key of its own for a pin written nc or left out. */
/** A body drawn wider than a column, an electrolytic can or an LED dome, reaches over the columns either side. */
var wide = (def) => def.id === "cap-electrolytic" || def.package.kind === "led5mm";
var netOf = (p, pin) => p.pins[pin] ?? `nc:${p.name}#${pin}`;
var isNc = (net) => net.startsWith("nc:");
/** Parts in signal-flow order: outward from `start` over shared nets that are not supply nets, ties by file order. */
function flowOrder(c, pw) {
	const byNet = /* @__PURE__ */ new Map();
	for (const p of c.parts) for (const n of Object.values(p.pins)) if (n) byNet.set(n, [...byNet.get(n) ?? [], p]);
	const seen = /* @__PURE__ */ new Set();
	const queue = [];
	const out = [];
	const visit = (p) => {
		if (!seen.has(p)) {
			seen.add(p);
			queue.push(p);
		}
	};
	if (pw.start) for (const p of byNet.get(pw.start) ?? []) visit(p);
	for (;;) {
		for (let p = queue.shift(); p; p = queue.shift()) {
			out.push(p);
			for (const pin of part(p.partId).pins) {
				const n = p.pins[pin];
				if (n && !pw.supply.has(n)) for (const q of byNet.get(n) ?? []) visit(q);
			}
		}
		const next = c.parts.find((p) => !seen.has(p));
		if (!next) return out;
		visit(next);
	}
}
var Placer = class {
	L;
	pw;
	placed = [];
	/** Wires a re-import keeps from the current bench. */
	kept = [];
	#chipRow = [];
	/** Strips already joined (by kept wires, then by the jumpers added), as a union-find. */
	#joined = /* @__PURE__ */ new Map();
	/** Holes beside a wide body standing in a column, which other parts keep out of where they can. */
	#beside = /* @__PURE__ */ new Set();
	constructor(pw, presets) {
		this.pw = pw;
		this.L = new Layout(pw.rail);
		for (const p of presets) this.addBoard(p);
	}
	addBoard(p) {
		this.L.addBoard(p);
		this.#chipRow.push(1);
	}
	group(strip) {
		let r = strip;
		for (let up = this.#joined.get(r); up !== void 0 && up !== r; up = this.#joined.get(r)) r = up;
		return r;
	}
	join(a, b) {
		const ra = this.group(a);
		const rb = this.group(b);
		if (ra !== rb) this.#joined.set(ra, rb);
	}
	/** A part of the current bench kept in its holes, if they still suit the file. */
	keep(p, def, q) {
		const pins = [];
		for (const pin of def.pins) {
			const h = this.L.hole(q.pins[pin]);
			if (!h) return false;
			pins.push({
				pin,
				net: netOf(p, pin),
				h
			});
		}
		const cover = this.under(pins);
		if (!this.fits(pins, cover)) return false;
		this.put(p, def, {
			pins,
			cover,
			rotation: q.rotation,
			span: q.span,
			lead: q.lead,
			cost: 0
		}, q);
		if (chipLike(def)) {
			const b = pins[0].h.board;
			this.#chipRow[b] = Math.max(this.#chipRow[b], ...pins.map((x) => x.h.row + 2));
		}
		return true;
	}
	/** A wire of the current bench kept, if both its ends are free holes on strips of `net`. */
	keepWire(w, net) {
		const a = this.L.hole(w.a);
		const b = this.L.hole(w.b);
		if (!a || !b || !this.L.isFree(a) || !this.L.isFree(b)) return;
		if (this.L.owner.get(a.strip) !== net || this.L.owner.get(b.strip) !== net) return;
		for (const h of [a, b]) {
			this.L.used.add(h.id);
			if (h.rail) this.L.railUsed.add(h.strip);
		}
		this.kept.push({
			a: w.a,
			b: w.b,
			color: w.color
		});
		this.join(a.strip, b.strip);
	}
	/** The holes under a part's body: between pins in one column or one row, and for a chip across its pins' box. */
	under(pins) {
		const L = this.L;
		const b = pins[0].h.board;
		const xs = pins.map((x) => x.h.x);
		const rows = pins.map((x) => x.h.row);
		const taken = new Set(pins.map((x) => x.h.id));
		const box = (x0, x1, r0, r1) => {
			const out = [];
			for (let r = r0; r <= r1; r++) for (let x = x0; x <= x1; x++) {
				const h = L.holeAt(b, x, r);
				if (h && !taken.has(h.id)) out.push(h);
			}
			return out;
		};
		const [x0, x1, r0, r1] = [
			Math.min(...xs),
			Math.max(...xs),
			Math.min(...rows),
			Math.max(...rows)
		];
		if (x0 === x1 || r0 === r1 || pins.length > 3) return box(x0, x1, r0, r1);
		return [];
	}
	/** The rail a supply lead or post goes to: the net's rail on that board, the left one first. */
	primaryRail(net, board) {
		return this.L.railsOf(net, board, "L")[0];
	}
	/**
	* Whether the pins can go in these holes, with `cover` under the part's body: each hole free, each pin's strip free
	* or its net's (an nc pin's strip empty), at most STRIP_LOAD in a strip. `holes` false checks the strips only.
	*/
	fits(pins, cover, holes = true) {
		const L = this.L;
		const mine = /* @__PURE__ */ new Map();
		const add = /* @__PURE__ */ new Map();
		const rail = /* @__PURE__ */ new Map();
		for (const { net, h } of pins) {
			if (holes && !L.isFree(h)) return false;
			const owner = L.owner.get(h.strip) ?? mine.get(h.strip);
			if (h.rail) {
				if (owner !== net) return false;
				rail.set(h.strip, (rail.get(h.strip) ?? 0) + 1);
				continue;
			}
			if (owner !== void 0 && owner !== net) return false;
			if (isNc(net) && (L.owner.has(h.strip) || L.loadOf(h.strip) > 0 || L.freeCount(h.strip) < 5)) return false;
			mine.set(h.strip, net);
			add.set(h.strip, (add.get(h.strip) ?? 0) + 1);
		}
		for (const h of cover) {
			if (holes && !L.isFree(h)) return false;
			if (!h.rail) add.set(h.strip, (add.get(h.strip) ?? 0) + 1);
		}
		for (const [s, n] of add) if (L.loadOf(s) + n > 3) return false;
		for (const [r, n] of rail) if (L.freeCount(r) - n < RAIL_SPARE) return false;
		return true;
	}
	/** 10 per strip claimed, 20 per jumper that implies, half a row per row from the net's nearest strip, a row per row
	* below the lowest pin so far, and the span's distance from the package's. */
	cost(pins, spanOff) {
		const L = this.L;
		let cost = spanOff;
		const claimed = /* @__PURE__ */ new Set();
		const nets = /* @__PURE__ */ new Set();
		let low = 0;
		for (const { net, h } of pins) {
			const lin = L.linear(h);
			low = Math.max(low, lin);
			if (h.rail) {
				if (!L.railUsed.has(h.strip)) cost += 20;
				continue;
			}
			if (!L.owner.has(h.strip) && !claimed.has(h.strip)) {
				claimed.add(h.strip);
				cost += 10;
				if (!isNc(net) && (this.pw.rails.has(net) || (L.netStrips.get(net)?.length ?? 0) > 0 || nets.has(net))) cost += 20;
				nets.add(net);
			}
			if (!isNc(net) && !this.pw.rails.has(net)) {
				let d = Infinity;
				for (const s of L.netStrips.get(net) ?? []) d = Math.min(d, Math.abs(L.linear(L.stripHoles(s)[0]) - lin));
				if (d < Infinity) cost += .5 * d;
			}
		}
		return cost + Math.max(0, low - L.lowest);
	}
	/**
	* How much a part standing in column `x` would crowd a body: its rows' holes beside a wide body already placed and,
	* if its own body is wide, the other parts' pins and bodies in the columns either side of its rows.
	*/
	crowd(def, b, x, pins) {
		const L = this.L;
		const rows = pins.map((q) => q.h.row);
		let n = 0;
		for (let r = Math.min(...rows); r <= Math.max(...rows); r++) {
			const h = L.holeAt(b, x, r);
			if (h && this.#beside.has(h.id)) n++;
			if (!wide(def)) continue;
			for (const k of [L.holeAt(b, x - 1, r), L.holeAt(b, x + 1, r)]) if (k && !L.isFree(k)) n++;
		}
		return n;
	}
	put(p, def, s, was) {
		for (const { net, h } of s.pins) this.L.putPin(h, net);
		for (const h of s.cover) this.L.cover(h);
		const hs = s.pins.map((q) => q.h);
		if (wide(def) && hs.every((h) => !h.rail && h.x === hs[0].x)) {
			const rows = hs.map((h) => h.row);
			for (let r = Math.min(...rows); r <= Math.max(...rows); r++) for (const k of [this.L.holeAt(hs[0].board, hs[0].x - 1, r), this.L.holeAt(hs[0].board, hs[0].x + 1, r)]) if (k) this.#beside.add(k.id);
		}
		const first = s.pins.find((x) => x.pin === def.pins[0]);
		if (!first) throw new Error(`no pin 1 for ${p.name}`);
		this.placed.push({
			p,
			def,
			pin1: first.h.id,
			rotation: s.rotation,
			span: s.span,
			lead: s.lead,
			was
		});
	}
	/** A chip (or a part placed like one) across the channel, pin 1 in column e, in the first rows from the top. */
	chip(p, def) {
		const L = this.L;
		const off = Object.entries(pinOffsets(def, 0));
		for (const [b, slot] of L.slots.entries()) for (let row = this.#chipRow[b]; row <= slot.g.rows; row++) {
			const pins = [];
			for (const [pin, [dx, dy]] of off) {
				const h = L.holeAt(b, 4 + dx, row + dy);
				if (!h) break;
				pins.push({
					pin,
					net: netOf(p, pin),
					h
				});
			}
			if (pins.length !== off.length) break;
			const last = Math.max(...pins.map((x) => x.h.row));
			const cover = this.under(pins);
			if (!this.fits(pins, cover)) continue;
			this.put(p, def, {
				pins,
				cover,
				rotation: 0,
				cost: 0
			});
			this.#chipRow[b] = last + 2;
			return true;
		}
		return false;
	}
	/** Any other part: the cheapest legal spot, standing along a column or lying from a rail hole into its side. */
	other(p, def) {
		const L = this.L;
		const pk = def.package;
		const two = pk.kind === "axial" || pk.kind === "radial";
		const pkSpan = two ? pk.span : 0;
		const longest = Math.min(pkSpan + 2, Math.floor(leadReach(def)));
		const spans = two ? Array.from({ length: Math.max(1, longest) }, (_, i) => i + 1) : [void 0];
		const nets = def.pins.map((pin) => netOf(p, pin));
		let best = null;
		for (const rotation of [0, 180]) for (const span of spans) {
			const off = def.pins.map((pin) => pinOffsets(def, rotation, span)[pin][1]);
			const top = Math.min(...off);
			const bottom = Math.max(...off);
			const between = [];
			for (let d = top + 1; d < bottom; d++) if (!off.includes(d)) between.push(d);
			const spanOff = two && span !== void 0 ? Math.abs(span - pkSpan) : 0;
			for (const [b, slot] of L.slots.entries()) for (let row = 1 - top; row + bottom <= slot.g.rows; row++) for (const side of ["L", "R"]) {
				const rep = (x, d) => L.holeAt(b, x, row + d);
				const x0 = PIN_COLS[side][0];
				const pins = def.pins.map((pin, i) => ({
					pin,
					net: nets[i],
					h: rep(x0, off[i])
				}));
				const cover = between.map((d) => rep(x0, d));
				if (!this.fits(pins, cover, false)) continue;
				const cost = this.cost(pins, spanOff);
				if (best && cost >= best.cost) continue;
				let pick = null;
				for (const x of PIN_COLS[side]) {
					const real = def.pins.map((pin, i) => ({
						pin,
						net: nets[i],
						h: rep(x, off[i])
					}));
					const under = between.map((d) => rep(x, d));
					if (!this.fits(real, under)) continue;
					const crowd = CROWD * this.crowd(def, b, x, real);
					if (!pick || cost + crowd < pick.cost) pick = {
						pins: real,
						cover: under,
						rotation,
						span,
						cost: cost + crowd
					};
					if (crowd === 0) break;
				}
				if (pick && (!best || pick.cost < best.cost)) best = pick;
			}
		}
		if (two) for (const [b] of L.slots.entries()) for (const [r, net] of Object.entries(this.pw.rail)) {
			const i = nets.indexOf(net);
			if (i < 0) continue;
			for (const h of L.stripHoles(`${L.slots[b].id}/${r}`)) for (const span of spans) for (const dir of [1, -1]) {
				const o = L.holeAt(b, h.x + dir * span, h.row);
				if (!o) continue;
				const pins = [{
					pin: def.pins[i],
					net,
					h
				}, {
					pin: def.pins[1 - i],
					net: nets[1 - i],
					h: o
				}];
				const cover = [];
				for (let x = Math.min(h.x, o.x) + 1; x < Math.max(h.x, o.x); x++) {
					const k = L.holeAt(b, x, h.row);
					if (k) cover.push(k);
				}
				if (!this.fits(pins, cover)) continue;
				const cost = this.cost(pins, Math.abs(span - pkSpan));
				if (best && cost >= best.cost) continue;
				best = {
					pins,
					cover,
					rotation: (i === 0 ? dir > 0 : dir < 0) ? 270 : 90,
					span,
					cost
				};
			}
		}
		if (!best) return false;
		this.put(p, def, best);
		return true;
	}
};
function needs(c, L) {
	const out = [];
	const pbbBoard = L.slots.findIndex((s) => s.preset === "pbb509");
	for (const i of c.insts) {
		const t = i.terms;
		const each = (terms, f) => {
			for (const term of terms) {
				const n = t[term];
				if (n) f(term, n);
			}
		};
		switch (i.kind) {
			case "supply":
				each([
					"A+",
					"A-",
					"B+",
					"B-",
					"5V+",
					"5V-",
					"GND"
				], (term, net) => out.push({
					kind: "wire",
					from: `SUP1/${term}`,
					net,
					board: 0
				}));
				break;
			case "pbb509":
				each([
					"+",
					"-",
					"COM",
					"5V"
				], (term, net) => out.push({
					kind: "wire",
					from: `${L.slots[pbbBoard].id}/post:${term}`,
					net,
					board: pbbBoard
				}));
				break;
			case "fgen":
				each([
					"OUT",
					"OUT_GND",
					"TTL",
					"TTL_GND"
				], (term, net) => out.push({
					kind: "wire",
					from: `FG1/${term}`,
					net,
					board: 0
				}));
				break;
			case "dmm":
				each(["red", "black"], (term, net) => out.push({
					kind: "lead",
					id: i.id,
					lead: term,
					net,
					board: 0
				}));
				break;
			case "scope": {
				each(["CH1", "CH2"], (term, net) => out.push({
					kind: "probe",
					ch: term === "CH1" ? 0 : 1,
					end: "tip",
					net,
					board: 0
				}));
				const gnd = t.GND;
				if (gnd) {
					const chs = [0, 1].filter((k) => t[`CH${k + 1}`]);
					for (const ch of chs.length ? chs : [0]) out.push({
						kind: "probe",
						ch,
						end: "clip",
						net: gnd,
						board: 0
					});
				}
				break;
			}
		}
	}
	return out;
}
var Route = class extends Error {};
var RAIL_ORDER = [
	"L1",
	"L2",
	"R2",
	"R1"
];
function wire(pl, c) {
	const { L, pw } = pl;
	const w = {
		wires: [],
		leads: [],
		probes: []
	};
	const color = (net) => pw.color.get(net) ?? "white";
	const take = (strip, row) => {
		const h = strip === void 0 ? null : L.take(strip, row);
		if (!h) throw new Route(`no free hole on ${strip}`);
		return h;
	};
	const sideOf = (h) => h.x <= 4 ? "L" : "R";
	const linear = (s) => L.linear(L.stripHoles(s)[0]);
	const jumper = (s, t, net, row) => {
		w.wires.push({
			a: take(s, row).id,
			b: take(t, row).id,
			color: color(net)
		});
		pl.join(s, t);
	};
	/**
	* The net's rail on a board with more than `spare` free holes, `side`'s first: a full rail hands over to the net's
	* other one. The strips' jumpers leave RAIL_SPARE holes for the supply leads and the jumpers between rails.
	*/
	const railWithRoom = (net, board, side = "L", spare = 0) => L.railsOf(net, board, side).find((r) => L.freeCount(r) > spare);
	const allRails = (net) => L.slots.flatMap((s) => RAIL_ORDER.filter((r) => pw.rail[r] === net).map((r) => `${s.id}/${r}`));
	for (const net of pw.rails) for (const s of L.netStrips.get(net) ?? []) {
		if (allRails(net).some((r) => pl.group(r) === pl.group(s))) continue;
		const h0 = L.stripHoles(s)[0];
		const rail = railWithRoom(net, h0.board, sideOf(h0), RAIL_SPARE) ?? railWithRoom(net, h0.board, sideOf(h0));
		if (rail === void 0) throw new Route(`no free hole on a ${net} rail`);
		w.wires.push({
			a: take(s).id,
			b: take(rail, h0.row).id,
			color: color(net)
		});
		pl.join(s, rail);
	}
	for (const [net, strips] of L.netStrips) {
		if (pw.rails.has(net) || isNc(net)) continue;
		const groups = /* @__PURE__ */ new Map();
		for (const s of [...strips].sort((x, y) => linear(x) - linear(y))) groups.set(pl.group(s), [...groups.get(pl.group(s)) ?? [], s]);
		const list = [...groups.values()];
		const open = (g) => g.find((s) => L.freeCount(s) > 0) ?? g[0];
		for (let i = 1; i < list.length; i++) jumper(open(list[i - 1]), open(list[i]), net);
	}
	const list = needs(c, L);
	const demand = /* @__PURE__ */ new Map();
	for (const n of list) if (!pw.rails.has(n.net)) demand.set(n.net, (demand.get(n.net) ?? 0) + 1);
	for (const [net, d] of demand) {
		const strips = L.netStrips.get(net) ?? [];
		const tapNear = (lin) => {
			const s = L.freeStrips(lin)[0];
			if (!s) throw new Route(`no free strip for ${net}`);
			L.claim(s, net);
			return s;
		};
		if (strips.length === 0) tapNear(L.lowest + 1);
		const free = () => (L.netStrips.get(net) ?? []).reduce((n, s) => n + L.freeCount(s), 0);
		while (free() < d) {
			const from = (L.netStrips.get(net) ?? []).find((s) => L.freeCount(s) > 0);
			if (!from) throw new Route(`no free hole on ${net}`);
			const a = take(from);
			const s = tapNear(linear(from));
			w.wires.push({
				a: a.id,
				b: take(s).id,
				color: color(net)
			});
		}
	}
	for (const n of list) {
		let h;
		if (pw.rails.has(n.net)) {
			const inUse = L.slots.flatMap((_, b) => L.railsOf(n.net, b, "L")).filter((r) => L.railUsed.has(r));
			const used = inUse.find((r) => L.freeCount(r) > RAIL_SPARE) ?? inUse.find((r) => L.freeCount(r) > 0);
			const onBoard = (b) => railWithRoom(n.net, b, "L", RAIL_SPARE) ?? railWithRoom(n.net, b);
			h = take(n.kind === "wire" ? onBoard(n.board) : used ?? onBoard(0));
		} else h = take((L.netStrips.get(n.net) ?? []).find((s) => L.freeCount(s) > 0));
		if (n.kind === "wire") w.wires.push({
			a: n.from,
			b: h.id,
			color: color(n.net)
		});
		else if (n.kind === "lead") w.leads.push({
			id: n.id,
			lead: n.lead,
			to: h.id
		});
		else w.probes.push({
			ch: n.ch,
			end: n.end,
			to: h.id
		});
	}
	for (const net of pw.rails) {
		const rails = allRails(net).filter((r) => L.railUsed.has(r));
		for (let i = 1; i < rails.length; i++) {
			if (pl.group(rails[i - 1]) === pl.group(rails[i])) continue;
			const freeRows = (r) => new Set(L.stripHoles(r).filter((h) => L.isFree(h)).map((h) => h.row));
			const rows = freeRows(rails[i]);
			const row = [...freeRows(rails[i - 1])].sort((x, y) => x - y).find((x) => rows.has(x));
			jumper(rails[i - 1], rails[i], net, row);
		}
	}
	return w;
}
/** Main strips a circuit needs at the least: one per chip pin, one per nc pin, and enough for each net's other pins. */
function stripsNeeded(c, pw) {
	let n = 0;
	const rest = /* @__PURE__ */ new Map();
	const room = /* @__PURE__ */ new Map();
	for (const p of c.parts) {
		const def = part(p.partId);
		for (const pin of def.pins) {
			const net = p.pins[pin];
			if (chipLike(def)) {
				n++;
				if (net) room.set(net, (room.get(net) ?? 0) + 3 - 1);
			} else if (!net) n++;
			else if (!pw.rails.has(net)) rest.set(net, (rest.get(net) ?? 0) + 1);
		}
	}
	for (const [net, k] of rest) n += Math.max(0, Math.ceil((k - (room.get(net) ?? 0)) / 3));
	return n;
}
/**
* The current bench as a re-import's start, or null to place afresh: its boards must be standard ones in order (and
* the file's, if it names boards). A part is kept when its name, part id and every pin's net are as the current bench
* exported as a file has them.
*/
function startFrom(c, current) {
	const std = (g) => {
		if (g.preset === "custom") return false;
		const p = presetGeometry(g.preset);
		return g.rows === p.rows && g.railsPerSide === p.railsPerSide && g.splitRails === p.splitRails;
	};
	if (!(current.boards.length > 0 && current.boards.length <= MAX_BOARDS && current.boards.every((b, i) => b.id === `B${i + 1}` && b.rotation === 0 && std(b.geometry)))) return null;
	const presets = current.boards.map((b) => b.geometry.preset);
	if (c.boards && c.boards.map((k) => PRESET[k]).join() !== presets.join()) return null;
	const read = readCircuit(writeCircuit(current));
	if (!("circuit" in read)) return null;
	const parts = /* @__PURE__ */ new Map();
	for (const p of c.parts) {
		const same = (x) => (x.name ?? x.id ?? "").toLowerCase() === p.name.toLowerCase();
		const was = read.circuit.parts.find(same);
		const q = current.parts.find(same);
		if (!was || !q || was.partId !== p.partId) continue;
		if (part(p.partId).pins.every((pin) => (was.pins[pin] ?? null) === (p.pins[pin] ?? null))) parts.set(p, q);
	}
	if (parts.size === 0) return null;
	const nets = benchNets(current);
	const nameAt = (t) => {
		const n = nets.netOf(t);
		return n === "" ? void 0 : nets.nameOf(n).toLowerCase();
	};
	return {
		presets,
		at: current.boards.map((b) => ({
			x: b.x,
			y: b.y
		})),
		parts,
		wires: current.wires,
		nameAt
	};
}
/** Places every part and wires it on these boards; `grow` adds full boards on the right, up to four, when they run out. */
function lay(c, pw, presets, grow, start) {
	const pl = new Placer(pw, presets);
	const outOfRoom = () => {
		if (!grow || pl.L.slots.length >= MAX_BOARDS) return true;
		pl.addBoard("full830");
		return false;
	};
	for (const i of c.insts) {
		const board = i.kind === "pbb509" ? pl.L.slots.findIndex((s) => s.preset === "pbb509") : 0;
		if (i.kind !== "supply" && i.kind !== "pbb509") continue;
		for (const n of Object.values(i.terms)) {
			const r = n && pw.rails.has(n) ? pl.primaryRail(n, board) : void 0;
			if (r) pl.L.railUsed.add(r);
		}
	}
	const kept = /* @__PURE__ */ new Set();
	const keep = [...start?.parts ?? []].sort(([x], [y]) => Number(chipLike(part(y.partId))) - Number(chipLike(part(x.partId))));
	for (const [p, q] of keep) if (pl.keep(p, part(p.partId), q)) kept.add(p);
	for (const w of start?.wires ?? []) {
		const net = start?.nameAt(w.a);
		if (net !== void 0 && net === start?.nameAt(w.b) && c.netNames[net] !== void 0) pl.keepWire(w, net);
	}
	const order = flowOrder(c, pw);
	for (const kind of ["chip", "other"]) for (const p of order) {
		const def = part(p.partId);
		if (kept.has(p) || chipLike(def) !== (kind === "chip")) continue;
		while (!(kind === "chip" ? pl.chip(p, def) : pl.other(p, def))) if (outOfRoom()) return grow ? "big" : "small";
	}
	try {
		return {
			pl,
			w: wire(pl, c)
		};
	} catch (e) {
		if (!(e instanceof Route)) throw e;
		if (!grow) return "small";
		if (pl.L.slots.length >= MAX_BOARDS) return "big";
		return lay(c, pw, [...pl.L.slots.map((s) => s.preset), "full830"], grow, start);
	}
}
var Bug = class extends Error {};
/** The knob position (0-1) that gives `v` on a PBB-509 output whose knob spans `range`. */
var knob = (v, [lo, hi]) => Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
function setKnobs(b, c, pbbBoard) {
	for (const i of c.insts) if (i.kind === "supply") {
		const s = b.instruments.find((x) => x.kind === "supply");
		if (s?.kind === "supply") {
			s.on = i.on;
			s.out = {
				A: {
					v: i.A ?? 0,
					iLim: i.Alim
				},
				B: {
					v: i.B ?? 0,
					iLim: i.Blim
				}
			};
		}
	} else if (i.kind === "pbb509") {
		const s = b.instruments.find((x) => x.kind === "pbb509" && x.board === pbbBoard);
		if (s?.kind === "pbb509") {
			s.on = i.on;
			if (i.pos !== void 0) s.vPos = knob(i.pos, POS_RANGE);
			if (i.neg !== void 0) s.vNeg = knob(i.neg, NEG_RANGE);
		}
	} else if (i.kind === "scope") {
		const s = b.instruments.find((x) => x.kind === "scope");
		if (s?.kind === "scope") {
			if (i.sdiv !== void 0) s.sdiv = i.sdiv;
			i.vdiv.forEach((v, k) => {
				if (v !== void 0) s.ch[k].vdiv = v;
			});
		}
	} else if (i.kind === "fgen") {
		const s = b.instruments.find((x) => x.kind === "fgen");
		if (s?.kind === "fgen") Object.assign(s, fgenKnobs(i, s));
	}
}
/**
* The generator's panel for a file's settings: the lowest range whose knob reaches the frequency, the fewest -20 dB
* steps (AMPL pulled, then ATT) that bring the amplitude within the AMPL knob, offset and duty knobs pulled when given.
*/
function fgenKnobs(i, now) {
	const range = FGEN_RANGES.find((r) => 3 * r >= i.freq * (1 - 1e-9)) ?? FGEN_RANGES[FGEN_RANGES.length - 1];
	const out = {
		on: true,
		wave: i.wave,
		range,
		freq: i.freq,
		cmosPull: false,
		offsetPull: i.offset !== void 0,
		offset: i.offset ?? now.offset,
		dutyPull: i.duty !== void 0,
		duty: i.duty ?? now.duty
	};
	if (i.vpp !== void 0) {
		const steps = i.vpp >= 2 ? 0 : i.vpp >= .2 ? 1 : 2;
		Object.assign(out, {
			amp: Math.min(20, Math.max(2, i.vpp * 10 ** steps)),
			ampPull: steps >= 1,
			att: steps >= 2
		});
	}
	return out;
}
/** Each named net and a terminal on it: a part pin, else an instrument jack or post, else a lead's hole. */
function netNames(c, w, pbbBoard) {
	const at = /* @__PURE__ */ new Map();
	for (const p of c.parts) for (const pin of part(p.partId).pins) {
		const n = p.pins[pin];
		if (n && !at.has(n)) at.set(n, `${p.name}#${pin}`);
	}
	for (const i of c.insts) for (const [term, n] of Object.entries(i.terms)) {
		if (!n || at.has(n)) continue;
		if (i.kind === "supply" || i.kind === "fgen") at.set(n, `${i.id}/${term}`);
		if (i.kind === "pbb509" && pbbBoard) at.set(n, `${pbbBoard}/post:${term}`);
	}
	return Object.keys(c.netNames).flatMap((n) => {
		const t = at.get(n) ?? leadHole(c, w, n);
		return t ? [{
			name: c.netNames[n],
			at: t
		}] : [];
	});
}
/** The hole of a DMM lead or scope probe on net `n`, for a net that only instruments touch. */
function leadHole(c, w, n) {
	for (const i of c.insts) {
		if (i.kind === "dmm") {
			for (const lead of ["red", "black"]) if (i.terms[lead] === n) return w.leads.find((l) => l.id === i.id && l.lead === lead)?.to;
		}
		if (i.kind === "scope") {
			for (const [k, term] of ["CH1", "CH2"].entries()) if (i.terms[term] === n) return w.probes.find((p) => p.ch === k && p.end === "tip")?.to;
			if (i.terms.GND === n) return w.probes.find((p) => p.end === "clip")?.to;
		}
	}
}
function build(c, base, rng, pl, w, at = []) {
	const fresh = structuredClone(base);
	let b = {
		...fresh,
		boards: [],
		parts: [],
		wires: [],
		instruments: fresh.instruments.filter((i) => i.kind !== "pbb509").map((i) => {
			if (i.kind === "dmm") return {
				...i,
				leads: {
					red: null,
					black: null
				}
			};
			if (i.kind === "scope") return {
				...i,
				ch: i.ch.map((ch) => ({
					...ch,
					tip: null,
					clip: null
				}))
			};
			return i;
		})
	};
	delete b.nets;
	delete b.kick;
	const run = (cmd) => {
		const r = apply(b, cmd, rng);
		if ("error" in r) throw new Bug(`${cmd.op}: ${r.error}`);
		b = r.bench;
	};
	let pos = {
		x: 0,
		y: 0
	};
	for (const [i, s] of pl.L.slots.entries()) {
		if (at[i]) pos = at[i];
		else if (i > 0) pos = {
			x: pos.x + boardOutline(pl.L.slots[i - 1].g).maxX - boardOutline(s.g).minX,
			y: pos.y
		};
		run({
			op: "addBoard",
			preset: s.preset,
			at: pos
		});
		if (b.boards[i].id !== s.id) throw new Bug(`board ${b.boards[i].id} should be ${s.id}`);
	}
	const inFile = [...pl.placed].sort((x, y) => c.parts.indexOf(x.p) - c.parts.indexOf(y.p));
	for (const { p, def, pin1, rotation, span, lead } of inFile) {
		run({
			op: "addPart",
			partId: def.id,
			pin1,
			rotation,
			...lead ? { lead } : span !== void 0 ? { span } : {},
			id: p.name
		});
		for (const [name, value] of Object.entries(p.params)) {
			const d = def.params.find((k) => k.name === name);
			const v = d ? Math.min(d.max ?? Infinity, Math.max(d.min ?? -Infinity, value)) : value;
			run({
				op: "setParam",
				id: p.name,
				name,
				value: v
			});
		}
	}
	for (const { a, b: z, color } of [...pl.kept, ...w.wires]) run({
		op: "wire",
		a,
		b: z,
		color
	});
	for (const i of c.insts) {
		if (i.kind !== "dmm") continue;
		run({
			op: "setMode",
			id: i.id,
			mode: i.mode
		});
		if (i.range !== "auto") run({
			op: "setRange",
			id: i.id,
			range: i.range
		});
		run({
			op: "setRedJack",
			id: i.id,
			jack: i.mode === "DCA" || i.mode === "ACA" ? "mA" : "VOhm"
		});
	}
	for (const l of w.leads) run({
		op: "setLead",
		id: l.id,
		lead: l.lead,
		to: l.to
	});
	for (const p of w.probes) run({
		op: "setProbe",
		id: "SCOPE1",
		ch: p.ch,
		end: p.end,
		to: p.to
	});
	const pbbBoard = pl.L.slots.find((s) => s.preset === "pbb509")?.id;
	setKnobs(b, c, pbbBoard);
	b.nets = netNames(c, w, pbbBoard);
	for (const { p, was } of pl.placed) {
		const q = b.parts.find((x) => x.id === p.name);
		if (q && was && sameValues(q.params, was.params)) q.actual = { ...was.actual };
	}
	return b;
}
var sameValues = (a, b) => Object.keys(a).length === Object.keys(b).length && Object.entries(a).every(([k, v]) => b[k] === v);
/** Builds, validates and net-checks a laid-out circuit. */
function finish(c, base, rng, r, at) {
	try {
		const bench = build(c, base, rng, r.pl, r.w, at);
		const errs = validate(bench, (id) => part(id).pins);
		if (errs.length > 0) return {
			error: errs.join("; "),
			bug: true
		};
		const wrong = netMismatch(c, bench);
		return wrong ? {
			error: wrong,
			bug: true
		} : { bench };
	} catch (e) {
		return {
			error: e.message,
			bug: true
		};
	}
}
/**
* The bench for a checked circuit file. `base` holds the instruments to keep (the DMMs' calibration) and no boards,
* parts or wires. With `current` (a re-import), the parts that did not change keep their holes; if that cannot be
* done the circuit is placed afresh. A circuit that needs more than four boards is refused; any other failure is a
* placer bug.
*/
function placeCircuit(c, base, rng, current) {
	try {
		return place(c, base, rng, current);
	} catch (e) {
		return {
			error: e.message,
			bug: true
		};
	}
}
function place(c, base, rng, current) {
	const pw = power(c);
	const named = c.boards?.map((k) => PRESET[k]);
	const most = named ? [...named, ...Array(Math.max(0, MAX_BOARDS - named.length)).fill("full830")] : Array(MAX_BOARDS).fill("full830");
	const need = stripsNeeded(c, pw);
	if (need > Layout.capacity(most.slice(0, MAX_BOARDS))) return {
		error: TOO_BIG,
		bug: false
	};
	const start = current ? startFrom(c, current) : null;
	if (start) {
		const r = lay(c, pw, start.presets, true, start);
		if (r !== "small" && r !== "big") {
			const done = finish(c, base, rng, r, start.at);
			if ("bench" in done) return done;
		}
	}
	const tries = named ? [[named, true]] : need > Layout.capacity(["half400"]) ? [[["full830"], true]] : [[["half400"], false], [["full830"], true]];
	for (const [presets, grow] of tries) {
		const r = lay(c, pw, presets, grow);
		if (r === "small") continue;
		if (r === "big") return {
			error: TOO_BIG,
			bug: false
		};
		return finish(c, base, rng, r);
	}
	return {
		error: TOO_BIG,
		bug: false
	};
}
// src/ui/custom/check-run.ts
/** The wall time a check may take: `wallMs`, plus `perSimSecondMs` for each second of circuit time it runs. */
var CHECK = {
	wallMs: 3e4,
	perSimSecondMs: 2e3
};
/** Readings taken after an `after` before the last one counts even if it has not settled. */
var MOST = 5;
/** Two readings in a row agree: the same range, within 0.01 % (an ideal meter has no noise). */
var agree = (a, b) => a.range === b.range && (a.value === null ? b.value === null : b.value !== null && Math.abs(a.value - b.value) <= 1e-4 * Math.abs(a.value));
/**
* Runs `p`'s check circuit over `t`, which the caller closes. Problems in the check's own text come back first; then
* `p` must be registered under its id (the check circuit names it there), and it throws otherwise, since that is a
* mistake in the caller, not in the part.
*/
async function runCheck(p, t, rng) {
	const check = p.check;
	if (!check) return { problem: "This part has no check circuit." };
	const read = readCircuit(check.circuit);
	if (!("circuit" in read)) return { problem: `The check circuit: ${read.problems.map(problemLine).join(" ")}` };
	const c = read.circuit;
	if (!c.parts.some((x) => x.partId === p.id)) return { problem: `The check circuit does not use ${p.id}.` };
	const meters = new Set(c.insts.flatMap((i) => i.kind === "dmm" ? [i.id] : []));
	const missing = check.expects.find((e) => !meters.has(e.dmm));
	if (missing) return { problem: `expect: ${missing.dmm} is not in the check circuit.` };
	if (check.expects.length === 0) return { results: [] };
	if (!samePart(p.id, p)) throw new Error(`runCheck: ${p.id} is not registered as this part`);
	const placed = placeCircuit(c, emptyBench(() => ({
		gain: {},
		offset: {}
	})), rng);
	if (!("bench" in placed)) return { problem: `The check circuit: ${placed.error}` };
	const session = new Session(t, rng);
	const until = Math.max(...check.expects.map((e) => e.after));
	const wallMs = CHECK.wallMs + CHECK.perSimSecondMs * until;
	return new Promise((resolve) => {
		const seen = check.expects.map(() => []);
		let prev = session.live().readings;
		let off = () => {};
		const finish = (r) => {
			clearTimeout(timer);
			off();
			resolve(r);
		};
		const timer = setTimeout(() => finish({ problem: `The check circuit did not reach ${until} s of circuit time within ${wallMs / 1e3} s.` }), wallMs);
		const settled = (s) => s.length >= MOST || s.length >= 2 && agree(s[s.length - 2], s[s.length - 1]);
		off = session.subscribe((l) => {
			if (l.error) {
				finish({ problem: `The check circuit did not run: ngspice says '${l.error.split("\n")[0].trim()}'.` });
				return;
			}
			check.expects.forEach((e, i) => {
				const d = l.readings[e.dmm];
				if (l.simTime >= e.after && d && d !== prev[e.dmm] && !settled(seen[i])) seen[i].push(d);
			});
			prev = l.readings;
			if (!seen.every(settled)) return;
			finish({ results: check.expects.map((e, i) => {
				const reading = seen[i].at(-1).value;
				return {
					expect: e,
					reading,
					pass: reading !== null && reading >= e.lo && reading <= e.hi
				};
			}) });
		});
		try {
			session.setBench({
				...placed.bench,
				ideal: true
			}, { start: true });
		} catch (err) {
			finish({ problem: `The check circuit: ${err.message}` });
		}
	});
}
// src/checker/check.ts
var USAGE = "Usage: node check.mjs [--taken <folder>] <part.txt>…  (--taken: the catalog's parts folder; its ids are taken)";
var HERE = new URL("./engine/", import.meta.url);
var load = () => loadWasmBuildNode(existsSync(new URL("ngspice.wasm", HERE)) ? HERE : void 0);
/** Checks one file, printing as it goes; true when it passed everything. */
async function checkFile(file, takenDir) {
	console.log(file);
	const say = (line) => console.log(`  ${line}`);
	let text;
	try {
		text = readFileSync(file, "utf8");
	} catch (err) {
		say(`Could not read the file: ${err.message}`);
		return false;
	}
	const read = readPartFile(text);
	if ("problems" in read) {
		for (const p of read.problems) say(`${p.line === null ? "" : `Line ${p.line}: `}${p.text}`);
		say("Not ready: the part file has problems.");
		return false;
	}
	const p = read.part;
	const taken = new Set(takenDir === void 0 ? [] : readdirSync(takenDir).filter((f) => f.endsWith(".txt") && resolve(takenDir, f) !== resolve(file)).map((f) => f.slice(0, -4)));
	let ok = true;
	const trial = loopback(load);
	const tried = await runTrial(trial, trial.ready, customDef(p, "added"), () => Date.now());
	say(tried.ok ? "The trial: it runs." : `The trial: ${tried.why}`);
	ok &&= tried.ok;
	let results = null;
	if (p.check && p.check.expects.length > 0) {
		const ran = await checked(p);
		if ("problem" in ran) {
			say(`The check circuit: ${ran.problem}`);
			ok = false;
		} else {
			results = ran.results;
			for (const r of results) say(resultLine(p.check.circuit, r));
		}
	}
	const problems = catalogProblems(p, results, taken);
	for (const x of problems) say(x);
	ok &&= problems.length === 0;
	say(ok ? `Ready for the catalog: ${p.id} (${p.name}).` : "Not ready for the catalog yet.");
	return ok;
}
/** Runs `p`'s check circuit on an engine of its own, with `p` registered under its id while it runs. */
async function checked(p) {
	try {
		registerPart(p, "added");
	} catch (err) {
		return { problem: `not run, since ${err.message}.` };
	}
	const sim = loopback(load);
	try {
		await sim.ready;
		return await runCheck(p, sim, seeded(1));
	} finally {
		await sim.close();
		unregisterPart(p.id);
	}
}
var { values, positionals } = parseArgs({
	options: { taken: { type: "string" } },
	allowPositionals: true
});
if (positionals.length === 0) {
	console.error(USAGE);
	process.exit(1);
}
var all = true;
for (const file of positionals) all = await checkFile(file, values.taken) && all;
process.exit(all ? 0 : 1);
export {};
