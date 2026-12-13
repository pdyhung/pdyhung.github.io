/* ch06_ung_suat_truyen_luc.js */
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



  var L = 32.4, A = 564700, yb = 818, Hg = 1650, I = 1.930e11, ts = 200, Hc = Hg + ts;
  var Sb = I / yb, St = I / (Hg - yb), aps1 = 98.7, fpu = 1860, fpj = 0.75 * fpu;
  var wg = 13.84, wsl = 0.2 * 2.2 * 24.5 + 5 * 0.2 * 1.1 * 2 * 24.5 / 32.4, wdc2 = 2 * (6 + 0.15 * 24.5) / 5, wdw = 0.075 * 22.5 * 8 / 5, Lb = 33; /* Chương 4: DC1 = dầm + bản + dầm ngang, DC2 = lan can 6 kN/m + lề */
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  var nm = Ec(30) / Ec(45);
  var ybc = 1180.5625949319133, Ic = 384779833581.044; /* mặt cắt liên hợp, Chương 4 */
  var Sbc = Ic / ybc, Stc = Ic / (Hc - ybc), Stgc = Ic / (Hg - ybc);
  function Pforce(N, f) { return N * aps1 * f / 1000; } /* f: ứng suất cáp (MPa) */
  function Mw(w, x) { x = x === undefined ? L / 2 : x; return w * x * (L - x) / 2; }
  function ypcAt(x, ym, ye) { return ym + (ye - ym) * Math.pow(1 - 2 * (x + 0.3) / Lb, 2); }
  function beta1(fc) { return Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)); }
  function flex(Aps, dp, b, hf, bw, fc) {
    var k = 0.28, b1 = beta1(fc), den0 = 0.85 * fc * b1 * b + k * Aps * fpu / dp;
    var c = Aps * fpu / den0, T = false;
    if (b1 * c > hf) { T = true; c = (Aps * fpu - 0.85 * fc * (b - bw) * hf) / (0.85 * fc * b1 * bw + k * Aps * fpu / dp); }
    var a = b1 * c, fps = fpu * (1 - k * c / dp), Mn = Aps * fps * (dp - a / 2);
    if (T) Mn += 0.85 * fc * (b - bw) * hf * (a / 2 - hf / 2);
    var et = 0.003 * (dp - c) / c, phi = et >= 0.005 ? 1 : (et <= 0.002 ? 0.75 : 0.75 + 0.25 * (et - 0.002) / 0.003);
    return { b1: b1, c: c, a: a, T: T, fps: fps, Mn: Mn / 1e6, et: et, phi: phi, phiMn: phi * Mn / 1e6, cdp: c / dp };
  }
  function pct(ok) { return ok ? 'ĐẠT' : 'KHÔNG ĐẠT'; }
  function fillOK(C, ok) { return ok ? C.green : C.red; }

  GeoWidget.register('ch06_ung_suat_truyen_luc', function (ui, el) {
    var st = { N: 48, ym: 175, ye: 925, fpi: 1277.3, fci: 36, x: 16.2 };
    var g = ui.group('Cáp và bê tông (giai đoạn truyền lực)');
    ui.number({ label: 'Số tao 12,7 mm (N)', value: st.N, min: 4, max: 80, step: 1, onChange: function (v) { st.N = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Trọng tâm cáp giữa nhịp, cách đáy (mm)', value: st.ym, min: 60, max: 400, step: 10, onChange: function (v) { st.ym = v; draw(); } }, g);
    ui.number({ label: 'Trọng tâm cáp ở đầu dầm, cách đáy (mm)', value: st.ye, min: 200, max: 1400, step: 10, onChange: function (v) { st.ye = v; draw(); } }, g);
    ui.number({ label: 'Ứng suất cáp sau mất mát tức thời fpi (MPa)', value: st.fpi, min: 900, max: 1395, step: 5, onChange: function (v) { st.fpi = v; draw(); } }, g);
    ui.number({ label: "Cường độ khi truyền lực f'ci (MPa)", value: st.fci, min: 20, max: 50, step: 1, onChange: function (v) { st.fci = v; draw(); } }, g);
    var sl = ui.slider({ label: 'Mặt cắt cách gối x (m)', min: 0, max: 16.2, step: 0.1, value: st.x, decimals: 1, onInput: function (v) { st.x = v; draw(); } });
    var out = ui.readout([['P', 'Lực cáp sau mất mát tức thời Pi'], ['e', 'Độ lệch tâm e tại x'], ['Mg', 'Mô men bản thân dầm Mg tại x'], ['top', 'Ứng suất thớ trên (+ nén)'], ['bot', 'Ứng suất thớ dưới (+ nén)'], ['limc', 'Giới hạn nén 0,6 f\'ci'], ['limt', 'Giới hạn kéo (không / có cốt dính bám)'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 380, draw);
    function calc(x) {
      var P = Pforce(st.N, st.fpi) * 1000, e = yb - ypcAt(x, st.ym, st.ye), M = Mw(wg, x) * 1e6;
      return { P: P, e: e, M: M, top: P / A - P * e / St + M / St, bot: P / A + P * e / Sb - M / Sb };
    }
    function draw() {
      var C = K.C(); K.clear();
      var q = calc(st.x), limc = 0.6 * st.fci, lt0 = Math.min(0.25 * Math.sqrt(st.fci), 1.38), lt1 = 0.63 * Math.sqrt(st.fci);
      var i, pts1 = [], pts2 = [], vmin = -lt1, vmax = limc;
      for (i = 0; i <= 60; i++) { var xi = i * L / 2 / 60, qi = calc(xi); vmin = Math.min(vmin, qi.top, qi.bot); vmax = Math.max(vmax, qi.top, qi.bot); }
      vmin = Math.floor(vmin - 1); vmax = Math.ceil(vmax + 1);
      /* mặt cắt + biểu đồ ứng suất */
      var sc = 0.16, cx = 70, y0 = 50, X0 = 190, ssc = 110 / Math.max(1, Math.abs(q.top), Math.abs(q.bot), limc);
      var pr = [[325, 0], [325, 200], [100, 350], [100, 1400], [400, 1530], [400, 1650]], pl = [];
      pr.forEach(function (p) { pl.push([cx + p[0] * sc, y0 + (Hg - p[1]) * sc]); });
      pr.slice().reverse().forEach(function (p) { pl.push([cx - p[0] * sc, y0 + (Hg - p[1]) * sc]); });
      K.poly(pl, { fill: C.concrete, stroke: C.text });
      var yc = yb - ypcAt(st.x, st.ym, st.ye), ypc = ypcAt(st.x, st.ym, st.ye);
      K.el('circle', { cx: cx, cy: y0 + (Hg - ypc) * sc, r: 7, fill: C.purple });
      K.line(cx - 75, y0 + (Hg - yb) * sc, cx + 75, y0 + (Hg - yb) * sc, { stroke: C.muted, 'stroke-dasharray': '5 4' });
      K.text(cx, y0 + Hg * sc + 24, 'Mặt cắt dầm I', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      var yT = y0, yB = y0 + Hg * sc;
      K.line(X0, yT - 6, X0, yB + 6, { stroke: C.text });
      K.poly([[X0, yT], [X0 + q.top * ssc, yT], [X0 + q.bot * ssc, yB], [X0, yB]], { fill: C.blue, 'fill-opacity': 0.35, stroke: C.blue, 'stroke-width': 2 });
      K.line(X0 + limc * ssc, yT, X0 + limc * ssc, yB, { stroke: C.red, 'stroke-dasharray': '6 4' });
      K.line(X0 - lt0 * ssc, yT, X0 - lt0 * ssc, yB, { stroke: C.orange, 'stroke-dasharray': '6 4' });
      K.text(X0 + q.top * ssc + 6, yT + 18, f(q.top / 1, 2), { fill: C.blue, 'font-size': 20 });
      K.text(X0 + q.bot * ssc + 6, yB - 6, f(q.bot, 2), { fill: C.blue, 'font-size': 20 });
      K.text(X0 + limc * ssc, yT - 10, '0,6f\'ci', { fill: C.red, 'text-anchor': 'middle', 'font-size': 18 });
      /* biểu đồ dọc nhịp */
      var px = 350, pw = 440, py = 50, ph = 264, Xf = function (m) { return px + m / (L / 2) * pw; }, Yf = function (v) { return py + (vmax - v) / (vmax - vmin) * ph; };
      K.line(px, py, px, py + ph, { stroke: C.muted }); K.line(px, Yf(0), px + pw, Yf(0), { stroke: C.text });
      [0, 4, 8, 12, 16].forEach(function (m) { K.line(Xf(m), Yf(0) - 4, Xf(m), Yf(0) + 4, { stroke: C.muted }); K.text(Xf(m), py + ph + 22, String(m), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 }); });
      K.text(px + pw, py + ph + 44, 'x (m) từ gối đến giữa nhịp', { fill: C.muted, 'text-anchor': 'end', 'font-size': 18 });
      K.line(px, Yf(limc), px + pw, Yf(limc), { stroke: C.red, 'stroke-dasharray': '6 4' });
      K.line(px, Yf(-lt0), px + pw, Yf(-lt0), { stroke: C.orange, 'stroke-dasharray': '6 4' });
      K.text(px + 6, Yf(limc) - 6, 'nén tối đa ' + f(limc, 1), { fill: C.red, 'font-size': 18 });
      K.text(px + 6, Yf(-lt0) + 18, 'kéo ' + f(-lt0, 2), { fill: C.orange, 'font-size': 18 });
      for (i = 0; i <= 60; i++) { var xx = i * L / 2 / 60, qq = calc(xx); pts1.push([Xf(xx), Yf(qq.top)]); pts2.push([Xf(xx), Yf(qq.bot)]); }
      K.el('polyline', { points: pts1.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.el('polyline', { points: pts2.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.text(px + pw - 4, Yf(calc(L / 2).top) - 8, 'thớ trên', { fill: C.blue, 'text-anchor': 'end', 'font-size': 18 });
      K.text(px + pw - 4, Yf(calc(L / 2).bot) - 8, 'thớ dưới', { fill: C.green, 'text-anchor': 'end', 'font-size': 18 });
      K.line(Xf(st.x), py, Xf(st.x), py + ph, { stroke: C.purple, 'stroke-dasharray': '3 3' });
      K.text(px + pw / 2, 30, 'Ứng suất truyền lực dọc nhịp (MPa)', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      var okc = Math.max(q.top, q.bot) <= limc, mt = Math.min(q.top, q.bot), okt = mt >= -lt1, noRe = mt >= -lt0;
      out('P', f(q.P / 1000, 1) + ' kN'); out('e', f(q.e, 0) + ' mm'); out('Mg', f(q.M / 1e6, 1) + ' kN·m');
      out('top', f(q.top, 2) + ' MPa'); out('bot', f(q.bot, 2) + ' MPa'); out('limc', f(limc, 2) + ' MPa');
      out('limt', f(lt0, 2) + ' / ' + f(lt1, 2) + ' MPa');
      out('chk', !okc ? 'Nén vượt giới hạn' : (!okt ? 'Kéo vượt giới hạn' : (noRe ? 'ĐẠT' : 'Đạt, cần cốt dính bám chịu kéo')));
      st.q = { top: q.top, bot: q.bot, P: q.P / 1000, e: q.e };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
