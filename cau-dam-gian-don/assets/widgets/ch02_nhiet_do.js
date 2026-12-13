/* ch02_nhiet_do.js */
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



  GeoWidget.register('ch02_nhiet_do', function (ui, el) {
    var st = { L: 33, up: 20, dn: 20, al: 10.8, esh: 0.0002, psi: 1.5, sc: 8, Ec: 33915 };
    var g = ui.group('Dầm và nhiệt độ');
    ui.number({ label: 'Chiều dài dầm L (m)', value: st.L, min: 5, max: 60, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Nhiệt độ tăng so với lúc lắp ΔT+ (°C)', value: st.up, min: 0, max: 50, step: 1, onChange: function (v) { st.up = v; draw(); } }, g);
    ui.number({ label: 'Nhiệt độ giảm so với lúc lắp ΔT− (°C)', value: st.dn, min: 0, max: 50, step: 1, onChange: function (v) { st.dn = v; draw(); } }, g);
    ui.number({ label: 'Hệ số giãn nở α (10⁻⁶/°C)', value: st.al, min: 8, max: 14, step: 0.1, onChange: function (v) { st.al = v; draw(); } }, g);
    var g2 = ui.group('Co ngót và từ biến (giả thiết)');
    ui.number({ label: 'Biến dạng co ngót εsh sau khi lắp dầm', value: st.esh, min: 0, max: 0.001, step: 0.00005, onChange: function (v) { st.esh = v; draw(); } }, g2);
    ui.number({ label: 'Ứng suất nén trung bình do DƯL σc (MPa)', value: st.sc, min: 0, max: 20, step: 0.5, onChange: function (v) { st.sc = v; draw(); } }, g2);
    ui.number({ label: 'Hệ số từ biến ψ', value: st.psi, min: 0, max: 3, step: 0.1, onChange: function (v) { st.psi = v; draw(); } }, g2);
    ui.number({ label: 'Mô đun đàn hồi bê tông Ec (MPa)', value: st.Ec, min: 20000, max: 45000, step: 100, onChange: function (v) { st.Ec = v; draw(); } }, g2);
    var out = ui.readout([['up', 'Nở do ΔT+: α·L·ΔT+'], ['dn', 'Co do ΔT−: α·L·ΔT−'], ['sh', 'Co ngót: εsh·L'], ['cr', 'Từ biến: ψ·σc/Ec·L'], ['co', 'Dầm ngắn lại (về phía gối cố định)'], ['ex', 'Dầm dài ra (ra xa gối cố định)'], ['rg', 'Khoảng chuyển vị toàn phần gối di động']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L * 1000, up = st.al * 1e-6 * L * st.up, dn = st.al * 1e-6 * L * st.dn, sh = st.esh * L, cr = st.psi * st.sc / st.Ec * L;
      var co = dn + sh + cr, ex = up, rg = co + ex;
      var x0 = 60, x1 = 600, yb = 110;
      K.el('rect', { x: x0, y: yb, width: x1 - x0, height: 18, fill: C.concrete2, stroke: C.text });
      K.poly([[x0, yb + 18], [x0 - 14, yb + 44], [x0 + 14, yb + 44]], { fill: C.red });
      K.el('circle', { cx: x1, cy: yb + 32, r: 12, fill: 'none', stroke: C.muted, 'stroke-width': 2.5 });
      K.line(x1 - 20, yb + 46, x1 + 20, yb + 46, { stroke: C.muted, 'stroke-width': 2 });
      K.text(x0, yb - 14, 'gối cố định', { fill: C.red, 'font-size': 19 });
      K.text(x1, yb - 14, 'gối di động', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 19 });
      var tot = Math.max(rg, 1), s = 340 / tot, y = 220;
      K.text(40, y - 20, 'Chuyển vị đầu di động (mm), tỉ lệ tự động', { fill: C.text, 'font-size': 19 });
      var xm = 60 + co * s, xs = xm;
      K.line(xm, y - 10, xm, y + 80, { stroke: C.text, 'stroke-width': 2 });
      var segs = [[dn, C.blue, 'ΔT−'], [sh, C.orange, 'co ngót'], [cr, C.purple, 'từ biến']], xx = xm;
      segs.forEach(function (sg, i) { var wv = sg[0] * s; K.el('rect', { x: xx - wv, y: y + 4, width: wv, height: 26, fill: sg[1], opacity: 0.65, stroke: sg[1] }); if (wv > 8) K.text(xx - wv / 2, y + 22, f(sg[0], 1), { fill: C.text, 'text-anchor': 'middle', 'font-size': 17 }); xx -= wv; });
      K.el('rect', { x: xm, y: y + 40, width: up * s, height: 26, fill: C.red, opacity: 0.65, stroke: C.red });
      if (up * s > 8) K.text(xm + up * s / 2, y + 58, f(up, 1), { fill: C.text, 'text-anchor': 'middle', 'font-size': 17 });
      K.text(60, y + 100, 'Co: ΔT− + co ngót + từ biến = ' + f(co, 1) + ' mm', { fill: C.blue, 'font-size': 19 });
      K.text(60, y + 126, 'Nở: ΔT+ = ' + f(ex, 1) + ' mm;  toàn phần = ' + f(rg, 1) + ' mm', { fill: C.red, 'font-size': 19 });
      out('up', f(up, 2) + ' mm'); out('dn', f(dn, 2) + ' mm'); out('sh', f(sh, 2) + ' mm'); out('cr', f(cr, 2) + ' mm');
      out('co', f(co, 2) + ' mm'); out('ex', f(ex, 2) + ' mm'); out('rg', f(rg, 2) + ' mm');
      st.up_mm = up; st.dn_mm = dn; st.sh_mm = sh; st.cr_mm = cr; st.co = co; st.rg = rg;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
