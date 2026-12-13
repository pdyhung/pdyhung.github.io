/* ch05_toa_do_cap.js */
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



  GeoWidget.register('ch05_toa_do_cap', function (ui, el) {
    var st = { L: 33, yb: 818, sel: 0, ym: [100, 100, 250, 250], ye: [500, 800, 1100, 1300] };
    var H = 1650, cols = ['blue', 'orange', 'green', 'purple'];
    var g = ui.group('Đường cáp parabol (mm từ đáy dầm)');
    ui.number({ label: 'Chiều dài cáp L (m)', value: st.L, min: 10, max: 45, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Trọng tâm dầm yb', value: st.yb, min: 300, max: 1300, step: 1, onChange: function (v) { st.yb = v; draw(); } }, g);
    ui.select({ label: 'Bó đang chỉnh', value: '0', options: [['0', 'N1'], ['1', 'N2'], ['2', 'N3'], ['3', 'N4']], onChange: function (v) { st.sel = +v; inM.value = st.ym[st.sel]; inE.value = st.ye[st.sel]; draw(); } });
    var inM = ui.number({ label: 'Cao độ giữa nhịp ym', value: st.ym[0], min: 60, max: 600, step: 5, onChange: function (v) { st.ym[st.sel] = v; draw(); } }, g);
    var inE = ui.number({ label: 'Cao độ tại đầu dầm ye', value: st.ye[0], min: 60, max: 1500, step: 5, onChange: function (v) { st.ye[st.sel] = v; draw(); } }, g);
    var out = ui.readout([['y8', 'Bó đang chỉnh: y tại L/8'], ['y4', 'Bó đang chỉnh: y tại L/4'], ['y2', 'Bó đang chỉnh: y tại L/2'], ['ybar', 'Trọng tâm bó ȳ tại 0 ; L/8 ; L/4 ; L/2'], ['e', 'Độ lệch tâm e tại 0 ; L/8 ; L/4 ; L/2'], ['th', 'Góc nghiêng cáp ở đầu dầm (bó đang chỉnh)'], ['al', 'Tổng góc lệch từ đầu đến giữa nhịp']]);
    var K = svgKit(ui, 820, 330, draw);
    function Y(i, x) { var t = 1 - 2 * x / st.L; return st.ym[i] + (st.ye[i] - st.ym[i]) * t * t; }
    function ybar(x) { var s = 0; for (var i = 0; i < 4; i++) s += Y(i, x); return s / 4; }
    function draw() {
      var C = K.C(); K.clear();
      var x0 = 40, wL = 740, y0 = 270, sy = 0.14, X = function (x) { return x0 + x / st.L * wL; }, YY = function (y) { return y0 - y * sy; };
      K.el('rect', { x: x0, y: YY(H), width: wL, height: H * sy, fill: C.concrete, stroke: C.text });
      K.line(x0, YY(st.yb), x0 + wL, YY(st.yb), { stroke: C.red, 'stroke-dasharray': '8 4' });
      K.text(x0 + 6, YY(st.yb) - 5, 'trục trung hòa (yb = ' + f(st.yb, 0) + ')', { fill: C.red, 'font-size': 18 });
      [0.125, 0.25, 0.5].forEach(function (q, i) { K.line(X(q * st.L), YY(H) - 4, X(q * st.L), y0 + 12, { stroke: C.muted, 'stroke-dasharray': '3 4' }); K.text(X(q * st.L), y0 + 32, ['L/8', 'L/4', 'L/2'][i], { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 }); });
      for (var i = 0; i < 4; i++) {
        var pts = []; for (var k = 0; k <= 60; k++) { var x = st.L * k / 60; pts.push(X(x).toFixed(1) + ',' + YY(Y(i, x)).toFixed(1)); }
        K.el('polyline', { points: pts.join(' '), fill: 'none', stroke: C[cols[i]], 'stroke-width': i === st.sel ? 4.5 : 2 });
        K.text(x0 + wL + 2, YY(st.ye[i]) + 6, 'N' + (i + 1), { fill: C[cols[i]], 'font-size': 18 });
      }
      var xs = [0, st.L / 8, st.L / 4, st.L / 2];
      K.text(410, 30, 'Cao độ cáp: y(x) = ym + (ye − ym)·(1 − 2x/L)²', { fill: C.text, 'text-anchor': 'middle', 'font-size': 22 });
      var s = st.sel, f1 = st.ye[s] - st.ym[s];
      out('y8', f(Y(s, st.L / 8), 1) + ' mm'); out('y4', f(Y(s, st.L / 4), 1) + ' mm'); out('y2', f(Y(s, st.L / 2), 1) + ' mm');
      out('ybar', xs.map(function (x) { return f(ybar(x), 0); }).join(' ; ') + ' mm');
      out('e', xs.map(function (x) { return f(st.yb - ybar(x), 0); }).join(' ; ') + ' mm');
      out('th', f(Math.atan(4 * f1 / (st.L * 1000)) * 180 / Math.PI, 2) + '°');
      out('al', f(4 * f1 / (st.L * 1000), 4) + ' rad');
      st.e = xs.map(function (x) { return st.yb - ybar(x); }); st.ybar = xs.map(ybar);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
