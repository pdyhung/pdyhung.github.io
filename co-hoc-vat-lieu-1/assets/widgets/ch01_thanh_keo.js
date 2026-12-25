/* ch01_thanh_keo.js — Thanh tròn chịu kéo: lực, đường kính, chiều dài, vật liệu → ứng suất, độ giãn phóng đại, so với giới hạn bền. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Nới khung nhìn cho khớp tỉ lệ khung hình thật (màn hình hẹp có chiều cao tối thiểu 320) để không bị cắt mép */
  function khung(ui, b, o) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(o.maxH || 520, Math.round(w * (o.ratio || 0.72)))), W = b[2] - b[0], H = b[1] - b[3], e;
    if (H / W < h / w) { e = (W * h / w - H) / 2; o.bbox = [b[0], b[1] + e, b[2], b[3] - e]; } else { e = (H * w / h - W) / 2; o.bbox = [b[0] - e, b[1], b[2] + e, b[3]]; }
    return o;
  }
  GeoWidget.register('ch01_thanh_keo', function (ui, el) {
    var dau = { P: 45, d: 22, L: 2, vl: 'thep' }, st = Object.assign({}, dau), sl = {}, B, pP, pD, PD = 100, kL = 3, kP = 0.024, kD = 0.05;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('P', 'Lực kéo P', 0, 150, 1, 'kN'); truot('d', 'Đường kính d', 10, 40, 1, 'mm'); truot('L', 'Chiều dài L', 1, 3, 0.1, 'm', 1);
    var sel = ui.select({ label: 'Vật liệu', value: st.vl, options: ['thep', 'nhom', 'dong', 'gang'].map(function (k) { return [k, VL.vatlieu[k].ten]; }), onChange: function (v) { st.vl = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); sel.value = st.vl; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A'], ['s', 'Ứng suất σ'], ['b', 'Giới hạn bền'], ['m', 'Đã dùng'], ['g', 'Độ giãn δ'], ['t', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, khung(ui, [-1.6, 5.4, 18, -8.3], { aria: 'Thanh tròn chịu kéo, độ giãn phóng đại' })); var bang = CO.panel(ui);
    function tinh(P) {
      var m = VL.vatlieu[st.vl], A = Math.PI * st.d * st.d / 4, s = P * 1000 / A, gh = m.sy || m.su, tt = s >= m.su ? 2 : s > gh ? 1 : 0;
      return { m: m, A: A, s: s, tt: tt, de: Math.min(s, gh) / (m.E * 1000) * st.L * 1000 };       // độ giãn (mm), chỉ đúng khi tt = 0
    }
    function cuoi(P) { return kL * (st.L + PD * tinh(P).de / 1000); }                             // hoành độ đầu phải khi vẽ
    function ngon() { return [cuoi(st.P) + 0.5 + kP * st.P, 0]; }
    var TEN = ['Đàn hồi: bỏ lực ra thanh trở lại như cũ', 'Chảy dẻo: thanh giãn nhiều và không trở lại hết', 'Đứt: ứng suất vượt giới hạn bền'];
    function ve() {
      var r = tinh(st.P);
      out('A', CO.s(r.A, 1) + ' mm²'); out('s', CO.s(r.s, 1) + ' MPa'); out('b', r.m.su + ' MPa'); out('m', CO.s(r.s / r.m.su * 100, 1) + ' %');
      out('g', r.tt === 0 ? CO.s(r.de, 2) + ' mm' : r.tt === 1 ? 'lớn hơn ' + CO.s(r.de, 2) + ' mm' : 'thanh đã đứt'); out('t', ['Đàn hồi', 'Chảy dẻo', 'Đứt'][r.tt]);
      bang('$$\\sigma = \\frac{P}{A} = \\frac{' + CO.n(st.P * 1000) + '\\text{ N}}{' + CO.n(r.A, 1) + '\\text{ mm}^2} = ' + CO.n(r.s, 1) + '\\text{ MPa}$$');
      if (B && B.board) { if (pP) { pP.setPosition(JXG.COORDS_BY_USER, ngon()); pD.setPosition(JXG.COORDS_BY_USER, [kL * st.L / 2, kD * st.d]); } B.board.update(); }
    }
    function draw(board, C) {
      var h = function () { return kD * st.d; }, mau = [C.blue, C.orange, C.red];
      CO.draw(board, function () { return CO.shape.fixed([0, 0], 2.6); }, { color: C.muted });
      CO.draw(board, function () { var L = kL * st.L; return [[[0, h()], [L, h()], [L, -h()], [0, -h()]]]; }, { color: C.muted, dash: 2, width: 1.5 });
      var than = CO.draw(board, function () {
        var x = cuoi(st.P), a = h() * 0.985, m = x * 0.55;
        if (tinh(st.P).tt < 2) return [[[0, a], [x, a], [x, -a], [0, -a], [0, a]]];
        return [[[0, a], [m - 0.2, a], [m - 0.35, a * 0.3], [m - 0.15, -a * 0.3], [m - 0.3, -a], [0, -a], [0, a]], [[x, a], [m + 0.3, a], [m + 0.15, a * 0.3], [m + 0.35, -a * 0.3], [m + 0.2, -a], [x, -a], [x, a]]];
      }, { color: C.text, fill: C.muted, opacity: 0.3, width: 2.2 });
      CO.force(board, function () { return [cuoi(st.P), 0]; }, function () { return [0.5 + kP * st.P, 0]; }, C.blue, { label: function () { return st.P > 0 ? 'P' : ''; }, off: 0.6 });
      /* kích thước */
      CO.draw(board, function () { return CO.shape.dim([0, -2.6], [kL * st.L, -2.6], 0, 0.25); }, { color: C.muted, width: 1.3 });
      CO.text(board, function () { return [kL * st.L / 2, -3.1]; }, function () { return 'L = ' + CO.s(st.L, 1) + ' m'; }, C.muted);
      CO.draw(board, function () { var a = kL * st.L, b = cuoi(st.P); return b - a < 0.08 ? [] : [[[a, -2.3], [a, -2.9]], [[b, -2.3], [b, -2.9]], [[a, -2.6], [b, -2.6]]]; }, { color: C.purple, width: 2 });
      CO.text(board, function () { return [cuoi(st.P) + 0.25, -2.6]; }, function () { var r = tinh(st.P); return r.de < 0.02 ? '' : r.tt === 0 ? 'δ = ' + CO.s(r.de, 2) + ' mm (vẽ ×100)' : r.tt === 1 ? 'δ lớn, không vẽ hết' : 'đã đứt'; }, C.purple, { anchorX: 'left' });
      CO.text(board, [-1.2, 4.6], function () { return TEN[tinh(st.P).tt]; }, C.text, { anchorX: 'left', fontSize: 15 });
      /* thước ứng suất */
      var X = 12, xs = function (s) { return X * Math.min(1.12, s / tinh(st.P).m.su); };
      CO.draw(board, [[[0, -5], [X, -5], [X, -5.6], [0, -5.6], [0, -5]]], { color: C.muted, width: 1.5 });
      [0, 1, 2].forEach(function (k) { CO.draw(board, function () { var r = tinh(st.P); if (r.tt !== k) return []; var x = xs(r.s); return [[[0, -5], [x, -5], [x, -5.6], [0, -5.6], [0, -5]]]; }, { color: mau[k], fill: mau[k], opacity: 0.45 }); });
      CO.draw(board, function () { var m = tinh(0).m, L = [[[X, -4.7], [X, -5.9]]]; if (m.sy) L.push([[xs(m.sy), -4.7], [xs(m.sy), -5.9]]); return L; }, { color: C.red, width: 2 });
      CO.text(board, [X, -6.4], function () { return 'bền ' + tinh(0).m.su; }, C.red, { fontSize: 13 });
      CO.text(board, function () { var m = tinh(0).m; return [m.sy ? Math.min(xs(m.sy), X) : 0, m.sy && m.sy / m.su > 0.8 ? -4.3 : -6.4]; }, function () { var m = tinh(0).m; return m.sy ? 'chảy ' + m.sy : ''; }, C.red, { fontSize: 13 });
      CO.text(board, [0, -4.4], function () { return 'σ = ' + CO.s(tinh(st.P).s, 0) + ' MPa'; }, C.blue, { anchorX: 'left', cssStyle: 'font-weight:600' });
      /* điểm kéo */
      pP = board.create('point', ngon(), { name: '', size: 5, color: C.blue, fillColor: C.blue, strokeColor: C.blue, withLabel: false });
      pP.on('drag', function () { var x = pP.X(), a = 0, b = 150, i, m; for (i = 0; i < 30; i++) { m = (a + b) / 2; if (cuoi(m) + 0.5 + kP * m < x) a = m; else b = m; } st.P = Math.round(a); sl.P.set(st.P); ve(); });
      pD = board.create('point', [kL * st.L / 2, h()], { name: '', size: 5, fillColor: C.orange, strokeColor: C.orange, withLabel: false });
      pD.on('drag', function () { st.d = Math.round(kep(pD.Y() / kD, 10, 40)); sl.d.set(st.d); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
