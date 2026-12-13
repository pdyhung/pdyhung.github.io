/* ch06_ung_suat_su_dung.js */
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

  GeoWidget.register('ch06_ung_suat_su_dung', function (ui, el) {
    var st = { N: 48, ym: 175, fpe: 1121.0, MLL: 2655.7, g: 0.8, fc: 45, fcs: 30 };
    var g = ui.group('Dầm giữa nhịp (giai đoạn sử dụng)');
    ui.number({ label: 'Số tao 12,7 mm (N)', value: st.N, min: 4, max: 80, step: 1, onChange: function (v) { st.N = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Trọng tâm cáp cách đáy (mm)', value: st.ym, min: 60, max: 400, step: 10, onChange: function (v) { st.ym = v; draw(); } }, g);
    ui.number({ label: 'Ứng suất cáp hữu hiệu fpe (MPa)', value: st.fpe, min: 800, max: 1395, step: 5, onChange: function (v) { st.fpe = v; draw(); } }, g);
    ui.number({ label: 'Mô men hoạt tải (LL+IM) đã nhân hệ số phân bố (kN·m)', value: st.MLL, min: 0, max: 6000, step: 50, onChange: function (v) { st.MLL = v; draw(); } }, g);
    ui.number({ label: "Cường độ bê tông dầm f'c (MPa)", value: st.fc, min: 30, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    var out = ui.readout([['Pe', 'Lực cáp hữu hiệu Pe'], ['bp', 'Thớ dưới, tải thường xuyên'], ['b3', 'Thớ dưới, Sử dụng III (0,8 LL)'], ['lb', 'Giới hạn kéo 0,5·√f\'c'], ['tp', 'Thớ trên dầm, tải thường xuyên'], ['tt', 'Thớ trên dầm, tổng tải'], ['sp', 'Thớ trên bản, tải thường xuyên'], ['stt', 'Thớ trên bản, tổng tải'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var P = Pforce(st.N, st.fpe) * 1000, e = yb - st.ym;
      var M1 = (Mw(wg) + Mw(wsl)) * 1e6, M2 = (Mw(wdc2) + Mw(wdw)) * 1e6, ML = st.MLL * 1e6;
      var comp = {
        bot: [P / A + P * e / Sb, -M1 / Sb, -M2 / Sbc, -st.g * ML / Sbc],
        top: [P / A - P * e / St, M1 / St, M2 / Stgc, ML / Stgc],
        slab: [0, 0, M2 / Stc * nm, ML / Stc * nm]
      };
      var s = function (a, n) { var t = 0; for (var i = 0; i < n; i++) t += a[i]; return t; };
      var bp = s(comp.bot, 3), b3 = s(comp.bot, 4), tp = s(comp.top, 3), tt = s(comp.top, 4), sp = comp.slab[2], stt = comp.slab[2] + comp.slab[3];
      var lbt = 0.5 * Math.sqrt(st.fc), c1 = 0.45 * st.fc, c2 = 0.6 * st.fc, c1s = 0.45 * st.fcs, c2s = 0.6 * st.fcs;
      var rows = [
        { t: 'Thớ dưới dầm (Sử dụng III)', v: b3, lo: -lbt, hi: null, ok: b3 >= -lbt },
        { t: 'Thớ trên dầm (tải thường xuyên)', v: tp, lo: null, hi: c1, ok: tp <= c1 },
        { t: 'Thớ trên dầm (tổng tải)', v: tt, lo: null, hi: c2, ok: tt <= c2 },
        { t: 'Thớ trên bản (tải thường xuyên)', v: sp, lo: null, hi: c1s, ok: sp <= c1s },
        { t: 'Thớ trên bản (tổng tải)', v: stt, lo: null, hi: c2s, ok: stt <= c2s }
      ];
      var x0 = 470, sc = 12, y = 52, rh = 62;
      K.text(20, 26, 'Ứng suất giữa nhịp (MPa), + là nén; vạch đỏ là giới hạn', { fill: C.text, 'font-size': 20 });
      K.line(x0, 40, x0, 40 + rows.length * rh, { stroke: C.text });
      var allOK = true;
      rows.forEach(function (rw, i) {
        var yy = y + i * rh; allOK = allOK && rw.ok;
        K.text(20, yy + 24, rw.t, { fill: C.text, 'font-size': 19 });
        var xv = x0 + Math.max(-30, Math.min(30, rw.v)) * sc * 0.55;
        K.el('rect', { x: Math.min(x0, xv), y: yy + 4, width: Math.abs(xv - x0), height: 26, fill: fillOK(C, rw.ok), 'fill-opacity': 0.55 });
        var lim = rw.hi !== null ? rw.hi : rw.lo, xl = x0 + Math.max(-30, Math.min(30, lim)) * sc * 0.55;
        K.line(xl, yy - 2, xl, yy + 36, { stroke: C.red, 'stroke-width': 3 });
        K.text(xv + (rw.v >= 0 ? 8 : -8), yy + 24, f(rw.v, 2), { fill: C.text, 'font-size': 19, 'text-anchor': rw.v >= 0 ? 'start' : 'end' });
        K.text(xl + (lim >= 0 ? 6 : -6), yy + 56, 'gh ' + f(lim, 2), { fill: C.red, 'font-size': 16, 'text-anchor': lim >= 0 ? 'start' : 'end' });
      });
      /* các thành phần ứng suất thớ dưới */
      var yy2 = y + rows.length * rh + 24;
      K.text(20, yy2, 'Cộng dồn ứng suất thớ dưới (MPa): Pe ' + f(comp.bot[0], 2) + '  |  dầm+bản ' + f(comp.bot[1], 2) + '  |  DC2+DW ' + f(comp.bot[2], 2) + '  |  0,8LL ' + f(comp.bot[3], 2), { fill: C.muted, 'font-size': 17 });
      out('Pe', f(P / 1000, 1) + ' kN'); out('bp', f(bp, 2) + ' MPa'); out('b3', f(b3, 2) + ' MPa' + (b3 < 0 ? ' (kéo)' : ''));
      out('lb', '−' + f(lbt, 2) + ' MPa'); out('tp', f(tp, 2) + ' MPa (≤ ' + f(c1, 2) + ')'); out('tt', f(tt, 2) + ' MPa (≤ ' + f(c2, 2) + ')');
      out('sp', f(sp, 2) + ' MPa (≤ ' + f(c1s, 2) + ')'); out('stt', f(stt, 2) + ' MPa (≤ ' + f(c2s, 2) + ')');
      out('chk', allOK ? 'ĐẠT tất cả các thớ' : 'Có thớ KHÔNG ĐẠT');
      st.r = { P: P / 1000, bp: bp, b3: b3, tp: tp, tt: tt, sp: sp, stt: stt, ok: allOK };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
