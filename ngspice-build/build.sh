#!/usr/bin/env bash
# Build ngspice 47 for WebAssembly with Emscripten. See wasm/README.md.
#
# Writes wasm/out/ngspice.mjs (ES module factory), wasm/out/ngspice.wasm and the two XSPICE code models
# wasm/out/spice2poly.cm and wasm/out/digital.cm (side modules, loaded at run time with `codemodel`), then copies them
# into src/engine/wasm/build/, where the app loads them from (in git), with BUILD.txt saying what made them.
#
# Run from anywhere:  wasm/build.sh > wasm/out/build.log 2>&1
# Safe to run again: it unpacks and configures only once, then lets make rebuild what changed and relinks.
set -euo pipefail

VERSION=47
SHA256=894e649651f1838a14095e5a5439e7d3aa63e87ede14d283173fda4fcdef675f
URL="https://sourceforge.net/projects/ngspice/files/ng-spice-rework/$VERSION/ngspice-$VERSION.tar.gz/download"
JOBS="${JOBS:-4}"

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARBALL="$HERE/src/ngspice-$VERSION.tar.gz"
SRC="$HERE/src/ngspice-$VERSION"
BUILD="$SRC/release-wasm"
OUT="$HERE/out"

# The code models the virtual lab uses: spice2poly (POLY sources in the uA741 macromodel) and digital (logic chips).
CODE_MODELS=(spice2poly digital)

# Functions the main module exports to JavaScript.
EXPORTS=(_ngSpice_Init _ngSpice_Circ _ngSpice_Command _ngGet_Vec_Info _ngSpice_CurPlot _ngSpice_AllVecs _malloc _free)
RUNTIME=(cwrap addFunction UTF8ToString stringToNewUTF8 HEAPF64 HEAPU8 FS)

step() { printf '\n== %s  (%s)\n' "$1" "$(date '+%H:%M:%S')"; }

# --- Emscripten -------------------------------------------------------------------------------------------
if ! command -v emcc >/dev/null; then
  # shellcheck disable=SC1091
  source "${EMSDK:-$HOME/emsdk}/emsdk_env.sh" >/dev/null 2>&1
fi
step "emcc"
emcc --version | head -1

# --- Source -----------------------------------------------------------------------------------------------
mkdir -p "$HERE/src" "$OUT"
if [ ! -f "$SRC/configure" ]; then
  if [ ! -f "$TARBALL" ]; then
    step "download ngspice-$VERSION.tar.gz"
    curl -fsSL -o "$TARBALL" "$URL"
  fi
  step "check and unpack ngspice-$VERSION.tar.gz"
  echo "$SHA256  $TARBALL" | shasum -a 256 -c -
  tar -xzf "$TARBALL" -C "$HERE/src"
fi

# --- Configure --------------------------------------------------------------------------------------------
# --host/--build make configure cross-compile: it then builds XSPICE's cmpp preprocessor with the host compiler
# (src/xspice/cmpp/build/cmpp) and uses that one to generate the code-model sources.
# -fPIC: every object goes into a main module that loads side modules, so all of it must be position independent.
CONFIG_ARGS=(
  --host=wasm32-unknown-emscripten --build="$("$SRC/config.guess")"
  --with-ngshared --enable-xspice --disable-debug --without-x --disable-openmp --disable-osdi
  CFLAGS="-O2 -fPIC" CXXFLAGS="-O2 -fPIC"
)
mkdir -p "$BUILD"
if [ ! -f "$BUILD/config.status" ] || [ "$(cat "$BUILD/.config-args" 2>/dev/null)" != "${CONFIG_ARGS[*]}" ]; then
  step "configure"
  (cd "$BUILD" && emconfigure ../configure "${CONFIG_ARGS[@]}")
  echo "${CONFIG_ARGS[*]}" > "$BUILD/.config-args"
fi

# --- Library ----------------------------------------------------------------------------------------------
# libtool cannot make shared libraries for Emscripten, so the -shared that --with-ngshared puts on every compile
# (STATIC) and on the library is dropped: libtool then makes a static libngspice.a, which the link step below turns
# into the module. pkglib_LTLIBRARIES= skips the Icarus Verilog shims (two more shared libraries, not used here).
# CMDIRS= keeps the recursive make from building code models here; they need their own flags.
step "make (library)"
(cd "$BUILD" && emmake make -j"$JOBS" CMDIRS= STATIC= libngspice_la_CFLAGS= libngspice_la_LDFLAGS= pkglib_LTLIBRARIES=)

# --- Code models (side modules) ---------------------------------------------------------------------------
# The icm makefile runs ../cmpp/cmpp, which here is the WebAssembly build; point it at the host build instead.
# Each .cm is linked as an Emscripten side module, which ngspice's `codemodel` command loads with dlopen.
step "make (code models: ${CODE_MODELS[*]})"
CMPP="$BUILD/src/xspice/cmpp/build/cmpp"
(cd "$BUILD/src/xspice/icm" && emmake make cmpp="$CMPP" CMDIRS="${CODE_MODELS[*]}" LDFLAGS="-sSIDE_MODULE=1 -O2")

# --- Link -------------------------------------------------------------------------------------------------
# MAIN_MODULE=2 keeps only what is exported, so the main module also exports every symbol the code models import.
step "link"
# The imports are read from each .cm's import section (env.* functions and GOT.mem.* data); the linker's own
# imports (memory, table, stack pointer, memory and table base) are left out.
CM_IMPORTS=()
for cm in "${CODE_MODELS[@]}"; do
  imports="$("${EMSDK_NODE:-node}" -e '
    const m = new WebAssembly.Module(require("fs").readFileSync(process.argv[1]));
    const skip = new Set(["memory", "__indirect_function_table", "__stack_pointer", "__memory_base", "__table_base"]);
    for (const i of WebAssembly.Module.imports(m)) if (!skip.has(i.name)) console.log(i.name);
  ' "$BUILD/src/xspice/icm/$cm/$cm.cm")"
  for sym in $imports; do CM_IMPORTS+=("_$sym"); done
done
ALL_EXPORTS="$(printf '%s\n' "${EXPORTS[@]}" "${CM_IMPORTS[@]}" | sort -u | paste -sd, -)"
echo "exports: $ALL_EXPORTS"
LINK_FLAGS=(
  -O2
  -sMODULARIZE -sEXPORT_ES6 -sEXPORT_NAME=createNgspice
  -sALLOW_MEMORY_GROWTH -sALLOW_TABLE_GROWTH
  -sENVIRONMENT=web,worker,node
  -sEXIT_RUNTIME=0
  -sMAIN_MODULE=2
  -sSTACK_SIZE=4MB
  "-sEXPORTED_FUNCTIONS=$ALL_EXPORTS"
  "-sEXPORTED_RUNTIME_METHODS=$(IFS=,; echo "${RUNTIME[*]}")"
)
# strtod-errno.c makes strtod leave errno alone when nothing converts, as macOS libc does (musl sets EINVAL).
emcc -O2 -fPIC -c "$HERE/strtod-errno.c" -o "$BUILD/strtod-errno.o"
# em++, not emcc: the HICUM2 device model is C++ and needs libc++ (the native library links -lstdc++ for it).
em++ "${LINK_FLAGS[@]}" -Wl,--wrap=strtod "$BUILD/strtod-errno.o" "$BUILD/src/.libs/libngspice.a" -lm -o "$OUT/ngspice.mjs"
for cm in "${CODE_MODELS[@]}"; do cp "$BUILD/src/xspice/icm/$cm/$cm.cm" "$OUT/$cm.cm"; done

# --- Copy into the app ------------------------------------------------------------------------------------
step "copy to src/engine/wasm/build"
DEST="$HERE/../src/engine/wasm/build"
mkdir -p "$DEST"
cp "$OUT/ngspice.mjs" "$OUT/ngspice.wasm" "$DEST/"
for cm in "${CODE_MODELS[@]}"; do cp "$OUT/$cm.cm" "$DEST/"; done
chmod 644 "$DEST"/*
{
  echo "ngspice $VERSION, ngspice-$VERSION.tar.gz SHA-256 $SHA256"
  emcc --version | head -1
  echo "wasm/build.sh git hash-object $(git -C "$HERE" hash-object "$HERE/build.sh")"
  echo "wasm/strtod-errno.c git hash-object $(git -C "$HERE" hash-object "$HERE/strtod-errno.c")"
} > "$DEST/BUILD.txt"

step "done"
ls -l "$OUT" "$DEST"
