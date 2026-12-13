/* ch06_suc_khang_uon.js */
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

  GeoWidget.register('ch06_suc_khang_uon', function (ui, el) {
    var st = { N: 48, dp: 1675, b: 2200, hf: 200, bw: 200, fc: 30, Mu: 10124.8 };
    var g = ui.group('Mặt cắt giữa nhịp (mm, MPa)');
    ui.number({ label: 'Số tao 12,7 mm (N) → Aps = N·98,7', value: st.N, min: 2, max: 90, step: 1, onChange: function (v) { st.N = Math.round(v); draw(); } }, g);
    ui.number({ label: 'dp: từ thớ nén đến trọng tâm cáp', value: st.dp, min: 800, max: 1800, step: 10, onChange: function (v) { st.dp = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng cánh b (bản hữu hiệu)', value: st.b, min: 300, max: 4000, step: 50, onChange: function (v) { st.b = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày cánh hf', value: st.hf, min: 100, max: 400, step: 10, onChange: function (v) { st.hf = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng sườn bw', value: st.bw, min: 100, max: 600, step: 10, onChange: function (v) { st.bw = v; draw(); } }, g);
    ui.number({ label: "f'c vùng nén (MPa)", value: st.fc, min: 20, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'Mô men tính toán Mu (kN·m)', value: st.Mu, min: 0, max: 30000, step: 100, onChange: function (v) { st.Mu = v; draw(); } }, g);
    var out = ui.readout([['Aps', 'Diện tích cáp Aps'], ['b1', 'β1'], ['c', 'Chiều cao vùng nén c'], ['type', 'Ứng xử mặt cắt'], ['a', 'a = β1·c'], ['fps', 'fps = fpu(1 − k·c/dp), k = 0,28'], ['Mn', 'Mn'], ['et', 'Biến dạng kéo εt'], ['phi', 'φ'], ['phiMn', 'φMn'], ['ratio', 'φMn / Mu'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var Aps = st.N * aps1, q = flex(Aps, st.dp, st.b, st.hf, st.bw, st.fc), Ht = Math.max(st.dp + 100, 1850);
      var sc = 300 / Ht, cx = 130, y0 = 50, wmax = 190, kw = Math.min(1, wmax / Math.max(st.b, 650)) ;
      var X = function (mm) { return cx + mm * kw * 0.5; }, Y = function (mm) { return y0 + mm * sc; };
      /* mặt cắt liên hợp đơn giản: bản + sườn + bầu */
      K.el('rect', { x: cx - st.b * kw * 0.5 / 1 * 0.5 * 1, y: Y(0), width: st.b * kw * 0.5, height: st.hf * sc, fill: C.concrete2, stroke: C.text });
      var wbPx = st.bw * kw * 0.5;
      K.el('rect', { x: cx - wbPx / 2 - st.b * kw * 0.5 / 2 + st.b * kw * 0.5 / 2 - 0, y: Y(st.hf), width: wbPx, height: (Ht - 200 - st.hf) * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: cx - 650 * kw * 0.5 / 2, y: Y(Ht - 350), width: 650 * kw * 0.5, height: 350 * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: cx - st.b * kw * 0.25 * 1, y: Y(0), width: st.b * kw * 0.5, height: Math.min(q.a, Ht) * sc, fill: C.blue, 'fill-opacity': 0.4 });
      K.line(cx - 100, Y(q.c), cx + 100, Y(q.c), { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      K.text(cx + 104, Y(q.c) + 6, 'c', { fill: C.red, 'font-size': 20 });
      K.el('circle', { cx: cx, cy: Y(st.dp), r: 8, fill: C.purple });
      K.text(cx + 14, Y(st.dp) + 6, 'Aps', { fill: C.purple, 'font-size': 18 });
      K.line(cx - 130, Y(0), cx - 130, Y(st.dp), { stroke: C.muted }); K.text(cx - 136, Y(st.dp / 2), 'dp', { fill: C.muted, 'font-size': 18, 'text-anchor': 'end' });
      K.text(cx, y0 + Ht * sc + 26, 'Mặt cắt liên hợp (minh họa)', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      /* biểu đồ biến dạng */
      var bx = 380, eb = 90;
      K.line(bx, Y(0), bx, Y(st.dp), { stroke: C.text });
      var etx = Math.min(q.et, 0.04) / 0.04 * eb;
      K.poly([[bx, Y(0)], [bx - 0.003 / 0.003 * 40, Y(0)], [bx + etx, Y(st.dp)], [bx, Y(st.dp)]], { fill: C.orange, 'fill-opacity': 0.25, stroke: C.orange });
      K.text(bx, Y(0) - 8, 'εcu = 0,003', { fill: C.orange, 'text-anchor': 'middle', 'font-size': 18 });
      K.text(bx + etx / 2 + 6, Y(st.dp) + 24, 'εt = ' + f(q.et, 4), { fill: C.orange, 'text-anchor': 'middle', 'font-size': 18 });
      K.text(bx, y0 + Ht * sc + 26, 'Biến dạng', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      /* lực */
      var fx0 = 560, T = Aps * q.fps / 1000;
      K.line(fx0, Y(q.a / 2), fx0 + 110, Y(q.a / 2), { stroke: C.blue, 'stroke-width': 4 });
      K.text(fx0 + 118, Y(q.a / 2) + 6, 'C', { fill: C.blue, 'font-size': 22 });
      K.line(fx0 + 110, Y(st.dp), fx0, Y(st.dp), { stroke: C.purple, 'stroke-width': 4 });
      K.text(fx0, Y(st.dp) + 26, 'T = ' + f(T, 0) + ' kN', { fill: C.purple, 'font-size': 18 });
      K.dim(fx0, fx0 + 110, Y(st.dp) - 40, 'z = ' + f(st.dp - q.a / 2, 0), C.green);
      K.text(fx0 + 20, y0 + Ht * sc + 26, 'Nội lực', { fill: C.muted, 'font-size': 18 });
      var ok = q.phiMn >= st.Mu;
      out('Aps', f(Aps, 0) + ' mm²'); out('b1', f(q.b1, 3)); out('c', f(q.c, 1) + ' mm'); out('type', q.T ? 'Chữ T (a > hf)' : 'Chữ nhật (a ≤ hf)');
      out('a', f(q.a, 1) + ' mm'); out('fps', f(q.fps, 1) + ' MPa'); out('Mn', f(q.Mn, 1) + ' kN·m'); out('et', f(q.et, 4)); out('phi', f(q.phi, 2));
      out('phiMn', f(q.phiMn, 1) + ' kN·m'); out('ratio', f(q.phiMn / Math.max(st.Mu, 1e-9), 3)); out('chk', pct(ok));
      st.q = q;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
