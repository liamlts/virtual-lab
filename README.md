# Virtual Lab

A breadboard bench in your web browser, for the PHYS 2371/2372 electronics labs. Put parts on a breadboard, wire
them to the power supply, the two multimeters, the function generator and the oscilloscope, and read the
instruments while the circuit runs. File > Examples has benches for the labs and a few demos to start from.

It all runs in your browser. The circuit simulator (ngspice) runs inside the page on your own computer, and the
site sends nothing anywhere: no account, no tracking, nothing you build leaves your computer.

## Three ways to use it

### On the web

Open https://liamlts.github.io/virtual-lab/ in Chrome, Edge, Firefox or Safari.

### Download it and run it yourself

You need Node.js 18 or later (https://nodejs.org). Nothing else to install.

1. Download this repository (Code > Download ZIP) and unzip it, or `git clone` it.
2. In a terminal, go into the folder and run `node start.mjs`.
3. Open the address it prints.

If port 8080 is taken, use another one: `node start.mjs --port 8081`. Double-clicking `index.html` does not work,
because browsers will not start the simulator from a file.

### Docker

In the folder:

```
docker build -t virtual-lab .
docker run -p 127.0.0.1:8080:8080 virtual-lab
```

Then open http://localhost:8080 in your browser.

## Problems

If something does not work, or a reading looks wrong, tell Liam. Say which browser you used,
what you did and what you saw. A saved bench (File > Save) helps.

NOTICE.md lists where the simulator and the part models come from, and the simulator's licence.
