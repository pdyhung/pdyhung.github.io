/* ch02_gio.js - Tai gio tinh TCVN 2737:1995: k(z), Wj = W0 k c, luc tung tang, anh huong nha ben canh. */
(function () {
  'use strict';
  var CSS = '.c2w{padding:10px;color:var(--text);font-size:14px}.c2w .tw{overflow-x:auto}.c2w table{width:100%;border-collapse:collapse;font-size:13px}.c2w th,.c2w td{padding:3px 6px;border-bottom:1px solid var(--border);text-align:right}.c2w th:first-child,.c2w td:first-child{text-align:left}.c2w th{background:var(--surface-2);color:var(--text)}.c2w tr.hl td{background:var(--accent-soft);font-weight:700}.c2w .cap{font-size:12.5px;color:var(--muted);margin-top:6px}.c2w svg{width:100%;height:auto;display:block}.c2w h4{margin:8px 0 4px;font-size:14px}.c2w .ok{color:var(--green,#2e9e5b);font-weight:700}.c2w .bad{color:var(--red,#d64545);font-weight:700}';
  function addCss() { if (document.getElementById('c2w-css')) return; var s = document.createElement('style'); s.id = 'c2w-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function mk(ui) { var b = document.createElement('div'); b.className = 'c2w'; ui.stage.appendChild(b); return b; }
  function tbl(head, rows, hl) { return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r, i) { return '<tr' + (hl && hl.indexOf(i) >= 0 ? ' class="hl"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

  var W0 = [['I-A', 0.55], ['I-B', 0.65], ['II-A', 0.83], ['II-B', 0.95], ['III-A', 1.1], ['III-B', 1.25], ['IV-B', 1.55], ['V-B', 1.85]];
  var TER = { A: [250, 0.14], B: [300, 0.18], C: [400, 0.28] };
  function kz(z, t) { var p = TER[t]; return 1.844 * Math.pow(z / p[0], p[1]); }
  window.CH02_KZ = kz;
  GeoWidget.register('ch02_gio', function (ui, el) {
    addCss();
    var st = { zone: 2, ter: 'C', c: 1.4, n: 5, h: 3.3, Bx: 5, By: 12, hnb: 0, f12: false, gam: 1.2 };
    var box = mk(ui);
    ui.select({ label: 'Vùng áp lực gió (W0, kN/m²)', value: '2', options: W0.map(function (w, i) { return [String(i), w[0] + ' - ' + fmt(w[1], 2)]; }), onChange: function (v) { st.zone = +v; render(); } });
    ui.select({ label: 'Dạng địa hình', value: 'C', options: [['A', 'A - trống trải'], ['B', 'B - tương đối trống trải'], ['C', 'C - bị che chắn (đô thị)']], onChange: function (v) { st.ter = v; render(); } });
    var g1 = ui.group('Công trình');
    ui.number({ label: 'Hệ số khí động c', value: st.c, min: 0.5, max: 2.5, step: 0.1, onChange: function (v) { st.c = v; render(); } }, g1);
    ui.number({ label: 'Số tầng (kể cả mái)', value: st.n, min: 1, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); render(); } }, g1);
    ui.number({ label: 'Chiều cao tầng h (m)', value: st.h, min: 2.5, max: 5, step: 0.1, onChange: function (v) { st.h = v; render(); } }, g1);
    ui.number({ label: 'Bề rộng Bx (m, theo X)', value: st.Bx, min: 2, max: 60, step: 0.5, onChange: function (v) { st.Bx = v; render(); } }, g1);
    ui.number({ label: 'Bề rộng By (m, theo Y)', value: st.By, min: 2, max: 60, step: 0.5, onChange: function (v) { st.By = v; render(); } }, g1);
    var g2 = ui.group('Che chắn và hệ số');
    ui.number({ label: 'Cao độ nhà bên cạnh hnb (m, 0 = không có)', value: st.hnb, min: 0, max: 60, step: 0.5, onChange: function (v) { st.hnb = v; render(); } }, g2);
    ui.checkbox('Chu kỳ lặp 50 năm: nhân thêm 1,2 (2737 mới)', false, function (c) { st.f12 = c; render(); }, g2);
    ui.checkbox('Nhân hệ số vượt tải 1,2 (tải tính toán)', false, function (c) { st.gam = c ? 1.2 : 1; render(); }, g2);
    st.gam = 1;
    var out = ui.readout([['w0', 'W0'], ['top', 'k(z) tại đỉnh'], ['vx', 'Lực cắt chân Vx'], ['vy', 'Lực cắt chân Vy'], ['mx', 'Mô men lật Mx (do gió Y)'], ['my', 'Mô men lật My (do gió X)']]);
    function calc() {
      var w0 = W0[st.zone][1], rows = [], vx = 0, vy = 0, mx = 0, my = 0, fac = (st.f12 ? 1.2 : 1) * st.gam;
      for (var j = 1; j <= st.n; j++) {
        var z = j * st.h, z0 = (j - 1) * st.h, dz = Math.max(0, z - Math.max(z0, st.hnb));
        var k = kz(z, st.ter), W = w0 * k * st.c * fac, fx = W * st.By * dz, fy = W * st.Bx * dz;
        rows.push({ j: j, z: z, dz: dz, k: k, W: W, fx: fx, fy: fy }); vx += fx; vy += fy; my += fx * z; mx += fy * z;
      }
      return { w0: w0, rows: rows, vx: vx, vy: vy, mx: mx, my: my, ktop: kz(st.n * st.h, st.ter) };
    }
    window.CH02_GIO = calc;
    function render() {
      var c = calc();
      var rows = c.rows.slice().reverse().map(function (r) { return [r.j, fmt(r.z, 1), fmt(r.dz, 1), fmt(r.k, 4), fmt(r.W, 3), fmt(r.fx, 2), fmt(r.fy, 2)]; });
      var W = 320, H = 150, x0 = 30, sc = 120 / Math.max.apply(null, c.rows.map(function (r) { return r.W; }).concat([0.01])), top = st.n * st.h, ys = 120 / top;
      var sv = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Biểu đồ áp lực gió theo độ cao"><line x1="' + x0 + '" x2="' + x0 + '" y1="10" y2="132" stroke="currentColor"/><line x1="' + x0 + '" x2="' + (W - 10) + '" y1="132" y2="132" stroke="currentColor"/>';
      if (st.hnb > 0) sv += '<rect x="' + x0 + '" y="' + (132 - Math.min(st.hnb, top) * ys).toFixed(1) + '" width="22" height="' + (Math.min(st.hnb, top) * ys).toFixed(1) + '" fill="var(--muted)" opacity="0.35"/>';
      c.rows.forEach(function (r) { var y1 = 132 - r.z * ys, y0 = 132 - (r.z - st.h) * ys, w = r.W * sc * (r.dz > 0 ? 1 : 0.0); sv += '<rect x="' + (x0 + 1) + '" y="' + y1.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (y0 - y1 - 1).toFixed(1) + '" fill="var(--accent)" opacity="0.6"/><text x="' + (x0 + w + 4).toFixed(1) + '" y="' + ((y0 + y1) / 2 + 3).toFixed(1) + '" font-size="10" fill="currentColor">' + fmt(r.W, 2) + '</text>'; });
      sv += '<text x="' + (W / 2) + '" y="146" font-size="10" text-anchor="middle" fill="var(--muted)">Wj (kN/m²) theo cao độ; vùng xám = nhà bên cạnh che chắn</text></svg>';
      box.innerHTML = tbl(['Tầng', 'z (m)', 'Δz (m)', 'k(z)', 'Wj (kN/m²)', 'Fx (kN)', 'Fy (kN)'], rows) + '<div class="cap">k(z) = 1,844·(z/zg)<sup>2α</sup>; Wj = W0·k·c; Fx = Wj·By·Δz; Fy = Wj·Bx·Δz.</div>' + sv;
      out('w0', fmt(c.w0, 2) + ' kN/m² (' + fmt(c.w0 * 100, 0) + ' daN/m²)');
      out('top', fmt(c.ktop, 4));
      out('vx', fmt(c.vx, 2) + ' kN'); out('vy', fmt(c.vy, 2) + ' kN');
      out('mx', fmt(c.mx, 1) + ' kN·m'); out('my', fmt(c.my, 1) + ' kN·m');
    }
    render();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
