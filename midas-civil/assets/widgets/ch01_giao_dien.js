/* ch01_giao_dien.js — Sơ đồ cửa sổ làm việc của MIDAS/Civil */
(function () {
  'use strict';
  var R = [
    ['Menu chính / Ribbon', 'Main Menu', 'Mọi lệnh của chương trình, xếp theo nhóm File, Model, Load, Analysis, Results… Bản mới thay bằng các thẻ ribbon.', 0, 0, 900, 46],
    ['Thanh công cụ', 'Toolbar / Icon Menu', 'Biểu tượng của lệnh hay dùng: chọn, kích hoạt, góc nhìn, hiển thị.', 0, 46, 900, 40],
    ['Menu cây', 'Tree Menu', 'Bốn thẻ: Menu (quy trình), Table (dữ liệu dạng bảng), Group (nhóm), Works (dữ liệu đã nhập, sửa bằng kéo thả).', 0, 86, 200, 300],
    ['Cửa sổ mô hình', 'Model View', 'Vẽ mô hình, tải trọng và kết quả; có thể mở nhiều cửa sổ cùng chung một cơ sở dữ liệu.', 200, 86, 520, 220],
    ['Cửa sổ thuộc tính / bảng', 'Table Window', 'Xem và sửa dữ liệu, kết quả ở dạng bảng; sắp xếp, lọc, sao chép sang Excel.', 720, 86, 180, 220],
    ['Cửa sổ thông báo', 'Message Window', 'Thông tin khi mô hình hóa và khi phân tích: cảnh báo, lỗi, các bước giải.', 200, 306, 700, 80],
    ['Thanh trạng thái', 'Status Bar', 'Tọa độ con trỏ, hệ tọa độ đang dùng, ĐƠN VỊ (đổi nhanh tại đây), bắt điểm, lọc chọn.', 0, 386, 900, 40]
  ];
  GeoWidget.register('ch01_giao_dien', function (ui, el) {
    var st = { i: 4 };
    var g = ui.group('Vùng đang xem');
    var inp = ui.number({ label: 'Vùng số (1–7)', value: st.i, min: 1, max: 7, step: 1, onChange: function (v) { st.i = Math.max(1, Math.min(7, Math.round(v))); draw(); } }, g);
    var out = ui.readout([['vi', 'Tên tiếng Việt'], ['en', 'Tên trong MIDAS'], ['fn', 'Chức năng']]);
    var K = MK.svg(ui, 900, 430, draw);
    function draw() {
      var C = K.C(); K.clear();
      R.forEach(function (r, k) {
        var on = k + 1 === st.i;
        K.el('rect', { x: r[3] + 2, y: r[4] + 2, width: r[5] - 4, height: r[6] - 4, rx: 6, fill: on ? C.fillOrange : C.panel, stroke: on ? C.orange : C.border, 'stroke-width': on ? 3 : 1.5, style: 'cursor:pointer' })
          .addEventListener('click', function () { st.i = k + 1; inp.value = st.i; draw(); });
        var cy = r[4] + Math.min(r[6] / 2 + 8, 38); var lab = (k + 1) + '. ' + r[1]; if (r[5] < 220 && lab.length > 12) { var sp = lab.indexOf(' ', 3); K.text(r[3] + r[5] / 2, cy, lab.slice(0, sp), { 'text-anchor': 'middle', 'font-size': 24, fill: on ? C.orange : C.text, 'font-weight': on ? 700 : 400, 'pointer-events': 'none' }); K.text(r[3] + r[5] / 2, cy + 28, lab.slice(sp + 1), { 'text-anchor': 'middle', 'font-size': 24, fill: on ? C.orange : C.text, 'font-weight': on ? 700 : 400, 'pointer-events': 'none' }); return; }
        K.text(r[3] + r[5] / 2, cy, lab, { 'text-anchor': 'middle', 'font-size': r[6] < 50 ? 22 : 26, 'font-weight': on ? 700 : 400, fill: on ? C.orange : C.text, 'pointer-events': 'none' });
      });
      /* phác mô hình dầm trong cửa sổ mô hình */
      var y = 230; K.line(260, y, 660, y, { stroke: C.blue, 'stroke-width': 4 });
      for (var k = 0; k <= 8; k++) K.circle(260 + k * 50, y, 4, { fill: C.blue });
      K.poly([[260, y + 4], [248, y + 26], [272, y + 26]], { fill: 'none', stroke: C.text }); K.poly([[660, y + 4], [648, y + 26], [672, y + 26]], { fill: 'none', stroke: C.text }); K.circle(660, y + 30, 4, { fill: 'none', stroke: C.text });
      for (k = 0; k <= 8; k++) K.arrow(260 + k * 50, y - 46, 260 + k * 50, y - 8, C.red, 1.5);
      K.line(260, y - 46, 660, y - 46, { stroke: C.red });
      var r = R[st.i - 1]; out('vi', st.i + '. ' + r[0]); out('en', r[1]); out('fn', r[2]);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
