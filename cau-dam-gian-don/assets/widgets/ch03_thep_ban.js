/* ch03_thep_ban.js */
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



  GeoWidget.register('ch03_thep_ban', function (ui, el) {
    var st = { Mu: 52.3, h: 200, cv: 25, db: 16, s: 200, fc: 30, fy: 400 };
    var g = ui.group('Mặt cắt dải 1 m');
    ui.number({ label: 'Mô men tính toán Mu (kN·m/m)', value: st.Mu, min: 1, max: 300, step: 0.5, onChange: function (v) { st.Mu = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản h (mm)', value: st.h, min: 150, max: 350, step: 5, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Lớp bảo vệ đến mép thanh (mm)', value: st.cv, min: 20, max: 80, step: 5, onChange: function (v) { st.cv = v; draw(); } }, g);
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 20, max: 60, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'fy (MPa)', value: st.fy, min: 300, max: 500, step: 10, onChange: function (v) { st.fy = v; draw(); } }, g);
    var g2 = ui.group('Cốt thép chọn');
    ui.select({ label: 'Đường kính thanh', value: '16', options: [['12', 'D12'], ['14', 'D14'], ['16', 'D16'], ['18', 'D18'], ['20', 'D20']], onChange: function (v) { st.db = +v; draw(); } });
    ui.number({ label: 'Khoảng cách thanh s (mm)', value: st.s, min: 75, max: 450, step: 5, onChange: function (v) { st.s = v; draw(); } }, g2);
    var out = ui.readout([['d', 'Chiều cao hữu hiệu d (mm)'], ['asr', 'As cần thiết (mm²/m)'], ['asp', 'As chọn (mm²/m)'], ['a', 'a = As·fy / (0,85·f′c·b) (mm)'], ['cd', 'c / d  và  εt'], ['phi', 'Hệ số sức kháng φ'], ['pmn', 'φMn (kN·m/m)'], ['dc', 'Mu / φMn'], ['mn', 'Điều kiện cốt thép tối thiểu: φMn ≥ min(1,2Mcr; 1,33Mu)']]);
    var K = svgKit(ui, 820, 380, draw);
    function draw() {
      var C = K.C(); K.clear();
      var b = 1000, d = st.h - st.cv - st.db / 2, Ab = Math.PI * st.db * st.db / 4, As = Ab * 1000 / st.s;
      var b1 = Math.min(0.85, Math.max(0.65, 0.85 - 0.05 * (st.fc - 28) / 7));
      var Rn = st.Mu * 1e6 / (0.9 * b * d * d), disc = 1 - 2 * Rn / (0.85 * st.fc);
      var asr = disc > 0 ? 0.85 * st.fc / st.fy * (1 - Math.sqrt(disc)) * b * d : NaN;
      var a = As * st.fy / (0.85 * st.fc * b), c = a / b1, et = 0.003 * (d - c) / c;
      var phi = Math.min(0.9, Math.max(0.65, 0.65 + 0.15 * (d / c - 1)));
      var Mn = As * st.fy * (d - a / 2) / 1e6, pMn = phi * Mn;
      var fr = 0.63 * Math.sqrt(st.fc), Sc = b * st.h * st.h / 6, Mcr = fr * Sc / 1e6, need = Math.min(1.2 * Mcr, 1.33 * st.Mu);
      /* hình */
      var hp = st.h * 1.3, x0 = 70, w = 300, y0 = 50;
      K.text(x0, 28, 'Mặt cắt dải bản rộng b = 1000 mm', { fill: C.text, 'font-size': 21 });
      K.el('rect', { x: x0, y: y0, width: w, height: hp, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: x0, y: y0, width: w, height: Math.min(c, st.h) * 1.3, fill: C.blue, opacity: 0.25 });
      var nb = Math.max(1, Math.min(14, Math.floor(1000 / st.s))), ybar = y0 + (st.h - st.cv - st.db / 2) * 1.3 + 0;
      for (var i = 0; i < nb; i++) K.el('circle', { cx: x0 + (i + 0.5) * w / nb, cy: y0 + hp - st.cv * 1.3 - st.db / 2 * 1.3, r: Math.max(3, st.db / 2 * 1.3), fill: C.orange, stroke: C.text });
      K.line(x0 - 24, y0, x0 - 24, y0 + hp, { stroke: C.muted }); K.text(x0 - 30, y0 + hp / 2, 'h = ' + st.h, { fill: C.muted, 'text-anchor': 'end', 'font-size': 19 });
      var yd = y0 + d * 1.3; K.line(x0 + w + 6, y0, x0 + w + 6, yd, { stroke: C.green, 'stroke-width': 2 }); K.text(x0 + w + 12, (y0 + yd) / 2, 'd = ' + f(d, 1), { fill: C.green, 'font-size': 19 });
      /* biểu đồ biến dạng và ứng suất */
      var xs = 520; K.text(xs - 20, 28, 'Biến dạng', { fill: C.text, 'font-size': 20 }); K.text(xs + 150, 28, 'Lực', { fill: C.text, 'font-size': 20 });
      K.line(xs, y0, xs, y0 + hp, { stroke: C.muted });
      var c1 = Math.max(c * 1.3, 1), xsx = Math.min(xs + 130, xs - 70 + 70 * (yd - y0) / c1);
      K.line(xs - 70, y0, xsx, yd, { stroke: C.blue, 'stroke-width': 2.5 });
      K.text(xs - 76, y0 + 5, 'εc = 0,003', { fill: C.blue, 'text-anchor': 'end', 'font-size': 18 });
      K.text(xs + 8, yd + 20, 'εt = ' + f(et, 4), { fill: C.orange, 'font-size': 18 });
      K.el('rect', { x: xs + 150, y: y0, width: 70, height: Math.min(a, st.h) * 1.3, fill: C.blue, opacity: 0.3, stroke: C.blue });
      K.text(xs + 226, y0 + 20, 'Cc, a = ' + f(a, 1), { fill: C.blue, 'font-size': 18 });
      K.line(xs + 150, yd, xs + 220, yd, { stroke: C.orange, 'stroke-width': 4 }); K.text(xs + 226, yd + 6, 'T = As·fy', { fill: C.orange, 'font-size': 18 });
      K.line(xs - 90, y0 + c * 1.3, xs + 210, y0 + c * 1.3, { stroke: C.red, 'stroke-dasharray': '6 4' }); K.text(xs - 90, y0 + c * 1.3 - 6, 'trục trung hòa c = ' + f(c, 1), { fill: C.red, 'font-size': 18 });
      var ok = pMn >= st.Mu;
      K.text(x0, y0 + hp + 40, ok ? 'ĐẠT: φMn ≥ Mu' : 'KHÔNG ĐẠT: φMn < Mu', { fill: ok ? C.green : C.red, 'font-size': 24, 'font-weight': 'bold' });
      out('d', f(d, 1)); out('asr', isNaN(asr) ? 'không đủ tiết diện' : f(asr, 0)); out('asp', f(As, 0)); out('a', f(a, 1));
      out('cd', f(c / d, 3) + '  /  ' + f(et, 4)); out('phi', f(phi, 2)); out('pmn', f(pMn)); out('dc', f(st.Mu / pMn, 3));
      out('mn', pMn >= need ? 'đạt (' + f(need) + ' kN·m/m)' : 'KHÔNG ĐẠT (cần ' + f(need) + ')');
      st.d = d; st.As = As; st.asr = asr; st.a = a; st.c = c; st.et = et; st.phi = phi; st.pMn = pMn; st.Mcr = Mcr;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
