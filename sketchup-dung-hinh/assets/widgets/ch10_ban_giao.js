/* ch10_ban_giao.js — Bảng kiểm trước khi bàn giao: tích từng mục, hình mô hình và điểm đổi theo; kèm ước lượng group so với component. */
(function () {
  'use strict';
  GeoWidget.register('ch10_ban_giao', function (ui, el) {
    var items = [
      ['comp', 'Cửa sổ giống nhau là component', 15, 'Đang là các group rời: sửa một cửa thì các cửa khác không đổi, tệp nặng.'],
      ['face', 'Mọi mặt nhìn thấy là mặt phải', 15, 'Mảng mái còn mặt trái (xanh xám): Reverse Faces.'],
      ['axis', 'Trục component đặt đúng', 10, 'Trục của cửa lệch: khung bao xiên, chèn và Scale khó.'],
      ['line', 'Không còn nét thừa', 10, 'Còn nét thừa trên tường: xem khung dây hoặc X-ray rồi Eraser.'],
      ['purge', 'Đã Purge Unused', 10, 'Còn định nghĩa, vật liệu, layer không dùng làm tệp nặng.'],
      ['tag', 'Chia Layer (Tag), ẩn được cây', 10, 'Cây, đồ trang trí chưa tách layer riêng.'],
      ['scene', 'Đã lưu các cảnh (Scenes)', 10, 'Chưa có cảnh: người nhận phải tự tìm góc nhìn.'],
      ['style', 'Style nhẹ (tắt Profiles)', 10, 'Profiles đang bật: nét viền dày, máy xoay chậm.'],
      ['save', 'Lưu bản có tên rõ, đúng phiên bản', 10, 'Chưa Save As bản bàn giao: dễ ghi đè hoặc người nhận không mở được.']
    ];
    var st = { done: {}, k: 18, faces: 350 };
    var NS = 'http://www.w3.org/2000/svg';
    var box = document.createElement('div'); box.style.cssText = 'width:100%;padding:8px;box-sizing:border-box'; ui.stage.appendChild(box);
    ui.stage.style.minHeight = '0';
    function P(pts, fill, extra) { return '<polygon points="' + pts + '" style="fill:' + fill + ';stroke:var(--text);stroke-width:' + (st.done.style ? 1 : 3.5) + '" ' + (extra || '') + '/>'; }
    function L(x1, y1, x2, y2, col, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + col + ';stroke-width:2"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
    function T(x, y, s, col, anchor) { return '<text x="' + x + '" y="' + y + '" style="fill:' + (col || 'var(--text)') + ';font-size:15px" text-anchor="' + (anchor || 'middle') + '">' + s + '</text>'; }
    function draw() {
      var d = st.done, s = '';
      var wall = 'var(--surface)', blue = '#9aa7bd', roof = d.face ? '#e8e4da' : blue;
      s += '<rect x="0" y="0" width="420" height="300" style="fill:none"/>';
      s += L(10, 250, 410, 250, 'var(--muted)');
      s += P('70,120 290,120 290,250 70,250', wall) + P('290,120 360,90 360,220 290,250', wall);
      s += P('55,120 130,55 310,55 305,120', roof) + P('305,120 310,55 375,90 360,90', d.face ? '#d8d3c6' : blue);
      var cols = d.comp ? ['#8ecae6', '#8ecae6', '#8ecae6', '#8ecae6'] : ['#8ecae6', '#c5a3e0', '#f4b183', '#a8d5a2'];
      [[95, 135], [215, 135], [95, 195], [215, 195]].forEach(function (p, i) {
        s += P(p[0] + ',' + p[1] + ' ' + (p[0] + 50) + ',' + p[1] + ' ' + (p[0] + 50) + ',' + (p[1] + 40) + ' ' + p[0] + ',' + (p[1] + 40), cols[i]);
      });
      s += P('160,190 200,190 200,250 160,250', '#b0793f');
      var ang = d.axis ? 0 : 24, c = Math.cos(ang * Math.PI / 180), n = Math.sin(ang * Math.PI / 180);
      s += L(95, 175, 95 + 34 * c, 175 - 34 * n, '#d92d20') + L(95, 175, 95 - 34 * n, 175 - 34 * c, '#1f5fe0');
      if (!d.line) s += L(75, 130, 150, 245, '#d92d20') + L(245, 122, 285, 180, '#d92d20') + L(300, 130, 355, 180, '#d92d20');
      if (!d.tag) s += '<circle cx="385" cy="195" r="28" style="fill:#86b96b;stroke:var(--text)"/>' + L(385, 223, 385, 250, 'var(--text)');
      else s += T(385, 232, 'cây: ẩn', 'var(--muted)');
      if (d.scene) s += '<rect x="10" y="10" width="62" height="20" style="fill:var(--surface);stroke:var(--text)"/>' + T(41, 25, 'Scene 1') + '<rect x="76" y="10" width="62" height="20" style="fill:var(--surface);stroke:var(--text)"/>' + T(107, 25, 'Scene 2');
      s += T(210, 278, d.save ? 'nha_pho_v3_ban_giao.skp' : 'Untitled.skp', d.save ? 'var(--text)' : '#d92d20');
      if (!d.purge) s += T(410, 25, 'còn rác chưa purge', '#d92d20', 'end');
      box.innerHTML = '<svg viewBox="0 0 420 290" role="img" aria-label="Mô hình nhà đang được kiểm tra" style="width:100%;max-width:520px;height:auto;display:block;margin:auto">' + s + '</svg>';
      var score = 0, first = null;
      items.forEach(function (it) { if (d[it[0]]) score += it[2]; else if (!first) first = it; });
      var uniq = d.comp ? st.faces : st.faces * st.k;
      out('score', score + ' / 100');
      out('verdict', score === 100 ? 'Sẵn sàng bàn giao.' : first[3]);
      out('faces', (st.faces * st.k).toLocaleString('vi-VN') + ' mặt');
      out('def', uniq.toLocaleString('vi-VN') + ' mặt');
    }
    var g1 = ui.group('Bảng kiểm');
    var boxes = items.map(function (it) { return ui.checkbox(it[1] + ' (' + it[2] + ' đ)', false, function (v) { st.done[it[0]] = v; draw(); }, g1); });
    var g2 = ui.group('Cửa sổ (số liệu ví dụ)');
    ui.number({ label: 'Số cửa giống nhau', value: st.k, min: 1, max: 60, step: 1, onChange: function (v) { st.k = Math.round(v); draw(); } }, g2);
    ui.number({ label: 'Số mặt mỗi cửa', value: st.faces, min: 10, max: 2000, step: 10, onChange: function (v) { st.faces = Math.round(v); draw(); } }, g2);
    var out = ui.readout([['score', 'Điểm kiểm tra'], ['verdict', 'Việc cần làm tiếp'], ['faces', 'Mặt trong cảnh (mọi bản)'], ['def', 'Mặt phải lưu trong tệp']]);
    draw();
    el.__debug = function () { return Object.assign({}, st); };
  });
})();
