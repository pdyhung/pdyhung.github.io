/* ch06_san_thao_tac.js — Sàn thao tác BT-02: (1) cầu thang (số bậc, bước bậc, thanh limon C200), (2) giằng chữ V L50 dưới dầm H200,
   (3) khung sàn: số dầm phụ, thép hình, tôn sàn. SVG thuần. Mô hình window.CH06_SAN. */
(function () {
  'use strict';
  var KG = 7850e-6; /* kg/m = A(mm²) × 7850e-6 */
  var MODES = {
    thang: { t: 'Cầu thang', H: 2750, n: 11, tread: 250, w: 800 },
    giang: { t: 'Giằng chữ V (L50)', a: 700, v: 700, bolts: 2, t6: 6, b: 50 },
    san: { t: 'Khung sàn thao tác', Lp: 6000, Wp: 4000, ps: 1000, tp: 5 }
  };
  var kgH200 = (2 * 100 * 8 + (200 - 16) * 5.5) * KG, kgC200 = (200 * 7.5 + 2 * (80 - 7.5) * 11) * KG;
  function model(mode, p) {
    if (mode === 'thang') {
      var R = p.H / p.n, L = Math.hypot(R, p.tread), run = p.n * p.tread, len = Math.hypot(p.H, run);
      return { R: R, stringer: len, deg: Math.atan2(R, p.tread) * 180 / Math.PI, run: run, steps: p.n, treads: p.n - 1, kgStr: 2 * len / 1000 * kgC200, twoR: 2 * R + p.tread, kgC200: kgC200 };
    }
    if (mode === 'giang') {
      var Lb = Math.hypot(p.a, p.v), A = p.t6 * (2 * p.b - p.t6), kgm = A * KG;
      return { Lb: Lb, deg: Math.atan2(p.v, p.a) * 180 / Math.PI, A: A, kgm: kgm, kg2: 2 * Lb / 1000 * kgm, nBolt: 2 * p.bolts, slope: p.v / p.a };
    }
    var nb = Math.floor(p.Lp / p.ps) + 1, rem = p.Lp - (nb - 1) * p.ps, lenPhu = nb * p.Wp, lenChinh = 2 * p.Lp, area = p.Lp * p.Wp / 1e6;
    return { nb: nb, rem: rem, lenPhu: lenPhu, lenChinh: lenChinh, kgFrame: (lenPhu + lenChinh) / 1000 * kgH200, area: area, kgPl: area * p.tp * 7.85, kgH200: kgH200 };
  }
  window.CH06_SAN = model; window.CH06_SAN_MODES = MODES;
  var CSS = '.c6s{padding:10px;color:var(--text);font-size:13.5px}.c6s svg{width:100%;max-width:520px;height:auto;display:block;margin:0 auto}.c6s .cap{font-size:12.5px;color:var(--muted);text-align:center;margin-top:4px}';
  function addCss() { if (document.getElementById('c6s-css')) return; var s = document.createElement('style'); s.id = 'c6s-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }

  GeoWidget.register('ch06_san_thao_tac', function (ui, el) {
    addCss();
    var mode = el.getAttribute('data-mode') || 'thang', st = JSON.parse(JSON.stringify(MODES)), refs = {};
    var gIn = ui.group('Thông số'), out = null, box = document.createElement('div');
    ui.select({ label: 'Phần cần xem', value: mode, options: Object.keys(MODES).map(function (k) { return [k, MODES[k].t]; }), onChange: function (v) { mode = v; build(); render(); } });
    function field(label, key, min, max, step) { var i = ui.number({ label: label, value: st[mode][key], min: min, max: max, step: step, onChange: function (v) { st[mode][key] = v; render(); } }, gIn); return i; }
    var readNode = null;
    function build() {
      while (gIn.children.length > 1) gIn.removeChild(gIn.lastChild);
      if (mode === 'thang') { field('Chiều cao cần lên H', 'H', 500, 8000, 50); field('Số bậc (số lần bước lên)', 'n', 2, 40, 1); field('Bước bậc (mặt bậc)', 'tread', 150, 400, 5); }
      else if (mode === 'giang') { field('Khoảng ngang a', 'a', 100, 2000, 10); field('Khoảng đứng v', 'v', 100, 2000, 10); field('Số bu lông mỗi thanh', 'bolts', 1, 6, 1); field('Bề rộng cạnh L (b)', 'b', 30, 100, 5); field('Dày thép góc t', 't6', 3, 12, 1); }
      else { field('Dài sàn Lp', 'Lp', 1000, 20000, 100); field('Rộng sàn Wp', 'Wp', 1000, 12000, 100); field('Bước dầm phụ', 'ps', 400, 2000, 50); field('Dày tôn sàn (mm)', 'tp', 2, 12, 1); }
      if (readNode && readNode.parentNode) readNode.parentNode.removeChild(readNode);
      var rows = mode === 'thang' ? [['R', 'Chiều cao 1 bậc'], ['ang', 'Góc dốc thang'], ['two', '2R + bước bậc'], ['str', 'Chiều dài limon (2 thanh C200)'], ['kg', 'Khối lượng 2 limon']]
        : mode === 'giang' ? [['Lb', 'Chiều dài mỗi thanh L50'], ['ang', 'Góc so với phương ngang'], ['kgm', 'Đơn trọng L'], ['kg2', 'Khối lượng 2 thanh'], ['nb', 'Số bu lông 2 thanh']]
        : [['nb', 'Số dầm phụ H200'], ['rem', 'Khoảng dư cuối'], ['len', 'Tổng chiều dài dầm'], ['kgf', 'Khối lượng khung H200'], ['pl', 'Tôn sàn']];
      out = ui.readout(rows);
    }
    box.className = 'c6s'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var p = st[mode], M = model(mode, p), s = '<svg viewBox="0 0 520 260" aria-hidden="true">', cap = '';
      if (mode === 'thang') {
        var k = Math.min(440 / (M.run + 600), 200 / p.H), x0 = 30, y0 = 235, i;
        s += '<line x1="10" y1="' + y0 + '" x2="510" y2="' + y0 + '" stroke="currentColor" stroke-width="1"/>';
        var pts = [[x0, y0]]; for (i = 0; i < p.n; i++) { var xx = x0 + i * p.tread * k, yy = y0 - (i + 1) * M.R * k; pts.push([xx, yy]); pts.push([xx + p.tread * k, yy]); }
        s += '<polyline points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="#2f9e44" stroke-width="2"/>';
        s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + p.n * p.tread * k) + '" y2="' + (y0 - p.H * k) + '" stroke="#1f6feb" stroke-width="2.5"/>';
        s += '<text x="' + (x0 + 10) + '" y="' + (y0 - p.H * k * 0.55) + '" font-size="12" fill="currentColor" transform="rotate(' + (-M.deg) + ' ' + (x0 + 10) + ' ' + (y0 - p.H * k * 0.55) + ')">limon C200, L = ' + fm(M.stringer, 0) + '</text>';
        s += '<text x="' + (x0 + 6) + '" y="22" font-size="12" fill="currentColor">H = ' + fm(p.H, 0) + ' = ' + p.n + ' × ' + fm(M.R, 1) + ' ; ' + p.n + ' bậc, ' + M.treads + ' mặt bậc giữa + sàn đầu</text>';
        cap = 'Mặt đứng thang: đường xanh lá là bậc, đường xanh dương là limon (thanh C200 ở hai bên).';
        out('R', fm(M.R, 1) + ' mm'); out('ang', fm(M.deg, 1) + '°'); out('two', fm(M.twoR, 0) + ' mm' + (M.twoR >= 570 && M.twoR <= 650 ? ' (nằm trong 600 ± 30)' : ' (nên đạt khoảng 570–650 cho thang đi lại thường xuyên)'));
        out('str', fm(M.stringer, 0) + ' mm'); out('kg', fm(M.kgStr, 1) + ' kg (' + fm(M.kgC200, 2) + ' kg/m)');
      } else if (mode === 'giang') {
        var kk = 180 / Math.max(p.a, p.v), cx = 260, ty = 50, fx = 40;
        s += '<rect x="' + (cx - 200) + '" y="' + (ty - 14) + '" width="400" height="14" fill="var(--accent-soft)" stroke="currentColor"/><text x="' + (cx - 195) + '" y="' + (ty - 18) + '" font-size="12" fill="currentColor">Dầm H200</text>';
        s += '<rect x="' + (cx - 6) + '" y="' + ty + '" width="12" height="200" fill="var(--accent-soft)" stroke="currentColor"/><text x="' + (cx + 12) + '" y="240" font-size="12" fill="currentColor">Cột H150</text>';
        s += '<line x1="' + (cx - p.a * kk) + '" y1="' + ty + '" x2="' + (cx - 6) + '" y2="' + (ty + p.v * kk) + '" stroke="#e8590c" stroke-width="3"/><line x1="' + (cx + p.a * kk) + '" y1="' + ty + '" x2="' + (cx + 6) + '" y2="' + (ty + p.v * kk) + '" stroke="#e8590c" stroke-width="3"/>';
        s += '<text x="' + (cx - p.a * kk) + '" y="' + (ty - 30) + '" font-size="12" fill="currentColor">a = ' + fm(p.a, 0) + '</text><text x="' + (cx + 12) + '" y="' + (ty + p.v * kk * 0.55) + '" font-size="12" fill="currentColor">v = ' + fm(p.v, 0) + '</text>';
        cap = 'Hai thanh L tạo chữ V: đầu trên bắt vào dầm cách cột a, đầu dưới bắt vào cột sâu v dưới dầm (1:1 khi a = v).';
        out('Lb', fm(M.Lb, 1) + ' mm'); out('ang', fm(M.deg, 2) + '° (độ dốc ' + fm(M.slope, 2) + ' : 1)'); out('kgm', fm(M.kgm, 2) + ' kg/m (A = ' + fm(M.A, 0) + ' mm²)');
        out('kg2', fm(M.kg2, 2) + ' kg'); out('nb', M.nBolt + ' bu lông');
      } else {
        var ks = Math.min(440 / p.Lp, 180 / p.Wp), sx = 40, sy = 40, j;
        s += '<rect x="' + sx + '" y="' + sy + '" width="' + p.Lp * ks + '" height="' + p.Wp * ks + '" fill="none" stroke="currentColor" stroke-width="2.5"/>';
        for (j = 0; j < M.nb; j++) s += '<line x1="' + (sx + j * p.ps * ks) + '" y1="' + sy + '" x2="' + (sx + j * p.ps * ks) + '" y2="' + (sy + p.Wp * ks) + '" stroke="#e8590c" stroke-width="1.8"/>';
        s += '<text x="' + sx + '" y="24" font-size="12" fill="currentColor">Lp = ' + fm(p.Lp, 0) + ', Wp = ' + fm(p.Wp, 0) + ', ' + M.nb + ' dầm phụ cách ' + fm(p.ps, 0) + '</text>';
        cap = 'Mặt bằng sàn: khung H200 bao quanh (đậm) và dầm phụ H200 (cam) đỡ tôn sàn/checker plate.';
        out('nb', M.nb + ' dầm (kể 2 dầm biên)'); out('rem', fm(M.rem, 0) + ' mm'); out('len', fm((M.lenPhu + M.lenChinh) / 1000, 1) + ' m');
        out('kgf', fm(M.kgFrame, 1) + ' kg (' + fm(kgH200, 2) + ' kg/m)'); out('pl', fm(M.area, 1) + ' m², ' + fm(M.kgPl, 1) + ' kg');
      }
      box.innerHTML = s + '</svg><div class="cap">' + cap + '</div>';
    }
    build(); render(); el.__debug = function () { return { mode: mode, st: st }; };
  });
})();
