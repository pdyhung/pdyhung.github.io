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


  GeoWidget.register('ch09_pho_dong_dat', function (ui, el) {
    var Ssoil = { I: 1.0, II: 1.2, III: 1.5, IV: 2.0 };
    var st = { A: 0.12, soil: 'II', mode: 'nhap', T: 0.35, W: 6204, R: 3, I: 1.47, H: 8.5, E: 27691 };
    var g = ui.group('Nền và hệ số');
    ui.number({ label: 'Hệ số gia tốc nền A', value: st.A, min: 0.02, max: 0.5, step: 0.01, onChange: function (v) { st.A = v; draw(); } }, g);
    ui.select({ label: 'Loại đất (hệ số thực địa S)', value: st.soil, options: [['I', 'Loại I: S = 1,0'], ['II', 'Loại II: S = 1,2'], ['III', 'Loại III: S = 1,5'], ['IV', 'Loại IV: S = 2,0']], onChange: function (v) { st.soil = v; draw(); } });
    ui.number({ label: 'Hệ số điều chỉnh đáp ứng R', value: st.R, min: 1, max: 6, step: 0.5, onChange: function (v) { st.R = v; draw(); } }, g);
    ui.number({ label: 'Trọng lượng tham gia dao động W (kN)', value: st.W, min: 100, max: 100000, step: 100, onChange: function (v) { st.W = v; draw(); } }, g);
    var g2 = ui.group('Chu kỳ dao động');
    ui.select({ label: 'Nguồn chu kỳ', value: st.mode, options: [['nhap', 'Nhập trực tiếp T'], ['tru', 'Tính từ độ cứng trụ (công xon)']], onChange: function (v) { st.mode = v; draw(); } });
    ui.number({ label: 'Chu kỳ T (s)', value: st.T, min: 0.05, max: 5, step: 0.05, onChange: function (v) { st.T = v; draw(); } }, g2);
    ui.number({ label: 'I thân trụ (m⁴)', value: st.I, min: 0.05, max: 100, step: 0.05, onChange: function (v) { st.I = v; draw(); } }, g2);
    ui.number({ label: 'Chiều cao hữu hiệu H (m)', value: st.H, min: 1, max: 40, step: 0.5, onChange: function (v) { st.H = v; draw(); } }, g2);
    var out = ui.readout([['S', 'Hệ số thực địa S'], ['T', 'Chu kỳ T'], ['reg', 'Công thức áp dụng'], ['Cms', 'Hệ số đáp ứng đàn hồi Csm'], ['cap', 'Giới hạn trên 2,5A'], ['F', 'Lực động đất ngang F = Csm·W/R'], ['Fe', 'Lực đàn hồi Csm·W'], ['Fa', 'F/W']]);
    var K = svgKit(ui, 820, 360, draw);
    function cms(T) {
      var A = st.A, S = Ssoil[st.soil], c, reg;
      if (T > 4) { c = 3 * A * S / Math.pow(T, 4 / 3); reg = 'Csm = 3AS/T^(4/3), T > 4 s'; }
      else if ((st.soil === 'III' || st.soil === 'IV') && T < 0.3) { c = (0.8 + 4 * T) * A; reg = 'Csm = (0,8 + 4T)·A (đất III, IV, T < 0,3 s)'; }
      else { c = 1.2 * A * S / Math.pow(T, 2 / 3); reg = 'Csm = 1,2AS/T^(2/3)'; if (c > 2.5 * A) { c = 2.5 * A; reg += ' → chặn ở 2,5A'; } }
      return { c: c, reg: reg };
    }
    function period() { return st.mode === 'tru' ? 2 * Math.PI * Math.sqrt(st.W / (9.81 * 3 * st.E * 1000 * st.I / Math.pow(st.H, 3))) : st.T; }
    function draw() {
      var C = K.C(); K.clear(); var T = period(), r = cms(T), A = st.A, S = Ssoil[st.soil];
      st.res = { T: T, Cms: r.c, F: r.c * st.W / st.R };
      var x0 = 80, y0 = 300, wx = 700, hy = 230, Tm = 5, Cm = Math.max(2.8 * A * (S > 1.5 ? 1.2 : 1), r.c * 1.15, 0.1);
      var X = function (t) { return x0 + t / Tm * wx; }, Y = function (c) { return y0 - c / Cm * hy; };
      K.line(x0, y0, x0 + wx, y0, { stroke: C.muted }); K.line(x0, y0, x0, y0 - hy - 10, { stroke: C.muted });
      for (var t = 0; t <= 5; t++) { K.line(X(t), y0, X(t), y0 + 6, { stroke: C.muted }); K.text(X(t), y0 + 28, String(t), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 }); }
      K.text(x0 + wx, y0 + 52, 'T (s)', { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 }); K.text(x0 + 8, y0 - hy - 4, 'Csm', { fill: C.muted, 'font-size': 20 });
      var pts = []; for (var i = 0; i <= 250; i++) { var tt = 0.01 + i * (Tm - 0.01) / 250; pts.push([X(tt), Y(cms(tt).c)]); }
      K.el('polyline', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, Y(2.5 * A), x0 + wx, Y(2.5 * A), { stroke: C.orange, 'stroke-dasharray': '6 4' });
      K.text(x0 + wx, Y(2.5 * A) - 6, '2,5A = ' + f(2.5 * A, 3), { fill: C.orange, 'text-anchor': 'end', 'font-size': 20 });
      K.line(X(Math.min(T, Tm)), y0, X(Math.min(T, Tm)), Y(r.c), { stroke: C.red, 'stroke-dasharray': '4 3' });
      K.el('circle', { cx: X(Math.min(T, Tm)), cy: Y(r.c), r: 7, fill: C.red });
      K.text(X(Math.min(T, Tm)) + 12, Y(r.c) - 10, 'T = ' + f(T, 3) + ' s, Csm = ' + f(r.c, 3), { fill: C.red, 'font-size': 20 });
      out('S', f(S, 1)); out('T', f(T, 3) + ' s'); out('reg', r.reg); out('Cms', f(r.c, 4)); out('cap', f(2.5 * A, 4));
      out('F', f(r.c * st.W / st.R, 0) + ' kN'); out('Fe', f(r.c * st.W, 0) + ' kN'); out('Fa', f(r.c / st.R, 4));
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
