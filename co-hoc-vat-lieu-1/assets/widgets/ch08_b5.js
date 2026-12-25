/* ch08_b5.js — Thanh giữa hai tường cứng có khe hở: đổi ΔT, khe, chiều dài, vật liệu → ứng suất và đồ thị σ – ΔT. */
(function () {
  'use strict';
  var VAT = { thep: ['Thép', 200, 12], nhom: ['Nhôm', 69, 23.6], dong: ['Đồng', 117, 17], betong: ['Bê tông', 30, 10] };
  GeoWidget.register('ch08_b5', function (ui, el) {
    var dau = { dT: 35, g: 3, L: 12.5, v: 'thep' }, st = Object.assign({}, dau), sl = {}, B, tay;
    var TMAX = 80, TMIN = -20;
    function so(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('dT', 'Độ thay đổi nhiệt độ ΔT', TMIN, TMAX, 1, '°C'); so('g', 'Khe hở Δ', 0, 10, 0.5, 'mm', 1); so('L', 'Chiều dài L', 2, 25, 0.5, 'm', 1);
    ui.select({ label: 'Vật liệu', value: st.v, options: Object.keys(VAT).map(function (k) { return [k, VAT[k][0]]; }), onChange: function (v) { st.v = v; dong(); ve(); } });
    var sel = el.querySelector('select');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); ['dT', 'g', 'L'].forEach(function (k) { sl[k].set(st[k]); }); sel.value = st.v; B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['tu', 'Giãn tự do δ_T'], ['bi', 'Phần bị ngăn'], ['s', 'Ứng suất σ'], ['T1', 'ΔT làm khe đóng'], ['tt', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-7.4, 5.2, 8.6, -5.4], ratio: 10.6 / 16, keepAspect: false, aria: 'Thanh giữa hai tường và đồ thị ứng suất theo nhiệt độ', hint: 'Kéo chấm cam trên đồ thị để đổi ΔT' });
    var P = CO.panel(ui);
    function tinh(dT) {
      dT = dT == null ? st.dT : dT;
      var v = VAT[st.v], tu = v[2] * 1e-6 * dT * st.L * 1000, bi = Math.max(0, tu - st.g);
      return { tu: tu, bi: bi, s: -v[1] * 1000 * bi / (st.L * 1000), T1: st.g / (v[2] * 1e-6 * st.L * 1000) };
    }
    var y0 = -3.6, X = function (T) { return -5.6 + (T - TMIN) / (TMAX - TMIN) * 11.6; }, sm = function () { return Math.max(50, -tinh(TMAX).s * 1.1); }, Y = function (s) { return y0 + s / sm() * 4; };
    var phai = function () { return 4.2; }, dai = function () { return 9 - Math.min(st.g, 10) * 0.12; };
    var cuoi = function () { var r = tinh(); return -4.8 + dai() + Math.max(-0.5, Math.min(phai() - (-4.8 + dai()), r.tu * 0.12)); };
    function dong() { if (tay) tay.moveTo([X(st.dT), Y(-tinh().s)]); }
    function ve() {
      var r = tinh();
      out('tu', CO.s(r.tu, 2) + ' mm'); out('bi', CO.s(r.bi, 2) + ' mm'); out('s', CO.s(r.s, 1) + ' MPa' + (r.s < -1e-9 ? ' (nén)' : ''));
      out('T1', CO.s(r.T1, 1) + ' °C'); out('tt', r.bi > 1e-9 ? 'đã chạm tường' : 'còn khe ' + CO.s(st.g - r.tu, 2) + ' mm');
      P(r.bi > 1e-9 ? '$$\\sigma = -E\\dfrac{\\alpha\\Delta T L - \\Delta}{L} = ' + CO.n(r.s, 1) + '\\ \\text{MPa}$$' : '$$\\alpha\\Delta T L = ' + CO.n(r.tu, 2) + ' \\le \\Delta = ' + CO.n(st.g, 1) + '\\ \\text{mm} \\Rightarrow \\sigma = 0$$');
      dong(); B && B.board && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([-4.8, 3], 1.2, 0), { color: C.muted, width: 1.5 });
      CO.draw(board, CO.shape.fixed([phai(), 3], 1.2, 180), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var x = cuoi(); return [[[-4.8, 3.55], [x, 3.55], [x, 2.45], [-4.8, 2.45], [-4.8, 3.55]]]; }, { color: C.orange, fill: C.fillOrange, opacity: 0.5 });
      CO.draw(board, function () { return tinh().bi > 1e-9 ? [[[phai(), 4.2], [phai(), 1.8]]] : []; }, { color: C.red, width: 4 });
      CO.force(board, function () { return [phai() + 0.1, 3]; }, function () { var r = tinh(); return r.bi > 1e-9 ? [-(0.5 + Math.min(1.2, -r.s / 100)), 0] : [0, 0]; }, C.orange, {});
      CO.text(board, [-0.6, 3], function () { return CO.s(st.L, 1) + ' m, ΔT = ' + CO.s(st.dT, 0) + ' °C'; }, C.text, {});
      CO.text(board, [3.4, 4.7], function () { return 'khe ' + CO.s(st.g, 1) + ' mm (vẽ phóng đại)'; }, C.muted, { fontSize: 12 });
      CO.draw(board, [[[-5.9, y0], [6.4, y0]], [[X(0), y0], [X(0), y0 + 4.5]]], { color: C.muted, width: 1.5 });
      [-20, 20, 40, 60, 80].forEach(function (T) { CO.draw(board, [[[X(T), y0 - 0.12], [X(T), y0 + 0.12]]], { color: C.muted }); CO.text(board, [X(T), y0 - 0.45], CO.s(T, 0), C.muted, { fontSize: 12 }); });
      CO.draw(board, function () { var L = [], T; for (T = TMIN; T <= TMAX; T += 1) L.push([X(T), Y(-tinh(T).s)]); return [L]; }, { color: C.blue, width: 3 });
      CO.text(board, [X(0) + 0.2, y0 + 4.6], function () { return '|σ| nén (MPa), đỉnh trục ≈ ' + CO.s(sm(), 0); }, C.text, { anchorX: 'left', fontSize: 13 });
      CO.text(board, [6.4, y0 - 1.15], 'ΔT (°C)', C.text, { anchorX: 'right', fontSize: 13 });
      tay = board.create('point', [X(st.dT), Y(-tinh().s)], { name: '', size: 6, color: C.orange });
      tay.on('drag', function () { st.dT = Math.max(TMIN, Math.min(TMAX, Math.round((tay.X() + 5.6) / 11.6 * (TMAX - TMIN) + TMIN))); sl.dT.set(st.dT); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
