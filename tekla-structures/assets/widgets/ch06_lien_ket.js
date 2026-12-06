/* ch06_lien_ket.js — Kiểm tra bản mã + nhóm bu lông cho các liên kết của nhà xưởng BT-02: chân cột 1068, nách khung 93,
   đỉnh kèo 200, Bolted gusset 11. SVG thuần. Quy tắc dùng trong khóa: tim bu lông đến mép bản mã >= 1,5d; giữa hai bu lông >= 2,5d.
   Mô hình (window.CH06_LK) dùng lại để tính đáp số. Mặc định mỗi chế độ là ví dụ minh họa phù hợp chi tiết BT-02, đối chiếu bản vẽ khi làm thật. */
(function () {
  'use strict';
  var MODES = {
    '1068': { t: '1068 — Tapered column base plate (chân cột vát)', W: 250, H: 250, th: 16, d: 20, tol: 2, nx: 2, ny: 2, gx: 70, gy: 120, cap: 'Bản đế PL16, 4 bu lông neo M20 (lỗ 22): theo phương này 90–70–90, theo phương kia 65–120–65.' },
    '93': { t: '93 — Liên kết nách khung (end plate đầu kèo)', W: 200, H: 500, th: 12, d: 20, tol: 2, nx: 2, ny: 5, gx: 100, gy: 80, cap: 'Bản mã đầu PL12 rộng 200; ví dụ 10 bu lông M20 (2 cột × 5 hàng). Chi tiết BT-02: 8 hoặc 10 bu lông M20.' },
    '200': { t: '200 — Tapered beam to tapered beam (đỉnh kèo)', W: 200, H: 420, th: 12, d: 20, tol: 2, nx: 2, ny: 4, gx: 100, gy: 90, cap: 'Bản mã nối đỉnh kèo PL12; ví dụ 8 bu lông M20 (2 cột × 4 hàng).' },
    '11': { t: '11 — Bolted gusset (giằng L50)', W: 120, H: 150, th: 8, d: 16, tol: 2, nx: 1, ny: 2, gx: 0, gy: 50, cap: 'Thép bản (gusset) bắt giằng L50 bằng bu lông M16 (lỗ 18): mỗi thanh giằng 2 bu lông.' }
  };
  var RHO = 7850e-9;
  function model(p) {
    var hole = p.d + p.tol, ex = p.nx > 1 ? (p.W - (p.nx - 1) * p.gx) / 2 : p.W / 2, ey = p.ny > 1 ? (p.H - (p.ny - 1) * p.gy) / 2 : p.H / 2;
    var minE = 1.5 * p.d, minP = 2.5 * p.d, n = p.nx * p.ny;
    var gross = p.W * p.H * p.th * RHO, holes = n * Math.PI * hole * hole / 4 * p.th * RHO;
    var okE = ex >= minE - 1e-9 && ey >= minE - 1e-9, okP = (p.nx < 2 || p.gx >= minP - 1e-9) && (p.ny < 2 || p.gy >= minP - 1e-9);
    return { hole: hole, ex: ex, ey: ey, minE: minE, minP: minP, n: n, gross: gross, holes: holes, net: gross - holes, okE: okE, okP: okP,
      wReq: (p.nx - 1) * p.gx + 2 * minE, hReq: (p.ny - 1) * p.gy + 2 * minE };
  }
  window.CH06_LK = model; window.CH06_LK_MODES = MODES;
  var CSS = '.c6l{padding:10px;color:var(--text);font-size:13.5px}.c6l svg{width:100%;max-width:440px;height:auto;display:block;margin:0 auto}' +
    '.c6l .cap{font-size:12.5px;color:var(--muted);text-align:center;margin-top:4px}.c6l .ttl{font-weight:700;text-align:center;margin-bottom:4px}';
  function addCss() { if (document.getElementById('c6l-css')) return; var s = document.createElement('style'); s.id = 'c6l-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }

  GeoWidget.register('ch06_lien_ket', function (ui, el) {
    addCss();
    var mode = el.getAttribute('data-mode') || '1068', st = Object.assign({}, MODES[mode]), refs = {};
    ui.select({ label: 'Liên kết (component)', value: mode, options: Object.keys(MODES).map(function (k) { return [k, MODES[k].t]; }), onChange: function (v) { mode = v; st = Object.assign({}, MODES[v]); sync(); render(); } });
    var g1 = ui.group('Bản mã (mm)');
    function inp(label, key, min, max, step, grp) { refs[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; render(); } }, grp); }
    inp('Rộng W', 'W', 40, 600, 5, g1); inp('Cao H', 'H', 40, 900, 5, g1); inp('Dày t', 'th', 4, 40, 1, g1);
    var g2 = ui.group('Nhóm bu lông (mm)');
    inp('Đường kính bu lông d', 'd', 10, 36, 2, g2); inp('Dung sai lỗ (tolerance)', 'tol', 0, 6, 1, g2);
    inp('Số cột bu lông (ngang)', 'nx', 1, 4, 1, g2); inp('Số hàng bu lông (đứng)', 'ny', 1, 8, 1, g2);
    inp('Khoảng cách ngang gx', 'gx', 0, 400, 5, g2); inp('Khoảng cách đứng gy', 'gy', 0, 300, 5, g2);
    function sync() { Object.keys(refs).forEach(function (k) { refs[k].value = st[k]; }); }
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại chế độ', function () { st = Object.assign({}, MODES[mode]); sync(); render(); }, 'btn secondary');
    var out = ui.readout([['lo', 'Đường kính lỗ (d + tolerance)'], ['ex', 'Tim bu lông → mép bên'], ['ey', 'Tim bu lông → mép trên/dưới'], ['gp', 'Giữa hai bu lông (ngang / đứng)'], ['n', 'Số bu lông'], ['kg', 'Bản mã (đặc / đã trừ lỗ)'], ['chk', 'Kiểm tra 1,5d và 2,5d']]);
    var box = document.createElement('div'); box.className = 'c6l'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var M = model(st), k = Math.min(250 / st.W, 260 / st.H), w = st.W * k, h = st.H * k, x0 = 150 - w / 2, y0 = 22, col = function (ok) { return ok ? '#2f9e44' : '#e03131'; };
      var s = '<svg viewBox="0 0 300 ' + (h + 52) + '" aria-hidden="true"><rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.5"/>';
      for (var i = 0; i < st.nx; i++) for (var j = 0; j < st.ny; j++) {
        var cx = x0 + (M.ex + i * st.gx) * k, cy = y0 + (M.ey + j * st.gy) * k;
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(M.hole / 2 * k, 2) + '" fill="var(--surface)" stroke="currentColor" stroke-width="1.2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(st.d / 2 * k, 1.2) + '" fill="currentColor" opacity="0.55"/>';
      }
      s += '<text x="150" y="13" font-size="11" text-anchor="middle" fill="currentColor">' + fm(M.ex) + ' | ' + (st.nx > 1 ? fm(st.gx) + ' | ' + fm(M.ex) : '') + '   (W = ' + fm(st.W, 0) + ')</text>';
      s += '<text x="' + (x0 + w + 6) + '" y="' + (y0 + 10) + '" font-size="10.5" fill="' + col(M.okE) + '">' + fm(M.ey) + '</text>';
      if (st.ny > 1) s += '<text x="' + (x0 + w + 6) + '" y="' + (y0 + M.ey * k + st.gy * k / 2 + 4) + '" font-size="10.5" fill="' + col(M.okP) + '">' + fm(st.gy) + '</text>';
      s += '<text x="150" y="' + (h + y0 + 16) + '" font-size="11" text-anchor="middle" fill="currentColor">PL' + fm(st.th, 0) + ' × ' + fm(st.W, 0) + ' × ' + fm(st.H, 0) + ', ' + M.n + ' bu lông M' + fm(st.d, 0) + ' (lỗ Ø' + fm(M.hole, 0) + ')</text></svg>';
      box.innerHTML = '<div class="ttl">' + MODES[mode].t + '</div>' + s + '<div class="cap">' + MODES[mode].cap + '</div>';
      out('lo', 'Ø' + fm(M.hole, 0) + ' mm');
      out('ex', fm(M.ex) + ' mm (cần ≥ ' + fm(M.minE) + ')'); out('ey', fm(M.ey) + ' mm (cần ≥ ' + fm(M.minE) + ')');
      out('gp', (st.nx > 1 ? fm(st.gx) : '–') + ' / ' + (st.ny > 1 ? fm(st.gy) : '–') + ' mm (cần ≥ ' + fm(M.minP) + ')');
      out('n', M.n + ' bu lông M' + fm(st.d, 0));
      out('kg', fm(M.gross, 2) + ' / ' + fm(M.net, 2) + ' kg');
      out('chk', (M.okE ? '✔ mép đủ' : '✘ mép nhỏ: Tekla báo "Bolt edge distance … too small"') + '; ' + (M.okP ? '✔ khoảng cách đủ' : '✘ bu lông quá sát nhau'));
      st._m = M;
    }
    render(); el.__debug = function () { return { st: st, mode: mode }; };
  });
})();
