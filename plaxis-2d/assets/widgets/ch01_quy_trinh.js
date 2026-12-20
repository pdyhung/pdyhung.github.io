/* ch01_quy_trinh.js — Tám bước của một bài toán PLAXIS, lệnh ở 8.6 và bản mới */
(function () {
  'use strict';
  var B = [
    ['Khai báo dự án', 'File ▸ New (General settings)', 'Project properties', 'Đơn vị, plane strain, 15 nút, kích thước', 0],
    ['Vẽ địa tầng', 'Geometry ▸ Geometry line', 'Soil › Create borehole', 'Ranh giới các lớp đất', 0],
    ['Vật liệu', 'Materials ▸ Soil & Interfaces, Plates…', 'Show materials', 'γ, E, ν, c, φ; EA, EI', 0],
    ['Kết cấu, tải', 'Geometry ▸ Plate, Anchor, Interface', 'Structures', 'Tường, chống, tiếp xúc, tải', 0],
    ['Chia lưới', 'Mesh ▸ Generate', 'Mesh › Generate mesh', 'Phần tử tam giác, làm mịn gần tường', 0],
    ['Điều kiện ban đầu', 'Initial conditions', 'Flow conditions; Initial phase', 'Mực nước, ứng suất K₀', 1],
    ['Tính theo giai đoạn', 'Calculations ▸ Phase, Calculate', 'Staged construction › Calculate', 'Đào, lắp chống, hạ nước', 1],
    ['Đọc và kiểm tra', 'Output, Curves', 'Output', 'Chuyển vị, M, Q, lực chống, Msf', 2]];
  GeoWidget.register('ch01_quy_trinh', function (ui, el) {
    var st = { k: 1 };
    var inp = ui.slider({ label: 'Bước số', min: 1, max: 8, step: 1, value: 1, decimals: 0, onInput: function (v) { st.k = Math.min(8, Math.max(1, Math.round(v))); draw(); } });
    var row = ui.row(''); ui.button(row, '◀ Lùi', function () { go(st.k - 1); }, 'chip'); ui.button(row, 'Tiếp ▶', function () { go(st.k + 1); }, 'chip');
    var out = ui.readout([['t', 'Bước'], ['n', 'Nhập gì'], ['c', 'Chương trình 8.6']]);
    function go(k) { st.k = Math.min(8, Math.max(1, k)); inp.set(st.k); draw(); }
    var K = MK.svg(ui, 600, 420, draw);
    function draw() {
      var C = K.C(), col = [C.blue, C.orange, C.green]; K.clear();
      B.forEach(function (b, i) {
        var r = Math.floor(i / 2), c = i % 2, x = 12 + c * 294, y = 12 + r * 70, on = i + 1 === st.k, cc = col[b[4]];
        var R = K.el('rect', { x: x, y: y, width: 282, height: 56, rx: 10, fill: on ? cc : C.panel, stroke: cc, 'stroke-width': on ? 3 : 1.5, style: 'cursor:pointer' });
        var t = K.text(x + 14, y + 35, (i + 1) + '. ' + b[0], { 'font-size': 21, 'font-weight': on ? 700 : 400, fill: on ? C.bg : C.text, style: 'cursor:pointer' });
        [R, t].forEach(function (e) { e.addEventListener('click', function () { go(i + 1); }); });
      });
      var b = B[st.k - 1];
      K.el('rect', { x: 12, y: 300, width: 576, height: 108, rx: 10, fill: 'none', stroke: C.border });
      K.text(26, 334, 'PLAXIS 8.6', { fill: C.muted, 'font-size': 18 }); K.text(140, 334, b[1], { 'font-size': 20 });
      K.text(26, 364, 'Bản mới', { fill: C.muted, 'font-size': 18 }); K.text(140, 364, b[2], { 'font-size': 20 });
      K.text(26, 394, 'Nội dung', { fill: C.muted, 'font-size': 18 }); K.text(140, 394, b[3], { 'font-size': 20 });
      out('t', st.k + '/8'); out('n', b[0]); out('c', ['Input', 'Input → Calculations', 'Output, Curves'][b[4]]);
    }
    draw(); el.__debug = function () { return st; };
  });
})();
