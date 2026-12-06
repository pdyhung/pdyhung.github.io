/* ch05_dai_strip.js - O san, dai strip qua diem giua, bieu do moment dai va gia tri tai mep dam */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch05_dai_strip', function (ui, el) {
    var st = { Lx: 5.5, Ly: 4, bw: 0.2, bs: 1, g: 3.8, p: 2, k: 12, dir: 'y' };
    var g1 = ui.group('Ô sàn và dải strip');
    var inLx = ui.number({ label: 'Nhịp Lx (m)', value: st.Lx, min: 1.5, max: 12, step: 0.1, onChange: function (v) { st.Lx = v; calc(); } }, g1);
    var inLy = ui.number({ label: 'Nhịp Ly (m)', value: st.Ly, min: 1.5, max: 12, step: 0.1, onChange: function (v) { st.Ly = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng dầm bw (m)', value: st.bw, min: 0.1, max: 0.6, step: 0.05, onChange: function (v) { st.bw = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng strip (m)', value: st.bs, min: 0.5, max: 3, step: 0.5, onChange: function (v) { st.bs = v; calc(); } }, g1);
    var g2 = ui.group('Tải (kN/m²) và sơ đồ kiểm tra nhanh');
    ui.number({ label: 'Tĩnh tải DL (kN/m²)', value: st.g, min: 0, max: 15, step: 0.1, onChange: function (v) { st.g = v; calc(); } }, g2);
    ui.number({ label: 'Hoạt tải LL (kN/m²)', value: st.p, min: 0, max: 15, step: 0.1, onChange: function (v) { st.p = v; calc(); } }, g2);
    ui.select({ label: 'Phương xem moment', value: 'y', options: [['y', 'Theo phương ngắn Ly'], ['x', 'Theo phương dài Lx']], onChange: function (v) { st.dir = v; calc(); } });
    ui.select({ label: 'Liên kết hai đầu', value: '12', options: [['12', 'Ngàm hai đầu (gối qL²/12)'], ['16', 'Bán ngàm (gối qL²/16)'], ['0', 'Kê đơn giản (gối 0)']], onChange: function (v) { st.k = +v; calc(); } });
    var out = ui.readout([['q', 'q ULS1 = 1,1·DL + 1,2·LL'], ['ratio', 'Tỉ số cạnh dài/ngắn'], ['kind', 'Loại bản'], ['L', 'Nhịp đang xét'], ['Mg', 'M gối tại trục'], ['Mm', 'M gối tại mép dầm'], ['red', 'Giảm khi lấy tại mép'], ['Mn', 'M nhịp (giữa ô)'], ['wq', 'Tải trên strip (kN/m)']]);
    function calc() {
      var q = 1.1 * st.g + 1.2 * st.p, L = st.dir === 'y' ? st.Ly : st.Lx, e = st.bw / 2;
      var Mneg = st.k === 0 ? 0 : q * L * L / st.k;
      var Mg = Mneg, Me = Mneg - q * L * e / 2 + q * e * e / 2, Mn = q * L * L / 8 - Mneg;
      var lo = Math.max(st.Lx, st.Ly), sh = Math.min(st.Lx, st.Ly);
      out('q', f(q, 2) + ' kN/m²'); out('ratio', f(lo / sh, 2));
      out('kind', lo / sh <= 2 ? 'Bản kê bốn cạnh: làm việc hai phương' : 'Bản loại dầm: chủ yếu theo phương ngắn');
      out('L', f(L, 2) + ' m'); out('Mg', f(Mg, 2) + ' kN·m/m'); out('Mm', f(Me, 2) + ' kN·m/m');
      out('red', Mg > 0 ? f(100 * (Mg - Me) / Mg, 1) + ' %' : '-'); out('Mn', f(Mn, 2) + ' kN·m/m'); out('wq', f(q * st.bs, 2) + ' kN/m (b = ' + f(st.bs, 1) + ' m)');
      draw(q, L, Mneg);
      st.res = { q: q, L: L, Mg: Mg, Me: Me, Mn: Mn };
    }
    function draw(q, L, Mneg) {
      var W = 440, H = 400, ox = 40, oy = 20, pw = 360, sc = Math.min(pw / st.Lx, 190 / st.Ly), w = st.Lx * sc, h = st.Ly * sc;
      var x0 = ox + (pw - w) / 2, y0 = oy, bwp = Math.max(4, st.bw * sc), bsp = st.bs * sc;
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:480px;font:12px sans-serif" role="img" aria-label="Ô sàn, strip và biểu đồ moment">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="var(--surface)" stroke="var(--border)"/>';
      var cx = x0 + w / 2, cy = y0 + h / 2;
      s += '<rect x="' + (x0 - bwp / 2) + '" y="' + (y0 - bwp / 2) + '" width="' + (w + bwp) + '" height="' + bwp + '" fill="var(--muted)" opacity="0.55"/>';
      s += '<rect x="' + (x0 - bwp / 2) + '" y="' + (y0 + h - bwp / 2) + '" width="' + (w + bwp) + '" height="' + bwp + '" fill="var(--muted)" opacity="0.55"/>';
      s += '<rect x="' + (x0 - bwp / 2) + '" y="' + (y0 - bwp / 2) + '" width="' + bwp + '" height="' + (h + bwp) + '" fill="var(--muted)" opacity="0.55"/>';
      s += '<rect x="' + (x0 + w - bwp / 2) + '" y="' + (y0 - bwp / 2) + '" width="' + bwp + '" height="' + (h + bwp) + '" fill="var(--muted)" opacity="0.55"/>';
      var ax = st.dir === 'x';
      s += '<rect x="' + x0 + '" y="' + (cy - bsp / 2) + '" width="' + w + '" height="' + bsp + '" fill="#e8872b" opacity="' + (ax ? 0.55 : 0.25) + '" stroke="#e8872b"/>';
      s += '<rect x="' + (cx - bsp / 2) + '" y="' + y0 + '" width="' + bsp + '" height="' + h + '" fill="#2f6fdb" opacity="' + (ax ? 0.25 : 0.55) + '" stroke="#2f6fdb"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="var(--text)"/>';
      s += '<text x="' + (x0 + 6) + '" y="' + (cy - bsp / 2 - 4) + '" fill="var(--text)">strip X (giữa ô)</text>';
      s += '<text x="' + (cx + bsp / 2 + 4) + '" y="' + (y0 + 14) + '" fill="var(--text)">strip Y</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + h + 22) + '" fill="var(--muted)">Lx = ' + f(st.Lx, 2) + ' m, Ly = ' + f(st.Ly, 2) + ' m; strip ' + f(st.bs, 1) + ' m = ' + f(st.bs * 500, 0) + '+' + f(st.bs * 500, 0) + ' mm</text>';
      // moment diagram
      var dy = 300, dx0 = 40, dw = 360, n = 40, Ms = [], mx = 1e-6;
      for (var i = 0; i <= n; i++) { var x = L * i / n, M = q * L * x / 2 - q * x * x / 2 - Mneg; Ms.push(M); mx = Math.max(mx, Math.abs(M)); }
      var ys = 45 / mx, pts = Ms.map(function (M, i) { return (dx0 + dw * i / n) + ',' + (dy + M * ys); }).join(' ');
      s += '<line x1="' + dx0 + '" y1="' + dy + '" x2="' + (dx0 + dw) + '" y2="' + dy + '" stroke="var(--muted)"/>';
      s += '<polyline points="' + pts + '" fill="none" stroke="#c0392b" stroke-width="2.5"/>';
      var ex = dw * (st.bw / 2) / L;
      s += '<line x1="' + (dx0 + ex) + '" y1="' + (dy - 50) + '" x2="' + (dx0 + ex) + '" y2="' + (dy + 50) + '" stroke="#2f6fdb" stroke-dasharray="4 3"/>';
      s += '<text x="' + dx0 + '" y="' + (dy - 56) + '" fill="var(--text)">Moment dải (thớ căng ở dưới là dương, vẽ xuống): gối ' + f(-Mneg, 2) + ' · nhịp ' + f(q * L * L / 8 - Mneg, 2) + '</text>';
      s += '<text x="' + (dx0 + ex + 4) + '" y="' + (dy + 62) + '" fill="#2f6fdb">mép dầm</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
