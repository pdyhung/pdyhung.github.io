/* ch05_mat_mat_thoi_gian.js */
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

  GeoWidget.register('ch05_mat_mat_thoi_gian', function (ui, el) {
    var st = { fpj: 1395, dF: 40.0, dA: 32.7, dES: 45.0, H: 80, fci: 36, aps: 4737.6, Ag: 0.5647, dR: 17 };
    var g = ui.group('Mất mát đã tính ở các bài trước (MPa)');
    ui.number({ label: 'fpj', value: st.fpj, min: 1000, max: 1550, step: 1, onChange: function (v) { st.fpj = v; draw(); } }, g);
    ui.number({ label: 'Ma sát ΔfpF', value: st.dF, min: 0, max: 300, step: 0.1, onChange: function (v) { st.dF = v; draw(); } }, g);
    ui.number({ label: 'Tụt neo ΔfpA', value: st.dA, min: 0, max: 300, step: 0.1, onChange: function (v) { st.dA = v; draw(); } }, g);
    ui.number({ label: 'Co ngắn đàn hồi ΔfpES', value: st.dES, min: 0, max: 200, step: 0.1, onChange: function (v) { st.dES = v; draw(); } }, g);
    var g2 = ui.group('Mất mát theo thời gian');
    ui.number({ label: 'Độ ẩm tương đối trung bình H (%)', value: st.H, min: 40, max: 100, step: 1, onChange: function (v) { st.H = v; draw(); } }, g2);
    ui.number({ label: "f'ci lúc truyền lực (MPa)", value: st.fci, min: 20, max: 60, step: 1, onChange: function (v) { st.fci = v; draw(); } }, g2);
    ui.number({ label: 'Aps (mm²)', value: st.aps, min: 100, max: 20000, step: 10, onChange: function (v) { st.aps = v; draw(); } }, g2);
    ui.number({ label: 'Ag dầm (m²)', value: st.Ag, min: 0.1, max: 2, step: 0.001, onChange: function (v) { st.Ag = v; draw(); } }, g2);
    ui.number({ label: 'Chùng ΔfpR (MPa, tao tự chùng thấp)', value: st.dR, min: 0, max: 80, step: 1, onChange: function (v) { st.dR = v; draw(); } }, g2);
    var out = ui.readout([['fpi', 'fpi sau mất mát tức thời'], ['gh', 'γh = 1,7 − 0,01H'], ['gs', "γst = 35/(7 + f'ci)"], ['cr', 'Từ biến'], ['sh', 'Co ngót'], ['rl', 'Chùng'], ['lt', 'Tổng mất mát theo thời gian'], ['fpe', 'fpe hữu hiệu'], ['pe', 'Pe hữu hiệu'], ['tot', 'Tổng mất mát / fpj'], ['chk', 'fpe so với 0,80fpy']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var fpi = st.fpj - st.dF - st.dA - st.dES, lt = ltLoss(fpi, st.aps, st.Ag * 1e6, st.H, st.fci, st.dR), fpe = fpi - lt.tot;
      var segs = [['Ma sát', st.dF, C.blue], ['Tụt neo', st.dA, C.purple], ['Co ngắn', st.dES, C.orange], ['Từ biến', lt.cr, C.green], ['Co ngót', lt.sh, C.yellow], ['Chùng', lt.rl, C.red]];
      var x0 = 40, wB = 740, lo = Math.max(0, fpe - 120), hi = st.fpj + 30, X = function (v) { return x0 + (v - lo) / (hi - lo) * wB; };
      K.text(410, 34, 'Từ fpj xuống fpe: mỗi đoạn là một loại mất mát (MPa)', { fill: C.text, 'text-anchor': 'middle', 'font-size': 22 });
      var cur = st.fpj;
      segs.forEach(function (s, i) {
        var xa = X(cur - s[1]), xb = X(cur), yy = 70 + i * 36;
        K.el('rect', { x: xa, y: yy, width: Math.max(xb - xa, 1), height: 28, fill: s[2], opacity: 0.85 });
        K.text(xa - 8, yy + 21, s[0] + ' ' + f(s[1], 1), { fill: C.text, 'text-anchor': 'end', 'font-size': 18 });
        cur -= s[1];
      });
      var l80 = 0.8 * 0.9 * fpu;
      K.line(X(st.fpj), 62, X(st.fpj), 300, { stroke: C.orange, 'stroke-dasharray': '5 4' }); K.text(X(st.fpj), 318, 'fpj ' + f(st.fpj, 0), { fill: C.orange, 'text-anchor': 'end', 'font-size': 18 });
      K.line(X(fpe), 62, X(fpe), 300, { stroke: C.blue, 'stroke-width': 2 }); K.text(X(fpe), 340, 'fpe ' + f(fpe, 0), { fill: C.blue, 'text-anchor': 'start', 'font-size': 20 });
      if (l80 > lo && l80 < hi) { K.line(X(l80), 62, X(l80), 300, { stroke: C.red, 'stroke-dasharray': '4 4' }); K.text(X(l80), 362, '0,80fpy = ' + f(l80, 0), { fill: C.red, 'text-anchor': 'middle', 'font-size': 18 }); }
      out('fpi', f(fpi, 1) + ' MPa'); out('gh', f(lt.gh, 3)); out('gs', f(lt.gst, 3));
      out('cr', f(lt.cr, 1) + ' MPa'); out('sh', f(lt.sh, 1) + ' MPa'); out('rl', f(lt.rl, 1) + ' MPa'); out('lt', f(lt.tot, 1) + ' MPa');
      out('fpe', f(fpe, 1) + ' MPa'); out('pe', f(st.aps * fpe / 1000, 0) + ' kN'); out('tot', f((st.fpj - fpe) / st.fpj * 100, 1) + ' %');
      out('chk', fpe <= l80 ? 'Đạt (≤ ' + f(l80, 0) + ')' : 'Vượt ' + f(l80, 0) + ' MPa');
      st.res = { fpi: fpi, lt: lt, fpe: fpe };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
