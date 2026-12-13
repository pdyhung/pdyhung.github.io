/* ch10_kiem_toan_be.js */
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



  function capCheck(s) {
    var d = s.h * 1000 - s.ds, As = Math.PI * s.db * s.db / 4 * 1000 / s.sp, a = As * s.fy / (0.85 * s.fc * 1000);
    var Mr = 0.9 * As * s.fy * (d - a / 2) / 1e6, Mu = s.R * (s.yp - s.tp / 2) / s.B;
    var fr = 0.63 * Math.sqrt(s.fc), Mcr = fr * 1000 * s.h * 1000 * s.h * 1000 / 6 / 1e6, Mreq = Math.max(Mu, Math.min(1.2 * Mcr, 1.33 * Mu));
    var dv = Math.max(0.9 * d, 0.72 * s.h * 1000), yc = s.tp / 2 + dv / 1000, psi = s.yp >= yc + s.D / 2 ? 1 : (s.yp <= yc - s.D / 2 ? 0 : (s.yp - (yc - s.D / 2)) / s.D);
    var Vu = s.R * psi, Vr = 0.9 * 0.083 * 2 * Math.sqrt(s.fc) * s.B * 1000 * dv / 1000;
    var rc = (s.D * 1000 / 2 + dv / 2) / 1000, cut = 0; if (s.e < rc) cut = 2 * 2 * Math.acos(s.e / rc);
    var bo = rc * Math.max(0, 2 * Math.PI - cut), Vp = 0.9 * 0.126 * Math.sqrt(s.fc) * bo * 1000 * dv / 1000;
    return { d: d, As: As, a: a, Mr: Mr, Mu: Mu, Mcr: Mcr, Mreq: Mreq, dv: dv, yc: yc, psi: psi, Vu: Vu, Vr: Vr, rc: rc, bo: bo, Vp: Vp };
  }

  GeoWidget.register('ch10_kiem_toan_be', function (ui, el) {
    var st = { Lc: 5, B: 11, h: 2.0, ds: 120, db: 20, sp: 200, fc: 30, fy: 400, tp: 1.6, yp: 1.5, D: 1.0, R: 8750, P: 2412.5, e: 1.0 };
    var g = ui.group('Bệ cọc (m, mm)');
    ui.number({ label: 'Bề rộng bệ theo ngang cầu B (m)', value: st.B, min: 3, max: 20, step: 0.5, onChange: function (v) { st.B = v; draw(); } }, g);
    ui.number({ label: 'Chiều dài bệ theo dọc cầu L (m)', value: st.Lc, min: 2, max: 10, step: 0.5, onChange: function (v) { st.Lc = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bệ h (m)', value: st.h, min: 0.8, max: 4, step: 0.1, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Bề dày thân trụ theo dọc cầu (m)', value: st.tp, min: 0.6, max: 3, step: 0.1, onChange: function (v) { st.tp = v; draw(); } }, g);
    ui.number({ label: "f'c bệ (MPa)", value: st.fc, min: 25, max: 50, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    var g2 = ui.group('Cốt thép chịu kéo lớp dưới (theo phương dọc cầu)');
    ui.number({ label: 'Đường kính thanh (mm)', value: st.db, min: 12, max: 40, step: 2, onChange: function (v) { st.db = v; draw(); } }, g2);
    ui.number({ label: 'Khoảng cách thanh (mm)', value: st.sp, min: 100, max: 300, step: 10, onChange: function (v) { st.sp = v; draw(); } }, g2);
    ui.number({ label: 'Từ đáy bệ đến trọng tâm thép ds (mm)', value: st.ds, min: 80, max: 250, step: 5, onChange: function (v) { st.ds = v; draw(); } }, g2);
    var g3 = ui.group('Cọc và phản lực (tổ hợp cường độ)');
    ui.number({ label: 'Khoảng cách tim hàng cọc đến tim bệ (m)', value: st.yp, min: 0.8, max: 4, step: 0.1, onChange: function (v) { st.yp = v; draw(); } }, g3);
    ui.number({ label: 'Đường kính cọc D (m)', value: st.D, min: 0.4, max: 2, step: 0.1, onChange: function (v) { st.D = v; draw(); } }, g3);
    ui.number({ label: 'Tổng phản lực một hàng cọc (kN)', value: st.R, min: 100, max: 100000, step: 50, onChange: function (v) { st.R = v; draw(); } }, g3);
    ui.number({ label: 'Phản lực cọc góc lớn nhất (kN)', value: st.P, min: 100, max: 20000, step: 50, onChange: function (v) { st.P = v; draw(); } }, g3);
    ui.number({ label: 'Tim cọc góc đến mép bệ e (m)', value: st.e, min: 0.5, max: 3, step: 0.05, onChange: function (v) { st.e = v; draw(); } }, g3);
    var out = ui.readout([['d', 'Chiều cao có hiệu d'], ['Mu', 'Mu tại mép thân trụ (trên 1 m bề rộng)'], ['As', 'As (trên 1 m) ; a'], ['Mr', 'φMn (trên 1 m)'], ['Mreq', 'Yêu cầu: max[Mu; min(1,2Mcr; 1,33Mu)]'], ['ck1', 'Kiểm toán uốn'], ['dv', 'dv = max(0,9d; 0,72h) ; mặt cắt cắt cách tim bệ'], ['Vu', 'Vu (phần phản lực cọc nằm ngoài mặt cắt)'], ['Vr', 'φVc (một phương, β = 2)'], ['ck2', 'Kiểm toán cắt một phương'], ['bo', 'Chu vi tới hạn chọc thủng bo (cách mép cọc dv/2)'], ['Vp', 'φVc chọc thủng = φ·0,126√f’c·bo·dv'], ['ck3', 'Kiểm toán chọc thủng cọc góc']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var r = capCheck(st);
      var sc = Math.min(120, 620 / st.Lc), vs = Math.min(sc, 190 / st.h), cx = 410, xt = cx - st.Lc * sc / 2, ytop = 120, yb = ytop + st.h * vs;
      K.el('rect', { x: xt, y: ytop, width: st.Lc * sc, height: st.h * vs, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.el('rect', { x: cx - st.tp * sc / 2, y: 30, width: st.tp * sc, height: ytop - 30, fill: C.concrete2, stroke: C.text, 'stroke-width': 2 });
      K.text(cx, 24, 'thân trụ', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      [-1, 1].forEach(function (sg) {
        var px = cx + sg * st.yp * sc;
        K.el('rect', { x: px - st.D * sc / 2, y: yb, width: st.D * sc, height: 55, fill: C.concrete2, stroke: C.blue, 'stroke-width': 2 });
        K.line(px, yb + 5, px, yb + 55, { stroke: C.blue, 'stroke-dasharray': '4 3' });
      });
      K.line(xt + 8, yb - st.ds * vs / 1000, xt + st.Lc * sc - 8, yb - st.ds * vs / 1000, { stroke: C.orange, 'stroke-width': 4 });
      var xf = cx + st.tp / 2 * sc, xc = cx + r.yc * sc;
      K.line(xf, 30, xf, yb + 10, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); K.text(xf + 4, ytop - 8, 'I–I', { fill: C.red, 'font-size': 20 });
      if (xc < xt + st.Lc * sc) { K.line(xc, ytop - 10, xc, yb + 10, { stroke: C.purple, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); K.text(xc + 4, ytop - 14, 'II–II (dv)', { fill: C.purple, 'font-size': 20 }); }
      K.dim(xf, cx + st.yp * sc, yb + 85, 'a = ' + f(st.yp - st.tp / 2) + ' m', C.red);
      K.text(xt, yb + 125, 'Mặt cắt dọc cầu qua tim trụ. Cọc trong phạm vi dv kể từ mặt trụ: phản lực truyền trực tiếp qua “thanh chống”.', { fill: C.muted, 'font-size': 16 });
      var ok1 = r.Mr >= r.Mreq - 1e-9, ok2 = r.Vu <= r.Vr + 1e-9, ok3 = st.P <= r.Vp + 1e-9;
      out('d', f(r.d, 0) + ' mm'); out('Mu', f(r.Mu, 1) + ' kN·m/m'); out('As', f(r.As, 0) + ' mm²/m ; a = ' + f(r.a, 1) + ' mm'); out('Mr', f(r.Mr, 1) + ' kN·m/m');
      out('Mreq', f(r.Mreq, 1) + ' kN·m/m (1,2Mcr = ' + f(1.2 * r.Mcr, 0) + ')'); out('ck1', ok1 ? 'Đạt (' + f(r.Mr / r.Mreq, 2) + ' lần)' : 'Không đạt: tăng thép');
      out('dv', f(r.dv, 0) + ' mm ; ' + f(r.yc, 2) + ' m'); out('Vu', f(r.Vu, 0) + ' kN (hệ số ' + f(r.psi, 2) + ')'); out('Vr', f(r.Vr, 0) + ' kN');
      out('ck2', r.Vu === 0 ? 'Đạt: không có cọc ngoài mặt cắt' : (ok2 ? 'Đạt' : 'Không đạt: tăng h')); out('bo', f(r.bo, 2) + ' m'); out('Vp', f(r.Vp, 0) + ' kN');
      out('ck3', ok3 ? 'Đạt (' + f(r.Vp / st.P, 2) + ' lần)' : 'Không đạt: tăng h hoặc e');
      st.r = r;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
