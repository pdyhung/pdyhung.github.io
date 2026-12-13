/* ch05_keo_truoc_sau.js */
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



  GeoWidget.register('ch05_keo_truoc_sau', function (ui, el) {
    var st = { type: 'post', ns: 12, nb: 4, r: 0.75 };
    var g = ui.group('Thông số kích cáp');
    ui.select({ label: 'Phương pháp', value: st.type, options: [['pre', 'Kéo trước'], ['post', 'Kéo sau']], onChange: function (v) { st.type = v; draw(); } });
    ui.number({ label: 'Số tao mỗi bó', value: st.ns, min: 1, max: 55, step: 1, onChange: function (v) { st.ns = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Số bó (hoặc số hàng tao)', value: st.nb, min: 1, max: 20, step: 1, onChange: function (v) { st.nb = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Ứng suất kích fpj / fpu', value: st.r, min: 0.5, max: 0.95, step: 0.01, onChange: function (v) { st.r = v; draw(); } }, g);
    var out = ui.readout([['aps', 'Tổng diện tích cáp Aps'], ['pb', 'Lực đứt một bó'], ['fpj', 'Ứng suất kích fpj'], ['pj', 'Lực kích tổng Pj'], ['lim', 'Giới hạn áp dụng'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 430, draw);
    function draw() {
      var C = K.C(); K.clear();
      var post = st.type === 'post';
      if (!post) {
        K.el('rect', { x: 40, y: 70, width: 50, height: 90, fill: C.concrete2, stroke: C.muted });
        K.el('rect', { x: 730, y: 70, width: 50, height: 90, fill: C.concrete2, stroke: C.muted });
        K.el('rect', { x: 150, y: 90, width: 520, height: 50, fill: C.concrete, stroke: C.text });
        K.line(90, 125, 730, 125, { stroke: C.orange, 'stroke-width': 3 });
        K.line(90, 108, 730, 108, { stroke: C.orange, 'stroke-width': 3 });
        K.text(65, 60, 'bệ neo', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
        K.text(755, 60, 'bệ neo', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
        K.text(410, 40, '1) Căng cáp giữa hai bệ neo → 2) đổ bê tông → 3) cắt cáp, lực truyền bằng dính bám', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
        K.text(410, 175, 'cáp thẳng (hoặc gãy khúc), neo tạm vào bệ', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      } else {
        K.el('rect', { x: 100, y: 70, width: 620, height: 100, fill: C.concrete, stroke: C.text });
        var pts = []; for (var i = 0; i <= 40; i++) { var t = i / 40; pts.push([100 + 620 * t, 90 + 60 * (1 - Math.pow(2 * t - 1, 2))]); }
        K.el('polyline', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: C.orange, 'stroke-width': 4 });
        K.el('rect', { x: 88, y: 80, width: 12, height: 20, fill: C.muted }); K.el('rect', { x: 720, y: 80, width: 12, height: 20, fill: C.muted });
        K.poly([[40, 90], [86, 76], [86, 104]], { fill: C.blue });
        K.text(55, 70, 'kích', { fill: C.blue, 'font-size': 20 });
        K.text(410, 40, '1) Đổ bê tông có ống ghen → 2) luồn cáp, căng bằng kích → 3) neo, bơm vữa', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
        K.text(410, 195, 'lực truyền vào bê tông qua neo; ống ghen cong theo đường cáp', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      }
      var X = function (r) { return 60 + (r - 0.5) / 0.45 * 700; }, ya = 390;
      K.line(X(0.5), ya, X(0.95), ya, { stroke: C.text, 'stroke-width': 2 });
      for (var q = 0.5; q <= 0.951; q += 0.05) { K.line(X(q), ya, X(q), ya + 6, { stroke: C.text }); K.text(X(q), ya + 26, f(q, 2), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 }); }
      var tk = [[0.70, '0,70fpu: tại neo, ngay sau tụt neo (kéo sau)', C.purple], [0.72, '0,80fpy = 0,72fpu: sau mọi mất mát', C.green], [0.75, '0,75fpu: trước truyền lực (kéo trước)', C.blue], [0.81, '0,90fpy = 0,81fpu: trước tụt neo (kéo sau)', C.orange], [0.90, 'fpy = 0,90fpu', C.red]];
      tk.forEach(function (t, i) { var yl = 232 + i * 30; K.line(X(t[0]), ya, X(t[0]), yl, { stroke: t[2], 'stroke-dasharray': '4 3' }); K.text(X(t[0]) + (t[0] > 0.78 ? -5 : 5), yl - 4, t[1], { fill: t[2], 'text-anchor': t[0] > 0.78 ? 'end' : 'start', 'font-size': 18 }); });
      var lim = post ? 0.81 : 0.75, ok = st.r <= lim + 1e-9, col = ok ? C.green : C.red;
      K.poly([[X(st.r), ya - 2], [X(st.r) - 9, ya - 20], [X(st.r) + 9, ya - 20]], { fill: col });
      K.text(X(st.r), ya - 26, 'fpj = ' + f(st.r * 1860, 0) + ' MPa', { fill: col, 'text-anchor': st.r > 0.88 ? 'end' : 'middle', 'font-size': 20 });
      var aps = st.ns * st.nb * 98.7, pb = st.ns * 98.7 * 1.86, pj = aps * st.r * 1.86;
      out('aps', f(aps, 1) + ' mm²'); out('pb', f(pb, 0) + ' kN'); out('fpj', f(st.r * 1860, 0) + ' MPa'); out('pj', f(pj, 0) + ' kN');
      out('lim', post ? '0,81fpu = 1 507 MPa (trước tụt neo)' : '0,75fpu = 1 395 MPa (trước truyền lực)');
      out('chk', ok ? 'Đạt' : 'Vượt giới hạn');
      st.aps = aps; st.pj = pj; st.ok = ok;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
