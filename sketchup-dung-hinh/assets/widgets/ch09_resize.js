/* ch09_resize.js — Tape Measure: đo rồi gõ số để đổi tỉ lệ cả mô hình; so với Scale theo hệ số làm tròn và lỗi dấu +. */
(function () {
  'use strict';
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;max-width:' + w + 'px;margin:auto" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + Math.round((o.s || 16) * (window.innerWidth < 600 ? 1.35 : 1)) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || 'var(--text)') + '">' + t + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pg(p, fill, st, w, d) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + (st || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function screen(ui) { var b = document.createElement('div'); b.style.width = '100%'; ui.stage.appendChild(b); ui.stage.style.minHeight = '0'; return b; }
  GeoWidget.register('ch09_resize', function (ui, el) {
    var st = { cur: 2172, want: 2700, way: 'tape', plus: false, inside: false };
    var box = screen(ui);
    ui.select({ label: 'Cách đổi', value: st.way, options: [['tape', 'Tape Measure: đo rồi gõ số'], ['k2', 'Scale hệ số làm tròn 2 chữ số'], ['k3', 'Scale hệ số làm tròn 3 chữ số']], onChange: function (v) { st.way = v; draw(); } });
    var g = ui.group('Số liệu (mm)');
    ui.number({ label: 'Đo được', value: st.cur, min: 500, max: 6000, step: 1, onChange: function (v) { st.cur = v; draw(); } }, g);
    ui.number({ label: 'Muốn thành', value: st.want, min: 500, max: 6000, step: 1, onChange: function (v) { st.want = v; draw(); } }, g);
    ui.checkbox('Con trỏ đang có dấu + (chế độ tạo gióng)', false, function (v) { st.plus = v; draw(); });
    ui.checkbox('Đang mở sửa bên trong group khối nhà', false, function (v) { st.inside = v; draw(); });
    var out = ui.readout([['k', 'Hệ số'], ['h', 'Chiều cao khối nhà'], ['w', 'Hàng rào bên cạnh'], ['nx', 'Kết quả']]);
    function draw() {
      var exact = st.want / st.cur, k = exact;
      if (st.way === 'k2') k = Math.round(exact * 100) / 100;
      if (st.way === 'k3') k = Math.round(exact * 1000) / 1000;
      var guide = st.way === 'tape' && st.plus;
      var kh = guide ? 1 : k, kf = guide ? 1 : (st.way === 'tape' && st.inside ? 1 : k);
      var H = st.cur * kh;
      var sc = 260 / Math.max(st.cur, st.want, H, st.cur * kf, 3000), base = 300;
      function house(x, m, fill, dash) { var w = 2600 * m * sc * 0.75, h = st.cur * m * sc; return pg([[x, base], [x + w, base], [x + w, base - h], [x, base - h]], fill, 'var(--text)', 1.5, dash) + pg([[x - 12, base - h], [x + w / 2, base - h - 30 * m], [x + w + 12, base - h]], fill, 'var(--text)', 1.5, dash); }
      var s = ln(20, base, 620, base, 'var(--muted)', 2);
      s += house(90, 1, 'none', '5 5') + house(90, kh, 'rgba(70,120,230,.22)');
      var wx = 90 + 2600 * Math.max(kh, 1) * sc * 0.75 + 90, fw = 130 * kf, fh = 900 * kf * sc;
      for (var i = 0; i < 5; i++) s += pg([[wx + i * fw / 5, base], [wx + i * fw / 5 + 8, base], [wx + i * fw / 5 + 8, base - fh], [wx + i * fw / 5, base - fh]], 'rgba(240,140,0,.35)');
      s += tx(wx + fw / 2, base + 24, 'hàng rào (ngoài group)', { c: 'var(--muted)', s: 14 });
      var y1 = base - H * sc;
      s += ln(55, base, 55, y1, '#d9480f', 2.5) + ln(47, base, 63, base, '#d9480f', 2.5) + ln(47, y1, 63, y1, '#d9480f', 2.5);
      s += tx(62, Math.max(18, y1 - 12), (Math.abs(H - Math.round(H)) > 0.05 ? '~ ' : '') + f(H, 0), { c: '#d9480f', w: 700, a: 'start' });
      if (guide) { var gy = base - st.want * sc; s += ln(20, gy, 620, gy, '#2f9e44', 2, '8 6') + tx(610, gy - 6, 'đường gióng cách ' + f(st.want, 0), { c: '#2f9e44', a: 'end', s: 14 }); }
      box.innerHTML = svg(640, 335, s, 'Khối nhà trước và sau khi đổi kích thước');
      out('k', guide ? 'không đổi' : f(k, st.way === 'tape' ? 4 : 3));
      out('h', f(H, 1) + ' mm');
      out('w', kf === 1 ? 'giữ nguyên' : 'cùng phóng ' + f(kf, 3) + ' lần');
      var nx;
      if (guide) nx = 'LỖI: chỉ sinh ra đường gióng, mô hình không đổi. Bấm Ctrl để tắt dấu + rồi đo lại.';
      else if (st.way !== 'tape') nx = Math.abs(H - st.want) < 0.5 ? 'Đúng (sai dưới 0,5 mm).' : 'Lệch ' + f(H - st.want, 1) + ' mm do làm tròn hệ số.';
      else nx = 'Hộp thoại resize → Yes: đúng ' + f(st.want, 0) + ' mm. ' + (st.inside ? 'Vì đang ở trong group nên chỉ group đó đổi.' : 'Cả mô hình phóng theo.');
      out('nx', nx);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
