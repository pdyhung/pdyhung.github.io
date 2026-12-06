/* ch02_tai_dung.js - Tai dung: (data-mode=san) tinh tai hoan thien q = t*gamma va tai tuong; (data-mode=giam) giam hoat tai psiA, psin. */
(function () {
  'use strict';
  var CSS = '.c2w{padding:10px;color:var(--text);font-size:14px}.c2w .tw{overflow-x:auto}.c2w table{width:100%;border-collapse:collapse;font-size:13px}.c2w th,.c2w td{padding:3px 6px;border-bottom:1px solid var(--border);text-align:right}.c2w th:first-child,.c2w td:first-child{text-align:left}.c2w th{background:var(--surface-2);color:var(--text)}.c2w tr.hl td{background:var(--accent-soft);font-weight:700}.c2w .cap{font-size:12.5px;color:var(--muted);margin-top:6px}.c2w svg{width:100%;height:auto;display:block}.c2w h4{margin:8px 0 4px;font-size:14px}.c2w .ok{color:var(--green,#2e9e5b);font-weight:700}.c2w .bad{color:var(--red,#d64545);font-weight:700}';
  function addCss() { if (document.getElementById('c2w-css')) return; var s = document.createElement('style'); s.id = 'c2w-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function mk(ui) { var b = document.createElement('div'); b.className = 'c2w'; ui.stage.appendChild(b); return b; }
  function tbl(head, rows, hl) { return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r, i) { return '<tr' + (hl && hl.indexOf(i) >= 0 ? ' class="hl"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

  var PRESETS = {
    lau: { n: 'Sàn lầu 1, 2, 3', L: [['Đá granite', 10, 2000], ['Vữa lót', 35, 1800], ['Lớp 3 (không dùng)', 0, 0], ['Lớp 4 (không dùng)', 0, 0]], x: 50 },
    wc: { n: 'Sàn vệ sinh / hồ bơi', L: [['Đá granite', 10, 2000], ['Vữa lót', 35, 1800], ['Bê tông đôn nền', 50, 1600], ['Lớp 4 (không dùng)', 0, 0]], x: 50 },
    hamm: { n: 'Sàn tầng hầm', L: [['Gạch ceramic', 10, 2000], ['Vữa lót', 35, 1800], ['Bê tông đá', 50, 1600], ['Cát đầm', 50, 1400]], x: 0 },
    thuong: { n: 'Sân thượng', L: [['Gạch lá nem chống nóng', 100, 1500], ['Vữa lót', 55, 1800], ['Lớp 3 (không dùng)', 0, 0], ['Lớp 4 (không dùng)', 0, 0]], x: 50 }
  };
  var WALLS = [['Tường 100 gạch ống (4 lỗ)', 180], ['Tường 100 gạch thẻ', 200], ['Tường 200 gạch ống', 330], ['Tường 200 gạch thẻ', 400]];
  function modeSan(ui, el) {
    var st = { p: 'lau', t: [10, 35, 0, 0], g: [2000, 1800, 0, 0], x: 50, gf: 1.1, w: 2, H: 3.3, hd: 0.3, door: 1, gr: 9.81 };
    var box = mk(ui), ts = [], gs = [], xin;
    function load(k) { var p = PRESETS[k]; st.p = k; for (var i = 0; i < 4; i++) { st.t[i] = p.L[i][1]; st.g[i] = p.L[i][2]; ts[i].value = p.L[i][1]; gs[i].value = p.L[i][2]; } st.x = p.x; xin.value = p.x; }
    ui.select({ label: 'Cấu tạo mẫu (theo bảng tính Loading TCVN)', value: 'lau', options: Object.keys(PRESETS).map(function (k) { return [k, PRESETS[k].n]; }), onChange: function (v) { load(v); render(); } });
    var g1 = ui.group('Các lớp hoàn thiện: dày t (mm), γ (kg/m³)');
    for (var i = 0; i < 4; i++) (function (i) {
      ts[i] = ui.number({ label: 'Lớp ' + (i + 1) + ' - dày t (mm)', value: st.t[i], min: 0, max: 500, step: 1, onChange: function (v) { st.t[i] = v; render(); } }, g1);
      gs[i] = ui.number({ label: 'Lớp ' + (i + 1) + ' - γ (kg/m³)', value: st.g[i], min: 0, max: 4000, step: 50, onChange: function (v) { st.g[i] = v; render(); } }, g1);
    })(i);
    var g2 = ui.group('Tải cố định và hệ số');
    xin = ui.number({ label: 'Trần giả + thiết bị (kG/m²)', value: st.x, min: 0, max: 300, step: 5, onChange: function (v) { st.x = v; render(); } }, g2);
    ui.number({ label: 'Hệ số vượt tải γf', value: st.gf, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.gf = v; render(); } }, g2);
    var g3 = ui.group('Tải tường lên dầm');
    ui.select({ label: 'Loại tường', value: '2', options: WALLS.map(function (w, i) { return [String(i), w[0] + ' - ' + w[1] + ' kG/m²']; }), onChange: function (v) { st.w = +v; render(); } });
    ui.number({ label: 'Chiều cao tầng H (m)', value: st.H, min: 2, max: 6, step: 0.05, onChange: function (v) { st.H = v; render(); } }, g3);
    ui.number({ label: 'Chiều cao dầm hd (m)', value: st.hd, min: 0, max: 1.2, step: 0.05, onChange: function (v) { st.hd = v; render(); } }, g3);
    ui.select({ label: 'Hệ số kể đến cửa', value: '1', options: [['1', '1,00 (không trừ cửa)'], ['0.75', '0,75 (cửa 25 %)']], onChange: function (v) { st.door = +v; render(); } });
    var out = ui.readout([['sum', 'Tĩnh tải hoàn thiện tiêu chuẩn'], ['des', 'Tĩnh tải tính toán'], ['wall', 'Tải tường (tiêu chuẩn)'], ['walld', 'Tải tường (tính toán)']]);
    function calc() {
      var rows = [], sum = 0;
      for (var i = 0; i < 4; i++) { var q = st.t[i] * st.g[i] * 0.001; sum += q; rows.push([PRESETS[st.p].L[i][0], st.t[i], st.g[i], q]); }
      sum += st.x;
      var kN = sum * st.gr / 1000, qw = WALLS[st.w][1], hw = Math.max(st.H - st.hd, 0), wl = qw * hw * st.door;
      return { rows: rows, sum: sum, kN: kN, des: kN * st.gf, wl: wl, wlkN: wl * st.gr / 1000, wld: wl * st.gr / 1000 * st.gf, hw: hw };
    }
    function render() {
      var c = calc();
      var rows = c.rows.map(function (r) { return [r[0], fmt(r[1], 0), fmt(r[2], 0), fmt(r[3], 1)]; });
      rows.push(['Trần giả + thiết bị', '-', '-', fmt(st.x, 1)]); rows.push(['Tổng q (kG/m²)', '', '', fmt(c.sum, 1)]);
      box.innerHTML = '<h4>Tĩnh tải hoàn thiện: q = t × γ × 0,001 (kG/m²)</h4>' + tbl(['Lớp', 't (mm)', 'γ (kg/m³)', 'q (kG/m²)'], rows, [rows.length - 1]) +
        '<h4>Tải tường truyền lên dầm</h4><div class="cap">Chiều cao tường = H − hd = ' + fmt(c.hw, 2) + ' m; q<sub>tường</sub> = ' + WALLS[st.w][1] + ' kG/m² × ' + fmt(c.hw, 2) + ' m × ' + fmt(st.door, 2) + ' = <b>' + fmt(c.wl, 0) + ' kG/m</b> = <b>' + fmt(c.wlkN, 2) + ' kN/m</b>.</div>';
      out('sum', fmt(c.sum, 1) + ' kG/m² = ' + fmt(c.kN, 3) + ' kN/m²');
      out('des', fmt(c.des, 3) + ' kN/m² (γf = ' + fmt(st.gf, 2) + ')');
      out('wall', fmt(c.wl, 0) + ' kG/m = ' + fmt(c.wlkN, 2) + ' kN/m');
      out('walld', fmt(c.wld, 2) + ' kN/m');
    }
    render();
    el.__debug = function () { return { st: st, c: calc() }; };
  }
  function modeGiam(ui, el) {
    var st = { A: 132, A1: 36, n: 5, p: 2, lo: 0.8 };
    var box = mk(ui);
    var sa = ui.slider({ label: 'Diện tích chịu tải A (m²)', min: 1, max: 400, step: 1, value: st.A, decimals: 0, unit: 'm²', onInput: function (v) { st.A = v; render(); } });
    var sn = ui.slider({ label: 'Số sàn n phía trên', min: 1, max: 12, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); render(); } });
    var g1 = ui.group('Thông số');
    ui.number({ label: 'A1 (m²)', value: st.A1, min: 1, max: 100, step: 1, onChange: function (v) { st.A1 = v; render(); } }, g1);
    ui.number({ label: 'Hoạt tải tiêu chuẩn p (kN/m²)', value: st.p, min: 0.1, max: 10, step: 0.1, onChange: function (v) { st.p = v; render(); } }, g1);
    ui.number({ label: 'Cận dưới của ψ', value: st.lo, min: 0.3, max: 1, step: 0.05, onChange: function (v) { st.lo = v; render(); } }, g1);
    var out = ui.readout([['pa', 'ψA (dầm phụ, bản sàn)'], ['pn', 'ψn (cột, tường, móng)'], ['p1', 'p dùng cho dầm/sàn'], ['p2', 'p dùng cho cột/móng']]);
    function calc() {
      var raw = st.A <= st.A1 ? 1 : 0.5 + 0.5 / Math.sqrt(st.A / st.A1);
      var pa = Math.min(1, Math.max(st.lo, raw));
      var rn = st.n <= 1 ? pa : 0.5 + (pa - 0.5) / Math.sqrt(st.n);
      var pn = Math.min(1, Math.max(st.lo, rn));
      return { rawA: raw, pa: pa, rawN: rn, pn: pn };
    }
    function render() {
      var c = calc(), W = 320, Hh = 170, x0 = 36, y0 = 14, pw = 270, ph = 130;
      function X(n) { return x0 + (n - 1) / 11 * pw; } function Y(v) { return y0 + (1 - (v - 0.4) / 0.6) * ph; }
      var pts = [], i; for (i = 1; i <= 12; i++) pts.push(X(i).toFixed(1) + ',' + Y(0.5 + (c.pa - 0.5) / Math.sqrt(i)).toFixed(1));
      var sv = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="Hệ số ψn theo số sàn"><rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="var(--border)"/>' +
        '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + Y(st.lo).toFixed(1) + '" y2="' + Y(st.lo).toFixed(1) + '" stroke="var(--red,#d64545)" stroke-dasharray="4 3"/><text x="' + (x0 + pw - 2) + '" y="' + (Y(st.lo) - 3).toFixed(1) + '" font-size="10" text-anchor="end" fill="var(--red,#d64545)">cận dưới ' + fmt(st.lo, 2) + '</text>' +
        '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="' + X(st.n).toFixed(1) + '" cy="' + Y(c.rawN).toFixed(1) + '" r="4.5" fill="var(--accent)"/>';
      [0.4, 0.6, 0.8, 1].forEach(function (v) { sv += '<text x="' + (x0 - 4) + '" y="' + (Y(v) + 3).toFixed(1) + '" font-size="10" text-anchor="end" fill="var(--muted)">' + fmt(v, 1) + '</text>'; });
      for (i = 1; i <= 12; i += 1) if (i % 2 || i === 12) sv += '<text x="' + X(i).toFixed(1) + '" y="' + (y0 + ph + 13) + '" font-size="10" text-anchor="middle" fill="var(--muted)">' + i + '</text>';
      sv += '<text x="' + (x0 + pw / 2) + '" y="' + (Hh - 3) + '" font-size="10" text-anchor="middle" fill="var(--muted)">số sàn n (đường cong vẽ theo ψA hiện tại, chưa chặn cận dưới)</text></svg>';
      box.innerHTML = tbl(['Đại lượng', 'Công thức', 'Chưa chặn', 'Dùng'], [
        ['ψA', '0,5 + 0,5/√(A/A1)', fmt(c.rawA, 3), fmt(c.pa, 3)],
        ['ψn', '0,5 + (ψA − 0,5)/√n', fmt(c.rawN, 3), fmt(c.pn, 3)]], [1]) +
        '<div class="cap">A = ' + fmt(st.A, 0) + ' m², A1 = ' + fmt(st.A1, 0) + ' m², A/A1 = ' + fmt(st.A / st.A1, 3) + '; n = ' + st.n + '. Chỉ giảm khi A &gt; A1; hệ số không nhỏ hơn cận dưới.</div>' + sv;
      out('pa', fmt(c.pa, 3) + (c.rawA < st.lo ? ' (chặn)' : ''));
      out('pn', fmt(c.pn, 3) + (c.rawN < st.lo ? ' (chặn)' : ''));
      out('p1', fmt(st.p * c.pa, 3) + ' kN/m²');
      out('p2', fmt(st.p * c.pn, 3) + ' kN/m²');
    }
    render();
    el.__debug = function () { return { st: st, c: calc() }; };
  }
  GeoWidget.register('ch02_tai_dung', function (ui, el) {
    addCss();
    if (el.getAttribute('data-mode') === 'giam') modeGiam(ui, el); else modeSan(ui, el);
  });
})();
