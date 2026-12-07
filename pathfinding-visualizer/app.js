(() => {
  const COLS = 40;
  const ROWS = 20;
  const CELL = 24;

  const COLORS = {
    empty: "#0b1220",
    grid: "#16213a",
    wall: "#334155",
    visited: "#6366f1",
    path: "#facc15",
    start: "#22c55e",
    end: "#ef4444",
  };

  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");
  const statsEl = document.getElementById("stats");
  const controls = document.querySelectorAll(".controls button, .controls select");

  canvas.width = COLS * CELL;
  canvas.height = ROWS * CELL;

  // cell state: 0 empty, 1 wall, 2 visited, 3 path
  let grid;
  let start = { r: 10, c: 6 };
  let end = { r: 10, c: 33 };
  let running = false;
  let drag = null; // "start" | "end" | "draw" | "erase"

  const idx = (r, c) => r * COLS + c;
  const same = (a, b) => a.r === b.r && a.c === b.c;
  const inBounds = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS;

  function resetGrid() {
    grid = new Uint8Array(ROWS * COLS);
  }

  function clearSearch() {
    for (let i = 0; i < grid.length; i++) if (grid[i] >= 2) grid[i] = 0;
  }

  function draw() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const v = grid[idx(r, c)];
        ctx.fillStyle = v === 1 ? COLORS.wall : v === 2 ? COLORS.visited : v === 3 ? COLORS.path : COLORS.empty;
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
        ctx.strokeStyle = COLORS.grid;
        ctx.strokeRect(c * CELL + 0.5, r * CELL + 0.5, CELL - 1, CELL - 1);
      }
    }
    drawMarker(start, COLORS.start);
    drawMarker(end, COLORS.end);
  }

  function drawMarker(p, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.c * CELL + CELL / 2, p.r * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2);
    ctx.fill();
  }

  function cellFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    return { r: Math.floor(y / CELL), c: Math.floor(x / CELL) };
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (running) return;
    const p = cellFromEvent(e);
    if (!inBounds(p.r, p.c)) return;
    canvas.setPointerCapture(e.pointerId);
    if (same(p, start)) drag = "start";
    else if (same(p, end)) drag = "end";
    else {
      clearSearch();
      drag = grid[idx(p.r, p.c)] === 1 ? "erase" : "draw";
      paint(p);
    }
    draw();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!drag || running) return;
    const p = cellFromEvent(e);
    if (!inBounds(p.r, p.c)) return;
    if (drag === "start" && !same(p, end)) {
      start = p;
      grid[idx(p.r, p.c)] = 0;
    } else if (drag === "end" && !same(p, start)) {
      end = p;
      grid[idx(p.r, p.c)] = 0;
    } else if (drag === "draw" || drag === "erase") {
      paint(p);
    }
    draw();
  });

  const stopDrag = () => { drag = null; };
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  function paint(p) {
    if (same(p, start) || same(p, end)) return;
    grid[idx(p.r, p.c)] = drag === "erase" ? 0 : 1;
  }

  // ---------- algorithms ----------
  // Each returns { visited: [cell index...], path: [cell index...] } in order.

  const DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1]];

  function neighbors(i) {
    const r = Math.floor(i / COLS);
    const c = i % COLS;
    const out = [];
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (inBounds(nr, nc) && grid[idx(nr, nc)] !== 1) out.push(idx(nr, nc));
    }
    return out;
  }

  function buildPath(prev, s, t) {
    if (prev[t] === -1 && t !== s) return [];
    const path = [];
    for (let at = t; at !== -1; at = prev[at]) path.push(at);
    return path.reverse();
  }

  function bfs(s, t) {
    const prev = new Int32Array(ROWS * COLS).fill(-1);
    const seen = new Uint8Array(ROWS * COLS);
    const queue = [s];
    let head = 0;
    const visited = [];
    seen[s] = 1;
    while (head < queue.length) {
      const cur = queue[head++];
      visited.push(cur);
      if (cur === t) break;
      for (const n of neighbors(cur)) {
        if (!seen[n]) {
          seen[n] = 1;
          prev[n] = cur;
          queue.push(n);
        }
      }
    }
    return { visited, path: buildPath(prev, s, t) };
  }

  function dfs(s, t) {
    const prev = new Int32Array(ROWS * COLS).fill(-1);
    const seen = new Uint8Array(ROWS * COLS);
    const stack = [s];
    const visited = [];
    while (stack.length) {
      const cur = stack.pop();
      if (seen[cur]) continue;
      seen[cur] = 1;
      visited.push(cur);
      if (cur === t) break;
      for (const n of neighbors(cur)) {
        if (!seen[n]) {
          if (prev[n] === -1) prev[n] = cur;
          stack.push(n);
        }
      }
    }
    return { visited, path: buildPath(prev, s, t) };
  }

  // Minimal binary min-heap keyed on priority.
  class Heap {
    constructor() { this.a = []; }
    get size() { return this.a.length; }
    push(item, pri) {
      const a = this.a;
      a.push([pri, item]);
      let i = a.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (a[p][0] <= a[i][0]) break;
        [a[p], a[i]] = [a[i], a[p]];
        i = p;
      }
    }
    pop() {
      const a = this.a;
      const top = a[0];
      const last = a.pop();
      if (a.length) {
        a[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1;
          const r = l + 1;
          let m = i;
          if (l < a.length && a[l][0] < a[m][0]) m = l;
          if (r < a.length && a[r][0] < a[m][0]) m = r;
          if (m === i) break;
          [a[m], a[i]] = [a[i], a[m]];
          i = m;
        }
      }
      return top[1];
    }
  }

  function weighted(s, t, useHeuristic) {
    const prev = new Int32Array(ROWS * COLS).fill(-1);
    const dist = new Float64Array(ROWS * COLS).fill(Infinity);
    const done = new Uint8Array(ROWS * COLS);
    const tr = Math.floor(t / COLS);
    const tc = t % COLS;
    const h = (i) => (useHeuristic ? Math.abs(Math.floor(i / COLS) - tr) + Math.abs((i % COLS) - tc) : 0);
    const heap = new Heap();
    const visited = [];
    dist[s] = 0;
    heap.push(s, h(s));
    while (heap.size) {
      const cur = heap.pop();
      if (done[cur]) continue;
      done[cur] = 1;
      visited.push(cur);
      if (cur === t) break;
      for (const n of neighbors(cur)) {
        const nd = dist[cur] + 1;
        if (nd < dist[n]) {
          dist[n] = nd;
          prev[n] = cur;
          heap.push(n, nd + h(n));
        }
      }
    }
    return { visited, path: buildPath(prev, s, t) };
  }

  const ALGOS = {
    bfs,
    dfs,
    dijkstra: (s, t) => weighted(s, t, false),
    astar: (s, t) => weighted(s, t, true),
  };

  // ---------- run / animate ----------
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  function setBusy(busy) {
    running = busy;
    controls.forEach((el) => {
      if (el.id !== "speed") el.disabled = busy;
    });
  }

  async function run() {
    clearSearch();
    draw();
    const name = document.getElementById("algo").value;
    const s = idx(start.r, start.c);
    const t = idx(end.r, end.c);

    const t0 = performance.now();
    const { visited, path } = ALGOS[name](s, t);
    const ms = performance.now() - t0;

    setBusy(true);
    statsEl.textContent = "Searching...";

    const speedEl = document.getElementById("speed");
    for (let i = 0; i < visited.length; i++) {
      if (visited[i] !== s && visited[i] !== t) grid[visited[i]] = 2;
      // batch several cells per frame at high speed
      const perFrame = Math.max(1, Math.floor((+speedEl.value - 50) / 10));
      if (i % perFrame === 0) {
        draw();
        await sleep(Math.max(0, 40 - +speedEl.value * 0.4));
      }
    }
    draw();

    for (const i of path) {
      if (i !== s && i !== t) grid[i] = 3;
      draw();
      await sleep(25);
    }
    draw();

    setBusy(false);
    statsEl.textContent = path.length
      ? `${document.getElementById("algo").selectedOptions[0].text}: visited ${visited.length} cells, path length ${path.length - 1}, computed in ${ms.toFixed(2)} ms.`
      : `${document.getElementById("algo").selectedOptions[0].text}: no path found (visited ${visited.length} cells).`;
  }

  function randomMaze() {
    resetGrid();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (Math.random() < 0.28 && !same({ r, c }, start) && !same({ r, c }, end)) grid[idx(r, c)] = 1;
      }
    }
    draw();
    statsEl.textContent = "Random maze generated.";
  }

  document.getElementById("run").addEventListener("click", run);
  document.getElementById("maze").addEventListener("click", randomMaze);
  document.getElementById("clearPath").addEventListener("click", () => {
    clearSearch();
    draw();
    statsEl.textContent = "Path cleared.";
  });
  document.getElementById("clearAll").addEventListener("click", () => {
    resetGrid();
    draw();
    statsEl.textContent = "Board cleared.";
  });

  resetGrid();
  draw();
})();
