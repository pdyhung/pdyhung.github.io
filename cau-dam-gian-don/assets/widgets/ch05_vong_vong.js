/* ch05_vong_vong.js */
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

  GeoWidget.register('ch05_vong_vong', function (ui, el) {
    var st = { P: 6051.6, eEnd: -107, eMid: 643, L: 32.4, fci: 36, fc: 45, wg: 13.84, ws: 10.78, w2: 7.2, I: 0.1930, Ic: 0.3849, stage: 'tr' };
    var g = ui.group('Dự ứng lực và hình học');
    ui.number({ label: 'Lực cáp sau truyền lực P (kN)', value: st.P, min: 500, max: 20000, step: 10, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.number({ label: 'e tại đầu dầm (mm, dưới trọng tâm là +)', value: st.eEnd, min: -600, max: 800, step: 5, onChange: function (v) { st.eEnd = v; draw(); } }, g);
    ui.number({ label: 'e giữa nhịp (mm)', value: st.eMid, min: 0, max: 900, step: 5, onChange: function (v) { st.eMid = v; draw(); } }, g);
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 10, max: 45, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    var g2 = ui.group('Tải trọng (kN/m)');
    ui.number({ label: 'Bản thân dầm', value: st.wg, min: 0, max: 60, step: 0.01, onChange: function (v) { st.wg = v; draw(); } }, g2);
    ui.number({ label: 'Bản mặt cầu ướt', value: st.ws, min: 0, max: 60, step: 0.01, onChange: function (v) { st.ws = v; draw(); } }, g2);
    ui.number({ label: 'DC2 + DW', value: st.w2, min: 0, max: 60, step: 0.1, onChange: function (v) { st.w2 = v; draw(); } }, g2);
    ui.select({ label: 'Thời điểm', value: st.stage, options: [['tr', 'Ngay khi truyền lực (đàn hồi)'], ['er', 'Khi lắp dầm (hệ số nhân)'], ['fi', 'Cuối cùng (hệ số nhân)']], onChange: function (v) { st.stage = v; draw(); } });
    var out = ui.readout([['up', 'Vồng do dự ứng lực (đàn hồi)'], ['dg', 'Võng do bản thân dầm'], ['net0', 'Vồng ròng ngay khi truyền lực'], ['ds', 'Võng do bản mặt cầu'], ['d2', 'Võng do DC2 + DW (mặt cắt liên hợp)'], ['net', 'Vồng ròng ở thời điểm đang chọn']]);
    var K = svgKit(ui, 820, 360, draw);
    function draw() {
      var C = K.C(); K.clear();
      var Lm = st.L * 1000, Eci = EcF(st.fci), Ec = EcF(st.fc), P = st.P * 1000;
      var up = camberUp(P, Lm, Eci * st.I * 1e12, st.eEnd, st.eMid), dg = defUDL(st.wg, Lm, Eci * st.I * 1e12);
      var ds = defUDL(st.ws, Lm, Ec * st.I * 1e12), d2 = defUDL(st.w2, Lm, Ec * st.Ic * 1e12);
      var m = st.stage === 'tr' ? [1, 1, 0, 0] : st.stage === 'er' ? [1.8, 1.85, 0, 0] : [2.45, 2.7, 2.3, 3];
      var v = [up * m[0], -dg * m[1], -ds * m[2], -d2 * m[3]], lab = ['Vồng DƯL', 'Bản thân', 'Bản mặt cầu', 'DC2 + DW'];
      var net = v[0] + v[1] + v[2] + v[3], mx = Math.max(10, Math.abs(v[0]) + 5, Math.abs(net) + 5, -(v[1] + v[0]) + 5);
      var yz = 160, sc = 100 / mx, x0 = 70, bw = 100;
      K.line(40, yz, 790, yz, { stroke: C.text });
      var cum = 0, cols = [C.green, C.orange, C.blue, C.purple];
      for (var i = 0; i < 4; i++) {
        var a = cum, b = cum + v[i]; cum = b;
        var ya = yz - a * sc, yb = yz - b * sc, xx = x0 + i * 150;
        K.el('rect', { x: xx, y: Math.min(ya, yb), width: bw, height: Math.max(Math.abs(ya - yb), 1), fill: cols[i], opacity: 0.85 });
        K.text(xx + bw / 2, yz + 150, lab[i], { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
        K.text(xx + bw / 2, Math.min(ya, yb) - 6, f(v[i], 1), { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      }
      var xn = x0 + 4 * 150;
      K.el('rect', { x: xn, y: Math.min(yz, yz - net * sc), width: bw, height: Math.max(Math.abs(net * sc), 1), fill: net >= 0 ? C.green : C.red });
      K.text(xn + bw / 2, yz + 150, 'Ròng', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      K.text(xn + bw / 2, Math.min(yz, yz - net * sc) - 6, f(net, 1), { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(40, 30, 'Độ võng giữa nhịp (mm), dương = vồng lên. Hệ số nhân: ' + (st.stage === 'tr' ? 'không' : st.stage === 'er' ? '1,80 ; 1,85' : '2,45 ; 2,70 ; 2,30 ; 3,00'), { fill: C.text, 'font-size': 20 });
      out('up', f(up, 1) + ' mm'); out('dg', f(dg, 1) + ' mm'); out('net0', f(up - dg, 1) + ' mm');
      out('ds', f(ds, 1) + ' mm'); out('d2', f(d2, 1) + ' mm'); out('net', f(net, 1) + ' mm');
      st.res = { up: up, dg: dg, ds: ds, d2: d2, net: net };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
