/* ch01_mat_cat_ngang.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }


  GeoWidget.register('ch09_than_tru', function (ui, el) {
    var st = { h: 1.4, b: 7, d: 32, s: 125, dc: 75, fc: 30, fy: 400, Pu: 7890, Mu: 5838, Lu: 8.5, K: 2.1, bd: 0.5 };
    var g = ui.group('Mặt cắt quy đổi chữ nhật (m) - uốn theo cạnh h');
    ui.number({ label: 'Chiều dày theo phương uốn h', value: st.h, min: 0.4, max: 10, step: 0.1, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng b', value: st.b, min: 0.4, max: 10, step: 0.1, onChange: function (v) { st.b = v; draw(); } }, g);
    var g2 = ui.group('Cốt thép dọc (vành đai quanh mặt cắt)');
    ui.number({ label: 'Đường kính thanh (mm)', value: st.d, min: 16, max: 40, step: 2, onChange: function (v) { st.d = v; draw(); } }, g2);
    ui.number({ label: 'Khoảng cách thanh (mm)', value: st.s, min: 80, max: 300, step: 5, onChange: function (v) { st.s = v; draw(); } }, g2);
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 20, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g2);
    var g3 = ui.group('Nội lực tính toán và độ mảnh');
    ui.number({ label: 'Lực dọc Pu (kN)', value: st.Pu, min: 0, max: 100000, step: 100, onChange: function (v) { st.Pu = v; draw(); } }, g3);
    ui.number({ label: 'Mô men Mu (kN·m)', value: st.Mu, min: 0, max: 500000, step: 100, onChange: function (v) { st.Mu = v; draw(); } }, g3);
    ui.number({ label: 'Chiều dài không giằng Lu (m)', value: st.Lu, min: 1, max: 40, step: 0.5, onChange: function (v) { st.Lu = v; draw(); } }, g3);
    ui.number({ label: 'Hệ số chiều dài hữu hiệu K', value: st.K, min: 0.5, max: 2.5, step: 0.1, onChange: function (v) { st.K = v; draw(); } }, g3);
    var out = ui.readout([['Ag', 'Diện tích Ag'], ['As', 'Cốt thép As (số thanh)'], ['rho', 'Tỉ lệ As/Ag'], ['lim', 'Giới hạn cốt thép'], ['sl', 'K·Lu/r'], ['ds', 'Hệ số phóng đại δs'], ['Mc', 'Mô men sau phóng đại'], ['Mr', 'Sức kháng uốn φMn tại Pu'], ['rt', 'Mc / φMn'], ['Pmax', 'Pr lớn nhất (nén đúng tâm)'], ['ok', 'Kết luận']]);
    var K = svgKit(ui, 820, 440, draw);
    function layers() {
      var h = st.h * 1000, b = st.b * 1000, Ab = Math.PI * st.d * st.d / 4;
      var nl = Math.max(2, Math.round((h - 2 * st.dc) / st.s) + 1), nb = Math.max(2, Math.round((b - 2 * st.dc) / st.s) + 1), dy = (h - 2 * st.dc) / (nl - 1), L = [];
      for (var i = 0; i < nl; i++) L.push({ y: st.dc + i * dy, As: ((i === 0 || i === nl - 1) ? nb : 2) * Ab, cnt: (i === 0 || i === nl - 1) ? nb : 2 });
      return L;
    }
    function pt(c, L) {
      var h = st.h * 1000, b = st.b * 1000, fc = st.fc, fy = st.fy, Es = 200000;
      var beta1 = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * (fc - 28) / 7), a = Math.min(beta1 * c, h);
      var Cc = 0.85 * fc * b * a, P = Cc, M = Cc * (h / 2 - a / 2), dt = L[L.length - 1].y, et = 0.003 * (dt - c) / c;
      L.forEach(function (l) { var e = 0.003 * (c - l.y) / c, fs = Math.max(-fy, Math.min(fy, Es * e)), F = l.As * (fs - (l.y <= a ? 0.85 * fc : 0)); P += F; M += F * (h / 2 - l.y); });
      var ey = fy / Es, phi = et <= ey ? 0.75 : (et >= 0.005 ? 0.9 : 0.75 + 0.15 * (et - ey) / (0.005 - ey));
      return { P: phi * P / 1000, M: phi * M / 1e6, phi: phi };
    }
    function envelope() {
      var L = layers(), h = st.h * 1000, Ast = 0; L.forEach(function (l) { Ast += l.As; });
      var Ag = st.h * st.b * 1e6, Po = 0.85 * st.fc * (Ag - Ast) + st.fy * Ast, Pmax = 0.8 * 0.75 * Po / 1000;
      var pts = [{ P: -0.9 * st.fy * Ast / 1000, M: 0 }], N = 300;
      for (var k = 0; k <= N; k++) { var c = h * Math.exp(Math.log(0.03) + (Math.log(8) - Math.log(0.03)) * k / N), p = pt(c, L); pts.push({ P: Math.min(p.P, Pmax), M: p.M }); }
      pts.push({ P: Pmax, M: 0 });
      return { pts: pts, Pmax: Pmax, Ast: Ast, Ag: Ag, L: L };
    }
    function Mr(env, P) {
      if (P > env.Pmax) return 0;
      var p = env.pts;
      for (var i = 0; i < p.length - 1; i++) { if ((p[i].P - P) * (p[i + 1].P - P) <= 0 && p[i + 1].P !== p[i].P) { var t = (P - p[i].P) / (p[i + 1].P - p[i].P); return p[i].M + t * (p[i + 1].M - p[i].M); } }
      return 0;
    }
    function draw() {
      var C = K.C(); K.clear(); var env = envelope(), h = st.h * 1000, b = st.b * 1000;
      var Ec = 0.043 * Math.pow(2400, 1.5) * Math.sqrt(st.fc), Ig = st.b * Math.pow(st.h, 3) / 12, rr = 0.2887 * st.h, sl = st.K * st.Lu / rr;
      var EI = Ec * 1000 * Ig / (2.5 * (1 + st.bd)), Pe = Math.PI * Math.PI * EI / Math.pow(st.K * st.Lu, 2);
      var ds = Math.max(1, 1 / (1 - st.Pu / (0.75 * Pe))); if (st.Pu / (0.75 * Pe) >= 1) ds = Infinity;
      var Mc = sl > 22 ? st.Mu * ds : st.Mu, mr = Mr(env, st.Pu), rho = env.Ast / env.Ag, rmin = 0.135 * st.fc / st.fy;
      var okR = rho >= rmin && rho <= 0.08, ratio = mr > 0 ? Mc / mr : Infinity;
      st.res = { Mr: mr, Mc: Mc, ds: ds, ratio: ratio, rho: rho, sl: sl, Pmax: env.Pmax, Ast: env.Ast };
      var sc = Math.min(240 / st.b, 130 / st.h), ox = 30, oy = 150;
      K.text(24, 30, 'Mặt cắt (uốn theo cạnh h)', { fill: C.muted, 'font-size': 20 });
      K.el('rect', { x: ox, y: oy - st.h * sc / 2, width: st.b * sc, height: st.h * sc, fill: C.concrete, stroke: C.text });
      env.L.forEach(function (l) { var y = oy - st.h * sc / 2 + l.y / 1000 * sc, n = l.cnt;
        for (var j = 0; j < n; j++) { var x = n === 2 ? (j === 0 ? st.dc : b - st.dc) : st.dc + j * (b - 2 * st.dc) / (n - 1); K.el('circle', { cx: ox + x / 1000 * sc, cy: y, r: 2.2, fill: C.red }); } });
      K.text(ox, oy + st.h * sc / 2 + 30, 'h = ' + f(st.h, 2) + ' m, b = ' + f(st.b, 2) + ' m', { fill: C.text, 'font-size': 20 });
      var px = 330, py = 400, pw = 460, ph = 320, Mmax = 1, Pmn = 0, Pmx = env.Pmax;
      env.pts.forEach(function (p) { Mmax = Math.max(Mmax, p.M); Pmn = Math.min(Pmn, p.P); });
      Mmax = Math.max(Mmax, Mc) * 1.1; Pmx = Math.max(Pmx, st.Pu) * 1.1; Pmn = Pmn * 1.1;
      var X = function (m) { return px + m / Mmax * pw; }, Y = function (p) { return py - (p - Pmn) / (Pmx - Pmn) * ph; };
      K.line(px, Y(0), px + pw, Y(0), { stroke: C.muted }); K.line(px, py, px, py - ph, { stroke: C.muted });
      K.text(px + pw, Y(0) + 24, 'M (kN·m)', { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 }); K.text(px + 8, py - ph + 6, 'P (kN)', { fill: C.muted, 'font-size': 20 });
      K.poly(env.pts.map(function (p) { return [X(p.M), Y(p.P)]; }), { fill: C.blue, 'fill-opacity': 0.12, stroke: C.blue, 'stroke-width': 3 });
      K.line(px, Y(st.Pu), X(mr), Y(st.Pu), { stroke: C.green, 'stroke-dasharray': '5 4' });
      K.el('circle', { cx: X(Math.min(Mc, Mmax)), cy: Y(st.Pu), r: 8, fill: ratio <= 1 ? C.green : C.red });
      K.text(X(Math.min(Mc, Mmax)) + 12, Y(st.Pu) - 12, '(Mc; Pu)', { fill: ratio <= 1 ? C.green : C.red, 'font-size': 20 });
      K.text(px + pw, py - ph + 30, 'Đường bao φPn–φMn', { fill: C.blue, 'text-anchor': 'end', 'font-size': 20 });
      out('Ag', f(env.Ag / 1e6, 3) + ' m²'); var nbar = 0; env.L.forEach(function (l) { nbar += l.cnt; });
      out('As', f(env.Ast, 0) + ' mm² (' + nbar + ' thanh ø' + st.d + ')'); out('rho', f(rho * 100, 2) + ' %');
      out('lim', f(rmin * 100, 2) + ' % ≤ As/Ag ≤ 8 %: ' + (okR ? 'đạt' : 'KHÔNG đạt'));
      out('sl', f(sl, 1) + (sl > 22 ? ' > 22: xét độ mảnh' : ' ≤ 22: bỏ qua')); out('ds', isFinite(ds) ? f(ds, 3) : 'mất ổn định');
      out('Mc', f(Mc, 0) + ' kN·m'); out('Mr', f(mr, 0) + ' kN·m'); out('rt', isFinite(ratio) ? f(ratio, 3) : '—'); out('Pmax', f(env.Pmax, 0) + ' kN');
      out('ok', (ratio <= 1 && okR) ? 'ĐẠT' : 'KHÔNG ĐẠT');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
