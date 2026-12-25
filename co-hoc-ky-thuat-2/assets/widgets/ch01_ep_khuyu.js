/* ch01_ep_khuyu.js — Cơ cấu ép khuỷu: hai thanh bằng nhau lệch phương đứng góc θ, lực đẩy ngang P tại B, lực ép R = P/(2tanθ). Bên phải: đồ thị R/P theo θ. */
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
  var l = 2.3, OX = 4.1, SX = 0.11, SY = 0.33, TR = 12;      // gốc đồ thị, tỉ lệ trục θ, tỉ lệ trục R/P, trần
  GeoWidget.register('ch01_ep_khuyu', function (ui, el) {
    var dau = { P: 200, th: 10 }, st = Object.assign({}, dau), sl = {}, B, bang;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: k === 'th' ? 1 : 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('P', 'Lực đẩy P', 0, 500, 10, 'N'); truot('th', 'Góc lệch θ', 1, 45, 0.5, '°');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['S', 'Lực nén mỗi thanh S'], ['R', 'Lực ép R'], ['H', 'Lực ngang ở rãnh H'], ['MA', 'Lợi cơ học R/P']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-1.7, 5.6, 10, -2.9]), aria: 'Cơ cấu ép khuỷu và đồ thị lợi cơ học, kéo được khuỷu B' }); bang = CO.panel(ui);
    var a = function () { return st.th * Math.PI / 180; }, ma = function (d) { return 1 / (2 * Math.tan(d * Math.PI / 180)); };
    function R() { var S = st.P / (2 * Math.sin(a())); return { S: S, R: S * Math.cos(a()), H: st.P / 2 }; }
    function ve() { var r = R(); out('S', CO.s(r.S, 0) + ' N'); out('R', CO.s(r.R, 0) + ' N'); out('H', CO.s(r.H, 0) + ' N'); out('MA', CO.s(ma(st.th), 2)); bang('$$R = \\frac{P}{2\\tan\\theta} = \\frac{' + CO.n(st.P, 0) + '}{2\\tan ' + CO.n(st.th, 1) + '^\\circ} = ' + CO.n(r.R, 0) + '\\text{ N}$$'); B && B.board.update(); }
    function draw(board, C) {
      var A = [0, 4.6], Bb = function () { return [l * Math.sin(a()), 4.6 - l * Math.cos(a())]; }, Cc = function () { return [0, 4.6 - 2 * l * Math.cos(a())]; };
      CO.draw(board, CO.shape.fixed(A, 0.8, 270), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { return CO.shape.bar(A, Bb(), 0.16).concat(CO.shape.bar(Bb(), Cc(), 0.16)); }, { color: C.text, fill: C.muted, opacity: 0.35, width: 1.7 });
      CO.draw(board, function () { var c = Cc(); return CO.shape.rect([0, c[1] - 0.28], 0.8, 0.5); }, { color: C.text, fill: C.muted, opacity: 0.4, width: 1.6 });
      CO.draw(board, [[[-0.5, -0.5], [-0.5, 1.3]], [[0.5, -0.5], [0.5, 1.3]]], { color: C.muted, width: 2.5 });
      CO.draw(board, function () { return [A, Bb(), Cc()].map(function (p) { return CO.shape.circle(p, 0.1)[0]; }); }, { color: C.text, fill: C.bg, opacity: 1, layer: 7 });
      CO.text(board, [-0.35, 4.4], 'A', C.text); CO.text(board, function () { return CO.add(Bb(), [-0.38, 0]); }, 'B', C.text); CO.text(board, function () { return CO.add(Cc(), [-0.75, 0.15]); }, 'C', C.text);
      CO.force(board, function () { return CO.add(Bb(), [0.12, 0]); }, function () { return [st.P ? -(0.5 + st.P * 0.0016) : 0, 0]; }, C.blue, { into: true, label: function () { return 'P'; }, off: 0.22 });
      CO.force(board, function () { return CO.add(Cc(), [0, -0.55]); }, function () { var r = R().R; return [0, r ? -(0.4 + Math.min(0.75, r * 0.0004)) : 0]; }, C.green, { label: function () { return 'R = ' + CO.s(R().R, 0) + ' N'; }, off: 0.5 });
      /* đồ thị */
      CO.draw(board, [[[OX, 4.3], [OX, 0], [OX + 45 * SX + 0.35, 0]]].concat(CO.shape.head([OX, 4.4], [0, 1], 0.2), CO.shape.head([OX + 45 * SX + 0.45, 0], [1, 0], 0.2)), { color: C.muted, width: 1.6 });
      [10, 20, 30, 40].forEach(function (d) { CO.draw(board, [[[OX + d * SX, -0.07], [OX + d * SX, 0.07]]], { color: C.muted, width: 1.3 }); CO.text(board, [OX + d * SX, -0.3], d + '°', C.muted, { fontSize: 12 }); });
      [3, 6, 9, 12].forEach(function (d) { CO.draw(board, [[[OX, d * SY], [OX + 45 * SX, d * SY]]], { color: C.border, width: 1 }); CO.text(board, [OX - 0.25, d * SY], String(d), C.muted, { fontSize: 12 }); });
      var L = [], d; for (d = Math.atan(1 / (2 * TR)) * 180 / Math.PI; d <= 45; d += 0.25) L.push([OX + d * SX, ma(d) * SY]); CO.draw(board, [L], { color: C.green, width: 3 });
      CO.text(board, [OX + 0.25, 4.75], 'R/P', C.green, { cssStyle: 'font-weight:600' }); CO.text(board, [OX + 45 * SX + 0.5, -0.32], 'θ', C.muted);
      CO.draw(board, function () { var y = Math.min(TR, ma(st.th)) * SY, x = OX + st.th * SX; return [[[x, 0], [x, y]]]; }, { color: C.yellow, width: 2, dash: 2 });
      CO.draw(board, function () { return CO.shape.circle([OX + st.th * SX, Math.min(TR, ma(st.th)) * SY], 0.11); }, { color: C.yellow, fill: C.yellow, opacity: 1, layer: 7 });
      CO.text(board, function () { return [OX + st.th * SX + 0.25, Math.min(TR, ma(st.th)) * SY + 0.32]; }, function () { return CO.s(ma(st.th), 2) + (ma(st.th) > TR ? ' ↑' : ''); }, C.text, { anchorX: 'left', cssStyle: 'font-weight:600' });
      keo(board, Bb, function (p) { st.th = Math.round(kep(Math.asin(kep(p[0] / l, 0.017, 0.7072)) * 180 / Math.PI, 1, 45) * 2) / 2; sl.th.set(st.th); ve(); }, C.blue);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign(R(), st); };
  });
})();
