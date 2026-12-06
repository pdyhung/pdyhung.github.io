/* ch02_bao_toan_nl.js — Bảo toàn năng lượng điện: (1) hạt q bắn tới điện tích cố định Q (đồ thị năng lượng theo r, điểm gần nhất);
   (2) tăng tốc hạt qua hiệu điện thế. U = k·Q·q/r, K + U = const; ½mv² = |q|ΔV. Đơn vị: μC, cm, g, m/s, mJ. */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sci(x, d) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; }
    return f(m, d == null ? 2 : d) + '·10' + String(e).split('').map(function (c) { return SUP[c] || c; }).join('');
  }
  function showCtl(node, on) { node.style.display = on ? '' : 'none'; }

  var KC = 8.99e9, QE = 1.60e-19;
  var PART = { e: { n: 'electron', q: QE, m: 9.11e-31 }, p: { n: 'proton', q: QE, m: 1.67e-27 }, a: { n: 'hạt α', q: 2 * QE, m: 6.64e-27 } };
  GeoWidget.register('ch02_bao_toan_nl', function (ui, el) {
    var st = { mode: 'pt', Q: 4, q: 1, m: 2, r0: 20, v0: 15, r: 0.2, v: -15, playing: false, last: 0, done: false, part: 'e', dV: 1000, p: 1, gp: false };
    var D = { Q: 4, q: 1, m: 2, r0: 20, v0: 15 }, cur = {}, first = true, sets = { pt: [], gun: [] }, sld = {};
    function Uf(r) { return KC * st.Q * 1e-6 * st.q * 1e-6 / r * 1000; }             // mJ, r (m)
    function Etot() { return Uf(st.r0 / 100) + 0.5 * st.m * 1e-3 * st.v0 * st.v0 * 1000; }   // mJ
    function rmin() { var E = Etot(), kqq = KC * st.Q * 1e-6 * st.q * 1e-6 * 1000; return (st.Q * st.q > 0 && E > 0) ? kqq / E : 0; }   // m
    function reset() { st.r = st.r0 / 100; st.v = -st.v0; st.playing = false; st.done = false; st.last = 0; }
    function step(dt) {
      var m = st.m * 1e-3, kqq = KC * st.Q * 1e-6 * st.q * 1e-6, n = 400, h = dt / n;
      for (var i = 0; i < n; i++) {
        var a = kqq / (st.r * st.r) / m; st.v += a * h / 2; st.r += st.v * h; a = kqq / (st.r * st.r) / m; st.v += a * h / 2;
        if (st.r <= 0.004) { st.r = 0.004; st.v = 0; st.done = true; break; }
        if (st.r >= 0.5) { st.done = true; break; }
      }
    }
    function mkS(set, o) { var s = ui.slider(o); sets[set].push(s.input.parentNode); sld[o.key] = s; return s; }
    function S(set, key, label, min, max, stp, dec, unit) { return mkS(set, { key: key, label: label, min: min, max: max, step: stp, value: st[key], decimals: dec, unit: unit, scale: key === 'p' ? 100 : 1, onInput: function (v) { st[key] = v; if (key === 'p') st.playing = false; if (set === 'pt' && key !== 'dV') reset(); refresh(); } }); }
    ui.select({ label: 'Tình huống', value: 'pt', options: [['pt', 'Hạt bắn tới điện tích cố định'], ['gun', 'Tăng tốc qua hiệu điện thế (súng electron)']], onChange: function (v) { st.mode = v; st.playing = false; modeUI(); refresh(); } });
    S('pt', 'Q', 'Điện tích cố định Q', -10, 10, 0.5, 1, 'μC'); S('pt', 'q', 'Điện tích hạt q', -10, 10, 0.5, 1, 'μC'); S('pt', 'm', 'Khối lượng hạt m', 0.5, 10, 0.5, 1, 'g');
    S('pt', 'r0', 'Khoảng cách ban đầu r₀', 5, 40, 1, 0, 'cm'); S('pt', 'v0', 'Tốc độ ban đầu v₀ (hướng về Q)', 0, 40, 1, 0, 'm/s');
    var ps = ui.select({ label: 'Hạt được tăng tốc', value: 'e', options: [['e', 'electron'], ['p', 'proton'], ['a', 'hạt α (2e)']], onChange: function (v) { st.part = v; refresh(); } }); sets.gun.push(ps.parentNode);
    S('gun', 'dV', 'Hiệu điện thế tăng tốc ΔV', 100, 10000, 100, 0, 'V'); S('gun', 'p', 'Vị trí hạt giữa hai bản', 0, 1, 0.01, 0, '%');
    var row = ui.row();
    ui.button(row, '▶ Phóng', function () { if (st.mode === 'pt') { reset(); st.playing = true; } else { st.p = 0; sld.p.set(0); st.playing = true; st.last = 0; } });
    ui.button(row, '↺ Đặt lại', function () { if (st.mode === 'pt') { Object.keys(D).forEach(function (k) { st[k] = D[k]; sld[k].set(D[k]); }); reset(); } else { st.p = 1; sld.p.set(1); st.playing = false; } refresh(); }, 'btn secondary');
    var out = ui.readout([['k1', ''], ['k2', ''], ['k3', ''], ['k4', ''], ['k5', ''], ['k6', ''], ['k7', '']]);
    var dts = ui.side.querySelectorAll('dl.readout dt');
    var LAB = { pt: ['Khoảng cách r', 'Thế năng U', 'Động năng K', 'Tốc độ v', 'Cơ năng K + U (không đổi)', 'Khoảng cách gần nhất r_min', 'Tốc độ khi ra xa vô cực v∞'],
                gun: ['Hạt', 'Động năng tại vị trí hạt K', 'Tốc độ v', 'Công của điện trường |q|·ΔV', 'Động năng theo eV', 'Điện thế đã "tụt" từ bản đầu', 'Tỉ số v/c'] };
    function modeUI() {
      Object.keys(sets).forEach(function (k) { sets[k].forEach(function (n) { showCtl(n, st.mode === k); }); });
      LAB[st.mode].forEach(function (t, i) { dts[i].textContent = t; });
      if (B && B.board) fitView();
    }
    var B = GeoWidget.board2d(ui, { bbox: [-5, 500, 50, -150], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị năng lượng của hạt mang điện theo khoảng cách hoặc hạt tăng tốc giữa hai bản', hint: 'Bấm ▶ Phóng để xem hạt chuyển động' });
    function fitView() {
      var b = B.board;
      if (st.mode === 'pt') {
        var E = Etot(), U0 = Uf(st.r0 / 100), top = Math.max(1.3 * Math.max(E, U0, 0), 60), bot = st.Q * st.q < 0 ? -1.6 * Math.max(Math.abs(U0), Math.abs(E), 50) : -0.22 * top;
        if (E < 0 && st.Q * st.q < 0) top = Math.max(top, 60);
        b.setBoundingBox([-4, top, 46, bot], false);
      } else { var A = b.canvasWidth / b.canvasHeight, h = 5, w = h * A; b.setBoundingBox([5 - w / 2, h, 5 + w / 2, -h], false); }
      b.update();
    }
    function refresh() {
      if (st.mode === 'pt') {
        var r = st.r, U = Uf(r), K = 0.5 * st.m * 1e-3 * st.v * st.v * 1000, E = Etot(), rm = rmin();
        var vinf = E > 0 ? Math.sqrt(2 * E / 1000 / (st.m * 1e-3)) : NaN;
        out('k1', f(r * 100) + ' cm'); out('k2', f(U) + ' mJ'); out('k3', f(K) + ' mJ'); out('k4', f(Math.abs(st.v)) + ' m/s' + (st.v < 0 ? ' (đang tiến lại)' : st.v > 0 ? ' (đang ra xa)' : ''));
        out('k5', f(E) + ' mJ'); out('k6', st.Q * st.q > 0 ? f(rm * 100) + ' cm' : 'không có (hai điện tích hút nhau)'); out('k7', E > 0 ? f(vinf) + ' m/s' : 'bị giữ lại (E < 0)');
        cur = { r: r, U: U, K: K, E: E, rm: rm, vinf: vinf, v: st.v };
      } else {
        var pt = PART[st.part], W = pt.q * st.dV, v = Math.sqrt(2 * W * st.p / pt.m), Kp = W * st.p;
        out('k1', pt.n + ' (q = ' + (pt.q / QE) + 'e, m = ' + sci(pt.m, 2) + ' kg)'); out('k2', sci(Kp, 3) + ' J'); out('k3', sci(v, 3) + ' m/s'); out('k4', sci(W, 3) + ' J');
        out('k5', f(Kp / QE, 0) + ' eV'); out('k6', f(st.dV * st.p, 0) + ' V'); out('k7', sci(v / 3e8, 2));
        cur = { W: W, v: v, K: Kp, vmax: Math.sqrt(2 * W / pt.m), eV: Kp / QE };
      }
      if (B && B.board) { fitView(); }
    }
    function draw(board, C) {
      var isP = function () { return st.mode === 'pt'; }, isG = function () { return st.mode === 'gun'; };
      board.create('curve', [function (x) { return x; }, function (x) { return Uf(x / 100); }, 1.2, 46], { strokeColor: C.blue, strokeWidth: 3, highlight: false, visible: isP });
      board.create('line', [[0, function () { return Etot(); }], [1, function () { return Etot(); }]], { strokeColor: C.purple, strokeWidth: 2, dash: 2, fixed: true, highlight: false, visible: isP });
      board.create('segment', [[function () { return st.r * 100; }, 0], [function () { return st.r * 100; }, function () { return cur.U || 0; }]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false, visible: isP });
      board.create('segment', [[function () { return st.r * 100; }, function () { return cur.U || 0; }], [function () { return st.r * 100; }, function () { return Etot(); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return isP() && cur.E !== undefined; } });
      board.create('point', [function () { return st.r * 100; }, 0], { name: 'hạt', size: 7, color: C.orange, fillColor: C.orange, strokeColor: C.orange, fixed: true, label: { offset: [4, 12], fontSize: 13 }, visible: isP });
      board.create('point', [0, 0], { name: 'Q', size: 7, color: C.red, fillColor: C.red, strokeColor: C.red, fixed: true, label: { offset: [6, 12], fontSize: 13 }, visible: isP });
      board.create('point', [function () { return rmin() * 100; }, function () { return Etot(); }], { name: 'điểm gần nhất', size: 4, color: C.red, fillColor: C.red, strokeColor: C.red, fixed: true, label: { offset: [4, 12], fontSize: 12 }, visible: function () { return isP() && st.Q * st.q > 0 && Etot() > 0; } });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.55; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.07; }, 'xanh dương: U · xanh lá: K · tím nét đứt: K + U'], { color: C.muted, fontSize: 12, fixed: true, visible: isP });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.8; }, function () { var b = board.getBoundingBox(); return b[3] + (b[1] - b[3]) * 0.04; }, 'r (cm)  ·  năng lượng (mJ)'], { color: C.muted, fontSize: 12, fixed: true, visible: isP });
      // súng electron
      board.create('segment', [[0, -3], [0, 3]], { strokeColor: C.red, strokeWidth: 7, fixed: true, highlight: false, visible: isG });
      board.create('segment', [[10, -3], [10, 3]], { strokeColor: C.blue, strokeWidth: 7, fixed: true, highlight: false, visible: isG });
      board.create('text', [-0.9, 3.4, '(+ nếu hạt dương)'], { color: C.red, fontSize: 12, fixed: true, visible: isG });
      board.create('text', [6.8, 3.4, 'bản đối diện'], { color: C.blue, fontSize: 12, fixed: true, visible: isG });
      board.create('segment', [[0, 0], [function () { return 10 * st.p; }, 0]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false, visible: isG });
      board.create('point', [function () { return 10 * st.p; }, 0], { name: '', size: 8, color: C.orange, fillColor: C.orange, strokeColor: C.orange, fixed: true, visible: isG });
      board.create('segment', [[0, -4], [function () { return Math.max(0.01, 10 * st.p); }, -4]], { strokeColor: C.green, strokeWidth: 8, fixed: true, highlight: false, visible: isG });
      board.create('text', [0.2, -4.6, 'thanh xanh: động năng thu được (∝ quãng đường đi trong điện trường)'], { color: C.green, fontSize: 12, fixed: true, visible: isG });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dtr = Math.min((now - st.last) / 1000, 0.05); st.last = now;
        if (st.mode === 'pt') {
          var E = Math.max(Math.abs(Etot()) / 1000, 1e-6), vch = Math.sqrt(2 * E / (st.m * 1e-3)), tau = (st.r0 / 100) / vch;
          step(dtr * tau / 2.5); if (st.done) st.playing = false;
        } else { st.p = Math.min(1, st.p + dtr / 3); sld.p.set(st.p); if (st.p >= 1) st.playing = false; }
        refresh();
      });
    }
    reset(); modeUI(); refresh();
    el.__debug = function () { return { st: st, cur: cur }; };
  });
})();
