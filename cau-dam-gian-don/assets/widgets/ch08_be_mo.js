/* ch08_be_mo.js */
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



  /* Mô hình mố chữ U (1 m bề rộng): trả về các thành phần tải tại mặt cắt A (đáy bệ), B (chân tường thân), C (chân tường đỉnh) */
  function heq(H) { return H <= 1.5 ? 1.2 : H <= 3 ? 1.2 - 0.3 * (H - 1.5) / 1.5 : H <= 6 ? 0.9 - 0.3 * (H - 3) / 3 : 0.6; }
  function kcoef(phi, mode) { var r = phi * Math.PI / 180; return mode === 'ko' ? 1 - Math.sin(r) : Math.pow(Math.tan(Math.PI / 4 - r / 2), 2); }
  function model(p) {
    var k = kcoef(p.phi, p.mode), H = p.hb + p.Hth + p.Hd, xr = p.toe + 0.55, heel = p.Bb - p.toe - p.tw;
    var W = { foot: p.Bb * p.hb * p.gc, thanx: p.tw * p.Hth * p.gc, du: p.tdu * p.Hd * p.gc };
    var xThan = p.toe + p.tw / 2, xDu = p.toe + p.tw - p.tdu / 2;
    var zBR = p.hb + p.Hth + p.Hd + 1.8;
    var S = {};
    function earth(He, y0) {
      var q = heq(He), eh = 0.5 * k * p.gs * He * He, ls = k * p.gs * q * He;
      return [{ id: 'EH', name: 'Áp lực đất ngang EH', t: 'H', v: eh, z: He / 3 }, { id: 'LS', name: 'Hoạt tải chất thêm LS', t: 'H', v: ls, z: He / 2 }];
    }
    S.C = { name: 'C-C: chân tường đỉnh', xc: xDu, y0: p.hb + p.Hth, loads: [{ id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu }].concat(earth(p.Hd)) };
    S.B = { name: 'B-B: chân tường thân', xc: xThan, y0: p.hb, loads: [
      { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr }].concat(earth(p.Hth + p.Hd), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR - p.hb }]) };
    S.A = { name: 'A-A: đáy bệ', xc: p.Bb / 2, y0: 0, loads: [
      { id: 'DC', name: 'Bệ mố', t: 'V', v: W.foot, x: p.Bb / 2 }, { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr },
      { id: 'EV', name: 'Đất đắp trên gót bệ EV', t: 'V', v: heel * (H - p.hb) * p.gs, x: p.toe + p.tw + heel / 2 },
      { id: 'VS', name: 'Tải chất thêm đứng VS', t: 'V', v: heel * heq(H) * p.gs, x: p.toe + p.tw + heel / 2 }].concat(earth(H), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR }]) };
    return { k: k, H: H, S: S, W: W, heel: heel, xr: xr };
  }
  var GAM = {
    CD1min: { DC: 0.9, DW: 0.65, EH: 1.5, EV: 1, LL: 0, LS: 1.75, VS: 0, BR: 1.75 },
    CD1: { DC: 1.25, DW: 1.5, EH: 1.5, EV: 1.35, LL: 1.75, LS: 1.75, VS: 1.75, BR: 1.75 },
    SD1: { DC: 1, DW: 1, EH: 1, EV: 1, LL: 1, LS: 1, VS: 1, BR: 1 }
  };
  function combine(sec, g) {
    var N = 0, Hh = 0, M = 0, rows = [];
    sec.loads.forEach(function (l) {
      var f = g[l.id], fv = f * l.v;
      if (l.t === 'V') { N += fv; M += fv * (sec.xc - l.x); rows.push([l.name, l.id, l.v, f, fv, l.x, fv * (sec.xc - l.x)]); }
      else { Hh += fv; M += fv * l.z; rows.push([l.name, l.id, l.v, f, fv, l.z, fv * l.z]); }
    });
    return { N: N, H: Hh, M: M, rows: rows };
  }

  /* Bệ mố: phản lực hai hàng cọc (xf, xb tính từ mép trước bệ) và nội lực tại D-D (mép trước tường thân), E-E (mép sau tường thân), trên 1 m bề rộng. M > 0: thớ dưới chịu kéo */
  function be(p, g) {
    var m = model(p), c = combine(m.S.A, g), xc = p.Bb / 2, df = xc - p.xf, db = xc - p.xb;
    var Rb = (c.N * df - c.M) / (df - db), Rf = c.N - Rb;
    var xE = p.toe + p.tw, heel = p.Bb - xE, Hh = m.H - p.hb;
    var Wt = p.toe * p.hb * p.gc, Wh = heel * p.hb * p.gc, We = heel * Hh * p.gs, Vs = heel * heq(m.H) * p.gs;
    var MD = 0, VD = -g.DC * Wt, ME = 0, VE = 0, R = [[p.xf, Rf], [p.xb, Rb]];
    MD = -g.DC * Wt * p.toe / 2;
    R.forEach(function (r) { if (r[0] < p.toe) { MD += r[1] * (p.toe - r[0]); VD += r[1]; } });
    ME = -(g.DC * Wh + g.EV * We + g.VS * Vs) * heel / 2; VE = -(g.DC * Wh + g.EV * We + g.VS * Vs);
    R.forEach(function (r) { if (r[0] > xE) { ME += r[1] * (r[0] - xE); VE += r[1]; } });
    return { N: c.N, H: c.H, M: c.M, Rf: Rf, Rb: Rb, MD: MD, VD: VD, ME: ME, VE: VE, Wt: Wt, Wh: Wh, We: We, Vs: Vs };
  }


  function arrow(K, x1, y1, x2, y2, col, w) {
    K.line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w || 2.5 });
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11;
    K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]], { fill: col, stroke: col });
  }
  function vdim(K, x, y1, y2, s, col) {
    K.line(x, y1, x, y2, { stroke: col }); K.line(x - 5, y1, x + 5, y1, { stroke: col }); K.line(x - 5, y2, x + 5, y2, { stroke: col });
    K.text(x - 8, (y1 + y2) / 2 + 7, s, { fill: col, 'text-anchor': 'end', 'font-size': 20 });
  }

  GeoWidget.register('ch08_be_mo', function (ui, el) {
    var st = { p: { Bb: 5.5, hb: 1.5, toe: 1.5, tw: 1.6, Hth: 4, tdu: 0.5, Hd: 2, gs: 18, phi: 30, gc: 24.5, mode: 'ka', Ndc: 204.86, Ndw: 24.85, Nll: 107.92, Hbr: 14.77, xf: 1, xb: 4.5 }, cb: 'CD1' };
    var g = ui.group('Bệ và cọc (m); tải lấy từ mặt cắt A-A');
    function num(label, key, min, max, step) { return ui.number({ label: label, value: st.p[key], min: min, max: max, step: step, onChange: function (v) { st.p[key] = v; draw(); } }, g); }
    num('Bề rộng bệ Bb', 'Bb', 3, 12, 0.1); num('Chiều dày bệ hb', 'hb', 0.8, 3, 0.1); num('Mũi bệ a (trước tường thân)', 'toe', 0.3, 4, 0.1); num('Dày tường thân tw', 'tw', 0.8, 2.5, 0.1);
    num('Hàng cọc trước: cách mép trước xf', 'xf', 0.3, 6, 0.1); num('Hàng cọc sau: cách mép trước xb', 'xb', 0.3, 12, 0.1); num('Phản lực LL+IM+PL (kN/m)', 'Nll', 0, 500, 1);
    ui.select({ label: 'Tổ hợp', value: st.cb, options: [['CD1', 'Cường độ I (tải đứng lớn nhất)'], ['CD1min', 'Cường độ I (tải đứng nhỏ nhất)'], ['SD1', 'Sử dụng I']], onChange: function (v) { st.cb = v; draw(); } });
    var out = ui.readout([['N', 'ΣN đáy bệ (kN/m)'], ['M', 'M quanh tâm đáy bệ (kN·m/m)'], ['Rf', 'Phản lực hàng cọc trước (kN/m)'], ['Rb', 'Phản lực hàng cọc sau (kN/m)'], ['MD', 'M tại D-D mép trước tường (kN·m/m)'], ['VD', 'V tại D-D (kN/m)'], ['ME', 'M tại E-E mép sau tường (kN·m/m)'], ['VE', 'V tại E-E (kN/m)']]);
    var K = svgKit(ui, 820, 440, draw);
    function draw() {
      var C = K.C(); K.clear(); var p = st.p;
      var r = be(p, GAM[st.cb]), m = model(p), H = m.H, xE = p.toe + p.tw, heel = p.Bb - xE;
      var sc = Math.min(640 / (p.Bb + 1), 150 / p.hb), x0 = 90, yb = 330, X = function (a) { return x0 + a * sc; }, Y = function (a) { return yb - a * sc; };
      K.poly([[X(xE), Y(p.hb)], [X(p.Bb), Y(p.hb)], [X(p.Bb), Y(p.hb + 0.8)], [X(xE), Y(p.hb + 0.8)]], { fill: C.soil, stroke: 'none' });
      K.text(X(xE + heel / 2), Y(p.hb + 0.35), 'đất đắp', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      K.el('rect', { x: X(0), y: Y(p.hb), width: p.Bb * sc, height: p.hb * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(p.toe), y: Y(p.hb + 0.8), width: p.tw * sc, height: 0.8 * sc, fill: C.concrete2, stroke: C.text });
      [p.xf, p.xb].forEach(function (x, i) {
        K.el('rect', { x: X(x - 0.5), y: yb, width: sc, height: 70, fill: C.concrete2, stroke: C.text, 'fill-opacity': 0.8 });
        var R = i === 0 ? r.Rf : r.Rb, len = Math.max(Math.min(Math.abs(R) * 0.1, 120), 8);
        arrow(K, X(x), yb + 78 + len, X(x), yb + 78, R >= 0 ? C.blue : C.red, 3.5);
        K.text(X(x), yb + 100 + len + 4, f(R, 0) + ' kN/m', { fill: R >= 0 ? C.blue : C.red, 'text-anchor': 'middle', 'font-size': 20 });
      });
      [[p.toe, 'D-D'], [xE, 'E-E']].forEach(function (s) { K.line(X(s[0]), Y(p.hb) - 20, X(s[0]), yb + 8, { stroke: C.red, 'stroke-dasharray': '7 5', 'stroke-width': 2.5 }); K.text(X(s[0]) + 5, Y(p.hb) - 24, s[1], { fill: C.red, 'text-anchor': s[1] === 'D-D' ? 'end' : 'start', 'font-weight': 'bold' }); });
      K.dim(X(0), X(p.toe), 30, 'a=' + f(p.toe, 1), C.blue); K.dim(X(p.toe), X(xE), 30, 'tw=' + f(p.tw, 1), C.blue); K.dim(X(xE), X(p.Bb), 30, 'c=' + f(heel, 1), C.blue);
      out('N', f(r.N, 1)); out('M', f(r.M, 1)); out('Rf', f(r.Rf, 1)); out('Rb', f(r.Rb, 1)); out('MD', f(r.MD, 1) + (r.MD >= 0 ? ' (kéo thớ dưới)' : ' (kéo thớ trên)')); out('VD', f(r.VD, 1));
      out('ME', f(r.ME, 1) + (r.ME >= 0 ? ' (kéo thớ dưới)' : ' (kéo thớ trên)')); out('VE', f(r.VE, 1));
      st.res = r;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
