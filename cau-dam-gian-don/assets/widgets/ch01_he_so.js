/* ch01_he_so.js */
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


  GeoWidget.register('ch01_he_so', function (ui, el) {
    var st = { D: 1, R: 1, I: 1, gh: 'CD1', DC: 3000, DW: 500, LL: 2500, phiMn: 9500 };
    var opt = [['0.95', '0,95'], ['1', '1,00'], ['1.05', '1,05']];
    ui.select({ label: 'ηD (tính dẻo)', value: '1', options: opt, onChange: function (v) { st.D = +v; draw(); } });
    ui.select({ label: 'ηR (tính dư)', value: '1', options: opt, onChange: function (v) { st.R = +v; draw(); } });
    ui.select({ label: 'ηI (tầm quan trọng)', value: '1', options: opt, onChange: function (v) { st.I = +v; draw(); } });
    ui.select({ label: 'Trạng thái giới hạn', value: 'CD1', options: [['CD1', 'Cường độ I'], ['SD1', 'Sử dụng I']], onChange: function (v) { st.gh = v; draw(); } });
    var g = ui.group('Mô men giữa nhịp (kN·m)');
    ui.number({ label: 'DC (kết cấu)', value: st.DC, min: 0, max: 20000, step: 10, onChange: function (v) { st.DC = v; draw(); } }, g);
    ui.number({ label: 'DW (lớp phủ)', value: st.DW, min: 0, max: 5000, step: 10, onChange: function (v) { st.DW = v; draw(); } }, g);
    ui.number({ label: 'LL + IM (hoạt tải)', value: st.LL, min: 0, max: 20000, step: 10, onChange: function (v) { st.LL = v; draw(); } }, g);
    ui.number({ label: 'Sức kháng φMn', value: st.phiMn, min: 0, max: 50000, step: 10, onChange: function (v) { st.phiMn = v; draw(); } }, g);
    var out = ui.readout([['eta', 'η = ηD·ηR·ηI'], ['gam', 'Hệ số γ (DC; DW; LL)'], ['Mu', 'Mu = η·Σγ·M'], ['k', 'Mu / φMn']]);
    var K = svgKit(ui, 820, 200, draw);
    function draw() {
      var C = K.C(); K.clear();
      var eta = st.D * st.R * st.I;
      if (eta < 0.95) eta = 0.95;
      var gm = st.gh === 'CD1' ? [1.25, 1.5, 1.75] : [1, 1, 1];
      var parts = [gm[0] * st.DC, gm[1] * st.DW, gm[2] * st.LL].map(function (x) { return eta * x; });
      var Mu = parts[0] + parts[1] + parts[2];
      var mx = Math.max(Mu, st.phiMn, 1), sc = 580 / mx;
      var cols = [C.concrete2, C.purple, C.orange], names = ['DC', 'DW', 'LL+IM'], x = 210;
      K.text(20, 62, 'Tác dụng Mu', { fill: C.text });
      parts.forEach(function (p, i) { K.el('rect', { x: x, y: 40, width: Math.max(0, p * sc), height: 34, fill: cols[i] }); if (p * sc > 40) K.text(x + p * sc / 2, 62, names[i], { fill: C.dark ? '#fff' : '#111', 'text-anchor': 'middle', 'font-size': 20 }); x += p * sc; });
      K.text(20, 132, 'Sức kháng φMn', { fill: C.text });
      K.el('rect', { x: 210, y: 110, width: st.phiMn * sc, height: 34, fill: Mu <= st.phiMn ? C.green : C.red, 'fill-opacity': 0.75 });
      K.text(210, 180, Mu <= st.phiMn ? 'Đạt: Mu ≤ φMn' : 'Không đạt: Mu > φMn', { fill: Mu <= st.phiMn ? C.green : C.red, 'font-size': 20, 'font-weight': 'bold' });
      out('eta', f(st.D * st.R * st.I, 4) + (st.D * st.R * st.I < 0.95 ? ' → lấy 0,95' : ''));
      out('gam', gm.map(function (v) { return f(v, 2); }).join('; '));
      out('Mu', f(Mu, 1) + ' kN·m'); out('k', f(Mu / st.phiMn, 3));
      st.Mu = Mu;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
