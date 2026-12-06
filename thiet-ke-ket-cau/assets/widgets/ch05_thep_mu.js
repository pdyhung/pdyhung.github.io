/* ch05_thep_mu.js - Chieu dai thep mu (thep lop tren o goi) >= L/4 tinh tu mep dam, dung chung hai o ke nhau */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var up50 = function (x) { return Math.ceil(x / 50 - 1e-9) * 50; };
  GeoWidget.register('ch05_thep_mu', function (ui, el) {
    var st = { La: 5500, Lb: 4000, bw: 200, h: 100, d: 10, s: 150, Lg: 4000, cov: 15, chung: 'max' };
    var g1 = ui.group('Hai ô sàn kề nhau qua một dầm');
    ui.number({ label: 'Nhịp ô trái La (mm)', value: st.La, min: 1000, max: 12000, step: 100, onChange: function (v) { st.La = v; calc(); } }, g1);
    ui.number({ label: 'Nhịp ô phải Lb (mm)', value: st.Lb, min: 1000, max: 12000, step: 100, onChange: function (v) { st.Lb = v; calc(); } }, g1);
    ui.number({ label: 'Rộng dầm bw (mm)', value: st.bw, min: 100, max: 600, step: 50, onChange: function (v) { st.bw = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dài dầm (mm)', value: st.Lg, min: 1000, max: 12000, step: 100, onChange: function (v) { st.Lg = v; calc(); } }, g1);
    var g2 = ui.group('Thép mũ');
    ui.number({ label: 'Dày sàn h (mm)', value: st.h, min: 60, max: 300, step: 10, onChange: function (v) { st.h = v; calc(); } }, g2);
    ui.number({ label: 'Đường kính φ (mm)', value: st.d, min: 6, max: 20, step: 1, onChange: function (v) { st.d = v; calc(); } }, g2);
    ui.number({ label: 'Bước a (mm)', value: st.s, min: 50, max: 300, step: 10, onChange: function (v) { st.s = v; calc(); } }, g2);
    ui.select({ label: 'Cách lấy chiều dài mũ', value: 'max', options: [['max', 'Dùng chung: lấy nhịp lớn hơn'], ['own', 'Mỗi bên theo nhịp riêng']], onChange: function (v) { st.chung = v; calc(); } });
    var out = ui.readout([['ra', 'Mũ bên trái (từ mép dầm)'], ['rb', 'Mũ bên phải (từ mép dầm)'], ['tot', 'Chiều dài thẳng nằm ngang'], ['leg', 'Chân bẻ xuống (h − 2·15)'], ['cut', 'Chiều dài cắt mỗi thanh'], ['n', 'Số thanh trên dầm'], ['kg', 'Khối lượng thép mũ']]);
    function calc() {
      var A = st.chung === 'max' ? Math.max(st.La, st.Lb) : st.La, Bv = st.chung === 'max' ? Math.max(st.La, st.Lb) : st.Lb;
      var ra = up50(A / 4), rb = up50(Bv / 4), tot = ra + rb + st.bw, leg = st.h - 2 * st.cov, cut = tot + 2 * leg;
      var n = Math.floor(st.Lg / st.s) + 1, kg = n * cut / 1000 * st.d * st.d / 162.2;
      out('ra', f(A / 4, 0) + ' → ' + ra + ' mm'); out('rb', f(Bv / 4, 0) + ' → ' + rb + ' mm'); out('tot', tot + ' mm'); out('leg', leg + ' mm');
      out('cut', cut + ' mm'); out('n', n + ' thanh φ' + st.d + 'a' + st.s); out('kg', f(kg, 1) + ' kg');
      draw(ra, rb, leg);
      st.res = { ra: ra, rb: rb, tot: tot, leg: leg, cut: cut, n: n, kg: kg };
    }
    function draw(ra, rb, leg) {
      var W = 440, H = 220, tot = st.La + st.Lb + st.bw, sc = 380 / tot, x0 = 30, y0 = 60, xb = x0 + st.La * sc, hp = Math.max(14, st.h * sc * 1.2), bp = Math.max(6, st.bw * sc);
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:300px;font:12px sans-serif" role="img" aria-label="Thép mũ trên gối">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (tot * sc) + '" height="' + hp + '" fill="var(--surface)" stroke="var(--border)"/>';
      s += '<rect x="' + xb + '" y="' + y0 + '" width="' + bp + '" height="' + (hp + 40) + '" fill="var(--muted)" opacity="0.6"/>';
      var xl = xb - ra * sc, xr = xb + bp + rb * sc, yt = y0 + 5, lg = Math.min(hp - 8, leg * sc * 1.2);
      s += '<polyline points="' + xl + ',' + (yt + lg) + ' ' + xl + ',' + yt + ' ' + xr + ',' + yt + ' ' + xr + ',' + (yt + lg) + '" fill="none" stroke="#c0392b" stroke-width="3"/>';
      s += '<text x="' + xl + '" y="' + (y0 - 24) + '" fill="var(--text)">mũ trái ' + ra + '</text><text x="' + (xb + bp) + '" y="' + (y0 - 24) + '" fill="var(--text)">mũ phải ' + rb + '</text>';
      s += '<line x1="' + xl + '" y1="' + (y0 - 12) + '" x2="' + xb + '" y2="' + (y0 - 12) + '" stroke="#2f6fdb"/><line x1="' + (xb + bp) + '" y1="' + (y0 - 12) + '" x2="' + xr + '" y2="' + (y0 - 12) + '" stroke="#2f6fdb"/>';
      s += '<text x="' + x0 + '" y="' + (y0 + hp + 70) + '" fill="var(--muted)">La = ' + st.La + ', Lb = ' + st.Lb + ' mm; mũ ≥ L/4 mỗi bên, làm tròn lên bội 50 mm</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
