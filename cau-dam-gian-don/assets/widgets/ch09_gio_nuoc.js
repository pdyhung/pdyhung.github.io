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


  GeoWidget.register('ch09_gio_nuoc', function (ui, el) {
    var st = { V: 38, Cds: 1.3, Cdp: 1.4, hss: 2.8, Lss: 32.4, H: 7, hx: 1.5, a: 7, b: 1.4, Bx: 1.6, Lx: 10, vw: 2, cd: 0.7, hw: 4 };
    var g = ui.group('Gió');
    ui.number({ label: 'Vận tốc gió thiết kế V (m/s)', value: st.V, min: 10, max: 80, step: 1, onChange: function (v) { st.V = v; draw(); } }, g);
    ui.number({ label: 'Hệ số cản Cd kết cấu nhịp', value: st.Cds, min: 0.8, max: 2.5, step: 0.05, onChange: function (v) { st.Cds = v; draw(); } }, g);
    ui.number({ label: 'Hệ số cản Cd trụ', value: st.Cdp, min: 0.5, max: 2.5, step: 0.05, onChange: function (v) { st.Cdp = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao cản gió kết cấu nhịp (m)', value: st.hss, min: 1, max: 6, step: 0.1, onChange: function (v) { st.hss = v; draw(); } }, g);
    ui.number({ label: 'Chiều dài chịu gió Lss (m)', value: st.Lss, min: 5, max: 60, step: 0.1, onChange: function (v) { st.Lss = v; draw(); } }, g);
    var g2 = ui.group('Dòng chảy');
    ui.number({ label: 'Vận tốc dòng chảy v (m/s)', value: st.vw, min: 0, max: 6, step: 0.1, onChange: function (v) { st.vw = v; draw(); } }, g2);
    ui.number({ label: 'Chiều sâu nước hw (m)', value: st.hw, min: 0, max: 12, step: 0.5, onChange: function (v) { st.hw = v; draw(); } }, g2);
    ui.select({ label: 'Dạng đầu trụ (hệ số CD)', value: '0.7', options: [['0.7', 'Bo tròn: 0,7'], ['1.4', 'Vuông: 1,4'], ['0.8', 'Mũi nhọn ≤ 90°: 0,8']], onChange: function (v) { st.cd = +v; draw(); } });
    var out = ui.readout([['Pss', 'Gió ngang lên kết cấu nhịp WS (lấy lớn hơn)'], ['Pmin', '  trong đó giá trị tối thiểu 1,8·At'], ['WL', 'Gió lên xe WL (1,5 kN/m)'], ['Pxm', 'Gió ngang lên xà mũ'], ['Pt', 'Gió ngang lên thân trụ'], ['Hx', 'Tổng lực gió ngang'], ['Mx', 'Mô men gió ngang tại đỉnh bệ'], ['Hy', 'Gió dọc lên trụ (xà mũ + thân)'], ['My', 'Mô men gió dọc tại đỉnh bệ'], ['p', 'Áp lực nước p'], ['Fw', 'Lực nước lên trụ'], ['Mw', 'Mô men do nước']]);
    var K = svgKit(ui, 820, 440, draw);
    function wind(A, Cd) { return Math.max(0.0006 * st.V * st.V * A * Cd, 1.8 * A); }
    function calc() {
      var s = {}, base = st.H + st.hx + 0.2, At = st.hss * st.Lss;
      s.At = At; s.Pcalc = 0.0006 * st.V * st.V * At * st.Cds; s.Pmin = 1.8 * At; s.Pss = Math.max(s.Pcalc, s.Pmin);
      s.WL = 1.5 * st.Lss;
      s.Pxm = wind(st.Bx * st.hx, st.Cdp); s.Pt = wind(st.b * st.H, st.Cdp);
      s.zss = base + st.hss / 2; s.zWL = base + 3.725; s.zxm = st.H + st.hx / 2; s.zt = st.H / 2;
      s.Hx = s.Pss + s.WL + s.Pxm + s.Pt;
      s.Mx = s.Pss * s.zss + s.WL * s.zWL + s.Pxm * s.zxm + s.Pt * s.zt;
      s.Lxm = wind(st.Lx * st.hx, st.Cdp); s.Ll = wind(st.a * st.H, st.Cdp);
      s.Hy = s.Lxm + s.Ll; s.My = s.Lxm * s.zxm + s.Ll * s.zt;
      s.p = 0.514 * st.cd * st.vw * st.vw; s.Fw = s.p * st.b * st.hw; s.Mw = s.Fw * st.hw / 2;
      return s;
    }
    function arrow(x1, y, x2, col, label) {
      K.line(x1, y, x2, y, { stroke: col, 'stroke-width': 3 });
      K.poly([[x2, y], [x2 - 12, y - 6], [x2 - 12, y + 6]], { fill: col, stroke: col });
      if (label) K.text(x1, y - 8, label, { fill: col, 'font-size': 19 });
    }
    function draw() {
      var C = K.C(); K.clear(); var s = calc(); st.res = s;
      var bed = 1.8, Ht = st.H + st.hx + bed + 3.8, sc = Math.min(330 / Ht, 30), gy = 400, cx = 520, bedW = st.a + 2;
      var X = function (m) { return cx + m * sc; }, Y = function (m) { return gy - m * sc; };
      K.el('rect', { x: X(-bedW / 2), y: Y(bed), width: bedW * sc, height: bed * sc, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(-st.a / 2), y: Y(bed + st.H), width: st.a * sc, height: st.H * sc, fill: C.concrete, stroke: C.text });
      var top = bed + st.H + st.hx;
      K.el('rect', { x: X(-st.Lx / 2), y: Y(top), width: st.Lx * sc, height: st.hx * sc, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(-5.5), y: Y(top + 0.2 + 1.85), width: 11 * sc, height: 1.85 * sc, fill: C.concrete, stroke: C.muted });
      K.el('rect', { x: X(-5.5), y: Y(top + 0.2 + 1.85 + 0.9), width: 11 * sc, height: 0.9 * sc, fill: 'none', stroke: C.muted, 'stroke-dasharray': '4 3' });
      var wl = bed + Math.min(st.hw, st.H + 3);
      K.el('rect', { x: X(-bedW / 2 - 4), y: Y(wl), width: (bedW + 8) * sc, height: (wl) * sc, fill: C.water, stroke: 'none' });
      K.line(X(-bedW / 2 - 4), Y(wl), X(bedW / 2 + 4), Y(wl), { stroke: C.blue, 'stroke-dasharray': '8 5' });
      K.text(X(bedW / 2 + 4) - 4, Y(wl) - 6, 'MNTK', { fill: C.blue, 'text-anchor': 'end', 'font-size': 19 });
      var ax = 40, ae = X(-st.a / 2) - 10;
      arrow(ax, Y(top + 0.2 + st.hss / 2 - 0.5), X(-5.5) - 8, C.orange, 'WS nhịp ' + f(s.Pss, 0) + ' kN');
      arrow(ax + 150, Y(top + 0.2 + 3.725 - 0.5), X(-5.5) - 8, C.red, 'WL ' + f(s.WL, 0) + ' kN');
      arrow(ax, Y(bed + st.H / 2), ae, C.orange, 'Gió thân ' + f(s.Pt, 0) + ' kN');
      arrow(ax, Y(bed + st.hw / 2), ae, C.blue, '');
      K.text(ax, Y(bed + st.hw / 2) - 8, 'Nước ' + f(s.Fw, 1) + ' kN', { fill: C.blue, 'font-size': 19 });
      K.text(24, 28, 'Mặt đứng ngang cầu (gió và dòng chảy tới từ bên trái)', { fill: C.muted, 'font-size': 20 });
      out('Pss', f(s.Pss, 1) + ' kN' + (s.Pcalc < s.Pmin ? ' (tối thiểu quyết định)' : ' (công thức quyết định)'));
      out('Pmin', f(s.Pmin, 1) + ' kN; 0,0006V²AtCd = ' + f(s.Pcalc, 1) + ' kN');
      out('WL', f(s.WL, 1) + ' kN, cao hơn mặt cầu 1,8 m'); out('Pxm', f(s.Pxm, 1) + ' kN'); out('Pt', f(s.Pt, 1) + ' kN');
      out('Hx', f(s.Hx, 1) + ' kN'); out('Mx', f(s.Mx, 0) + ' kN·m'); out('Hy', f(s.Hy, 1) + ' kN'); out('My', f(s.My, 0) + ' kN·m');
      out('p', f(s.p, 3) + ' kPa'); out('Fw', f(s.Fw, 2) + ' kN'); out('Mw', f(s.Mw, 2) + ' kN·m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
