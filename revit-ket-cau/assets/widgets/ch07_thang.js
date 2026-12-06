/* ch07_thang.js — Bài 4: bản thang bê tông cốt thép: n bậc, H → độ dốc, chiều dài bản nghiêng, thép chủ và thép phân bố. */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function nFix(span, s) { return span < 0 ? 0 : Math.floor(span / s + 1e-9) + 1; }
  function kgm(d) { return 0.00617 * d * d; }
  GeoWidget.register('ch07_thang', function (ui, el) {
    var st = { H: 1800, n: 11, t: 280, w: 1200, dl: 120, c: 20, dm: 12, sm: 150, dd: 8, sd: 200, La: 300 };
    function num(label, key, min, max, step, grp) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp); }
    var g = ui.group('Hình học vế thang (mm)');
    num('H — chiều cao vế', 'H', 600, 4000, 50, g); num('n — số bậc (số chiều cao bậc)', 'n', 4, 30, 1, g); num('t — bề rộng mặt bậc', 't', 200, 400, 5, g);
    num('w — bề rộng vế', 'w', 800, 2500, 50, g); num('dl — chiều dày bản', 'dl', 80, 250, 10, g);
    var g2 = ui.group('Cốt thép bản thang');
    num('c — lớp bảo vệ', 'c', 10, 40, 5, g2); num('Ø thép chủ (mm)', 'dm', 8, 22, 1, g2); num('Bước thép chủ (mm)', 'sm', 80, 300, 10, g2);
    num('Ø thép phân bố (mm)', 'dd', 6, 14, 1, g2); num('Bước thép phân bố (mm)', 'sd', 100, 300, 10, g2); num('Đoạn neo mỗi đầu thép chủ (mm)', 'La', 0, 800, 10, g2);
    var out = ui.readout([['r', 'Chiều cao bậc r = H/n'], ['al', 'Góc dốc α'], ['sl', 'Độ dốc tan α'], ['Ln', 'Chiều dài bản nghiêng'], ['Lb', 'Chiều dài một thanh chủ'], ['nm', 'Thép chủ: số thanh'], ['nd', 'Thép phân bố: số thanh × dài'], ['kg', 'Tổng khối lượng thép'], ['ks', 'Thép trên 1 m² bản nghiêng']]);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function calc() {
      var r = st.H / st.n, nt = st.n - 1, Lm = nt * st.t, al = Math.atan2(r, st.t), Ln = Math.hypot(Lm, st.H);
      var Lb = Ln + 2 * st.La, nm = nFix(st.w - 2 * st.c, st.sm), nd = nFix(Ln, st.sd), ld = st.w - 2 * st.c;
      var kg = nm * Lb / 1000 * kgm(st.dm) + nd * ld / 1000 * kgm(st.dd);
      return { r: r, nt: nt, Lm: Lm, al: al * 180 / Math.PI, tan: r / st.t, Ln: Ln, Lb: Lb, nm: nm, nd: nd, ld: ld, kg: kg, ks: kg / (Ln * st.w / 1e6) };
    }
    function draw() {
      var q = calc(), k = Math.min(430 / Math.max(q.Lm, 1), 250 / st.H), mx = 56, my = 40, W = q.Lm * k + 2 * mx + 20, H = st.H * k + 2 * my + 10, s = '';
      var X = function (x) { return mx + x * k; }, Y = function (y) { return H - my - y * k; }, r = q.r, t = st.t, cosA = Math.cos(q.al * Math.PI / 180);
      var pts = [[0, 0]], i;
      for (i = 1; i <= st.n; i++) { pts.push([(i - 1) * t, i * r]); if (i < st.n) pts.push([i * t, i * r]); }
      var nose = function (x) { return r + x * r / t; }, under = function (x) { return nose(x) - st.dl / cosA; };
      var poly = pts.slice(); poly.push([q.Lm, under(q.Lm)]); poly.push([0, under(0)]);
      s += '<polygon points="' + poly.map(function (p) { return X(p[0]) + ',' + Y(Math.max(p[1], -1)); }).join(' ') + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
      var off = (st.c + st.dm / 2) / cosA, x0 = 0, x1 = q.Lm;
      s += '<line x1="' + X(x0) + '" y1="' + Y(under(x0) + off) + '" x2="' + X(x1) + '" y2="' + Y(under(x1) + off) + '" stroke="#e8590c" stroke-width="3"/>';
      s += '<line x1="' + X(-0.0) + '" y1="' + Y(0) + '" x2="' + X(q.Lm + 0) + '" y2="' + Y(0) + '" style="stroke:var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>';
      s += '<line x1="' + X(q.Lm) + '" y1="' + Y(0) + '" x2="' + X(q.Lm) + '" y2="' + Y(st.H) + '" style="stroke:var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>';
      var lab = 'style="fill:var(--text);stroke:var(--surface);stroke-width:4px;paint-order:stroke" font-size="14" font-weight="700"';
      s += '<text x="' + (X(q.Lm) + 6) + '" y="' + Y(st.H / 2) + '" ' + lab + '>H = ' + fm(st.H, 0) + '</text>';
      s += '<text x="' + X(q.Lm / 2) + '" y="' + (Y(0) + 22) + '" text-anchor="middle" ' + lab + '>(n − 1)·t = ' + fm(q.Lm, 0) + '</text>';
      s += '<text x="' + (X(q.Lm * 0.5) - 12) + '" y="' + (Y(st.H * 0.5) - 40) + '" text-anchor="end" fill="#e8590c" font-size="14" font-weight="700" style="stroke:var(--surface);stroke-width:4px;paint-order:stroke">thép chủ Ø' + st.dm + 'a' + st.sm + '</text>';
      s += '<text x="' + (X(0) + 6) + '" y="' + (Y(0) - 8) + '" ' + lab + '>α = ' + fm(q.al, 1) + '°</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt cắt dọc vế thang và thép chủ">' + s + '</svg>';
      out('r', fm(q.r, 1) + ' mm'); out('al', fm(q.al, 1) + '°'); out('sl', fm(q.tan, 3) + ' (' + fm(q.tan * 100, 1) + '%)'); out('Ln', fm(q.Ln, 0) + ' mm');
      out('Lb', fm(q.Lb, 0) + ' mm'); out('nm', q.nm + ' thanh'); out('nd', q.nd + ' × ' + fm(q.ld, 0) + ' mm'); out('kg', fm(q.kg, 1) + ' kg'); out('ks', fm(q.ks, 2) + ' kg/m²');
    }
    draw();
    el.__debug = function () { var q = calc(); q.st = st; return q; };
  });
})();
