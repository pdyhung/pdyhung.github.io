/* ch01_rong_roc.js — Xà AB dài 4 m, khớp A, chống CE (C thấp hơn A 1,5 m). Ròng rọc tâm D bán kính r; nhánh cáp phía tường nghiêng α, nhánh kia treo W. kN, m. */
(function () {
  'use strict';
  /* Màn hình hẹp: nới khung theo chiều đứng (chủ yếu phía dưới, chừa chỗ cho dòng gợi ý) để không bị cắt hai bên. */
  function vua(ui, b) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(520, Math.round(w * 0.72))), W = b[2] - b[0], H = b[1] - b[3], k = w < 480 ? 1.13 : 1;
    if (w >= 480) return b;
    H = Math.max(H * k, W * h / w) - H;
    return [b[0], b[1] + H * 0.15, b[2], b[3] - H * 0.85];
  }
  /* Điểm kéo: get() → [x,y]; set([x,y]) nhận vị trí chuột, ghi vào st */
  function keo(board, get, set, color) {
    var p = board.create('point', get(), { name: '', size: 7, color: color, fillOpacity: 0.4, withLabel: false });
    p.on('drag', function () { set([p.X(), p.Y()]); p.setPosition(JXG.COORDS_BY_USER, get()); });
    board.on('update', function () { var g = get(); if (Math.abs(p.X() - g[0]) + Math.abs(p.Y() - g[1]) > 1e-9) { p.coords.setCoordinates(JXG.COORDS_BY_USER, g); p.fullUpdate(); } });
    return p;
  }
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var L = 4, H = 1.5, X0 = -0.6;
  GeoWidget.register('ch01_rong_roc', function (ui, el) {
    var dau = { W: 2, xD: 3, r: 0.2, a: 0, xE: 2, t: false }, st = Object.assign({}, dau), sl = {}, B, bang;
    function truot(k, label, a, b, buoc, dv, tp) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: tp, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('r', 'Bán kính ròng rọc r', 0.1, 0.6, 0.05, 'm', 2); truot('xD', 'Vị trí trục D', 0.8, 4, 0.1, 'm', 1); truot('W', 'Vật nặng W', 0, 5, 0.1, 'kN', 1); truot('a', 'Góc nghiêng cáp α', 0, 40, 1, '°', 0); truot('xE', 'Vị trí chốt chống E', 1, 3.5, 0.1, 'm', 1);
    var hop = ui.checkbox('Thay bằng lực tại trục', st.t, function (v) { st.t = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); hop.checked = st.t; Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực thanh chống F_CE'], ['Ax', 'Phản lực A_x'], ['Ay', 'Phản lực A_y'], ['m1', 'Mômen của cáp (tại vành)'], ['m2', 'Mômen của cáp (tại trục)']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-1.7, 3.3, 5.6, -2.5]), aria: 'Xà đỡ ròng rọc, kéo được trục ròng rọc và chốt chống' }); bang = CO.panel(ui);
    var u = function () { return [-Math.cos(st.a * Math.PI / 180), Math.sin(st.a * Math.PI / 180)]; }, tiep = function () { var v = u(); return [st.xD + st.r * v[1], -st.r * v[0]]; }, D0 = function () { return [st.xD, 0]; };
    function R() {
      var v = u(), l = Math.hypot(st.xE, H), c = st.xE / l, s = H / l, F = st.W * st.xD * (1 - v[1]) / (st.xE * s);
      return { F: F, Ax: -F * c - st.W * v[0], Ay: st.W * (1 - v[1]) - F * s, m1: CO.M2(tiep(), CO.mul(st.W, v)) - st.W * (st.xD + st.r), m2: CO.M2(D0(), CO.add(CO.mul(st.W, v), [0, -st.W])), e: [c, s] };
    }
    function ve() {
      var r = R(); out('F', CO.s(r.F, 2) + ' kN (nén)'); out('Ax', CO.s(r.Ax, 2) + ' kN'); out('Ay', CO.s(r.Ay, 2) + ' kN'); out('m1', CO.s(r.m1, 2) + ' kN·m'); out('m2', CO.s(r.m2, 2) + ' kN·m');
      bang('$$\\sum M_A = 0:\\ ' + CO.n(r.e[1], 3) + 'F_{CE} \\cdot ' + CO.n(st.xE, 1) + ' - ' + CO.n(-r.m2, 2) + ' = 0$$$$F_{CE} = ' + CO.n(r.F, 2) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      var that = function () { return !st.t; };
      CO.draw(board, function () { var L1 = [[[X0, -2], [X0, 3]]], y; for (y = -1.9; y <= 3; y += 0.25) L1.push([[X0, y], [X0 - 0.15, y - 0.13]]); return L1; }, { color: C.muted, width: 1.3 });
      CO.draw(board, CO.shape.pin([0, 0], 0.5, -90).slice(0, 1).concat(CO.shape.pin([0, -H], 0.5, -90).slice(0, 1), [[[X0, 0], [-0.45, 0]], [[X0, -H], [-0.45, -H]]]), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { return CO.shape.bar([0, -H], [st.xE, 0], 0.1); }, { color: C.text, fill: C.muted, opacity: 0.35, width: 1.5 });
      CO.draw(board, CO.shape.bar([0, 0], [L, 0], 0.13), { color: C.text, fill: C.muted, opacity: 0.35, width: 1.6 });
      CO.draw(board, function () { return [CO.shape.circle(D0(), st.r)[0]]; }, { color: C.text, fill: C.muted, opacity: 0.25, width: 1.8 });
      CO.draw(board, function () { if (!that()) return []; var p = tiep(), v = u(), k = (X0 - p[0]) / v[0]; return [[p, CO.add(p, CO.mul(k, v))], [[st.xD + st.r, 0], [st.xD + st.r, -1.2]]]; }, { color: C.text, width: 2 });
      CO.draw(board, function () { return that() ? CO.shape.rect([st.xD + st.r, -1.4], 0.45, 0.4) : []; }, { color: C.text, fill: C.blue, opacity: 0.3, width: 1.6 });
      CO.text(board, function () { return [st.xD + st.r, -1.8]; }, function () { return that() ? CO.s(st.W, 1) + ' kN' : ''; }, C.blue);
      var dai = function () { return st.W ? 0.45 + st.W * 0.14 : 0; };
      CO.force(board, D0, function () { return st.t ? CO.mul(dai(), u()) : [0, 0]; }, C.blue, {}); CO.text(board, function () { var v = u(), k = dai() * 0.9; return [st.xD + k * v[0] - 0.12, k * v[1] + 0.3]; }, function () { return st.t && st.W ? 'T' : ''; }, C.blue, { cssStyle: 'font-weight:600' }); CO.force(board, D0, function () { return st.t ? [0, -dai()] : [0, 0]; }, C.blue, { label: function () { return 'T = ' + CO.s(st.W, 1) + ' kN'; }, off: 0.2 });
      CO.force(board, function () { return [st.xE, -0.07]; }, function () { var r = R(); return r.F ? CO.mul(0.4 + Math.min(1, r.F * 0.05), r.e) : [0, 0]; }, C.orange, { into: true });
      CO.text(board, function () { var e = R().e; return [st.xE * 0.4 + 0.3, -H * 0.6 - 0.45]; }, function () { return 'F_{CE} = ' + CO.s(R().F, 2) + ' kN'; }, C.orange, { anchorX: 'left', cssStyle: 'font-weight:600' });
      CO.draw(board, function () { return [[0, 0], [0, -H], [st.xE, 0], D0()].map(function (p) { return CO.shape.circle(p, 0.07)[0]; }); }, { color: C.text, fill: C.bg, opacity: 1, layer: 7 });
      CO.text(board, [0.12, -0.3], 'A', C.text); CO.text(board, [0.1, -H - 0.28], 'C', C.text); CO.text(board, function () { return [st.xE + 0.2, -0.27]; }, 'E', C.text); CO.text(board, function () { return [st.xD + 0.1, st.r + 0.22]; }, 'D', C.text);
      keo(board, D0, function (p) { st.xD = +kep(p[0], 0.8, 4).toFixed(1); sl.xD.set(st.xD); ve(); }, C.blue);
      keo(board, function () { return [st.xE, 0]; }, function (p) { st.xE = +kep(p[0], 1, 3.5).toFixed(1); sl.xE.set(st.xE); ve(); }, C.orange);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign(R(), st); };
  });
})();
