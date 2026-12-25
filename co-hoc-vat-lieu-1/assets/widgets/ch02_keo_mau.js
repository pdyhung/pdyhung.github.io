/* Chương 2 bài 3: kéo mẫu thép — ứng suất danh nghĩa và ứng suất thực. Đường cong minh họa VL.cong.thep.
   Trước khi thắt: A = A0/(1+ε). Sau khi thắt (ε > 0,2): tiết diện ở chỗ thắt co nhanh hơn (mô hình minh họa). */
(function () {
  'use strict';
  var EU = 0.2, EF = 0.26, D0 = 10, A0 = Math.PI * D0 * D0 / 4;
  var tiLe = function (e) { if (e <= EU) return 1 / (1 + e); var u = (e - EU) / (EF - EU); return 1 / (1 + EU) - (1 / (1 + EU) - 0.55) * Math.pow(u, 1.4); };
  GeoWidget.register('ch02_keo_mau', function (ui, el) {
    var st = { e: 0.1 }, B, H = null;
    var X = function (e) { return e * 100; }, Y = function (s) { return s / 25; };
    var s1 = ui.slider({ label: 'Biến dạng danh nghĩa ε', min: 0, max: 26, step: 0.5, value: st.e * 100, decimals: 1, unit: '%', onInput: function (v) { dat(v / 100); } });
    var row = ui.row();
    [['Đàn hồi', 0.001], ['Tái bền', 0.1], ['Lực lớn nhất', 0.2], ['Sắp đứt', 0.26]].forEach(function (q) { ui.button(row, q[0], function () { dat(q[1]); s1.set(+(q[1] * 100).toFixed(1)); }, 'chip'); });
    ui.button(row, '↺ Đặt lại', function () { dat(0.1); s1.set(10); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực kéo F'], ['A', 'Tiết diện nhỏ nhất A'], ['dn', 'σ danh nghĩa = F/A0'], ['t', 'σ thực = F/A'], ['et', 'ε thực (chỗ co nhất)'], ['g', 'Giai đoạn']]);
    B = GeoWidget.board2d(ui, { bbox: [-4, 31, 40, -9], keepAspect: false, ratio: 0.68, aria: 'Mẫu kéo và hai đường cong ứng suất' });
    function tinh(e) { var s = VL.cong.thep(e), a = tiLe(e); return { s: s, a: a, t: s / a, F: s * A0 / 1000 }; }
    function dat(e) { st.e = Math.max(0, Math.min(EF, e)); if (H) H.moveTo([X(st.e), 0]); ve(); }
    function ve() {
      var r = tinh(st.e), e = st.e;
      out('F', CO.s(r.F, 2) + ' kN'); out('A', CO.s(A0 * r.a, 1) + ' mm²'); out('dn', CO.s(r.s, 0) + ' MPa'); out('t', CO.s(r.t, 0) + ' MPa');
      out('et', CO.s(Math.log(1 / r.a), 3));
      out('g', e <= 0.00125 ? 'Đàn hồi' : e <= 0.015 ? 'Chảy' : e <= EU ? 'Tái bền (co đều)' : 'Thắt cục bộ');
      if (B && B.board) B.board.update();
    }
    function duong(k) { var l = [], i; for (i = 0; i <= 260; i++) { var e = EF * Math.pow(i / 260, 1.6), r = tinh(e); l.push([X(e), Y(k ? r.t : r.s)]); } return l; }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [28, 0]], [[0, 0], [0, 30]]], { color: C.muted, width: 1.5 });
      [200, 400, 600].forEach(function (v) { CO.draw(board, [[[0, Y(v)], [27, Y(v)]]], { color: C.border, width: 1 }); CO.text(board, [-1.6, Y(v)], String(v), C.muted, { fontSize: 12 }); });
      [10, 20].forEach(function (v) { CO.draw(board, [[[v, -0.3], [v, 0.3]]], { color: C.muted }); CO.text(board, [v, -1.3], v + '%', C.muted, { fontSize: 12 }); });
      CO.text(board, [28, -1.3], 'ε', C.muted); CO.text(board, [2.6, 30], 'σ (MPa)', C.muted);
      CO.draw(board, [duong(false)], { color: C.blue, width: 3 }); CO.draw(board, [duong(true)], { color: C.green, width: 3, dash: 2 });
      CO.text(board, [21, Y(330)], 'danh nghĩa', C.blue); CO.text(board, [15, Y(590)], 'thực', C.green);
      CO.draw(board, function () { var r = tinh(st.e); return [[[X(st.e), 0], [X(st.e), Y(r.t)]]]; }, { color: C.muted, width: 1, dash: 2 });
      var cham = function (k, color) { CO.draw(board, function () { var r = tinh(st.e), y = Y(k ? r.t : r.s), x = X(st.e); return [[[x - 0.45, y], [x, y + 0.55], [x + 0.45, y], [x, y - 0.55], [x - 0.45, y]]]; }, { color: color, fill: color, opacity: 1, width: 2 }); };
      cham(false, C.blue); cham(true, C.green);
      /* mẫu kéo đứng bên phải: chiều dài (1+ε), đường kính giữa theo tỉ lệ tiết diện */
      CO.draw(board, function () {
        var e = st.e, L = 14 * (1 + e), x0 = 34.5, y0 = 3, w = 2.2, wd = w / Math.sqrt(1 + Math.min(e, EU)), wn = w * Math.sqrt(tiLe(e)), trai = [], phai = [], i;
        for (i = 0; i <= 40; i++) { var u = i / 40, y = y0 + L * u, b = wd - (wd - wn) * Math.exp(-Math.pow((u - 0.5) / 0.11, 2)); trai.push([x0 - b, y]); phai.push([x0 + b, y]); }
        var dau = [[x0 + wd, y0 + L], [x0 + 3.2, y0 + L], [x0 + 3.2, y0 + L + 2], [x0 - 3.2, y0 + L + 2], [x0 - 3.2, y0 + L], [x0 - wd, y0 + L]];
        var chan = [[x0 - wd, y0], [x0 - 3.2, y0], [x0 - 3.2, y0 - 2], [x0 + 3.2, y0 - 2], [x0 + 3.2, y0], [x0 + wd, y0]];
        return [trai.concat(dau.slice().reverse(), phai.slice().reverse(), chan.slice().reverse())];
      }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.force(board, function () { return [34.5, 5 + 14 * (1 + st.e)]; }, function () { return [0, tinh(st.e).s > 0 ? 3.4 : 0]; }, C.blue, { label: 'F', off: 1 });
      H = board.create('point', [X(st.e), 0], { name: '', size: 6, color: C.orange });
      H.on('drag', function () { var e = Math.max(0, Math.min(EF, Math.round(H.X() * 2) / 200)); st.e = e; H.moveTo([X(e), 0]); s1.set(+(e * 100).toFixed(1)); ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({ kq: tinh(st.e) }, st); };
  });
})();
