/* ch08_dim_chuoi.js — Chuỗi kích thước trục trong GA: dim từng nhịp + dim tổng, chữ cao 2,5 mm trên giấy, chữ có vừa đoạn dim không. SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c8c{padding:12px;color:var(--text);font-size:14px}.c8c svg{width:100%;height:auto;display:block;max-height:300px}.c8c .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c8c-css')) return; var s = document.createElement('style'); s.id = 'c8c-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  var LAB = 'ABCDEFG';
  GeoWidget.register('ch08_dim_chuoi', function (ui, el) {
    addCss();
    var st = { sp: [3000, 3000, 0, 0], N: 75, h: 2.5, total: true, dec: 0 };
    var g = ui.group('Các nhịp trục (mm, 0 = bỏ)');
    var inputs = [];
    st.sp.forEach(function (v, i) { (ui.number({ label: 'Nhịp ' + (i + 1), value: v, min: 0, max: 50000, step: 100, onChange: function (x) { st.sp[i] = x; render(); } }, g)); });
    var g2 = ui.group('Thiết lập Dimension');
    ui.number({ label: 'Tỷ lệ 1 / N (N =)', value: st.N, min: 1, max: 500, step: 1, onChange: function (v) { st.N = v; render(); } }, g2);
    ui.number({ label: 'Chiều cao chữ (mm trên giấy)', value: st.h, min: 1, max: 6, step: 0.5, onChange: function (v) { st.h = v; render(); } }, g2);
    ui.checkbox('Dim tổng (Total dimension) bật', st.total, function (v) { st.total = v; render(); }, g2);
    ui.select({ label: 'Số lẻ hiển thị (Rounding)', value: '0', options: [['0', '0 — làm tròn đến mm'], ['1', '1 chữ số lẻ']], onChange: function (v) { st.dec = +v; render(); } });
    var row = ui.row();
    ui.button(row, 'BT-01 (3000 + 3000)', function () { setSp([3000, 3000, 0, 0]); }, 'btn secondary');
    ui.button(row, 'BT-02 (10000-10000-8000-8000)', function () { setSp([10000, 10000, 8000, 8000]); }, 'btn secondary');
    ui.button(row, 'Nhịp nhỏ 200', function () { setSp([3000, 200, 3000, 0]); }, 'btn secondary');
    function setSp(a) { st.sp = a.slice(); var ins = g.querySelectorAll('input'); st.sp.forEach(function (v, i) { ins[i].value = v; }); render(); }
    var out = ui.readout([['spans', 'Các nhịp'], ['tot', 'Dim tổng'], ['n', 'Số đường dim'], ['paper', 'Chiều dài đoạn dim trên giấy'], ['txt', 'Chữ có vừa đoạn dim?'], ['real', 'Chiều cao chữ quy ra thật'], ['lab', 'Chiều cao nhãn trục (1,5 × chữ)']]);
    var box = document.createElement('div'); box.className = 'c8c'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var sp = st.sp.filter(function (v) { return v > 0; }), tot = sp.reduce(function (a, b) { return a + b; }, 0), n = sp.length;
      var VW = 640, VH = 190, x0 = 40, sc = (VW - 80) / Math.max(tot, 1);
      var s = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" aria-hidden="true">', x = x0, xs = [x0];
      sp.forEach(function (v) { x += v * sc; xs.push(x); });
      xs.forEach(function (px, i) {
        s += '<line x1="' + px + '" y1="165" x2="' + px + '" y2="' + (st.total ? 20 : 70) + '" stroke="var(--muted)" stroke-dasharray="7 3 1 3"/>';
        s += '<circle cx="' + px + '" cy="178" r="9" fill="var(--surface)" stroke="#1c7ed6" stroke-width="1.5"/><text x="' + px + '" y="182" font-size="11" text-anchor="middle" fill="currentColor">' + LAB[i] + '</text>';
      });
      var texts = [], lenP = [];
      sp.forEach(function (v, i) {
        var a = xs[i], b = xs[i + 1], mid = (a + b) / 2, t = fmt(v, st.dec), wmm = 0.42 * st.h * t.length, pm = v / st.N;
        lenP.push(pm); texts.push(wmm <= pm);
        s += '<line x1="' + a + '" y1="75" x2="' + b + '" y2="75" stroke="var(--text)"/><line x1="' + (a - 4) + '" y1="79" x2="' + (a + 4) + '" y2="71" stroke="var(--text)"/><line x1="' + (b - 4) + '" y1="79" x2="' + (b + 4) + '" y2="71" stroke="var(--text)"/>';
        s += '<text x="' + mid + '" y="70" font-size="12" text-anchor="middle" fill="' + (wmm <= pm ? 'currentColor' : '#e03131') + '">' + t + '</text>';
      });
      if (st.total && n > 1) {
        var a2 = xs[0], b2 = xs[n];
        s += '<line x1="' + a2 + '" y1="30" x2="' + b2 + '" y2="30" stroke="var(--text)"/><line x1="' + (a2 - 4) + '" y1="34" x2="' + (a2 + 4) + '" y2="26" stroke="var(--text)"/><line x1="' + (b2 - 4) + '" y1="34" x2="' + (b2 + 4) + '" y2="26" stroke="var(--text)"/>';
        s += '<text x="' + ((a2 + b2) / 2) + '" y="25" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">' + fmt(tot, st.dec) + '</text>';
      }
      s += '</svg><div class="cap">Dim đặt phía trên lưới (quy ước: bên trái và bên trên). Chữ đỏ: chữ rộng hơn đoạn dim trên giấy, chữ sẽ đè lên đường gióng.</div>';
      box.innerHTML = s;
      var minP = lenP.length ? Math.min.apply(null, lenP) : 0, allFit = texts.every(Boolean);
      out('spans', sp.join(' + ') + ' mm');
      out('tot', st.total && n > 1 ? fmt(tot, st.dec) + ' mm (bật)' : (n > 1 ? fmt(tot, st.dec) + ' mm (đang tắt)' : 'không cần (1 nhịp)'));
      out('n', n + (st.total && n > 1 ? 1 : 0) + ' đường');
      out('paper', 'nhỏ nhất ' + fmt(minP, 2) + ' mm; tổng ' + fmt(tot / st.N, 1) + ' mm');
      out('txt', allFit ? 'Vừa mọi đoạn' : 'Có đoạn chữ không vừa (đỏ)');
      out('real', fmt(st.h * st.N, 1) + ' mm trong mô hình');
      out('lab', fmt(1.5 * st.h, 2) + ' mm (khóa dùng 3,5)');
      st.tot = tot; st.n = n; st.allFit = allFit;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
