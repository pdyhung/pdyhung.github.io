/* ch01_entity.js — Bảng Entity Info: chọn mặt → diện tích; chọn group kín → thể tích; chọn component → số bản trong mô hình. */
(function () {
  'use strict';
  GeoWidget.register('ch01_entity', function (ui, el) {
    var st = { a: 3000, b: 2000, h: 2000, n: 5, pick: 'faces', unit: 'm' };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function f(x, d) { return String(+x.toFixed(d == null ? 2 : d)).replace('.', ','); }
    function P(x, y, z, k) { return [70 + (x + y * 0.55) * k, 195 - (z + y * 0.35) * k]; }
    function poly(pts, fill, sel) { return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + (sel ? '#0050ff' : '#222') + '" stroke-width="' + (sel ? 2.5 : 1.2) + '" stroke-linejoin="round"/>'; }
    function draw() {
      var k = 280 / Math.max(st.a + st.b * 0.55, (st.h + st.b * 0.35) * 1.65);
      var a = st.a, b = st.b, h = st.h, faces = st.pick === 'faces', grp = st.pick === 'group';
      var s = '<svg viewBox="0 0 420 330" width="100%" role="img" aria-label="Khối hộp và bảng Entity Info" style="display:block">';
      var F = [P(0, 0, 0, k), P(a, 0, 0, k), P(a, 0, h, k), P(0, 0, h, k)], T = [P(0, 0, h, k), P(a, 0, h, k), P(a, b, h, k), P(0, b, h, k)], R = [P(a, 0, 0, k), P(a, b, 0, k), P(a, b, h, k), P(a, 0, h, k)];
      s += poly(F, faces ? '#a5c8ff' : '#f4f1ea', faces || grp) + poly(R, faces ? '#8ab4f8' : '#d8d4c8', faces || grp) + poly(T, '#e9e6dc', grp);
      if (st.pick === 'comp') {
        s = s.slice(0, s.indexOf('<polygon'));
        for (var i = 0; i < st.n; i++) {
          var x = 62 + (i % 5) * 62, y = 15 + Math.floor(i / 5) * 95, on = i === 0;
          s += '<rect x="' + x + '" y="' + y + '" width="44" height="80" fill="#b0793f" stroke="' + (on ? '#0050ff' : '#222') + '" stroke-width="' + (on ? 3 : 1) + '"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="28" height="32" fill="#8ecae6" stroke="#222"/><circle cx="' + (x + 36) + '" cy="' + (y + 52) + '" r="3" fill="#222"/>';
        }
      }
      var head, rows;
      var area = (a * h + b * h) / (st.unit === 'm' ? 1e6 : 1), vol = a * b * h / (st.unit === 'm' ? 1e9 : 1);
      var au = st.unit === 'm' ? ' m²' : ' mm²', vu = st.unit === 'm' ? ' m³' : ' mm³';
      var big = function (v) { return st.unit === 'm' ? f(v) : Math.round(v).toLocaleString('vi-VN'); };
      if (faces) { head = '2 Faces'; rows = [['Area', big(area) + au]]; }
      else if (grp) { head = 'Solid Group (1 in model)'; rows = [['Volume', big(vol) + vu]]; }
      else { head = 'Component (' + st.n + ' in model)'; rows = [['Definition', 'Cua_di_mot_canh'], ['Đang chọn', '1 bản']]; }
      s += '<rect x="10" y="214" width="400" height="' + (54 + rows.length * 27) + '" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="24" y="237" font-size="17" font-weight="700" fill="var(--text)">▾ Entity Info</text><text x="24" y="260" font-size="17" fill="var(--text)">' + head + '</text>';
      rows.forEach(function (r, i) { s += '<text x="24" y="' + (286 + i * 27) + '" font-size="16" fill="var(--muted)">' + r[0] + ':</text><text x="140" y="' + (286 + i * 27) + '" font-size="16" fill="var(--text)">' + r[1] + '</text>'; });
      box.innerHTML = s + '</svg>';
      out('sel', head);
      out('val', faces ? big(area) + au : grp ? big(vol) + vu : st.n + ' bản');
      out('calc', faces ? 'a × h + b × h (mặt trước + mặt phải)' : grp ? 'a × b × h' : 'đếm mọi bản của cùng một định nghĩa');
    }
    ui.select({ label: 'Đang chọn', value: st.pick, options: [['faces', 'Mặt trước và mặt phải'], ['group', 'Group kín (solid)'], ['comp', 'Một bản component cửa']], onChange: function (v) { st.pick = v; draw(); } });
    ui.select({ label: 'Đơn vị của mô hình', value: st.unit, options: [['m', 'm'], ['mm', 'mm']], onChange: function (v) { st.unit = v; draw(); } });
    var g = ui.group('Kích thước khối (mm)');
    [['a', 'Dài a'], ['b', 'Sâu b'], ['h', 'Cao h']].forEach(function (p) { ui.number({ label: p[1], value: st[p[0]], min: 500, max: 10000, step: 100, onChange: function (v) { st[p[0]] = v; draw(); } }, g); });
    ui.number({ label: 'Số bộ cửa trong mô hình', value: st.n, min: 1, max: 10, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } });
    var out = ui.readout([['sel', 'Tiêu đề bảng'], ['val', 'Giá trị đọc được'], ['calc', 'Cách tính']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
