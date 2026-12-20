/* ch01_giao_dien.js — Cùng một việc nằm ở đâu trong 8.6 và trong bản mới */
(function () {
  'use strict';
  var OLD = ['Input', 'Calculations', 'Output', 'Curves'], NEW = ['Soil', 'Structures', 'Mesh', 'Flow cond.', 'Staged constr.', 'Output'];
  var V = [['Vẽ ranh giới lớp đất', 0, 0], ['Vẽ tường vây (plate)', 0, 1], ['Khai báo vật liệu đất', 0, 0], ['Làm mịn lưới quanh tường', 0, 2], ['Khai báo mực nước ban đầu', 0, 3], ['Tạo giai đoạn đào', 1, 4], ['Chọn kiểu tính (dẻo, cố kết, giảm c–φ)', 1, 4], ['Xem chuyển vị, nội lực', 2, 5], ['Vẽ đường cong chuyển vị – bước tính', 3, 5]];
  GeoWidget.register('ch01_giao_dien', function (ui, el) {
    var st = { k: 1 };
    ui.select({ label: 'Tôi muốn', value: '1', options: V.map(function (v, i) { return [String(i), v[0]]; }), onChange: function (v) { st.k = +v; num.set(st.k + 1); draw(); } });
    var num = ui.slider({ label: 'Hoặc chọn số', min: 1, max: V.length, step: 1, value: 2, decimals: 0, onInput: function (v) { st.k = Math.min(V.length, Math.max(1, Math.round(v))) - 1; draw(); } });
    var out = ui.readout([['v', 'Việc số'], ['o', 'PLAXIS 8.6'], ['n', 'Bản mới']]);
    var K = MK.svg(ui, 600, 330, draw);
    function row(names, y, on, col, title, sub) {
      var C = K.C(), w = 576 / names.length; K.text(12, y - 12, title, { 'font-size': 20, 'font-weight': 700 }); K.text(588, y - 12, sub, { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      names.forEach(function (n, i) { var x = 12 + i * w, s = i === on; K.el('rect', { x: x + 2, y: y, width: w - 4, height: 62, rx: 8, fill: s ? col : C.panel, stroke: s ? col : C.border, 'stroke-width': 2 }); n.split(' ').forEach(function (p, j, a) { K.text(x + w / 2, y + (a.length > 1 ? 28 : 38) + j * 20, p, { 'font-size': names.length > 4 ? 18 : 21, 'text-anchor': 'middle', fill: s ? C.bg : C.text }); }); });
      return 12 + (on + 0.5) * w;
    }
    function draw() {
      var C = K.C(), v = V[st.k]; K.clear();
      var xa = row(OLD, 46, v[1], C.blue, 'PLAXIS 8.6', 'bốn chương trình'), xb = row(NEW, 250, v[2], C.orange, 'Bản mới', 'năm thẻ và Output');
      K.el('rect', { x: 60, y: 140, width: 480, height: 44, rx: 22, fill: C.fillGreen, stroke: C.green }); K.text(300, 169, v[0], { 'text-anchor': 'middle', 'font-size': 21 });
      K.arrow(Math.max(90, Math.min(510, xa)), 140, xa, 112, C.blue, 2); K.arrow(xb, 184, xb, 216, C.orange, 2);
      out('v', (st.k + 1) + '/' + V.length); out('o', OLD[v[1]]); out('n', ['Soil', 'Structures', 'Mesh', 'Flow conditions', 'Staged construction', 'Output'][v[2]]);
    }
    draw(); el.__debug = function () { return st; };
  });
})();
