/* ch08_kho_giay.js — Khổ giấy, tỷ lệ và số hình trong một bản vẽ GA: kích thước thật / tỷ lệ = kích thước trên giấy; kiểm tra có vừa khổ A0–A4 không. HTML/SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c8a{padding:12px;color:var(--text);font-size:14px}.c8a svg{width:100%;height:auto;display:block;max-height:420px}.c8a .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c8a-css')) return; var s = document.createElement('style'); s.id = 'c8a-css'; s.textContent = CSS; document.head.appendChild(s); }
  var SHEETS = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] };
  var STD = [10, 20, 25, 50, 75, 100, 150, 200, 250, 300, 500];
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch08_kho_giay', function (ui, el) {
    addCss();
    var st = { sheet: 'A3', N: 75, X: 6000, Y: 6000, n: 4, m: 10, gap: 10 };
    ui.select({ label: 'Khổ giấy (Layout ▸ Specific size)', value: st.sheet, options: Object.keys(SHEETS).map(function (k) { return [k, k + ' — ' + SHEETS[k][0] + ' × ' + SHEETS[k][1] + ' mm']; }), onChange: function (v) { st.sheet = v; render(); } });
    var g = ui.group('Hình cần đặt và tỷ lệ');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; render(); } }, g); }
    num('Tỷ lệ 1 / N (N =)', 'N', 1, 1000, 1);
    num('Kích thước thật X (mm)', 'X', 100, 100000, 100);
    num('Kích thước thật Y (mm)', 'Y', 100, 100000, 100);
    num('Số hình trong bản vẽ', 'n', 1, 6, 1);
    num('Lề khung bản vẽ (mm)', 'm', 0, 40, 1);
    num('Khe hở giữa các hình (mm)', 'gap', 0, 40, 1);
    var out = ui.readout([['sheet', 'Khổ giấy'], ['use', 'Vùng vẽ (trong lề)'], ['cell', 'Ô dành cho mỗi hình'], ['paper', 'Kích thước 1 hình trên giấy'], ['fit', 'Kết luận'], ['best', 'Tỷ lệ chuẩn nhỏ nhất N vừa khổ'], ['fill', 'Mức lấp đầy vùng vẽ']]);
    var box = document.createElement('div'); box.className = 'c8a'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function calc() {
      var S = SHEETS[st.sheet], W = S[0], H = S[1], uw = W - 2 * st.m, uh = H - 2 * st.m, n = Math.max(1, Math.round(st.n));
      var cols = n <= 1 ? 1 : 2, rows = Math.ceil(n / cols), cw = uw / cols, ch = uh / rows;
      var pw = st.X / st.N, ph = st.Y / st.N, fit = pw <= cw - st.gap + 1e-9 && ph <= ch - st.gap + 1e-9;
      var best = null; for (var i = 0; i < STD.length; i++) { if (st.X / STD[i] <= cw - st.gap + 1e-9 && st.Y / STD[i] <= ch - st.gap + 1e-9) { best = STD[i]; break; } }
      return { W: W, H: H, uw: uw, uh: uh, n: n, cols: cols, rows: rows, cw: cw, ch: ch, pw: pw, ph: ph, fit: fit, best: best, fill: n * pw * ph / (uw * uh) * 100 };
    }
    function render() {
      var c = calc(), s = '<svg viewBox="-6 -6 ' + (c.W + 12) + ' ' + (c.H + 12) + '" aria-hidden="true">';
      s += '<rect x="0" y="0" width="' + c.W + '" height="' + c.H + '" fill="var(--surface)" stroke="currentColor" stroke-width="1.5"/>';
      s += '<rect x="' + st.m + '" y="' + st.m + '" width="' + c.uw + '" height="' + c.uh + '" fill="none" stroke="#1c7ed6" stroke-width="1.5"/>';
      for (var i = 0; i < c.n; i++) {
        var cx = st.m + (i % c.cols) * c.cw, cy = st.m + Math.floor(i / c.cols) * c.ch;
        s += '<rect x="' + cx + '" y="' + cy + '" width="' + c.cw + '" height="' + c.ch + '" fill="none" stroke="var(--border)" stroke-dasharray="4 3"/>';
        var x0 = cx + (c.cw - c.pw) / 2, y0 = cy + (c.ch - c.ph) / 2;
        s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + c.pw + '" height="' + c.ph + '" fill="' + (c.fit ? 'var(--accent-soft)' : 'rgba(224,49,49,.18)') + '" stroke="' + (c.fit ? 'currentColor' : '#e03131') + '" stroke-width="1.2"/>';
        s += '<text x="' + (cx + c.cw / 2) + '" y="' + (cy + c.ch / 2 + 4) + '" font-size="' + Math.max(8, c.W / 40) + '" text-anchor="middle" fill="currentColor">' + (i + 1) + '</text>';
      }
      s += '</svg><div class="cap">Khung xanh là khung bản vẽ; mỗi hình (ô nét đứt) được đặt giữa ô của nó. Hình đỏ nghĩa là tràn ô.</div>';
      box.innerHTML = s;
      out('sheet', st.sheet + ' = ' + c.W + ' × ' + c.H + ' mm');
      out('use', fmt(c.uw, 0) + ' × ' + fmt(c.uh, 0) + ' mm');
      out('cell', fmt(c.cw, 1) + ' × ' + fmt(c.ch, 1) + ' mm (' + c.cols + ' cột × ' + c.rows + ' hàng)');
      out('paper', fmt(c.pw, 1) + ' × ' + fmt(c.ph, 1) + ' mm');
      out('fit', c.fit ? 'Vừa khổ ' + st.sheet : 'KHÔNG vừa: tràn ' + fmt(Math.max(0, c.pw - (c.cw - st.gap)), 1) + ' mm ngang, ' + fmt(Math.max(0, c.ph - (c.ch - st.gap)), 1) + ' mm đứng');
      out('best', c.best ? '1/' + c.best : 'không có tỷ lệ chuẩn nào (đổi khổ giấy)');
      out('fill', fmt(c.fill, 1) + ' %');
      st.calc = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
