/* ch04_bao_noi_luc.js */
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



  var POLY = [[325, 0], [325, 200], [100, 350], [100, 1400], [400, 1530], [400, 1650]];
  function gpoly() { return POLY.concat(POLY.slice().reverse().map(function (p) { return [-p[0], p[1]]; })); }
  function pprops(P) { var A = 0, Sx = 0, Ix = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], c = a[0] * b[1] - b[0] * a[1]; A += c; Sx += (a[1] + b[1]) * c; Ix += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * c; } A /= 2; if (A < 0) { A = -A; Sx = -Sx; Ix = -Ix; } return { A: A, S: Sx / 6, Ix: Ix / 12 }; }
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  function path(K, pts, a) { a = a || {}; a.d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); return K.el('path', a); }

  var cacheL = null, cacheV = null;
  function ilM(L, a, p) { return p <= a ? p * (L - a) / L : a * (L - p) / L; }
  function ilV(L, a, p) { return p < a ? -p / L : (L - p) / L; }
  function scan(L, a, kind, set, tot, step) {
    var best = 0, qs = [], q;
    for (q = -tot; q <= L + tot; q += step) qs.push(q);
    set.forEach(function (ax) { [0, a, L].forEach(function (t) { qs.push(t + ax[1]); }); });
    qs.forEach(function (q) { var v = 0; set.forEach(function (ax) { var p = q - ax[1]; if (p >= 0 && p <= L) v += ax[0] * (kind === 'M' ? ilM(L, a, p) : ilV(L, a, p)); }); if (v > best) best = v; });
    return best;
  }
  function truck(L, a, kind) {
    var m = 0; [4.3, 6, 7.5, 9].forEach(function (s) { [[[35, 0], [145, 4.3], [145, 4.3 + s]], [[145, 0], [145, s], [35, s + 4.3]]].forEach(function (set) { m = Math.max(m, scan(L, a, kind, set, 4.3 + s, 0.5)); }); });
    return m;
  }
  function tandem(L, a, kind) { return scan(L, a, kind, [[110, 0], [110, 1.2]], 1.2, 0.5); }
  function ll(L, a) {
    var t = truck(L, a, 'M'), d = tandem(L, a, 'M'), tv = truck(L, a, 'V'), dv = tandem(L, a, 'V');
    return { Mt: t, Md: d, Ml: 9.3 * a * (L - a) / 2, Vt: tv, Vd: dv, Vl: 9.3 * (L - a) * (L - a) / (2 * L) };
  }
  GeoWidget.register('ch04_bao_noi_luc', function (ui, el) {
    var st = { L: 32.4, gm: 0.6313, gv: 0.7688, im: 33, w12: 30.15, w3: 2.7, x: 16.2, cb: 'cd' };
    var g = ui.group('Số liệu một dầm giữa');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 10, max: 45, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'g mô men', value: st.gm, min: 0.2, max: 1.2, step: 0.005, onChange: function (v) { st.gm = v; draw(); } }, g);
    ui.number({ label: 'g lực cắt', value: st.gv, min: 0.2, max: 1.2, step: 0.005, onChange: function (v) { st.gv = v; draw(); } }, g);
    ui.number({ label: 'IM (%)', value: st.im, min: 0, max: 50, step: 1, onChange: function (v) { st.im = v; draw(); } }, g);
    ui.number({ label: 'Tĩnh tải DC (kN/m)', value: st.w12, min: 5, max: 60, step: 0.1, onChange: function (v) { st.w12 = v; draw(); } }, g);
    ui.number({ label: 'Tĩnh tải DW (kN/m)', value: st.w3, min: 0, max: 10, step: 0.1, onChange: function (v) { st.w3 = v; draw(); } }, g);
    ui.number({ label: 'Mặt cắt x từ gối (m)', value: st.x, min: 0, max: 45, step: 0.05, onChange: function (v) { st.x = v; draw(); } }, g);
    ui.select({ label: 'Tổ hợp', value: st.cb, options: [['cd', 'Cường độ I (1,25 DC; 1,5 DW; 1,75 LL)'], ['sd', 'Sử dụng I (1,0 mọi tải)']], onChange: function (v) { st.cb = v; draw(); } });
    var out = ui.readout([['Mt', 'M xe tải (một làn, chưa IM)'], ['Md', 'M xe hai trục'], ['Ml', 'M tải trọng làn'], ['MLL', 'M(LL+IM) một dầm'], ['MD', 'M tĩnh tải DC / DW'], ['Mtot', 'M tổ hợp'], ['Vt', 'V xe tải (một làn, chưa IM)'], ['Vl', 'V tải trọng làn'], ['VLL', 'V(LL+IM) một dầm'], ['VD', 'V tĩnh tải DC / DW'], ['Vtot', 'V tổ hợp']]);
    var K = svgKit(ui, 820, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, N = 24, gm = st.gm, gv = st.gv, k = 1 + st.im / 100;
      var gD = st.cb === 'cd' ? 1.25 : 1, gW = st.cb === 'cd' ? 1.5 : 1, gL = st.cb === 'cd' ? 1.75 : 1;
      if (cacheL !== L) { cacheL = L; cacheV = []; for (var i = 0; i <= N; i++) cacheV.push(ll(L, L * i / N)); }
      var Mp = [], Vp = [], Vn = [], Mmax = 1, Vmax = 1;
      for (var i2 = 0; i2 <= N; i2++) {
        var a = L * i2 / N, r = cacheV[i2], rm = cacheV[N - i2];
        var Mq = gL * gm * (Math.max(r.Mt, r.Md) * k + r.Ml), Md = gD * st.w12 * a * (L - a) / 2 + gW * st.w3 * a * (L - a) / 2;
        var Vq = gL * gv * (Math.max(r.Vt, r.Vd) * k + r.Vl), Vq2 = gL * gv * (Math.max(rm.Vt, rm.Vd) * k + rm.Vl), Vdd = (gD * st.w12 + gW * st.w3) * (L / 2 - a);
        Mp.push([a, Md, Md + Mq]); Vp.push([a, Vdd + Vq, Vdd - Vq2]);
        Mmax = Math.max(Mmax, Md + Mq); Vmax = Math.max(Vmax, Vdd + Vq, Math.abs(Vdd - Vq2));
      }
      var X0 = 70, X1 = 780, X = function (m) { return X0 + m / L * (X1 - X0); };
      var yM0 = 40, hM = 190, yV0 = 350, hV = 80;
      K.line(X0, yM0, X1, yM0, { stroke: C.muted });
      path(K, Mp.map(function (p) { return [X(p[0]), yM0 + hM * p[1] / Mmax]; }), { fill: 'none', stroke: C.blue, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
      path(K, Mp.map(function (p) { return [X(p[0]), yM0 + hM * p[2] / Mmax]; }), { fill: C.blue, 'fill-opacity': 0.12, stroke: C.blue, 'stroke-width': 2.5 });
      K.text(X0, 28, 'Mô men (kN·m): nét liền = tĩnh tải + hoạt tải; nét đứt = chỉ tĩnh tải. Lớn nhất ' + f(Mmax, 0), { fill: C.blue, 'font-size': 19 });
      K.line(X0, yV0, X1, yV0, { stroke: C.muted });
      path(K, Vp.map(function (p) { return [X(p[0]), yV0 - hV * p[1] / Vmax]; }), { fill: 'none', stroke: C.orange, 'stroke-width': 2.5 });
      path(K, Vp.map(function (p) { return [X(p[0]), yV0 - hV * p[2] / Vmax]; }), { fill: 'none', stroke: C.purple, 'stroke-width': 2.5 });
      K.text(X0, 275, 'Lực cắt (kN): bao dương (cam) và bao âm (tím). Lớn nhất ' + f(Vmax, 0), { fill: C.orange, 'font-size': 19 });
      var x = Math.min(Math.max(st.x, 0), L), xm = X(x);
      K.line(xm, yM0, xm, yV0 + hV, { stroke: C.red, 'stroke-dasharray': '5 4' });
      var r2 = ll(L, x), Mq = Math.max(r2.Mt, r2.Md) * k + r2.Ml, Vq = Math.max(r2.Vt, r2.Vd) * k + r2.Vl;
      var MD1 = st.w12 * x * (L - x) / 2, MD2 = st.w3 * x * (L - x) / 2, VD1 = st.w12 * (L / 2 - x), VD2 = st.w3 * (L / 2 - x);
      out('Mt', f(r2.Mt, 1) + ' kN·m'); out('Md', f(r2.Md, 1) + ' kN·m'); out('Ml', f(r2.Ml, 1) + ' kN·m');
      out('MLL', f(gm * Mq, 1) + ' kN·m'); out('MD', f(MD1, 0) + ' / ' + f(MD2, 0) + ' kN·m');
      out('Mtot', f(gD * MD1 + gW * MD2 + gL * gm * Mq, 0) + ' kN·m');
      out('Vt', f(r2.Vt, 1) + ' kN'); out('Vl', f(r2.Vl, 1) + ' kN'); out('VLL', f(gv * Vq, 1) + ' kN'); out('VD', f(VD1, 1) + ' / ' + f(VD2, 1) + ' kN');
      out('Vtot', f(gD * VD1 + gW * VD2 + gL * gv * Vq, 1) + ' kN');
      st.Mtot = gD * MD1 + gW * MD2 + gL * gm * Mq; st.Vtot = gD * VD1 + gW * VD2 + gL * gv * Vq; st.Mmax = Mmax;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
