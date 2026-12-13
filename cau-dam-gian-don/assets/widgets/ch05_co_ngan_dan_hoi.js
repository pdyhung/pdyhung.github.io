/* ch05_co_ngan_dan_hoi.js */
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



  var fpu = 1860, Ep = 197000, A1 = 98.7;
  function EcF(fc, g) { return 0.043 * Math.pow(g || 2400, 1.5) * Math.sqrt(fc); }
  function fricK(K, mu, f, L) { return K + mu * 8 * f / (L * L); }
  function seat(fpj, k, D, L, ends) {
    var Ls = ends === 2 ? L / 2 : L, u = D * Ep * k / fpj, xs = null, fa, ov = false;
    if (u < 1) xs = -Math.log(1 - Math.sqrt(u)) / k;
    if (xs !== null && xs <= Ls) fa = fpj * Math.exp(-2 * k * xs);
    else { ov = true; xs = null; fa = (fpj * (1 - Math.exp(-k * Ls)) - k * D * Ep) / (Math.exp(k * Ls) - 1); }
    return { Ls: Ls, xs: xs, fa: fa, ov: ov };
  }
  function fProf(fpj, k, S, x) {
    var b = fpj * Math.exp(-k * x), a = b;
    if (S.ov || x < S.xs) a = S.fa * Math.exp(k * x);
    return { before: b, after: a };
  }

  function esLoss(Nb, Aps, fpbt, e, Mg, A, I, Eci) { // MPa; kN.m -> N.mm
    var P = Aps * fpbt, fcgp = P / A + P * e * e / I - Mg * 1e6 * e / I, n = Ep / Eci;
    return { P: P, fcgp: fcgp, n: n, d: (Nb - 1) / (2 * Nb) * n * fcgp };
  }
  function ltLoss(fpi, Aps, Ag, H, fci, dR) {
    var gh = 1.7 - 0.01 * H, gst = 35 / (7 + fci);
    return { gh: gh, gst: gst, cr: 10 * fpi * Aps / Ag * gh * gst, sh: 83 * gh * gst, rl: dR, tot: 10 * fpi * Aps / Ag * gh * gst + 83 * gh * gst + dR };
  }
  function camberUp(P, L, EI, eEnd, eMid) { return P * L * L / EI * (eEnd / 8 + 5 * (eMid - eEnd) / 48); }
  function defUDL(w, L, EI) { return 5 * w * Math.pow(L, 4) / (384 * EI); }
  function defPoint(Pl, a, L, EI) { if (a > L / 2) a = L - a; return Pl * a * (3 * L * L - 4 * a * a) / (48 * EI); }

  GeoWidget.register('ch05_co_ngan_dan_hoi', function (ui, el) {
    var st = { nb: 4, fpbt: 1322.3, aps: 4737.6, e: 643, mg: 1816.1, A: 0.5647, I: 0.1930, fci: 36 };
    var g = ui.group('Thông số mặt cắt giữa nhịp');
    ui.number({ label: 'Số bó N (căng lần lượt)', value: st.nb, min: 1, max: 12, step: 1, onChange: function (v) { st.nb = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Ứng suất cáp sau ma sát, tụt neo fpbt (MPa)', value: st.fpbt, min: 800, max: 1500, step: 1, onChange: function (v) { st.fpbt = v; draw(); } }, g);
    ui.number({ label: 'Tổng diện tích cáp Aps (mm²)', value: st.aps, min: 100, max: 20000, step: 10, onChange: function (v) { st.aps = v; draw(); } }, g);
    ui.number({ label: 'Độ lệch tâm e của cáp (mm)', value: st.e, min: 0, max: 1000, step: 5, onChange: function (v) { st.e = v; draw(); } }, g);
    ui.number({ label: 'Mô men bản thân dầm Mg (kN·m)', value: st.mg, min: 0, max: 6000, step: 10, onChange: function (v) { st.mg = v; draw(); } }, g);
    ui.number({ label: "Cường độ bê tông lúc truyền lực f'ci (MPa)", value: st.fci, min: 20, max: 60, step: 1, onChange: function (v) { st.fci = v; draw(); } }, g);
    var out = ui.readout([['eci', 'Eci'], ['n', 'Ep / Eci'], ['p', 'Lực cáp P'], ['t1', 'P/A'], ['t2', 'P·e²/I'], ['t3', 'Mg·e/I'], ['fc', 'fcgp = P/A + P·e²/I − Mg·e/I'], ['d', 'ΔfpES = (N−1)/(2N)·(Ep/Eci)·fcgp'], ['pc', 'Tỉ lệ so với fpbt']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var Eci = EcF(st.fci), n = Ep / Eci, P = st.aps * st.fpbt, A = st.A * 1e6, I = st.I * 1e12;
      var t1 = P / A, t2 = P * st.e * st.e / I, t3 = st.mg * 1e6 * st.e / I, fc = t1 + t2 - t3;
      var dAvg = (st.nb - 1) / (2 * st.nb) * n * fc, dEach = st.nb > 0 ? n * fc / st.nb : 0;
      var x0 = 90, yB = 270, yT = 70, maxd = Math.max((st.nb - 1) * dEach, 1);
      var bw = Math.min(70, 600 / st.nb - 12), Y = function (v) { return yB - v / maxd * (yB - yT); };
      K.line(x0 - 10, yB, 790, yB, { stroke: C.text });
      for (var i = 1; i <= st.nb; i++) {
        var d = (st.nb - i) * dEach, xx = x0 + (i - 0.5) * (700 / st.nb);
        K.el('rect', { x: xx - bw / 2, y: Y(d), width: bw, height: yB - Y(d), fill: C.orange, opacity: 0.85 });
        K.text(xx, yB + 24, 'Bó ' + i, { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
        K.text(xx, Y(d) - 6, f(d, 1), { fill: C.text, 'text-anchor': 'middle', 'font-size': 18 });
      }
      K.line(x0 - 10, Y(dAvg), 790, Y(dAvg), { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '7 4' });
      K.text(790, Y(dAvg) - 6, 'trung bình ΔfpES = ' + f(dAvg, 1) + ' MPa', { fill: C.red, 'text-anchor': 'end', 'font-size': 20 });
      K.text(x0 - 10, 36, 'Mất mát co ngắn của từng bó (MPa): bó căng đầu mất nhiều nhất', { fill: C.text, 'font-size': 20 });
      out('eci', f(Eci, 0) + ' MPa'); out('n', f(n, 3)); out('p', f(P / 1000, 0) + ' kN');
      out('t1', f(t1, 2) + ' MPa'); out('t2', f(t2, 2) + ' MPa'); out('t3', f(t3, 2) + ' MPa'); out('fc', f(fc, 2) + ' MPa');
      out('d', f(dAvg, 2) + ' MPa'); out('pc', f(dAvg / st.fpbt * 100, 2) + ' %');
      st.res = { Eci: Eci, n: n, fcgp: fc, d: dAvg };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
