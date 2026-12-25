/* ch01_khung_a.js — Khung chữ A trên sàn nhẵn: chân A(−b;0), B(b;0), đỉnh C(0;h), giằng DE ở độ cao d, người W trên chân AC ở độ cao y. N, m. */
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
  GeoWidget.register('ch01_khung_a', function (ui, el) {
    var dau = { W: 720, y: 1.6, d: 0.8, b: 0.75, h: 2.4, v: 'tach' }, st = Object.assign({}, dau), sl = {}, B, bang;
    var chon = ui.select({ label: 'Cách nhìn', value: st.v, options: [['ca', 'Cả khung'], ['tach', 'Tách hai chân']], onChange: function (v) { st.v = v; ve(); } });
    function truot(k, label, a, b, buoc, dv, tp) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: tp, unit: dv, onInput: function (v) { st[k] = v; if (k === 'h' || k === 'd' || k === 'y') gioi(); ve(); } }); }
    truot('W', 'Trọng lượng người W', 0, 1200, 10, 'N', 0); truot('y', 'Độ cao chỗ đứng', 0, 3, 0.05, 'm', 2); truot('d', 'Độ cao thanh giằng d', 0.1, 2.6, 0.05, 'm', 2); truot('b', 'Nửa độ doãng chân b', 0.3, 1.2, 0.05, 'm', 2); truot('h', 'Chiều cao thang h', 1.6, 3, 0.1, 'm', 1);
    function gioi() { var y = Math.min(st.y, st.h), d = Math.min(st.d, +(st.h - 0.3).toFixed(2)); if (y !== st.y) { st.y = y; sl.y.set(y); } if (d !== st.d) { st.d = d; sl.d.set(d); } }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); chon.value = st.v; Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['NA', 'Phản lực N_A'], ['NB', 'Phản lực N_B'], ['T', 'Lực giằng T'], ['Cx', 'Lực đỉnh C_x'], ['Cy', 'Lực đỉnh C_y']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-3.8, 4.2, 3.8, -1.6]), aria: 'Khung chữ A, kéo được người và thanh giằng' }); bang = CO.panel(ui);
    function R() { var NB = st.W * (st.b * st.y / st.h) / (2 * st.b), T = NB * st.b / (st.h - st.d); return { NB: NB, NA: st.W - NB, T: T, Cx: T, Cy: NB }; }
    var g = function () { return st.v === 'tach' ? 0.75 : 0; }, tr = function (y) { return [-st.b * (1 - y / st.h) - g(), y]; }, ph = function (y) { return [st.b * (1 - y / st.h) + g(), y]; }, tach = function () { return st.v === 'tach'; };
    function ve() {
      var r = R(); Object.keys(r).forEach(function (k) { out(k, CO.s(r[k], 1) + ' N'); });
      bang('$$\\sum M_A = 0:\\ N_B = \\frac{' + CO.n(st.W, 0) + ' \\cdot ' + CO.n(st.b * st.y / st.h, 3) + '}{' + CO.n(2 * st.b, 2) + '} = ' + CO.n(r.NB, 1) + '\\text{ N}$$$$\\text{Chân } BC:\\ T = \\frac{N_B\\,b}{h - d} = \\frac{' + CO.n(r.NB, 1) + ' \\cdot ' + CO.n(st.b, 2) + '}{' + CO.n(st.h - st.d, 2) + '} = ' + CO.n(r.T, 1) + '\\text{ N}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return tach() ? [] : CO.shape.ground(-1.9, 1.9, -0.04, 0.12); }, { color: C.muted, width: 1.4 });
      CO.draw(board, function () { return CO.shape.bar(tr(0), tr(st.h), 0.09).concat(CO.shape.bar(ph(0), ph(st.h), 0.09)); }, { color: C.text, fill: C.muted, opacity: 0.35, width: 1.6 });
      CO.draw(board, function () { return tach() ? [] : CO.shape.bar(tr(st.d), ph(st.d), 0.06); }, { color: C.text, fill: C.muted, opacity: 0.35, width: 1.4 });
      CO.draw(board, function () { return [tr(st.h), ph(st.h), tr(st.d), ph(st.d)].map(function (p) { return CO.shape.circle(p, 0.05)[0]; }); }, { color: C.text, fill: C.bg, opacity: 1, layer: 7 });
      var dai = function (F) { return F < 1e-6 ? 0 : 0.42 + Math.min(0.45, F * 0.0005); };
      var luc = function (at, dir, k, vis, into, off) { CO.force(board, at, function () { return vis() ? CO.mul(dai(k === 'W' ? st.W : R()[k]), dir) : [0, 0]; }, k === 'W' ? C.blue : C.orange, { into: into, off: off || 0.17, size: 14, label: function () { return { W: 'W', NA: 'N_A', NB: 'N_B', T: 'T', Cx: 'C_x', Cy: 'C_y' }[k]; } }); };
      var luon = function () { return true; };
      luc(function () { return CO.add(tr(0), [0, -0.05]); }, [0, 1], 'NA', luon, true); luc(function () { return CO.add(ph(0), [0, -0.05]); }, [0, 1], 'NB', luon, true);
      CO.force(board, function () { return CO.add(tr(st.y), [0, 0.07]); }, function () { return [0, st.W ? -(0.35 + st.W * 0.0002) : 0]; }, C.blue, { into: true }); CO.text(board, function () { return CO.add(tr(st.y), [-0.22, 0.4]); }, function () { return st.W ? 'W' : ''; }, C.blue, { cssStyle: 'font-weight:600', fontSize: 15 });
      luc(function () { return tr(st.d); }, [1, 0], 'T', tach); luc(function () { return ph(st.d); }, [-1, 0], 'T', tach);
      luc(function () { return tr(st.h); }, [-1, 0], 'Cx', tach); luc(function () { return tr(st.h); }, [0, 1], 'Cy', tach); luc(function () { return ph(st.h); }, [1, 0], 'Cx', tach); luc(function () { return ph(st.h); }, [0, -1], 'Cy', tach);
      [['A', function () { return CO.add(tr(0), [-0.2, 0.05]); }], ['B', function () { return CO.add(ph(0), [0.2, 0.05]); }], ['D', function () { return CO.add(tr(st.d), [-0.2, 0.08]); }], ['E', function () { return CO.add(ph(st.d), [0.2, 0.08]); }], ['C', function () { return tach() ? [0, st.h] : [0.2, st.h + 0.08]; }]].forEach(function (c) { CO.text(board, c[1], c[0], C.text, { fontSize: 15 }); });
      keo(board, function () { return tr(st.y); }, function (p) { st.y = Math.round(kep(p[1], 0, st.h) * 20) / 20; sl.y.set(st.y); ve(); }, C.blue);
      keo(board, function () { return ph(st.d); }, function (p) { st.d = Math.round(kep(p[1], 0.1, st.h - 0.3) * 20) / 20; sl.d.set(st.d); ve(); }, C.green);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign(R(), st); };
  });
})();
