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


  GeoWidget.register('ch09_xa_mu', function (ui, el) {
    var st = { n: 5, S: 2.2, Lx: 10, a: 7, w: 1.6, h: 1.5, Rdc: 902.02, Rdw: 87.48, Rll: 280.72, fc: 30, fy: 400, db: 32 };
    var g = ui.group('Hình học (m)');
    ui.number({ label: 'Số dầm n', value: st.n, min: 2, max: 9, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Khoảng cách gối S', value: st.S, min: 1, max: 4, step: 0.1, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Dài xà mũ Lx', value: st.Lx, min: 4, max: 16, step: 0.1, onChange: function (v) { st.Lx = v; draw(); } }, g);
    ui.number({ label: 'Rộng thân trụ a (mép thân)', value: st.a, min: 0.5, max: 12, step: 0.1, onChange: function (v) { st.a = v; draw(); } }, g);
    ui.number({ label: 'Rộng xà mũ (dọc cầu)', value: st.w, min: 0.8, max: 3, step: 0.05, onChange: function (v) { st.w = v; draw(); } }, g);
    ui.number({ label: 'Cao xà mũ', value: st.h, min: 0.8, max: 3, step: 0.05, onChange: function (v) { st.h = v; draw(); } }, g);
    var g2 = ui.group('Phản lực một gối (kN, chưa nhân hệ số)');
    ui.number({ label: 'DC', value: st.Rdc, min: 0, max: 5000, step: 10, onChange: function (v) { st.Rdc = v; draw(); } }, g2);
    ui.number({ label: 'DW', value: st.Rdw, min: 0, max: 1000, step: 5, onChange: function (v) { st.Rdw = v; draw(); } }, g2);
    ui.number({ label: 'LL+IM', value: st.Rll, min: 0, max: 3000, step: 10, onChange: function (v) { st.Rll = v; draw(); } }, g2);
    var g3 = ui.group('Vật liệu và cốt thép');
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 20, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g3);
    ui.number({ label: 'Đường kính thanh chịu kéo (mm)', value: st.db, min: 16, max: 40, step: 2, onChange: function (v) { st.db = v; draw(); } }, g3);
    var out = ui.readout([['P', 'Phản lực gối tính toán Pu (Cường độ I)'], ['lc', 'Hẫng từ mép thân đến gối ngoài cùng'], ['Mu', 'Mô men Mu tại mép thân'], ['Vu', 'Lực cắt Vu tại mép thân'], ['d', 'Chiều cao có hiệu d'], ['As', 'Cốt thép chịu kéo As cần'], ['n', 'Số thanh'], ['phiVc', 'φVc (β = 2, θ = 45°)'], ['Vs', 'Vs cần do cốt đai'], ['Avs', 'Av/s cần'], ['ad', 'Tỉ số lv/d']]);
    var K = svgKit(ui, 820, 500, draw);
    function xs() { var r = []; for (var i = 0; i < st.n; i++) r.push((i - (st.n - 1) / 2) * st.S); return r; }
    function calc() {
      var s = {}, P = 1.25 * st.Rdc + 1.5 * st.Rdw + 1.75 * st.Rll, wself = st.w * st.h * 25, e = st.Lx / 2, f0 = st.a / 2, lc = e - f0;
      var M = 1.25 * wself * lc * lc / 2, V = 1.25 * wself * lc, lv = 0, nb = 0;
      xs().forEach(function (x) { if (x > f0 + 1e-9) { M += P * (x - f0); V += P; nb++; lv = Math.max(lv, x - f0); } });
      var b = st.w * 1000, d = st.h * 1000 - 50 - 16 - st.db / 2, As = 0;
      if (M > 0) { var q = 1 - 2 * M * 1e6 / (0.9 * 0.85 * st.fc * b * d * d); As = q < 0 ? NaN : 0.85 * st.fc * b * d * (1 - Math.sqrt(q)) / st.fy; }
      var dv = Math.max(0.9 * d, 0.72 * st.h * 1000), phiVc = 0.9 * 0.083 * 2 * Math.sqrt(st.fc) * b * dv / 1000;
      var Vs = Math.max(0, V / 0.9 - phiVc / 0.9);
      s.P = P; s.lc = lc; s.Mu = M; s.Vu = V; s.d = d; s.As = As; s.nbar = As / (Math.PI * st.db * st.db / 4); s.phiVc = phiVc; s.Vs = Vs;
      s.Avs = Vs * 1000 / (st.fy * dv); s.lv = lv; s.ad = lv / (d / 1000); s.nb = nb; s.wself = wself; s.dv = dv; s.Vnmax = 0.9 * 0.25 * st.fc * b * dv / 1000;
      return s;
    }
    function draw() {
      var C = K.C(); K.clear(); var s = calc(); st.res = s;
      var sc = 740 / Math.max(st.Lx, 6), cx = 410, X = function (m) { return cx + m * sc; };
      var yt = 170, hh = Math.min(st.h * sc, 60), yth = yt + hh;
      var P = s.P;
      K.text(24, 28, 'Xà mũ, tải gối và biểu đồ nội lực (hai bên đối xứng)', { fill: C.muted, 'font-size': 20 });
      K.el('rect', { x: X(-st.a / 2), y: yth, width: st.a * sc, height: 50, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(-st.Lx / 2), y: yt, width: st.Lx * sc, height: hh, fill: C.concrete2, stroke: C.text });
      xs().forEach(function (x, i) {
        K.poly([[X(x) - 9, yt], [X(x) + 9, yt], [X(x), yt - 14]], { fill: C.blue, stroke: C.blue });
        K.line(X(x), yt - 52, X(x), yt - 16, { stroke: C.red, 'stroke-width': 3 });
        K.poly([[X(x), yt - 15], [X(x) - 5, yt - 28], [X(x) + 5, yt - 28]], { fill: C.red, stroke: C.red });
        if (i === st.n - 1) K.text(X(x), yt - 58, 'Pu = ' + f(P, 0) + ' kN', { fill: C.red, 'text-anchor': 'middle', 'font-size': 19 });
      });
      var y1 = 330, y2 = 450, Mmax = Math.max(s.Mu, 1), Vmax = Math.max(s.Vu, 1);
      K.text(24, y1 - 40, 'Mô men (kN·m)', { fill: C.orange, 'font-size': 19 }); K.text(24, y2 - 40, 'Lực cắt (kN)', { fill: C.green, 'font-size': 19 });
      function curve(sign, fn, y, mx, col, ofs) {
        var e = st.Lx / 2, f0 = st.a / 2, pts = [[X(sign * f0), y]];
        for (var i = 0; i <= 40; i++) { var xx = f0 + (e - f0) * i / 40; pts.push([X(sign * xx), y + ofs * fn(xx) / mx]); }
        pts.push([X(sign * e), y]);
        K.poly(pts, { fill: col, 'fill-opacity': 0.35, stroke: col });
      }
      var xp = xs();
      function Mx(x) { var m = 1.25 * s.wself * Math.pow(st.Lx / 2 - x, 2) / 2; xp.forEach(function (g) { if (g > x) m += P * (g - x); }); return m; }
      function Vx(x) { var v = 1.25 * s.wself * (st.Lx / 2 - x); xp.forEach(function (g) { if (g > x) v += P; }); return v; }
      K.line(X(-st.Lx / 2), y1, X(st.Lx / 2), y1, { stroke: C.muted }); K.line(X(-st.Lx / 2), y2, X(st.Lx / 2), y2, { stroke: C.muted });
      [1, -1].forEach(function (sg) { curve(sg, Mx, y1, Mmax, C.orange, 80); curve(sg, Vx, y2, Vmax, C.green, 50); });
      K.dim(X(st.a / 2), X(st.Lx / 2), yth + 34, 'hẫng ' + f(s.lc) + ' m', C.orange);
      out('P', f(s.P, 1) + ' kN'); out('lc', f(s.lv, 2) + ' m (gối ngoài); mép xà mũ cách mép thân ' + f(s.lc, 2) + ' m');
      out('Mu', f(s.Mu, 1) + ' kN·m'); out('Vu', f(s.Vu, 1) + ' kN'); out('d', f(s.d, 0) + ' mm');
      out('As', isNaN(s.As) ? 'tiết diện không đủ' : f(s.As, 0) + ' mm²'); out('n', isNaN(s.nbar) ? '—' : Math.ceil(s.nbar - 1e-9) + ' thanh ø' + st.db);
      out('phiVc', f(s.phiVc, 0) + ' kN'); out('Vs', f(s.Vs, 0) + ' kN'); out('Avs', f(s.Avs, 3) + ' mm²/mm');
      out('ad', f(s.ad, 2) + (s.ad < 2 ? ' (< 2: dầm cao, nên dùng mô hình thanh chống–giằng)' : ' (≥ 2)'));
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
