/* ch07_giao.js — Intersect Faces nhìn theo mặt cắt: hộp và thanh đâm xuyên, giao một chiều hay hai chiều. */
(function () {
  'use strict';
  GeoWidget.register('ch07_giao', function (ui, el) {
    var st = { cmd: 'box', hidden: false, del: true };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;max-width:560px;margin:0 auto'; ui.stage.appendChild(box);
    var BLUE = '#1f5fe0', ORG = '#e8590c';
    function seg(x1, y1, x2, y2, c, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="5"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
    function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="#f2c200" stroke="#1b1f24"/>'; }
    function draw() {
      var cutA = false, cutB = false, ghost = false;
      if (!st.hidden) {
        if (st.cmd === 'box') cutA = true; else if (st.cmd === 'both') cutA = cutB = true; else if (st.cmd === 'bar') cutB = true; else if (st.cmd === 'sel') ghost = true;
      }
      var dA = st.del && cutA, dB = st.del && cutB, s = '';
      /* A: hộp [80,340]×[70,230]; B: thanh [250,480]×[120,180] */
      s += seg(80, 70, 340, 70, BLUE) + seg(80, 70, 80, 230, BLUE) + seg(80, 230, 340, 230, BLUE) + seg(340, 70, 340, 120, BLUE) + seg(340, 180, 340, 230, BLUE);
      if (!dA) s += seg(340, 120, 340, 180, BLUE);
      s += seg(340, 120, 480, 120, ORG) + seg(480, 120, 480, 180, ORG) + seg(340, 180, 480, 180, ORG);
      if (!dB) s += seg(250, 120, 340, 120, ORG) + seg(250, 180, 340, 180, ORG) + seg(250, 120, 250, 180, ORG);
      if (cutA) s += dot(340, 120) + dot(340, 180);
      else if (cutB) s += dot(340, 120) + dot(340, 180);
      if (ghost) s += '<path d="M340 50V250" stroke="#d92d20" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/><text x="340" y="40" text-anchor="middle" font-size="14" fill="#d92d20">nét giao nằm ngoài, khối không bị chia</text>';
      box.innerHTML = '<svg viewBox="0 0 560 290" width="100%" role="img" aria-label="Mặt cắt hộp và thanh giao nhau"><rect width="560" height="290" fill="#f4f5f2" rx="8"/>' + s +
        '<text x="100" y="260" font-size="16" fill="' + BLUE + '">component Hộp</text><text x="380" y="210" font-size="16" fill="' + ORG + '">component Thanh</text></svg>';
      var res;
      if (st.hidden) res = 'không ra nét nào: khối kia đang bị ẩn';
      else if (ghost) res = 'có nét nhưng hai khối vẫn nguyên';
      else if (!st.del) res = 'đã chia mặt, chưa xóa phần thừa';
      else if (dA && dB) res = 'sạch: hai vỏ nối khít, không thủng';
      else if (dA) res = 'hộp đã khoét, ruột thanh còn thò vào trong';
      else res = 'đã cắt thanh, hộp chưa có lỗ (còn mặt chắn)';
      out('cut', st.hidden || ghost ? 'không khối nào' : cutA && cutB ? 'cả hai' : cutA ? 'chỉ Hộp' : 'chỉ Thanh');
      out('res', res);
    }
    ui.select({ label: 'Cách chạy lệnh', value: st.cmd, options: [['sel', 'Ở ngoài: chọn 2 component, With Selection'], ['box', 'Trong Hộp: Ctrl+A, With Model'], ['bar', 'Trong Thanh: Ctrl+A, With Model'], ['both', 'Làm trong cả hai, With Model']], onChange: function (v) { st.cmd = v; draw(); } });
    ui.checkbox('Lỗi: đang Hide Rest of Model (Ctrl+R)', st.hidden, function (v) { st.hidden = v; draw(); });
    ui.checkbox('Xóa phần nét thừa', st.del, function (v) { st.del = v; draw(); });
    var out = ui.readout([['cut', 'Khối được chia mặt'], ['res', 'Kết quả']]);
    draw(); el.__debug = function () { return st; };
  });
})();
