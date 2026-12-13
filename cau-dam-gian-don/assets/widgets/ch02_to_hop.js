/* ch02_to_hop.js */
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



  var LS = [
    ['CD1', 'Cường độ I', { dc: [1.25, 0.9], dw: [1.5, 0.65], ll: 1.75, ws: 0, wl: 0, str: 1 }],
    ['CD3', 'Cường độ III', { dc: [1.25, 0.9], dw: [1.5, 0.65], ll: 0, ws: 1.4, wl: 0, str: 1 }],
    ['CD5', 'Cường độ V', { dc: [1.25, 0.9], dw: [1.5, 0.65], ll: 1.35, ws: 0.4, wl: 1.0, str: 1 }],
    ['SD1', 'Sử dụng I', { dc: [1, 1], dw: [1, 1], ll: 1, ws: 0.3, wl: 1.0, str: 0 }],
    ['SD3', 'Sử dụng III', { dc: [1, 1], dw: [1, 1], ll: 0.8, ws: 0, wl: 0, str: 0 }]
  ];
  GeoWidget.register('ch02_to_hop', function (ui, el) {
    var st = { ls: 'CD1', DC: 3544.9, DW: 354.3, LL: 2944.8, WS: 150, WL: 40, nD: 1, nR: 1, nI: 1, mn: false };
    ui.select({ label: 'Trạng thái giới hạn đang xét', value: st.ls, options: LS.map(function (x) { return [x[0], x[1]]; }), onChange: function (v) { st.ls = v; draw(); } });
    var g = ui.group('Nội lực thành phần (kN·m, mô men giữa nhịp một dầm)');
    ui.number({ label: 'DC', value: st.DC, min: 0, max: 100000, step: 1, onChange: function (v) { st.DC = v; draw(); } }, g);
    ui.number({ label: 'DW', value: st.DW, min: 0, max: 100000, step: 1, onChange: function (v) { st.DW = v; draw(); } }, g);
    ui.number({ label: 'LL+IM (đã nhân hệ số phân bố)', value: st.LL, min: 0, max: 100000, step: 1, onChange: function (v) { st.LL = v; draw(); } }, g);
    ui.number({ label: 'WS (giả thiết, để xem hệ số)', value: st.WS, min: 0, max: 100000, step: 1, onChange: function (v) { st.WS = v; draw(); } }, g);
    ui.number({ label: 'WL (giả thiết, để xem hệ số)', value: st.WL, min: 0, max: 100000, step: 1, onChange: function (v) { st.WL = v; draw(); } }, g);
    var g2 = ui.group('Hệ số điều chỉnh tải trọng (0,95; 1,00; 1,05)');
    ui.number({ label: 'ηD (dẻo)', value: st.nD, min: 0.95, max: 1.05, step: 0.05, onChange: function (v) { st.nD = v; draw(); } }, g2);
    ui.number({ label: 'ηR (dư)', value: st.nR, min: 0.95, max: 1.05, step: 0.05, onChange: function (v) { st.nR = v; draw(); } }, g2);
    ui.number({ label: 'ηI (tầm quan trọng)', value: st.nI, min: 0.95, max: 1.05, step: 0.05, onChange: function (v) { st.nI = v; draw(); } }, g2);
    ui.checkbox('Dùng γ nhỏ nhất của DC, DW (tải trọng có lợi)', false, function (c) { st.mn = c; draw(); }, g2);
    var out = ui.readout([['g', 'γ (DC; DW; LL; WS; WL)'], ['eta', 'η'], ['d', 'γ·Q: DC | DW | LL | WS | WL'], ['u', 'Nội lực tính toán η·Σγ·Q'], ['all', 'Cường độ I | III | V | Sử dụng I | III']]);
    var K = svgKit(ui, 820, 330, draw);
    function calc(x) {
      var o = x[2], i = st.mn ? 1 : 0, p = st.nD * st.nR * st.nI, eta = o.str ? (st.mn ? Math.min(1 / p, 1) : Math.max(p, 0.95)) : 1;
      var q = [o.dc[i] * st.DC, o.dw[i] * st.DW, o.ll * st.LL, o.ws * st.WS, o.wl * st.WL];
      return { g: [o.dc[i], o.dw[i], o.ll, o.ws, o.wl], q: q, eta: eta, u: eta * q.reduce(function (a, b) { return a + b; }, 0) };
    }
    function draw() {
      var C = K.C(); K.clear();
      var res = LS.map(calc), cols = [C.blue, C.green, C.orange, C.purple, C.red], names = ['DC', 'DW', 'LL+IM', 'WS', 'WL'];
      var mx = Math.max.apply(null, res.map(function (r) { return r.u; }).concat([1])), hs = 180 / mx, yb = 270, bw = 90;
      K.line(40, yb, 560, yb, { stroke: C.muted });
      res.forEach(function (r, i) {
        var xx = 70 + i * 100, y = yb, on = LS[i][0] === st.ls;
        r.q.forEach(function (qq, j) { var h = qq * r.eta * hs; if (h > 0) { y -= h; K.el('rect', { x: xx, y: y, width: bw, height: h, fill: cols[j], opacity: 0.6, stroke: on ? C.text : cols[j], 'stroke-width': on ? 3 : 1 }); } });
        K.text(xx + bw / 2, y - 8, f(r.u, 0), { fill: C.text, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': on ? 'bold' : 'normal' });
        K.text(xx + bw / 2, yb + 24, LS[i][1].replace('Cường độ', 'CĐ').replace('Sử dụng', 'SD'), { fill: on ? C.text : C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      });
      names.forEach(function (n, j) { K.el('rect', { x: 600, y: 60 + j * 34, width: 22, height: 22, fill: cols[j], opacity: 0.6 }); K.text(630, 78 + j * 34, n, { fill: C.text, 'font-size': 20 }); });
      K.text(40, 36, 'Nội lực tính toán η·Σγ·Q của từng trạng thái (kN·m)', { fill: C.text, 'font-size': 20 });
      var cur = res[LS.map(function (x) { return x[0]; }).indexOf(st.ls)];
      out('g', cur.g.map(function (v) { return f(v, 2); }).join('; ')); out('eta', f(cur.eta, 3));
      out('d', cur.q.map(function (v) { return f(v, 0); }).join(' | ') + ' kN·m'); out('u', f(cur.u, 1) + ' kN·m');
      out('all', res.map(function (r) { return f(r.u, 0); }).join(' | '));
      st.u = cur.u; st.res = res.map(function (r) { return r.u; });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
