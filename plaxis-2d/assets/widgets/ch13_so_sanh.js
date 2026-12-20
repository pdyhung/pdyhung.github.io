/* ch13_so_sanh.js — So sánh ba biện pháp: tiến độ (mô hình đơn giản, số ngày do người học nhập) và chuyển vị, nội lực từ bộ giải Winkler (tường trái, q = 20) */
(function () {
  'use strict';
  GeoWidget.register('ch13_so_sanh', function (ui, el) {
    var D = window.DA2W, st = { d: 15, c: 5, fs: 25, ft: 14, n: 12 }, u = {}, g = ui.group('Số ngày thi công (mô hình đơn giản)');
    [['d', 'Đào một đợt (ngày)', 3, 60, 1], ['c', 'Lắp và tháo chống thép mỗi tầng (ngày)', 0, 20, 1], ['fs', 'Đổ sàn và chờ đủ cường độ (ngày)', 7, 60, 1], ['ft', 'Mỗi tầng thân tòa nhà (ngày)', 5, 30, 1], ['n', 'Số tầng nổi', 1, 40, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['T', 'Tổng tiến độ: bottom-up · semi · top-down'], ['dt', 'Top-down nhanh hơn bottom-up'], ['w', 'w lớn nhất (mm): bu · std · td'], ['M', 'M lớn nhất (kNm/m): bu · std · td'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 415, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.d = D.num(st.d, 3, 60, 15); u.c = D.num(st.c, 0, 20, 5); u.fs = D.num(st.fs, 7, 60, 25); u.ft = D.num(st.ft, 5, 30, 14); u.n = Math.round(D.num(st.n, 1, 40, 12));
      var Tbu = 3 * u.d + 3 * u.c + 3 * u.fs + u.n * u.ft, Tstd = 3 * u.d + 3 * u.fs + u.n * u.ft, chain = 2 * u.d + 2 * u.fs, sup = u.n * u.ft, Ttd = u.fs + Math.max(chain, sup);
      var x0 = 40, w = 520, mx = Math.max(Tbu, Tstd, Ttd) * 1.05, X = function (t) { return x0 + w * t / mx; }, y = 50, h = 34, cols = [C.blue, C.orange, C.purple, C.green], i;
      function bar(yy, segs, hh) { var t = 0; segs.forEach(function (sg) { if (sg[0] > 0) K.el('rect', { x: X(t), y: yy, width: Math.max(1, X(t + sg[0]) - X(t)), height: hh || h, fill: cols[sg[1]], stroke: C.bg }); t += sg[0]; }); return t; }
      K.text(x0, y - 10, 'Bottom-up: ' + MK.f(Tbu, 0) + ' ngày', { 'font-size': 18, fill: C.text }); bar(y, [[3 * u.d, 0], [3 * u.c, 1], [3 * u.fs, 2], [sup, 3]]);
      K.text(x0, y + 74, 'Semi-top-down: ' + MK.f(Tstd, 0) + ' ngày', { 'font-size': 18, fill: C.text }); bar(y + 84, [[3 * u.d, 0], [3 * u.fs, 2], [sup, 3]]);
      K.text(x0, y + 158, 'Top-down: ' + MK.f(Ttd, 0) + ' ngày (thân và hố ngầm chạy song song)', { 'font-size': 18, fill: C.text });
      var tt = bar(y + 168, [[u.fs, 2]], 30); var q = X(u.fs);
      var t2 = 0; [[2 * u.d, 0], [2 * u.fs, 2]].forEach(function (sg) { K.el('rect', { x: X(u.fs + t2), y: y + 168, width: Math.max(1, X(u.fs + t2 + sg[0]) - X(u.fs + t2)), height: 30, fill: cols[sg[1]], stroke: C.bg }); t2 += sg[0]; });
      K.el('rect', { x: X(u.fs), y: y + 202, width: Math.max(1, X(u.fs + sup) - X(u.fs)), height: 30, fill: cols[3], stroke: C.bg });
      [['đào', 0], ['chống thép', 1], ['sàn', 2], ['thân', 3]].forEach(function (a, j) { K.el('rect', { x: x0 + j * 135, y: 300, width: 18, height: 18, fill: cols[a[1]] }); K.text(x0 + 24 + j * 135, 316, a[0], { 'font-size': 18, fill: C.text }); });
      K.text(x0, 350, 'BU = 3·đào + 3·chống + 3·sàn + thân', { 'font-size': 18, fill: C.muted }); K.text(x0, 374, 'semi = 3·đào + 3·sàn + thân', { 'font-size': 18, fill: C.muted }); K.text(x0, 398, 'TD = sàn B0 + max(2·đào + 2·sàn, thân)', { 'font-size': 18, fill: C.muted });
      var R = ['bu', 'std', 'td'].map(function (m) { return D.last(D.run(m, D.q, {})); });
      out('T', MK.f(Tbu, 0) + ' · ' + MK.f(Tstd, 0) + ' · ' + MK.f(Ttd, 0) + ' ngày'); out('dt', MK.f(Tbu - Ttd, 0) + ' ngày (' + MK.f((Tbu - Ttd) / Tbu * 100, 0) + ' %)');
      out('w', R.map(function (f) { return MK.f(f.wmax * 1000, 1); }).join(' · ')); out('M', R.map(function (f) { return MK.f(f.Mmax, 0); }).join(' · '));
      out('used', 'đào ' + MK.f(u.d, 0) + ', chống ' + MK.f(u.c, 0) + ', sàn ' + MK.f(u.fs, 0) + ', tầng ' + MK.f(u.ft, 0) + ' ngày; ' + u.n + ' tầng nổi');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
