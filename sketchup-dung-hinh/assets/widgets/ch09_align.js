/* ch09_align.js — Divide, Mirror bằng Scale −1 và Align theo thứ tự ba điểm. */
(function () {
  'use strict';
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;max-width:' + w + 'px;margin:auto" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + Math.round((o.s || 16) * (window.innerWidth < 600 ? 1.35 : 1)) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || 'var(--text)') + '">' + t + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pg(p, fill, st, w, d) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + (st || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function screen(ui) { var b = document.createElement('div'); b.style.width = '100%'; ui.stage.appendChild(b); ui.stage.style.minHeight = '0'; return b; }
  GeoWidget.register('ch09_align', function (ui, el) {
    var st = { mode: 'align', ord: 'dung', copy: true, n: 5 };
    var box = screen(ui);
    ui.select({ label: 'Thao tác', value: st.mode, options: [['align', 'Align: chọn 3 điểm'], ['mirror', 'Mirror: Scale hệ số −1'], ['div', 'Divide: chia đường cong']], onChange: function (v) { st.mode = v; vis(); draw(); } });
    var gA = ui.group('Thứ tự 3 điểm ở mặt đích');
    ui.select({ label: 'Mặt đích', value: st.ord, options: [['dung', 'Ngược chiều so với mặt nguồn (đúng)'], ['sai', 'Cùng chiều với mặt nguồn (sai)']], onChange: function (v) { st.ord = v; draw(); } }); gA.appendChild(ui.side.lastChild);
    var gM = ui.group('Mirror');
    ui.checkbox('Sao chép trước rồi mới lật (giữ bản gốc)', true, function (v) { st.copy = v; draw(); }, gM);
    var gD = ui.group('Divide');
    ui.number({ label: 'Số đoạn bằng nhau', value: st.n, min: 2, max: 32, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, gD);
    function vis() { gA.style.display = st.mode === 'align' ? '' : 'none'; gM.style.display = st.mode === 'mirror' ? '' : 'none'; gD.style.display = st.mode === 'div' ? '' : 'none'; }
    var out = ui.readout([['a', 'Số đo'], ['nx', 'Kết quả']]);
    function mark(p, n, c) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + c + '"/>' + tx(p[0], p[1] + 5, n, { c: '#fff', w: 700, s: 14 }); }
    function draw() {
      var s = '';
      if (st.mode === 'align') {
        // hai mặt vuông nhìn từ ngoài: mặt nguồn trên khối rời, mặt đích trên khối đứng yên
        var src = [[80, 90], [190, 90], [190, 200]], ok = st.ord === 'dung';
        s += tx(135, 40, 'Mặt nguồn', { w: 700, s: 14 }) + pg([[80, 90], [190, 90], [190, 200], [80, 200]], 'rgba(240,140,0,.25)');
        src.forEach(function (p, i) { s += mark(p, i + 1, '#d9480f'); });
        var T = [[280, 90], [390, 90], [390, 200], [280, 200]], dst = ok ? [T[1], T[0], T[3]] : [T[0], T[1], T[2]];
        s += tx(335, 40, 'Mặt đích', { w: 700, s: 14 }) + pg(T, 'rgba(70,120,230,.2)');
        dst.forEach(function (p, i) { s += mark(p, i + 1, '#1971c2'); });
        // mặt cắt ngang sau khi ghép
        var x = 530;
        s += tx(x + 20, 40, 'Sau khi ghép', { w: 700, s: 14 }) + pg([[x - 80, 90], [x, 90], [x, 200], [x - 80, 200]], 'rgba(70,120,230,.3)');
        if (ok) s += pg([[x, 90], [x + 80, 90], [x + 80, 200], [x, 200]], 'rgba(240,140,0,.35)');
        else s += pg([[x - 70, 100], [x, 100], [x, 190], [x - 70, 190]], 'rgba(224,49,49,.35)', '#e03131', 2, '6 4');
        s += tx(x - 40, 225, 'đứng yên', { s: 13, c: 'var(--muted)' }) + tx(x + 40, 225, ok ? 'úp ngoài' : '', { s: 13, c: 'var(--muted)' });
        out('a', 'Nhìn từ ngoài mỗi mặt. Nguồn: 1→2→3 thuận chiều kim đồng hồ; đích: 1→2→3 ' + (ok ? 'ngược chiều' : 'cùng chiều'));
        out('nx', ok ? 'Khối úp đúng ra phía ngoài mặt đích.' : 'LỖI: khối lật vào trong khối đích. Undo, bấm lại 3 điểm đích theo chiều ngược.');
      } else if (st.mode === 'mirror') {
        var ax = 320, shape = [[140, 220], [300, 220], [300, 160], [220, 90], [140, 90]];
        var shp2 = shape.map(function (p) { return [2 * 300 - p[0], p[1]]; });
        if (st.copy) s += pg(shape, 'rgba(70,120,230,.25)'); else s += pg(shape, 'none', 'var(--muted)', 1, '6 5');
        s += pg(shp2, 'rgba(240,140,0,.3)') + ln(300, 50, 300, 250, '#e03131', 2, '8 5') + tx(300, 40, 'mặt phẳng đối xứng', { c: '#e03131', s: 14 });
        s += tx(220, 250, st.copy ? 'bản gốc' : 'bản gốc đã mất', { s: 14 }) + tx(380, 250, 'bản lật (−1)', { s: 14 });
        out('a', 'Kích thước giữ nguyên, chiều đỏ lật qua mặt phẳng ở tay nắm đối diện');
        out('nx', st.copy ? 'Có đủ hai nửa đối xứng.' : 'Chỉ có một bản đã lật. Muốn giữ cả hai: Move + Ctrl sao chép tại chỗ rồi mới Scale −1.');
      } else {
        function C(t) { var u = 1 - t; return [u * u * u * 60 + 3 * u * u * t * 200 + 3 * u * t * t * 420 + t * t * t * 580, u * u * u * 200 + 3 * u * u * t * 20 + 3 * u * t * t * 330 + t * t * t * 120]; }
        var P = [], L = [0], i;
        for (i = 0; i <= 600; i++) { P.push(C(i / 600)); if (i) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
        var tot = L[600], pts = [], j = 0;
        for (i = 0; i <= st.n; i++) { var d = tot * i / st.n; while (j < 600 && L[j] < d - 1e-6) j++; pts.push(P[j]); }
        s += '<polyline fill="none" stroke="var(--muted)" stroke-dasharray="5 4" points="' + P.map(function (p) { return p.join(','); }).join(' ') + '"/>';
        s += '<polyline fill="none" stroke="#1971c2" stroke-width="3" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>';
        pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#d9480f"/>'; });
        var chord = 0; for (i = 1; i < pts.length; i++) chord += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        // đường mẫu coi như dài 6000 mm
        var k = 6000 / tot;
        out('a', st.n + ' đoạn, ' + (st.n + 1) + ' điểm; đường mẫu 6000 mm, mỗi đoạn theo cung ' + f(6000 / st.n, 0) + ' mm');
        out('nx', 'Tổng chiều dài các đoạn thẳng ' + f(chord * k, 0) + ' mm (ngắn hơn cung ' + f(6000 - chord * k, 0) + ' mm).');
      }
      box.innerHTML = svg(640, 270, s, 'Minh họa ' + st.mode);
    }
    vis(); draw();
    el.__debug = function () { return st; };
  });
})();
