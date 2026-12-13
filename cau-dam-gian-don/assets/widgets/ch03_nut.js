/* ch03_nut.js */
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



  GeoWidget.register('ch03_nut', function (ui, el) {
    var st = { Ms: 30.7, h: 200, cv: 25, db: 16, s: 200, fc: 30, fy: 400, ge: 0.75, S: 2.2 };
    var g = ui.group('Dải bản 1 m, trạng thái sử dụng');
    ui.number({ label: 'Mô men sử dụng Ms (kN·m/m)', value: st.Ms, min: 1, max: 200, step: 0.5, onChange: function (v) { st.Ms = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản h (mm)', value: st.h, min: 150, max: 350, step: 5, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Lớp bảo vệ phía chịu kéo (mm)', value: st.cv, min: 20, max: 80, step: 5, onChange: function (v) { st.cv = v; draw(); } }, g);
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 20, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    var g2 = ui.group('Cốt thép chịu kéo');
    ui.select({ label: 'Đường kính thanh', value: '16', options: [['12', 'D12'], ['14', 'D14'], ['16', 'D16'], ['18', 'D18'], ['20', 'D20']], onChange: function (v) { st.db = +v; draw(); } });
    ui.number({ label: 'Khoảng cách thanh s (mm)', value: st.s, min: 75, max: 450, step: 5, onChange: function (v) { st.s = v; draw(); } }, g2);
    ui.select({ label: 'Cấp phơi nhiễm (γe)', value: '0.75', options: [['1', 'Cấp 1: γe = 1,00'], ['0.75', 'Cấp 2: γe = 0,75']], onChange: function (v) { st.ge = +v; draw(); } });
    var out = ui.readout([['n', 'n = Es / Ec  (Ec, MPa)'], ['x', 'Trục trung hòa mặt cắt nứt x (mm)'], ['fs', 'fs sử dụng (MPa)  /  giới hạn 0,6fy'], ['dc', 'dc (mm)  /  βs'], ['smax', 'Khoảng cách tối đa smax (mm)'], ['kt', 'Kiểm tra nứt'], ['pd', 'Cốt phân bố: % As chính (≤ 67%)'], ['st', 'Cốt co ngót, nhiệt độ tối thiểu As (mm²/m)']]);
    var K = svgKit(ui, 820, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var b = 1000, d = st.h - st.cv - st.db / 2, Ab = Math.PI * st.db * st.db / 4, As = Ab * 1000 / st.s;
      var Ec = 0.043 * Math.pow(2400, 1.5) * Math.sqrt(st.fc), n = Math.round(200000 / Ec), nAs = n * As;
      var x = (-nAs + Math.sqrt(nAs * nAs + 2 * b * nAs * d)) / b, Icr = b * x * x * x / 3 + nAs * (d - x) * (d - x);
      var fs = n * st.Ms * 1e6 * (d - x) / Icr, dc = st.cv + st.db / 2, bs = 1 + dc / (0.7 * (st.h - dc));
      var smax = 123000 * st.ge / (bs * fs) - 2 * dc, ok = st.s <= smax && fs <= 0.6 * st.fy;
      var pd = Math.min(67, 3840 / Math.sqrt(st.S * 1000)), ast = 0.75 * b * st.h / st.fy;
      var x0 = 60, w = 380, hp = st.h * 1.4, y0 = 50;
      K.text(x0, 28, 'Mặt cắt nứt: vùng nén x, thép chịu kéo', { fill: C.text, 'font-size': 21 });
      K.el('rect', { x: x0, y: y0, width: w, height: hp, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: x0, y: y0, width: w, height: x * 1.4, fill: C.blue, opacity: 0.25 });
      K.line(x0, y0 + x * 1.4, x0 + w, y0 + x * 1.4, { stroke: C.red, 'stroke-dasharray': '6 4' }); K.text(x0 + w + 8, y0 + x * 1.4 + 6, 'x = ' + f(x, 1), { fill: C.red, 'font-size': 19 });
      var nb = Math.max(1, Math.min(14, Math.floor(1000 / st.s)));
      for (var i = 0; i < nb; i++) K.el('circle', { cx: x0 + (i + 0.5) * w / nb, cy: y0 + hp - dc * 1.4, r: Math.max(3, st.db / 2 * 1.4), fill: C.orange, stroke: C.text });
      K.line(x0 - 12, y0 + hp - dc * 1.4, x0 - 12, y0 + hp, { stroke: C.green, 'stroke-width': 2 }); K.text(x0 - 18, y0 + hp - dc * 0.7 + 6, 'dc', { fill: C.green, 'text-anchor': 'end', 'font-size': 19 });
      /* so sánh s và smax */
      var xb = 520, yb = 90, sc = 260 / Math.max(st.s, smax, 100, 1);
      K.text(xb, 60, 'Khoảng cách thanh', { fill: C.text, 'font-size': 20 });
      K.el('rect', { x: xb, y: yb, width: st.s * sc, height: 30, fill: ok ? C.green : C.red, opacity: 0.8 }); K.text(xb + st.s * sc + 8, yb + 22, 's = ' + f(st.s, 0), { fill: C.text, 'font-size': 19 });
      K.el('rect', { x: xb, y: yb + 50, width: Math.max(0, smax) * sc, height: 30, fill: C.blue, opacity: 0.7 }); K.text(xb + Math.max(0, smax) * sc + 8, yb + 72, 'smax = ' + f(smax, 0), { fill: C.text, 'font-size': 19 });
      K.text(xb, yb + 130, ok ? 'ĐẠT kiểm soát nứt' : 'KHÔNG ĐẠT: giảm s hoặc dùng thanh nhỏ hơn', { fill: ok ? C.green : C.red, 'font-size': 22, 'font-weight': 'bold' });
      out('n', n + '  (Ec = ' + f(Ec, 0) + ')'); out('x', f(x, 1)); out('fs', f(fs, 1) + '  /  ' + f(0.6 * st.fy, 0)); out('dc', f(dc, 1) + '  /  ' + f(bs, 3));
      out('smax', f(smax, 0)); out('kt', ok ? 'đạt (s ≤ smax)' : 'KHÔNG ĐẠT'); out('pd', f(pd, 1) + ' %'); out('st', f(ast, 0));
      st.n = n; st.x = x; st.fs = fs; st.smax = smax; st.ok = ok; st.pd = pd; st.ast = ast; st.Ec = Ec; st.bs = bs;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
