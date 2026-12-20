/* ch08_gop_lop.js — Ba hố khoan → mặt cắt tính toán: độ sâu đáy lớp trung bình và độ lệch giữa các hố (số liệu Đồ án 1) */
(function () {
  'use strict';
  GeoWidget.register('ch08_gop_lop', function (ui, el) {
    var NAMES = ['Đất san lấp', 'Sét dẻo mềm', 'Cát mịn chặt vừa', 'Cát lẫn sét', 'Sét nửa cứng'];
    var st = { bh: [[1.5, 6, 14, 32], [2, 6.5, 13, 33], [1, 5.5, 15, 31]] }, inputs = [];
    st.bh.forEach(function (b, j) {
      var g = ui.group('Hố khoan BK' + (j + 1) + ': độ sâu đáy lớp (m)');
      b.forEach(function (v, i) {
        var n = ui.number({ label: 'Đáy lớp ' + (i + 1), value: v, min: 0.5, max: 60, step: 0.5, onChange: function (x) {
          var t = b.slice(); t[i] = x;
          for (var k = 1; k < t.length; k++) if (t[k] - t[k - 1] < 0.4) { n.classList.add('invalid'); n.title = 'Đáy lớp sau phải sâu hơn đáy lớp trước ít nhất 0,5 m'; return; }
          n.classList.remove('invalid'); n.title = ''; b[i] = x; draw();
        } }, g);
        inputs.push(n);
      });
    });
    var out = ui.readout([['d1', 'Đáy lớp 1'], ['d2', 'Đáy lớp 2'], ['d3', 'Đáy lớp 3'], ['d4', 'Đáy lớp 4'], ['w', 'Lớp lệch nhiều nhất'], ['kl', 'Nhận xét']]);
    var K = MK.svg(ui, 600, 470, draw);
    function mean(i) { return (st.bh[0][i] + st.bh[1][i] + st.bh[2][i]) / 3; }
    function spread(i) { var a = [st.bh[0][i], st.bh[1][i], st.bh[2][i]]; return Math.max.apply(null, a) - Math.min.apply(null, a); }
    function draw() {
      var C = K.C(); K.clear(); var y0 = 70, s = 8.2, zmax = 40, cols = [[70, 85], [170, 85], [270, 85], [395, 100]], i, j;
      function bounds(arr) { return [0].concat(arr).concat([zmax]); }
      for (j = 0; j < 4; j++) {
        var arr = j < 3 ? st.bh[j] : [mean(0), mean(1), mean(2), mean(3)], b = bounds(arr);
        K.text(cols[j][0] + cols[j][1] / 2, 34, j < 3 ? 'BK' + (j + 1) : 'Tính toán', { 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold' });
        for (i = 0; i < 5; i++) {
          var za = Math.min(b[i], zmax), zb = Math.min(b[i + 1], zmax);
          K.el('rect', { x: cols[j][0], y: y0 + za * s, width: cols[j][1], height: Math.max(0, (zb - za) * s), fill: PK.col(C, i), stroke: C.border });
          if (j === 3 && zb - za > 2.6) K.text(cols[j][0] + cols[j][1] / 2, y0 + (za + zb) / 2 * s + 6, 'Lớp ' + (i + 1), { 'text-anchor': 'middle', 'font-size': 18 });
        }
      }
      for (i = 0; i < 4; i++) {
        for (j = 0; j < 2; j++) K.line(cols[j][0] + cols[j][1], y0 + st.bh[j][i] * s, cols[j + 1][0], y0 + st.bh[j + 1][i] * s, { stroke: C.muted, 'stroke-dasharray': '4 4' });
        K.line(cols[2][0] + cols[2][1], y0 + st.bh[2][i] * s, cols[3][0], y0 + mean(i) * s, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        K.text(cols[3][0] + cols[3][1] + 8, y0 + mean(i) * s + 6, '−' + MK.f(mean(i), 1).replace('−', '') + ' m', { 'font-size': 18, fill: C.red });
      }
      for (i = 0; i <= 40; i += 10) { K.text(66, y0 + i * s + 6, MK.f(i, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      K.text(66, 56, 'z (m)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var worst = 0, wi = 0;
      for (i = 0; i < 4; i++) {
        var th = mean(i) - (i ? mean(i - 1) : 0), r = spread(i) / th; if (r > worst) { worst = r; wi = i; }
        out('d' + (i + 1), '−' + MK.f(mean(i), 2).replace('−', '') + ' m (chênh ' + MK.f(spread(i), 1) + ' m)');
      }
      out('w', 'Lớp ' + (wi + 1) + ': chênh ' + MK.f(worst * 100, 0) + ' % bề dày');
      out('kl', worst > 0.5 ? 'Chênh lớn: xem lại, chọn hố khoan sát mặt cắt' : 'Dùng giá trị trung bình được');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
