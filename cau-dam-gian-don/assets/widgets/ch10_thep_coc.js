/* ch10_thep_coc.js */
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



  function pmDiagram(o) {
    var R = o.D / 2, Rs = R - o.cov - o.hoop - o.db / 2, Ab = Math.PI * o.db * o.db / 4, As = o.n * Ab, Ag = Math.PI * R * R, ecu = 0.003, Es = 200000;
    var b1 = o.fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * (o.fc - 28) / 7), ecl = o.fy / Es;
    var bars = []; for (var k = 0; k < o.n; k++) { var th = 2 * Math.PI * k / o.n; bars.push(R - Rs * Math.cos(th)); }
    var dt = Math.max.apply(null, bars), Po = 0.85 * o.fc * (Ag - As) + o.fy * As, Prmax = 0.85 * 0.75 * Po, pts = [];
    function at(c) {
      var a = Math.min(b1 * c, o.D), Aseg = R * R * Math.acos((R - a) / R) - (R - a) * Math.sqrt(Math.max(0, 2 * R * a - a * a)), ch = 2 * Math.sqrt(Math.max(0, 2 * R * a - a * a));
      var yc = Aseg > 0 ? ch * ch * ch / (12 * Aseg) : 0, P = 0.85 * o.fc * Aseg, M = 0.85 * o.fc * Aseg * yc;
      bars.forEach(function (t) { var e = ecu * (c - t) / c, fs = Math.max(-o.fy, Math.min(o.fy, Es * e)); var F = Ab * (fs - (t < a ? 0.85 * o.fc : 0)); P += F; M += F * (R - t); });
      var et = ecu * (dt - c) / c, ph = et <= ecl ? 0.75 : (et >= 0.005 ? 0.9 : 0.75 + 0.15 * (et - ecl) / (0.005 - ecl));
      return { c: c, P: P / 1000, M: M / 1e6, et: et, phi: ph };
    }
    pts.push({ c: 0, P: -o.fy * As / 1000, M: 0, phi: 0.9, phiP: -0.9 * o.fy * As / 1000, phiM: 0 });
    for (var i = 0; i <= 80; i++) {
      var c = o.D * (0.02 + (i / 80) * (i / 80) * 3.0), p = at(c);
      if (p.phi * p.P > Prmax / 1000) { p.P = Prmax / 1000 / p.phi; }
      p.phiP = p.phi * p.P; p.phiM = p.phi * p.M; pts.push(p);
    }
    return { at: at, pts: pts, Po: Po / 1000, Prmax: Prmax / 1000, As: As, Ag: Ag, Rs: Rs, b1: b1 };
  }
  function capacityAtP(d, Pu) {
    var best = 0, p = d.pts;
    for (var i = 1; i < p.length; i++) { var a = p[i - 1], b = p[i]; if ((a.phiP - Pu) * (b.phiP - Pu) <= 0 && a.phiP !== b.phiP) { var t = (Pu - a.phiP) / (b.phiP - a.phiP); best = Math.max(best, a.phiM + t * (b.phiM - a.phiM)); } }
    return best;
  }

  GeoWidget.register('ch10_thep_coc', function (ui, el) {
    var st = { D: 1000, cov: 75, hoop: 12, db: 25, n: 18, fc: 30, fy: 400, Pu: 2412.5, Mu: 380 };
    var g = ui.group('Mặt cắt tròn');
    ui.number({ label: 'Đường kính D (mm)', value: st.D, min: 600, max: 2500, step: 50, onChange: function (v) { st.D = v; draw(); } }, g);
    ui.number({ label: 'Lớp bảo vệ đến mép đai (mm)', value: st.cov, min: 50, max: 150, step: 5, onChange: function (v) { st.cov = v; draw(); } }, g);
    ui.number({ label: 'Đường kính đai xoắn (mm)', value: st.hoop, min: 8, max: 20, step: 2, onChange: function (v) { st.hoop = v; draw(); } }, g);
    ui.number({ label: 'Đường kính thanh dọc (mm)', value: st.db, min: 16, max: 40, step: 2, onChange: function (v) { st.db = v; draw(); } }, g);
    ui.number({ label: 'Số thanh dọc n', value: st.n, min: 8, max: 60, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: "f'c (MPa)", value: st.fc, min: 25, max: 50, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'fy (MPa)', value: st.fy, min: 280, max: 500, step: 10, onChange: function (v) { st.fy = v; draw(); } }, g);
    var g2 = ui.group('Nội lực tính toán tại đầu cọc');
    ui.number({ label: 'Lực dọc Pu (kN)', value: st.Pu, min: 0, max: 40000, step: 50, onChange: function (v) { st.Pu = v; draw(); } }, g2);
    ui.number({ label: 'Mô men Mu (kN·m)', value: st.Mu, min: 0, max: 10000, step: 10, onChange: function (v) { st.Mu = v; draw(); } }, g2);
    var out = ui.readout([['As', 'Tổng As và hàm lượng ρ = As/Ag'], ['rmin', 'ρmin = 0,135f’c/fy ; ρmax = 8 %'], ['gap', 'Khe hở giữa các thanh dọc'], ['Po', 'Po = 0,85f’c(Ag − As) + fy·As'], ['Prmax', 'Pr,max = 0,85·φ·Po (φ = 0,75; đai xoắn)'], ['b1', 'β1'], ['pm', 'φMn tại φPn = Pu'], ['dc', 'Mu / φMn'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      var dg = pmDiagram(st), cap = capacityAtP(dg, st.Pu);
      var cx = 170, cy = 190, rr = 130, k = rr / (st.D / 2);
      K.el('circle', { cx: cx, cy: cy, r: rr, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.el('circle', { cx: cx, cy: cy, r: (st.D / 2 - st.cov - st.hoop / 2) * k, fill: 'none', stroke: C.green, 'stroke-width': Math.max(1.5, st.hoop * k) });
      for (var i = 0; i < st.n; i++) { var th = 2 * Math.PI * i / st.n; K.el('circle', { cx: cx + dg.Rs * k * Math.sin(th), cy: cy - dg.Rs * k * Math.cos(th), r: Math.max(2.5, st.db * k / 2), fill: C.orange }); }
      K.text(cx, 355, 'D = ' + f(st.D, 0) + ' mm; ' + st.n + 'Ø' + st.db, { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      var px0 = 380, px1 = 790, py0 = 40, py1 = 350, Mmax = 1, Pmin = 0, Pmx = 1;
      dg.pts.forEach(function (p) { Mmax = Math.max(Mmax, p.M); Pmin = Math.min(Pmin, p.P); Pmx = Math.max(Pmx, p.P); });
      Mmax = Math.max(Mmax, st.Mu) * 1.08; Pmin = Pmin * 1.08; Pmx = Math.max(Pmx, st.Pu) * 1.05;
      var X = function (m) { return px0 + (px1 - px0) * m / Mmax; }, Y = function (p) { return py1 - (py1 - py0) * (p - Pmin) / (Pmx - Pmin); };
      K.line(px0, py1, px1, py1, { stroke: C.muted }); K.line(px0, py0, px0, py1, { stroke: C.muted });
      if (Pmin < 0) K.line(px0, Y(0), px1, Y(0), { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(px1, py1 + 24, 'M (kN·m)', { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 }); K.text(px0 + 6, py0 - 8, 'P (kN)', { fill: C.muted, 'font-size': 20 });
      var pn = dg.pts.map(function (p) { return X(p.M).toFixed(1) + ',' + Y(p.P).toFixed(1); }).join(' ');
      K.el('polyline', { points: pn, fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      var pr = [[X(0), Y(dg.Prmax)]].concat(dg.pts.map(function (p) { return [X(p.phiM), Y(p.phiP)]; }));
      K.el('polyline', { points: pr.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '), fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      var ok = st.Mu <= cap + 1e-6 && st.Pu <= dg.Prmax + 1e-6;
      K.el('circle', { cx: X(st.Mu), cy: Y(st.Pu), r: 8, fill: ok ? C.green : C.red, stroke: C.text });
      K.text(X(st.Mu) + 12, Y(st.Pu) - 10, '(Mu; Pu)', { fill: ok ? C.green : C.red, 'font-size': 20 });
      K.text(px1, py0 + 20, 'đường liền: φMn–φPn; đứt: Mn–Pn', { fill: C.muted, 'text-anchor': 'end', 'font-size': 18 });
      var rho = dg.As / dg.Ag, rmin = 0.135 * st.fc / st.fy, gap = 2 * Math.PI * dg.Rs / st.n - st.db;
      out('As', f(dg.As, 0) + ' mm² ; ρ = ' + f(rho * 100, 2) + ' %'); out('rmin', f(rmin * 100, 2) + ' % ; 8 % → ' + (rho >= rmin && rho <= 0.08 ? 'Đạt' : 'Không đạt'));
      out('gap', f(gap, 0) + ' mm' + (gap >= Math.max(1.5 * st.db, 38) ? ' (đạt)' : ' (quá hẹp)')); out('Po', f(dg.Po, 0) + ' kN'); out('Prmax', f(dg.Prmax, 0) + ' kN'); out('b1', f(dg.b1, 3));
      out('pm', f(cap, 1) + ' kN·m'); out('dc', cap > 0 ? f(st.Mu / cap, 3) : '—');
      out('chk', st.Pu > dg.Prmax ? 'Không đạt: Pu vượt Pr,max' : (ok ? 'Đạt' : 'Không đạt: Mu vượt φMn'));
      st.dg = dg; st.cap = cap; st.ok = ok;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
