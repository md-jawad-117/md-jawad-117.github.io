function mountHero() {
  const fig = document.querySelector(".portrait"),
    photo = fig.querySelector(".photo"),
    canvas = document.createElement("canvas"),
    deck = document.createElement("div");
  canvas.width = canvas.height = 1100;

  deck.className = "deck";
  deck.setAttribute("role", "group");
  deck.setAttribute("aria-label", "Homepage animation");
  canvas.setAttribute("aria-hidden", "true");

  const c = canvas.getContext("2d"),
    ink = "#182b24",
    pine = "#34523b",
    sage = "#a1b69f",
    cream = "#fffdf7",
    tau = Math.PI * 2;
  if (!c) return;
  fig.append(canvas, deck);
  c.scale(2.2, 2.2);
  function line(points, color, w = 1, fill) {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.lineJoin = c.lineCap = "round";
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function circle(x, y, r, f, b, w = 1) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    paint(f, b, w);
  }
  function rect(x, y, w, h, r, f, b, l = 1) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    paint(f, b, l);
  }
  function paint(f, b, w) {
    if (f) {
      c.fillStyle = f;
      c.fill();
    }
    if (b) {
      c.strokeStyle = b;
      c.lineWidth = w;
      c.stroke();
    }
  }
  const ease = (t) => ((t = Math.max(0, Math.min(1, t))), t * t * (3 - 2 * t));
  function field(bg, grid) {
    c.fillStyle = bg;
    c.fillRect(0, 0, 500, 500);
    for (let i = 0; i <= 500; i += 25) {
      line(
        [
          [0, i],
          [500, i],
        ],
        grid,
      );
      line(
        [
          [i, 0],
          [i, 500],
        ],
        grid,
      );
    }
    for (let x = 50; x <= 450; x += 100)
      for (let y = 50; y <= 450; y += 100) {
        line(
          [
            [x - 4, y],
            [x + 4, y],
          ],
          sage,
        );
        line(
          [
            [x, y - 4],
            [x, y + 4],
          ],
          sage,
        );
      }
  }
  // Project the articulated arm and shade its surfaces with a depth buffer.
  const arm = (() => {
    const N = 680,
      layer = document.createElement("canvas");
    layer.width = layer.height = N;
    const g = layer.getContext("2d"),
      im = g.createImageData(N, N),
      pix = new Uint32Array(im.data.buffer),
      depth = new Float32Array(N * N);
    const up = [0, 1, 0],
      X = [1, 0, 0],
      Z = [0, 0, 1],
      white = [228, 232, 219],
      dark = [32, 49, 45],
      metal = [124, 148, 136],
      green = [57, 98, 69],
      mint = [157, 220, 166];
    const add = (a, b, k = 1) => [
        a[0] + b[0] * k,
        a[1] + b[1] * k,
        a[2] + b[2] * k,
      ],
      sub = (a, b) => add(a, b, -1),
      dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
      unit = (a) => a.map((x) => x / Math.hypot(...a)),
      cross = ([a, b, c], [d, e, f]) => [
        b * f - c * e,
        c * d - a * f,
        a * e - b * d,
      ];
    let right, view, vertical, half;
    const sun = unit([-0.6, 1, 0.58]);
    function project(p) {
      const q = sub(p, [0, 1.12, 0.06]),
        z = dot(q, view),
        s = 148 / (1 - z / 11);
      return [340 + s * dot(q, right), 340 - s * dot(q, vertical), z];
    }
    function vert(p, n) {
      const v = project(p),
        k = Math.max(0, dot(n, half)),
        rim = Math.max(0, 1 - Math.abs(dot(n, view)));
      v.push(
        (0.61 + 0.17 * n[1] + 0.39 * Math.max(0, dot(n, sun))) *
          (0.82 + 0.18 * Math.min(1, p[1] * 3)),
        95 * k ** 32 + 28 * rim ** 4,
      );
      return v;
    }
    function tri(a, b, d, col) {
      let ax = a[0],
        ay = a[1],
        bx = b[0] - ax,
        by = b[1] - ay,
        dx = d[0] - ax,
        dy = d[1] - ay,
        det = bx * dy - by * dx;
      if (Math.abs(det) < 0.001) return;
      const x0 = Math.max(0, Math.ceil(Math.min(ax, b[0], d[0]))),
        x1 = Math.min(N - 1, Math.max(ax, b[0], d[0])),
        y0 = Math.max(0, Math.ceil(Math.min(ay, b[1], d[1]))),
        y1 = Math.min(N - 1, Math.max(ay, b[1], d[1]));
      bx /= det;
      by /= det;
      dx /= det;
      dy /= det;
      for (let y = y0; y <= y1; y++) {
        let u = (x0 - ax) * dy - (y - ay) * dx,
          v = (y - ay) * bx - (x0 - ax) * by;
        for (let x = x0; x <= x1; x++, u += dy, v -= by) {
          const w = 1 - u - v;
          if (u < -0.00001 || v < -0.00001 || w < -0.00001) continue;
          const j = y * N + x,
            z = a[2] * w + b[2] * u + d[2] * v;
          if (z <= depth[j]) continue;
          depth[j] = z;
          const m = a[3] * w + b[3] * u + d[3] * v,
            h = a[4] * w + b[4] * u + d[4] * v;
          pix[j] =
            0xff000000 |
            Math.min(255, col[0] * m + h) |
            (Math.min(255, col[1] * m + h) << 8) |
            (Math.min(255, col[2] * m + h) << 16);
        }
      }
    }
    function quad(a, b, d, e, col) {
      tri(a, b, d, col);
      tri(a, d, e, col);
    }
    function lathe(p, axis, profile, col, count = 28) {
      const U = unit(cross(axis, Math.abs(axis[1]) > 0.9 ? X : up)),
        V = cross(axis, U);
      let prev;
      for (let i = 0; i <= count; i++) {
        const ray = add(
          U.map((k) => k * Math.cos((i * tau) / count)),
          V,
          Math.sin((i * tau) / count),
        );
        const row = profile.map(([h, r, tilt]) =>
          vert(
            add(add(p, axis, h), ray, r),
            add(
              ray.map((x) => x * Math.cos(tilt)),
              axis,
              Math.sin(tilt),
            ),
          ),
        );
        if (prev)
          for (let j = 1; j < row.length; j++)
            quad(prev[j - 1], prev[j], row[j], row[j - 1], col);
        prev = row;
      }
    }
    function drum(
      p,
      axis,
      h,
      r,
      col,
      b = Math.min(0.022, h * 0.2, r * 0.2),
      n = 28,
    ) {
      const l = h / 2;
      lathe(
        p,
        axis,
        [
          [-l, 0, -1.57],
          [-l, r - b, -1.57],
          [b - l, r, 0],
          [l - b, r, 0],
          [l, r - b, 1.57],
          [l, 0, 1.57],
        ],
        col,
        n,
      );
    }
    function block(p, size, col) {
      const axes = [X, up, Z];
      for (let i = 0; i < 3; i++)
        for (let s of [-1, 1]) {
          const n = axes[i].map((v) => v * s),
            center = add(p, n, size[i] / 2),
            j = (i + 1) % 3,
            k = (i + 2) % 3;
          const corner = (a, b) =>
            vert(
              add(
                add(center, axes[j], (a * size[j]) / 2),
                axes[k],
                (b * size[k]) / 2,
              ),
              n,
            );
          quad(corner(-1, -1), corner(-1, 1), corner(1, 1), corner(1, -1), col);
        }
    }
    function link(a, b, r) {
      const delta = sub(b, a),
        L = Math.hypot(...delta),
        axis = unit(delta);
      lathe(
        a,
        axis,
        [
          [0.01, r * 0.8, -0.7],
          [0.13, r, 0],
          [0.29, r * 0.97, 0.1],
          [L - 0.26, r * 0.74, 0.08],
          [L - 0.1, r * 0.74, 0],
          [L, r * 0.65, 0.6],
        ],
        white,
      );
      drum(add(a, axis, 0.26), axis, 0.044, r * 1.005, dark, 0.005);
      drum(add(a, axis, 0.32), axis, 0.026, r * 0.981, metal, 0.003);
    }
    function joint(p, axis, r) {
      drum(p, axis, r * 2.1, r, white, 0.052);
      for (let s of [-1, 1]) {
        const cap = (k, h, w, color) =>
          drum(add(p, axis, s * r * k), axis, h * r, r * w, color);
        cap(1.04, 0.17, 0.79, dark);
        cap(1.13, 0.09, 0.61, metal);
        cap(1.18, 0.07, 0.49, dark);
        cap(1.22, 0.03, 0.26, green);
      }
    }
    return function (t) {
      const step = (a, b) => ease((t - a) / (b - a)),
        u = step(2.85, 4.68),
        lift = 0.86 * (step(1.86, 2.95) - step(4.63, 5.68)),
        gap = 0.224 + 0.115 * (1 - step(1.3, 1.86) + step(5.68, 6.2));
      const az = -0.24 + 0.43 * step(0, 7),
        el = 0.39 + 0.103 * step(1, 5);
      right = [Math.cos(az), 0, -Math.sin(az)];
      view = [
        Math.sin(az) * Math.cos(el),
        Math.sin(el),
        Math.cos(az) * Math.cos(el),
      ];
      vertical = cross(view, right);
      half = unit(add(sun, view));
      const base = [-1.08, 0, -0.57],
        A = add(base, up, 0.64),
        pick = [-0.23, 0, 1.02],
        place = [1.32, 0, -0.11],
        foot = add(pick, sub(place, pick), u);
      foot[2] += 0.29 * Math.sin(Math.PI * u);
      const B = add(
          foot,
          up,
          1.04 + lift + 0.66 * (1 - step(0.08, 1.3) + step(6.2, 7.16)),
        ),
        q = sub(B, A),
        r = Math.hypot(q[0], q[2]),
        dir = [q[0] / r, 0, q[2] / r],
        axis = cross(dir, up);
      const L = Math.hypot(...q),
        angle =
          Math.atan2(q[1], r) +
          Math.acos((L * L + 1.55 ** 2 - 1.53 ** 2) / (3.1 * L)),
        E = add(
          add(A, dir, 1.55 * Math.cos(angle)),
          up,
          1.55 * Math.sin(angle),
        );
      const grad = c.createLinearGradient(0, 0, 0, 500);
      grad.addColorStop(0, "#d5dfd2");
      grad.addColorStop(0.58, "#f8f9f1");
      grad.addColorStop(1, "#dfe7dc");
      c.fillStyle = grad;
      c.fillRect(0, 0, 500, 500);
      const screen = (p) =>
        project(p)
          .slice(0, 2)
          .map((v) => (v * 500) / N);
      for (let j = -9; j <= 9; j++) {
        const k = 0.46 * j;
        line([screen([k, 0, -5]), screen([k, 0, 5])], "#9daa9c48", 0.85);
        line([screen([-5, 0, k]), screen([5, 0, k])], "#9daa9c48", 0.85);
      }
      function shadow(p, w, h, alpha) {
        const [x, y] = screen(p);
        c.save();
        c.translate(x, y);
        c.scale(w, h);
        const f = c.createRadialGradient(0, 0, 0, 0, 0, 1);
        f.addColorStop(0, "rgba(23,45,32," + alpha + ")");
        f.addColorStop(1, "#172d2000");
        circle(0, 0, 1, f);
        c.restore();
      }
      shadow(base, 93, 37, 0.55);
      shadow(add(base, X, 0.55), 140, 52, 0.21);
      shadow(foot, 62, 29, 0.36 - lift * 0.19);
      pix.fill(0);
      depth.fill(-100);
      for (const p of [pick, place]) {
        shadow(p, 78, 35, 0.4);
        drum(add(p, up, 0.045), up, 0.09, 0.48, dark);
        drum(add(p, up, 0.096), up, 0.035, 0.453, metal);
        drum(add(p, up, 0.115), up, 0.014, 0.39, white);
        drum(add(p, up, 0.124), up, 0.008, 0.322, green);
        drum(add(p, up, 0.13), up, 0.008, 0.3, white);
      }
      drum(add(base, up, 0.05), up, 0.1, 0.46, dark);
      drum(add(base, up, 0.13), up, 0.07, 0.405, metal);
      for (let j = 0; j < 8; j++)
        drum(
          add(
            add(add(base, up, 0.17), X, 0.353 * Math.cos((j * tau) / 8)),
            Z,
            0.353 * Math.sin((j * tau) / 8),
          ),
          up,
          0.033,
          0.026,
          dark,
          0.005,
          8,
        );
      drum(add(base, up, 0.245), up, 0.16, 0.31, dark);
      drum(add(base, up, 0.282), up, 0.023, 0.314, mint);
      drum(add(base, up, 0.445), up, 0.25, 0.28, white);
      link(A, E, 0.223);
      link(E, B, 0.193);
      joint(A, axis, 0.254);
      joint(E, axis, 0.226);
      joint(B, axis, 0.166);
      const wrist = (h, l, r, col) => drum(add(B, up, -h), up, l, r, col);
      wrist(0.185, 0.16, 0.142, dark);
      wrist(0.245, 0.042, 0.151, metal);
      wrist(0.302, 0.078, 0.135, white);
      block(add(B, up, -0.401), [0.55, 0.14, 0.211], dark);
      block(add(B, up, -0.393), [0.56, 0.061, 0.217], metal);
      for (const s of [-1, 1]) {
        const f = add(B, X, s * gap);
        block(add(f, up, -0.508), [0.103, 0.13, 0.165], dark);
        block(add(f, up, -0.624), [0.054, 0.249, 0.138], metal);
        block(add(f, up, -0.689), [0.059, 0.157, 0.144], dark);
      }
      const obj = add(foot, up, 0.329 + lift);
      block(obj, [0.39, 0.39, 0.39], green);
      block(add(obj, up, 0.196), [0.344, 0.004, 0.344], [102, 149, 107]);
      g.putImageData(im, 0, 0);
      c.drawImage(layer, 0, 0, 500, 500);
    };
  })();

  // Point samples for the bottle, mug and block.
  const cloud = [];
  function ring(x, z, h, r, kind) {
    for (let i = 0, n = Math.ceil((tau * r) / 3.1); i < n; i++)
      cloud.push([
        x + r * Math.cos((i * tau) / n),
        z + r * Math.sin((i * tau) / n),
        h,
        kind,
      ]);
  }
  for (let h = 0; h <= 174; h += 3)
    ring(-64, -38, h, h > 163 ? 21 : 39 - 22 * ease((h - 103) / 36), 0);
  for (let h = 0; h < 83; h += 3) ring(57, 14, h, 39 + (4 * h) / 82, 1);
  for (let i = 0; i < 38; i++) {
    const a = (i * Math.PI) / 37;
    for (let j = 0; j < 14; j++) {
      const r = 27 + 6 * Math.sin((j * tau) / 14);
      cloud.push([
        95 + r * Math.sin(a),
        14 + 6 * Math.cos((j * tau) / 14),
        45 + r * Math.cos(a),
        1,
      ]);
    }
  }
  for (let i = 0; i <= 51; i += 3)
    for (let j = 0; j <= 51; j += 3)
      cloud.push(
        [i - 70, j + 37, 51, 2],
        [i - 70, 88, j, 2],
        [-19, 37 + i, j, 2],
        [-70, 37 + i, j, 2],
        [i - 70, 37, j, 2],
      );
  function vision(t) {
    const scan = -145 + 300 * ease(t / 3.8),
      angle = -0.47 + 1.84 * ease(t / 7.1),
      C = Math.cos(angle),
      S = Math.sin(angle),
      tilt = 0.42 + 0.23 * ease((t - 3) / 3.8);
    function project(x, z, h) {
      return [
        250 + 1.15 * (x * C - z * S),
        319 + 1.15 * ((x * S + z * C) * Math.sin(tilt) - h * Math.cos(tilt)),
      ];
    }
    c.fillStyle = ink;
    c.fillRect(0, 0, 500, 500);
    for (let i = -180; i <= 180; i += 15) {
      line([project(i, -180, 0), project(i, 180, 0)], "#344d40");
      line([project(-180, i, 0), project(180, i, 0)], "#344d40");
    }
    for (let [x, z, h, k] of cloud) {
      const [u, v] = project(x, z, h);
      c.fillStyle =
        x > scan
          ? "#98b59a38"
          : scan - x < 9
            ? cream
            : ["#bdd9b9", "#fffdf7", "#95c6a1"][k];
      const r = x > scan ? 1.1 : 2.15;
      c.fillRect(u, v, r, r);
    }
    if (t < 3.85) {
      c.globalAlpha = 1 - ease((t - 3.25) / 0.6);
      const origin = [250 + scan * 0.76, 72],
        plane = [
          project(scan, -99, 0),
          project(scan, 99, 0),
          project(scan, 99, 180),
          project(scan, -99, 180),
        ];
      line([origin, ...plane.slice(0, 2), origin], "#cbefc277", 1, "#9fc79418");
      line([...plane, plane[0]], "#dbf9cf", 1.3, "#cceeb526");
      rect(origin[0] - 20, 58, 40, 26, 5, pine, cream, 2);
      circle(...origin, 9, ink, cream, 2);
      circle(...origin, 4, sage);
      c.globalAlpha = 1;
    }
  }
  const routePath =
    "M130 345 H157 Q182 345 182 320 V276 Q182 250 210 250 H275 Q303 250 303 222 V179 Q303 150 333 150 H367";
  const p = new Path2D(routePath);
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", routePath);
  const L = el.getTotalLength();
  function route(t) {
    field("#eef0e7", "#dee5d9");
    for (const [x, y, w, h] of [
      [93, 142, 67, 150],
      [204, 91, 66, 106],
      [200, 302, 108, 94],
      [335, 210, 66, 116],
    ]) {
      rect(x + 3, y + 5, w, h, 7, "#cad5c5");
      rect(x, y, w, h, 7, sage, pine, 1.6);
      rect(x + 5, y + 5, w - 10, h - 10, 4, "#c1d0bb");
    }
    const d = L * ease((t - 1.55) / 5.6),
      at = (s) => el.getPointAtLength(s),
      a = at(d),
      b = at(d + 2),
      v = at(d - 2);
    circle(130, 345, 9, cream, pine, 2);
    circle(367, 150, 18 + 6 * Math.sin(t * 4), null, sage, 2);
    circle(367, 150, 11, pine);
    circle(367, 150, 5, cream);
    c.save();
    c.strokeStyle = "#79977a";
    c.lineWidth = 4;
    c.setLineDash([L * ease(t / 1.55), L + 1]);
    c.stroke(p);
    c.strokeStyle = ink;
    c.setLineDash([d, L + 1]);
    c.stroke(p);
    c.restore();
    c.save();
    c.translate(a.x, a.y);
    c.rotate(Math.atan2(b.y - v.y, b.x - v.x));
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 68, -0.47, 0.47);
    c.closePath();
    paint("#53795728", "#759679", 1);
    rect(-10, -19, 20, 38, 4, ink);
    rect(-17, -15, 34, 30, 8, cream, ink, 2);
    circle(-4, 0, 8, pine);
    circle(-4, 0, 4, sage);
    line(
      [
        [7, -5],
        [11, 0],
        [7, 5],
      ],
      pine,
      2,
    );
    c.restore();
  }
  const names = [
      "Portrait",
      "Pick and place",
      "3D reconstruction",
      "Route planning",
    ],
    starts = [0, 3.8, 11.8, 20.1],
    draw = [null, arm, vision, route],
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let time = 0,
    last = 0,
    paused = false;
  const buttons = ["Pause", ...names].map((name, i) => {
    let b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    deck.append(b);
    b.type = "button";
    b.onclick = () => {
      if (i) time = starts[i - 1];
      else paused = !paused;
      last = 0;
      render();
      sync();
    };
    return b;
  });
  const buffer = document.createElement("canvas");
  buffer.width = buffer.height = 1100;
  function render() {
    const i = starts.filter((s) => time >= s).length - 1,
      t = time - starts[i],
      end = starts[i + 1] || 28.8;
    const m = ease((time - end + 0.8) / 0.8);
    const fade = i === 0 ? 0 : i === 3 ? 1 - m : 1;
    photo.style.opacity = i === 0 ? 1 - m : i === 3 ? m : 0;
    canvas.style.opacity = i === 0 ? m : fade;
    if (i) draw[i](t);
    if (m && i < 3) {
      if (i) buffer.getContext("2d").drawImage(canvas, 0, 0);
      draw[i + 1](0);
      if (i) {
        c.save();
        c.globalAlpha = 1 - m;
        c.drawImage(buffer, 0, 0, 500, 500);
        c.restore();
      }
    }

    buttons.slice(1).forEach((b, k) => b.setAttribute("aria-current", i === k));
  }

  // Sleep between frames when paused, hidden, off screen or in reduced-motion mode.
  let visible = false,
    frame = 0;
  function loop(now) {
    if (!last || now - last >= 1000 / 32) {
      if (last) time = (time + Math.min(0.1, (now - last) / 1000)) % 28.8;
      last = now;
      render();
    }
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const b = buttons[0];
    b.textContent = paused ? "▶" : "Ⅱ";
    b.title = paused ? "Play" : "Pause";
    b.setAttribute("aria-label", b.title + " homepage animation");
    const playing = visible && !paused && !reduce.matches && !document.hidden;
    fig
      .querySelectorAll("path")
      .forEach(
        (p) => (p.style.animationPlayState = playing ? "running" : "paused"),
      );
    if (playing) frame = requestAnimationFrame(loop);
  }
  document.addEventListener("portfolio-motion", (event) => {
    if (!reduce.matches) {
      paused = event.detail;
      sync();
    }
  });
  document.addEventListener("visibilitychange", sync);
  reduce.onchange = () => {
    time = 0;
    render();
    sync();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(fig);
  render();
  sync();
}
mountHero();
