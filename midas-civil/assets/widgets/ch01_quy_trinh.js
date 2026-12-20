/* ch01_quy_trinh.js — Quy trình một bài toán MIDAS: Tiền xử lý → Phân tích → Hậu xử lý */
(function () {
  'use strict';
  var STEPS = [
    ['Tiền xử lý', 'Đơn vị, kiểu kết cấu', 'Tools > Unit System; Model > Structure Type', 'Tools › Unit System; Structure › Type', 'Hệ đơn vị kN, m; mặt phẳng làm việc (3D hay X-Z)', 'Thanh trạng thái hiện đúng đơn vị'],
    ['Tiền xử lý', 'Vật liệu', 'Model > Properties > Material', 'Properties › Material', 'E, ν, γ, hệ số giãn nở nhiệt', 'Bảng Material: đúng E, trọng lượng riêng'],
    ['Tiền xử lý', 'Mặt cắt', 'Model > Properties > Section', 'Properties › Section', 'A, I, J của mặt cắt', 'Section Property: A, Iyy, Izz hợp lý'],
    ['Tiền xử lý', 'Nút và phần tử', 'Model > Node / Element; Structure Wizard', 'Node/Element; Structure › Wizard', 'Hình học: tọa độ nút, phần tử nối nút', 'Display số hiệu nút, phần tử; Shrink để soát nối'],
    ['Tiền xử lý', 'Điều kiện biên', 'Model > Boundary > Supports', 'Boundary › Supports', 'Gối: bậc tự do bị giữ', 'Đủ gối để kết cấu bất biến hình'],
    ['Tiền xử lý', 'Tải trọng', 'Load > Static Load Cases; Self Weight; Element Beam Loads', 'Load › Static Loads', 'Trường hợp tải, giá trị, hướng', 'Display tải; tổng tải bằng tay'],
    ['Phân tích', 'Chạy phân tích', 'Analysis > Perform Analysis (F5)', 'Analysis › Perform', 'Ma trận độ cứng, chuyển vị, nội lực', 'Cửa sổ Message: không có lỗi, cảnh báo singular'],
    ['Hậu xử lý', 'Tổ hợp tải trọng', 'Results > Combinations', 'Results › Load Combination', 'Tổ hợp TTGH cường độ, sử dụng', 'Hệ số tổ hợp đúng tiêu chuẩn'],
    ['Hậu xử lý', 'Đọc kết quả', 'Results > Reactions / Deformations / Forces', 'Results › Reactions, Deformations, Forces', 'Phản lực, chuyển vị, biểu đồ M, V, N', 'Tổng phản lực = tổng tải'],
    ['Hậu xử lý', 'Kiểm tra tay, báo cáo', 'Results > Result Tables; Tools > Report', 'Results › Result Tables', 'Bảng số liệu, xuất Excel', 'So với công thức tay (qL²/8, qL/2…)']
  ];
  GeoWidget.register('ch01_quy_trinh', function (ui, el) {
    var st = { i: 1 };
    var g = ui.group('Bước đang xem');
    var inp = ui.number({ label: 'Bước (1–10)', value: 1, min: 1, max: 10, step: 1, onChange: function (v) { st.i = Math.max(1, Math.min(10, Math.round(v))); draw(); } }, g);
    var row = ui.row();
    ui.button(row, '◀ Trước', function () { if (st.i > 1) { st.i--; inp.value = st.i; draw(); } }, 'btn secondary');
    ui.button(row, 'Sau ▶', function () { if (st.i < 10) { st.i++; inp.value = st.i; draw(); } }, 'btn');
    var out = ui.readout([['ph', 'Giai đoạn'], ['ten', 'Việc làm'], ['old', 'Menu (Civil 2006–2011)'], ['rib', 'Ribbon (bản mới)'], ['data', 'Dữ liệu tạo ra'], ['chk', 'Tự kiểm tra']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var bw = 104, bh = 120, gap = 14, x0 = 12, cols = function (k) { return k < 6 ? [C.blue, C.fillBlue] : k === 6 ? [C.orange, C.fillOrange] : [C.green, C.fillGreen]; };
      [['Tiền xử lý', C.blue], ['Phân tích', C.orange], ['Hậu xử lý', C.green]].forEach(function (p, j) { K.el('rect', { x: 14 + j * 196, y: 8, width: 18, height: 18, rx: 4, fill: p[1] }); K.text(40 + j * 196, 24, p[0], { 'font-size': 19, fill: p[1], 'font-weight': 700 }); });
      STEPS.forEach(function (s, k) {
        var row = k < 5 ? 0 : 1, c = k < 5 ? k : k - 5, x = x0 + c * (bw + gap) + (row ? 0 : 0), y = 50 + row * (bh + 46), on = k + 1 === st.i, cc = cols(k);
        K.el('rect', { x: x, y: y, width: bw, height: bh, rx: 10, fill: on ? cc[0] : cc[1], stroke: cc[0], 'stroke-width': on ? 3 : 1.5, style: 'cursor:pointer' }).addEventListener('click', function () { st.i = k + 1; inp.value = st.i; draw(); });
        K.text(x + bw / 2, y + 38, String(k + 1), { 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: on ? C.bg : cc[0], 'pointer-events': 'none' });
        var words = s[1].split(' '), lines = [], cur = '';
        words.forEach(function (w) { if ((cur + ' ' + w).trim().length > 11) { if (cur) lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) lines.push(cur);
        lines.forEach(function (ln, j) { K.text(x + bw / 2, y + 70 + j * 22, ln, { 'text-anchor': 'middle', 'font-size': 18, fill: on ? C.bg : C.text, 'pointer-events': 'none' }); });
        if (c < 4) K.arrow(x + bw + 1, y + bh / 2, x + bw + gap - 1, y + bh / 2, C.muted, 1.5);
      });
      K.poly([[x0 + 4 * (bw + gap) + bw / 2, 50 + bh], [x0 + 4 * (bw + gap) + bw / 2, 50 + bh + 23], [x0 + bw / 2, 50 + bh + 23], [x0 + bw / 2, 50 + bh + 40]], { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 1.5 });
      K.arrow(x0 + bw / 2, 50 + bh + 30, x0 + bw / 2, 50 + bh + 45, C.muted, 1.5);
      K.text(300, 392, 'Bấm vào một ô hoặc dùng nút Trước/Sau', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      var s = STEPS[st.i - 1];
      out('ph', s[0]); out('ten', st.i + '. ' + s[1]); out('old', s[2]); out('rib', s[3]); out('data', s[4]); out('chk', s[5]);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
