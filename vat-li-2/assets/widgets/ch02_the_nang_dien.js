/* ch02_the_nang_dien.js — Thế năng điện: (1) U(r) của hai điện tích điểm; (2) điện trường đều U = −qEx; (3) hệ ba điện tích thẳng hàng.
   Đơn vị: q (μC), r (m), E (kN/C), U (mJ); U = k·q1·q2/r với k = 8,99 mJ·m/μC². */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  function showCtl(node, on) { node.style.display = on ? '' : 'none'; }
  var KU = 8.99;
  GeoWidget.register('ch02_the_nang_dien', function (ui, el) {
    var st = { mode: 'pt', q1: 4, q2: -2, ra: 2, rb: 0.5, q: 2, E: 5, xa: 0, xb: 1.5, a1: 3, a2: -2, a3: 4, d12: 1, d23: 1.5 };
    var D = JSON.parse(JSON.stringify(st)), cur = {}, first = true, sets = { pt: [], uni: [], three: [] }, sld = {};
    function Up(r) { return KU * st.q1 * st.q2 / r; }
    function Uu(x) { return -st.q * st.E * x; }
    function calc() {
      if (st.mode === 'pt') { var ua = Up(st.ra), ub = Up(st.rb); return { ua: ua, ub: ub, dU: ub - ua, W: ua - ub }; }
      if (st.mode === 'uni') { var a = Uu(st.xa), b = Uu(st.xb); return { ua: a, ub: b, dU: b - a, W: a - b, dV: -st.E * (st.xb - st.xa) }; }
      var u12 = KU * st.a1 * st.a2 / st.d12, u13 = KU * st.a1 * st.a3 / (st.d12 + st.d23), u23 = KU * st.a2 * st.a3 / st.d23;
      return { u12: u12, u13: u13, u23: u23, U: u12 + u13 + u23 };
    }
    function mk(setName, o) { var s = ui.slider(o); sets[setName].push(s.input.parentNode); sld[o.key] = s; return s; }
    ui.select({ label: 'Tình huống', value: 'pt', options: [['pt', 'Hai điện tích điểm: đồ thị U(r)'], ['uni', 'Điện tích trong điện trường đều'], ['three', 'Hệ ba điện tích thẳng hàng']], onChange: function (v) { st.mode = v; modeUI(); refresh(); } });
    function S(setName, key, label, min, max, step, dec, unit) { return mk(setName, { key: key, label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { st[key] = v; refresh(); } }); }
    S('pt', 'q1', 'Điện tích cố định q₁', -10, 10, 0.5, 1, 'μC'); S('pt', 'q2', 'Điện tích q₂', -10, 10, 0.5, 1, 'μC');
    S('pt', 'ra', 'Khoảng cách đầu rₐ', 0.2, 6, 0.1, 1, 'm'); S('pt', 'rb', 'Khoảng cách cuối r_b', 0.2, 6, 0.1, 1, 'm');
    S('uni', 'q', 'Điện tích q', -5, 5, 0.5, 1, 'μC'); S('uni', 'E', 'Cường độ điện trường E', 0, 10, 0.5, 1, 'kN/C');
    S('uni', 'xa', 'Vị trí đầu xₐ (dọc đường sức)', -2, 2, 0.1, 1, 'm'); S('uni', 'xb', 'Vị trí cuối x_b', -2, 2, 0.1, 1, 'm');
    S('three', 'a1', 'Điện tích q₁', -10, 10, 0.5, 1, 'μC'); S('three', 'a2', 'Điện tích q₂', -10, 10, 0.5, 1, 'μC'); S('three', 'a3', 'Điện tích q₃', -10, 10, 0.5, 1, 'μC');
    S('three', 'd12', 'Khoảng cách q₁–q₂', 0.3, 3, 0.1, 1, 'm'); S('three', 'd23', 'Khoảng cách q₂–q₃', 0.3, 3, 0.1, 1, 'm');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { if (k !== 'mode') { st[k] = D[k]; if (sld[k]) sld[k].set(D[k]); } }); refresh(); }, 'btn secondary');
    var out = ui.readout([['k1', ''], ['k2', ''], ['k3', ''], ['k4', ''], ['k5', ''], ['k6', '']]);
    var dts = ui.side.querySelectorAll('dl.readout dt');
    var LAB = { pt: ['Thế năng ở vị trí đầu Uₐ', 'Thế năng ở vị trí cuối U_b', 'Độ biến thiên ΔU = U_b − Uₐ', 'Công của lực điện W = −ΔU', 'Loại lực giữa q₁ và q₂', 'Năng lượng cần để tách ra vô cực (từ vị trí đầu)'],
      uni: ['Thế năng ở vị trí đầu Uₐ = −qExₐ', 'Thế năng ở vị trí cuối U_b = −qEx_b', 'Độ biến thiên ΔU = −qEd', 'Công của lực điện W = −ΔU', 'Độ dời dọc đường sức d = x_b − xₐ', 'Hiệu điện thế V_b − Vₐ = −Ed'],
      three: ['U₁₂ = kq₁q₂/r₁₂', 'U₁₃ = kq₁q₃/r₁₃', 'U₂₃ = kq₂q₃/r₂₃', 'Thế năng cả hệ U = U₁₂ + U₁₃ + U₂₃', 'Công ngoài cần để lắp hệ từ xa vô cực', 'Công ngoài cần để tách cả hệ ra vô cực'] };
    function modeUI() {
      Object.keys(sets).forEach(function (k) { sets[k].forEach(function (n) { showCtl(n, st.mode === k); }); });
      LAB[st.mode].forEach(function (t, i) { dts[i].textContent = t; });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.4, 150, 6.4, -150], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị thế năng điện theo khoảng cách hoặc vị trí', hint: 'Đổi thông số bằng thanh trượt hoặc ô nhập số' });
    function box() {
      var c = cur, m;
      if (st.mode === 'pt') { m = Math.max(Math.abs(c.ua), Math.abs(c.ub), Math.abs(Up(1)), 10) * 1.25; return [-0.4, m, 6.4, -m]; }
      if (st.mode === 'uni') { m = Math.max(5, Math.abs(st.q * st.E) * 2.4 * 1.15); return [-2.4, m, 2.4, -m]; }
      var L = st.d12 + st.d23; return [-0.6, 1.6, L + 0.6, -1.6];
    }
    function refresh() {
      var c = calc(); cur = c;
      if (st.mode === 'pt') {
        out('k1', f(c.ua) + ' mJ'); out('k2', f(c.ub) + ' mJ'); out('k3', f(c.dU) + ' mJ'); out('k4', f(c.W) + ' mJ' + (c.W > 0 ? ' (lực điện sinh công dương)' : c.W < 0 ? ' (lực điện sinh công âm)' : ''));
        out('k5', st.q1 * st.q2 > 0 ? 'đẩy (U > 0)' : st.q1 * st.q2 < 0 ? 'hút (U < 0)' : 'không có lực'); out('k6', f(-c.ua) + ' mJ');
      } else if (st.mode === 'uni') {
        out('k1', f(c.ua) + ' mJ'); out('k2', f(c.ub) + ' mJ'); out('k3', f(c.dU) + ' mJ'); out('k4', f(c.W) + ' mJ');
        out('k5', f(st.xb - st.xa) + ' m'); out('k6', f(c.dV) + ' kV');
      } else {
        out('k1', f(c.u12) + ' mJ'); out('k2', f(c.u13) + ' mJ'); out('k3', f(c.u23) + ' mJ'); out('k4', f(c.U) + ' mJ'); out('k5', f(c.U) + ' mJ'); out('k6', f(-c.U) + ' mJ');
      }
      if (B && B.board) {
        ['a1', 'a2', 'a3'].forEach(function (k, i) { if (tp[i]) { var cl = st[k] > 0 ? B.C.red : st[k] < 0 ? B.C.blue : B.C.muted; tp[i].setAttribute({ fillColor: cl, strokeColor: cl }); } });
        var bb = box(); B.board.setBoundingBox(bb, false); B.board.update(); }
    }
    var tp = [];
    function draw(board, C) {
      var isP = function () { return st.mode === 'pt'; }, isU = function () { return st.mode === 'uni'; }, isT = function () { return st.mode === 'three'; };
      board.create('curve', [function (r) { return r; }, function (r) { return Up(r); }, 0.12, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false, visible: isP });
      board.create('line', [[0, 0], [1, 0]], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false, visible: isP });
      [['ra', 'ua', 'rₐ'], ['rb', 'ub', 'r_b']].forEach(function (a, i) {
        board.create('point', [function () { return st[a[0]]; }, function () { return cur.ua === undefined ? 0 : cur[a[1]]; }], { name: i ? 'cuối' : 'đầu', size: 6, color: i ? C.orange : C.green, fillColor: i ? C.orange : C.green, strokeColor: i ? C.orange : C.green, fixed: true, label: { offset: [6, 8], fontSize: 13 }, visible: isP });
        board.create('segment', [[function () { return st[a[0]]; }, 0], [function () { return st[a[0]]; }, function () { return cur[a[1]] || 0; }]], { strokeColor: i ? C.orange : C.green, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false, visible: isP });
      });
      board.create('text', [5.0, function () { var b = board.getBoundingBox(); return b[3] * 0.08; }, 'r (m)'], { color: C.muted, fontSize: 13, fixed: true, visible: isP });
      board.create('text', [0.1, function () { var b = board.getBoundingBox(); return b[1] * 0.92; }, 'U (mJ)'], { color: C.muted, fontSize: 13, fixed: true, visible: isP });
      board.create('curve', [function (x) { return x; }, function (x) { return Uu(x); }, -2.4, 2.4], { strokeColor: C.blue, strokeWidth: 3, highlight: false, visible: isU });
      [['xa', 'ua', 'đầu', C.green], ['xb', 'ub', 'cuối', C.orange]].forEach(function (a) {
        board.create('point', [function () { return st[a[0]]; }, function () { return cur.ua === undefined ? 0 : cur[a[1]]; }], { name: a[2], size: 6, color: a[3], fillColor: a[3], strokeColor: a[3], fixed: true, label: { offset: [6, 8], fontSize: 13 }, visible: isU });
      });
      board.create('text', [1.6, function () { var b = board.getBoundingBox(); return b[3] * 0.1; }, 'x (m)'], { color: C.muted, fontSize: 13, fixed: true, visible: isU });
      board.create('text', [-2.3, function () { var b = board.getBoundingBox(); return b[1] * 0.92; }, 'U (mJ) — điện trường E hướng theo +x'], { color: C.muted, fontSize: 13, fixed: true, visible: isU });
      var pos = [function () { return 0; }, function () { return st.d12; }, function () { return st.d12 + st.d23; }], vals = ['a1', 'a2', 'a3'];
      for (var i = 0; i < 3; i++) (function (i) {
        tp[i] = board.create('point', [pos[i], 0], { name: ['q₁', 'q₂', 'q₃'][i], size: 8, fixed: true, label: { offset: [-12, 14], fontSize: 13 }, visible: isT });
      })(i);
      board.create('segment', [[0, -0.6], [function () { return st.d12; }, -0.6]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false, visible: isT });
      board.create('text', [function () { return st.d12 / 2 - 0.2; }, -0.95, function () { return 'r₁₂ = ' + f(st.d12, 1) + ' m'; }], { color: C.muted, fontSize: 12, fixed: true, visible: isT });
      board.create('text', [function () { return st.d12 + st.d23 / 2 - 0.2; }, -0.95, function () { return 'r₂₃ = ' + f(st.d23, 1) + ' m'; }], { color: C.muted, fontSize: 12, fixed: true, visible: isT });
      refresh();
    }
    modeUI(); refresh();
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, cur: cur }; };
  });
})();
