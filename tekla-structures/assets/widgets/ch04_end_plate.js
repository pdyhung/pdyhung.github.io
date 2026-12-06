/* ch04_end_plate.js — Liên kết dầm–cột bằng bản mã: 144 (dầm vào cánh cột, end plate), 187 (dầm vào bụng cột), 185 (dầm vào dầm).
   Nhập số hàng/cột bu lông, khoảng cách, tim bu lông → mép, bề dày → kích thước bản mã, số bu lông, đường kính lỗ, khối lượng, kiểm tra 1,5d / 2,5d. SVG thuần. */
(function () {
  'use strict';
  var PRE = {
    '144': { t: 10, d: 20, tol: 2, n: 3, sp: 60, top: 65, bot: 75, nc: 2, sc: 60, side: 40, drop: 0, title: '144 — dầm vào cánh cột (end plate)' },
    '187': { t: 10, d: 20, tol: 2, n: 3, sp: 60, top: 40, bot: 40, nc: 1, sc: 0, side: 40, drop: 21, title: '187 — dầm vào bụng cột (shear plate)' },
    '185': { t: 10, d: 20, tol: 2, n: 3, sp: 60, top: 40, bot: 40, nc: 1, sc: 0, side: 40, drop: 21, title: '185 — dầm phụ vào dầm chính (shear plate)' }
  };
  var BEAM = { h: 250, tf: 9 };
  function model(p, mode) {
    var h = p.top + (p.n - 1) * p.sp + p.bot, w = 2 * p.side + (p.nc - 1) * p.sc, hole = p.d + p.tol;
    var minE = Math.min(p.top, p.bot, p.side), minS = Math.min(p.n > 1 ? p.sp : 1e9, p.nc > 1 ? p.sc : 1e9);
    var r = { h: h, w: w, hole: hole, bolts: p.n * p.nc, kg: w * h * p.t * 7850e-9, minEdge: 1.5 * p.d, minSp: 2.5 * p.d,
      okEdge: minE >= 1.5 * p.d, okSp: minS >= 2.5 * p.d, minE: minE, minS: minS, firstBolt: p.drop + p.top, bottomExt: p.drop + h };
    if (mode !== '144') { r.okFit = p.drop >= BEAM.tf && r.bottomExt <= BEAM.h - BEAM.tf; r.web = BEAM.h - 2 * BEAM.tf; }
    return r;
  }
  window.CH04_ENDPLATE = model; window.CH04_ENDPLATE_PRE = PRE;
  GeoWidget.register('ch04_end_plate', function (ui, el) {
    var TK = window.TK; var f = function (x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); };
    var mode = el.getAttribute('data-mode') || '144';
    var st = JSON.parse(JSON.stringify(PRE[mode])), inp = {};
    var sel = ui.select({ label: 'Liên kết', value: mode, options: [['144', '144 — dầm vào cánh cột'], ['187', '187 — dầm vào bụng cột'], ['185', '185 — dầm vào dầm']], onChange: function (v) { mode = v; load(); } });
    var g1 = ui.group('Tab Plate và Bolts (mm)');
    function num(k, label, min, max, step) { inp[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: step, onChange: function (v) { st[k] = v; render(); } }, g1); }
    num('t', 'Bề dày bản mã t', 4, 30, 1); num('d', 'Đường kính bu lông d', 10, 30, 2); num('tol', 'Tolerance', 0, 6, 1);
    num('n', 'Số hàng bu lông (theo chiều cao)', 1, 8, 1); num('sp', 'Khoảng cách giữa các hàng', 30, 150, 5);
    num('nc', 'Số cột bu lông (theo bề rộng)', 1, 3, 1); num('sc', 'Khoảng cách giữa các cột', 30, 150, 5);
    num('top', 'Tim bu lông đầu → mép trên bản mã', 20, 100, 1); num('bot', 'Tim bu lông cuối → mép dưới bản mã', 20, 100, 1); num('side', 'Tim bu lông → mép bên', 20, 100, 1);
    num('drop', 'Mép trên dầm → mép trên bản mã (187, 185)', 0, 60, 1);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại theo BT-01', function () { load(); }, 'btn secondary');
    var out = ui.readout([['plate', 'Bản mã (rộng × cao × dày)'], ['bolts', 'Số bu lông'], ['hole', 'Đường kính lỗ'], ['kg', 'Khối lượng bản mã (chưa trừ lỗ)'], ['first', 'Mép trên dầm → tim bu lông đầu'], ['edge', 'Mép ≥ 1,5d'], ['sp', 'Khoảng cách ≥ 2,5d'], ['fit', 'Vừa bụng dầm H250?'], ['dim', 'Dãy kích thước theo chiều cao']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:10px;color:var(--text)'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function load() { st = JSON.parse(JSON.stringify(PRE[mode])); Object.keys(inp).forEach(function (k) { inp[k].value = st[k]; }); sel.value = mode; render(); }
    function svg(M) {
      var sh = mode !== '144', top0 = sh ? 0 : -st.drop, Htot = sh ? BEAM.h : M.h;
      var sc = Math.min(210 / Math.max(M.w, 80), 300 / Math.max(Htot, 100)), ox = 80, oy = 18;
      var X = function (v) { return ox + v * sc; }, Y = function (v) { return oy + v * sc; };
      var s = '<svg viewBox="0 0 320 ' + (Math.round(Htot * sc) + 80) + '" style="width:100%;height:auto;display:block;max-height:460px" role="img" aria-label="Sơ đồ bản mã và bu lông"><g font-size="10" fill="currentColor" stroke="currentColor" stroke-width="1">';
      var py = sh ? st.drop : 0, wpl = Math.max(M.w, 1), col = M.okEdge && M.okSp ? '#2f9e44' : '#e03131';
      if (sh) { /* dầm: hai cánh + đường biên */
        s += '<rect x="' + ((X(0) - 8)) + '" y="' + Y(0) + '" width="' + (wpl * sc + 16) + '" height="' + (BEAM.tf * sc) + '" fill="var(--surface-2)"/>';
        s += '<rect x="' + ((X(0) - 8)) + '" y="' + Y(BEAM.h - BEAM.tf) + '" width="' + (wpl * sc + 16) + '" height="' + (BEAM.tf * sc) + '" fill="var(--surface-2)"/>';
        s += '<text x="' + X(0) + '" y="' + (Y(0) - 3) + '" stroke="none" fill="var(--muted)">cánh dầm</text>';
      }
      s += '<rect x="' + X(0) + '" y="' + Y(py) + '" width="' + (wpl * sc) + '" height="' + (M.h * sc) + '" fill="var(--accent-soft)" stroke="' + col + '" stroke-width="1.6"/>';
      var bx0 = st.side, by0 = st.top;
      for (var i = 0; i < st.nc; i++) for (var j = 0; j < st.n; j++) {
        var cx = bx0 + i * st.sc, cy = by0 + j * st.sp;
        s += '<circle cx="' + X(cx) + '" cy="' + Y(py + cy) + '" r="' + Math.max(M.hole / 2 * sc, 1.5) + '" fill="var(--surface)" stroke="currentColor"/>';
        s += '<path d="M' + (X(cx) - 3) + ' ' + Y(py + cy) + 'h6M' + X(cx) + ' ' + (Y(py + cy) - 3) + 'v6" stroke-width="0.7"/>';
      }
      /* kích thước dọc bên trái */
      var ys = [0, st.top]; for (var k = 1; k < st.n; k++) ys.push(st.top + k * st.sp); ys.push(M.h);
      var lx = X(0) - 14;
      s += '<line x1="' + lx + '" y1="' + Y(py) + '" x2="' + lx + '" y2="' + Y(py + M.h) + '" stroke-width="0.7"/>';
      for (var q = 0; q < ys.length; q++) {
        s += '<line x1="' + (lx - 3) + '" y1="' + Y(py + ys[q]) + '" x2="' + (lx + 3) + '" y2="' + Y(py + ys[q]) + '"/>';
        if (q) s += '<text x="' + (lx - 4) + '" y="' + (Y(py + (ys[q] + ys[q - 1]) / 2) + 3) + '" text-anchor="end" stroke="none">' + f(ys[q] - ys[q - 1], 1) + '</text>';
      }
      /* kích thước ngang phía dưới */
      var xs = [0, st.side]; for (var m = 1; m < st.nc; m++) xs.push(st.side + m * st.sc); xs.push(M.w);
      var by = Y(Math.max(py + M.h, sh ? BEAM.h : 0)) + 14;
      s += '<line x1="' + X(0) + '" y1="' + by + '" x2="' + X(M.w) + '" y2="' + by + '" stroke-width="0.7"/>';
      for (var u = 0; u < xs.length; u++) {
        s += '<line x1="' + X(xs[u]) + '" y1="' + (by - 3) + '" x2="' + X(xs[u]) + '" y2="' + (by + 3) + '"/>';
        if (u) s += '<text x="' + X((xs[u] + xs[u - 1]) / 2) + '" y="' + (by + 13) + '" text-anchor="middle" stroke="none">' + f(xs[u] - xs[u - 1], 1) + '</text>';
      }
      s += '<text x="' + X(M.w / 2) + '" y="' + (by + 27) + '" text-anchor="middle" stroke="none" font-weight="700">PL-' + f(M.w, 0) + 'X' + f(M.h, 0) + 'X' + f(st.t, 0) + '</text>';
      return s + '</g></svg>';
    }
    function render() {
      var M = model(st, mode), sh = mode !== '144', ys = [st.top]; for (var k = 1; k < st.n; k++) ys.push(st.sp); ys.push(st.bot);
      box.innerHTML = '<div style="font-weight:700;margin-bottom:4px">' + PRE[mode].title + '</div>' + svg(M);
      out('plate', f(M.w, 0) + ' × ' + f(M.h, 0) + ' × ' + f(st.t, 0) + ' mm');
      out('bolts', M.bolts + ' (' + st.n + ' hàng × ' + st.nc + ' cột)');
      out('hole', 'Ø' + f(M.hole, 0) + ' (bu lông M' + f(st.d, 0) + ')');
      out('kg', f(M.kg, 2) + ' kg');
      out('first', sh ? f(M.firstBolt, 0) + ' mm (= ' + f(st.drop, 0) + ' + ' + f(st.top, 0) + ')' : f(st.top, 0) + ' mm (từ mép trên bản mã)');
      out('edge', (M.okEdge ? '✔ đạt' : '✘ thiếu') + ' (nhỏ nhất ' + f(M.minE, 0) + ' / cần ' + f(M.minEdge, 1) + ')');
      out('sp', M.minS > 1e8 ? '– (chỉ 1 hàng, 1 cột)' : (M.okSp ? '✔ đạt' : '✘ thiếu') + ' (nhỏ nhất ' + f(M.minS, 0) + ' / cần ' + f(M.minSp, 1) + ')');
      out('fit', sh ? (M.okFit ? '✔ đáy bản mã cách mép trên dầm ' + f(M.bottomExt, 0) + ' mm ≤ ' + (BEAM.h - BEAM.tf) : '✘ bản mã chạm cánh dầm (đáy ' + f(M.bottomExt, 0) + ' mm; bụng thông thủy ' + (BEAM.h - 2 * BEAM.tf) + ' mm)') : 'bản mã cao ' + f(M.h, 0) + ' so với dầm ' + BEAM.h + ' (chênh ' + f(M.h - BEAM.h, 0) + ')');
      out('dim', ys.map(function (v) { return f(v, 0); }).join(' – ') + ' = ' + f(M.h, 0));
    }
    render();
    el.__debug = function () { return { st: st, mode: mode, M: model(st, mode) }; };
  });
})();
