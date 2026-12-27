/* dam.js — Thư viện dùng chung cho sách Cơ học vật liệu 3 (uốn dầm).
   DAM.Beam: dầm tĩnh định (gối cố định + gối di động, hoặc ngàm một đầu).
     tải: {t:'P', x, P} (P > 0 hướng xuống) · {t:'q', x1, x2, w1, w2} (w > 0 hướng xuống) · {t:'C', x, C} (C > 0 thuận chiều kim đồng hồ)
     Quy ước nội lực: V > 0 làm phân tố quay thuận chiều kim đồng hồ; M > 0 khi dầm võng “mặt cười” (thớ dưới kéo).
   DAM.Section: tiết diện ghép từ hình chữ nhật [{b, h, y0}] (y0 đo từ đáy, đối xứng qua trục đứng).
   DAM.Svg: vẽ SVG dùng biến màu CSS (--text, --muted, --accent, …) nên tự đổi theo giao diện sáng/tối. */
(function () {
  'use strict';
  var DAM = {};
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- số kiểu Việt Nam ---------- */
  DAM.f = function (x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 2 : d;
    var s = (+(+x).toFixed(d)).toString();
    if (s === '-0') s = '0';
    var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1);
    var p = s.split('.'), ip = p[0];
    if (ip.length > 4) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? '−' : '') + ip + (p[1] ? ',' + p[1] : '');
  };
  /* số có nghĩa */
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  DAM.g = function (x, sig) {
    if (!isFinite(x)) return '—'; if (x === 0) return '0';
    sig = sig || 3; var e = Math.floor(Math.log10(Math.abs(x)) + 1e-12);
    if (Math.abs(x) >= 1e6 || Math.abs(x) < 1e-3) {
      var m = x / Math.pow(10, e);
      return DAM.f(m, sig - 1) + '·10' + String(e).split('').map(function (c) { return SUP[c]; }).join('');
    }
    var d = Math.max(0, sig - 1 - e);
    return DAM.f(x, Math.min(d, 6));
  };

  /* ---------- dầm ---------- */
  function Beam(spec) {
    this.L = spec.L; this.sup = spec.sup; this.loads = spec.loads || [];
    this.solve();
  }
  Beam.prototype.totals = function (about) {
    var F = 0, M = 0;
    this.loads.forEach(function (l) {
      if (l.t === 'P') { F += l.P; M += l.P * (l.x - about); }
      else if (l.t === 'q') {
        var R = (l.w1 + l.w2) * (l.x2 - l.x1) / 2, s = l.w1 + l.w2;
        var xc = s ? l.x1 + (l.x2 - l.x1) * (l.w1 + 2 * l.w2) / (3 * s) : (l.x1 + l.x2) / 2;
        F += R; M += R * (xc - about);
      } else if (l.t === 'C') M += l.C;
    });
    return { F: F, M: M };
  };
  Beam.prototype.solve = function () {
    this.R = []; this.RC = [];
    var fixed = this.sup.filter(function (s) { return s.t === 'fixed'; })[0];
    if (fixed) {
      var t = this.totals(fixed.x);
      this.R = [{ x: fixed.x, F: t.F }]; this.RC = [{ x: fixed.x, C: -t.M }];
    } else {
      var a = this.sup.filter(function (s) { return s.t === 'pin'; })[0].x, b = this.sup.filter(function (s) { return s.t === 'roller'; })[0].x;
      var u = this.totals(a), Rb = u.M / (b - a);
      this.R = [{ x: a, F: u.F - Rb }, { x: b, F: Rb }];
    }
  };
  /* side = +1: ngay bên phải x; −1: ngay bên trái */
  Beam.prototype.VM = function (x, side) {
    side = side || 1;
    function inc(xi) { return xi < x - 1e-12 || (Math.abs(xi - x) <= 1e-12 && side > 0); }
    var V = 0, M = 0;
    this.R.forEach(function (r) { if (inc(r.x)) { V += r.F; M += r.F * (x - r.x); } });
    this.RC.forEach(function (r) { if (inc(r.x)) M += r.C; });
    this.loads.forEach(function (l) {
      if (l.t === 'P' && inc(l.x)) { V -= l.P; M -= l.P * (x - l.x); }
      else if (l.t === 'C' && inc(l.x)) M += l.C;
      else if (l.t === 'q' && x > l.x1) {
        var u = Math.min(x, l.x2), U = u - l.x1, X = x - l.x1, k = (l.w2 - l.w1) / (l.x2 - l.x1);
        V -= l.w1 * U + k * U * U / 2;
        M -= l.w1 * (X * U - U * U / 2) + k * (X * U * U / 2 - U * U * U / 3);
      }
    });
    return { V: V, M: M };
  };
  Beam.prototype.q = function (x) {
    var w = 0; this.loads.forEach(function (l) { if (l.t === 'q' && x >= l.x1 - 1e-12 && x <= l.x2 + 1e-12) w += l.w1 + (l.w2 - l.w1) * (x - l.x1) / (l.x2 - l.x1); }); return w;
  };
  Beam.prototype.breaks = function () {
    var s = [0, this.L]; this.sup.forEach(function (p) { s.push(p.x); });
    this.loads.forEach(function (l) { if (l.t === 'q') { s.push(l.x1, l.x2); } else s.push(l.x); });
    s = s.map(function (v) { return Math.round(v * 1e9) / 1e9; }).sort(function (a, b) { return a - b; });
    return s.filter(function (v, i) { return i === 0 || v - s[i - 1] > 1e-9; });
  };
  Beam.prototype.samples = function (n) {
    n = n || 40; var out = [], b = this.breaks(), self = this;
    for (var i = 0; i < b.length - 1; i++) for (var j = 0; j <= n; j++) {
      var x = b[i] + (b[i + 1] - b[i]) * j / n, r = self.VM(x, j < n ? 1 : -1); out.push([x, r.V, r.M]);
    }
    return out;
  };
  Beam.prototype.zeroShear = function () {
    var b = this.breaks(), res = [], self = this;
    for (var i = 0; i < b.length - 1; i++) {
      var Va = self.VM(b[i], 1).V, Vc = self.VM(b[i + 1], -1).V;
      if (Va * Vc < 0) { var lo = b[i], hi = b[i + 1]; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (self.VM(m, 1).V * Va > 0) lo = m; else hi = m; } res.push((lo + hi) / 2); }
    }
    return res;
  };
  Beam.prototype.extremes = function () {
    var s = this.samples(120), V = s[0], Mp = s[0], Mn = s[0];
    s.forEach(function (t) { if (Math.abs(t[1]) > Math.abs(V[1])) V = t; if (t[2] > Mp[2]) Mp = t; if (t[2] < Mn[2]) Mn = t; });
    var self = this; this.zeroShear().forEach(function (z) { var m = self.VM(z, 1).M; if (m > Mp[2]) Mp = [z, 0, m]; if (m < Mn[2]) Mn = [z, 0, m]; });
    return { V: V, Mmax: Mp, Mmin: Mn, Mabs: Math.abs(Mp[2]) >= Math.abs(Mn[2]) ? Mp : Mn };
  };
  /* đường đàn hồi (đơn vị tùy ý, EI = 1) */
  Beam.prototype.deflection = function (n) {
    n = n || 300; var L = this.L, xs = [], Ms = [], th = [0], y = [0], i;
    for (i = 0; i <= n; i++) { xs.push(L * i / n); Ms.push(this.VM(L * i / n, 1).M); }
    for (i = 1; i <= n; i++) th.push(th[i - 1] + (Ms[i] + Ms[i - 1]) / 2 * (xs[i] - xs[i - 1]));
    for (i = 1; i <= n; i++) y.push(y[i - 1] + (th[i] + th[i - 1]) / 2 * (xs[i] - xs[i - 1]));
    var fixed = this.sup.filter(function (s) { return s.t === 'fixed'; })[0];
    if (fixed) { var i0 = fixed.x === 0 ? 0 : n; return xs.map(function (x, k) { return [x, y[k] - y[i0] - th[i0] * (x - xs[i0])]; }); }
    var a = this.sup.filter(function (s) { return s.t === 'pin'; })[0].x, b = this.sup.filter(function (s) { return s.t === 'roller'; })[0].x;
    var ia = Math.round(a / L * n), ib = Math.round(b / L * n), sl = (y[ib] - y[ia]) / (xs[ib] - xs[ia]);
    return xs.map(function (x, k) { return [x, y[k] - y[ia] - sl * (x - xs[ia])]; });
  };
  /* CVL-4: đường đàn hồi thực với độ cứng EI (kN·m²) → {x:[], th:[] (rad), y:[] (m)} */
  Beam.prototype.elastic = function (EI, n) {
    n = n || 400; EI = EI || 1; var L = this.L, xs = [], Ms = [], th = [0], y = [0], i;
    for (i = 0; i <= n; i++) { xs.push(L * i / n); Ms.push(this.VM(L * i / n, 1).M); }
    for (i = 1; i <= n; i++) th.push(th[i - 1] + (Ms[i] + Ms[i - 1]) / 2 * (xs[i] - xs[i - 1]) / EI);
    for (i = 1; i <= n; i++) y.push(y[i - 1] + (th[i] + th[i - 1]) / 2 * (xs[i] - xs[i - 1]));
    var fixed = this.sup.filter(function (s) { return s.t === 'fixed'; })[0], t0, y0, x0;
    if (fixed) { var i0 = fixed.x === 0 ? 0 : n; t0 = th[i0]; y0 = y[i0]; x0 = xs[i0];
      return { x: xs, M: Ms, th: th.map(function (t) { return t - t0; }), y: y.map(function (v, k) { return v - y0 - t0 * (xs[k] - x0); }) }; }
    var a = this.sup.filter(function (s) { return s.t === 'pin'; })[0].x, b = this.sup.filter(function (s) { return s.t === 'roller'; })[0].x;
    var ia = Math.round(a / L * n), ib = Math.round(b / L * n), sl = (y[ib] - y[ia]) / (xs[ib] - xs[ia]);
    return { x: xs, M: Ms, th: th.map(function (t) { return t - sl; }), y: y.map(function (v, k) { return v - y[ia] - sl * (xs[k] - xs[ia]); }) };
  };
  /* vẽ một đường cong bất kì (mảng x, mảng giá trị) như biểu đồ; trả {Y, base} */
  DAM.drawCurve = function (S, X, xs, vals, y0, h, o) {
    o = o || {}; var mx = Math.max.apply(null, vals.concat([0])), mn = Math.min.apply(null, vals.concat([0]));
    if (o.range) { mx = Math.max(mx, o.range[1]); mn = Math.min(mn, o.range[0]); }
    var span = (mx - mn) || 1, k = (h - 28) / span, base = y0 + 14 + mx * k, color = o.color || COL.green;
    function Y(v) { return base - v * k; }
    var P = [[X(xs[0]), base]].concat(xs.map(function (x, j) { return [X(x), Y(vals[j])]; })).concat([[X(xs[xs.length - 1]), base]]);
    if (o.fill !== false) S.poly(P, color, o.width || 2, color, o.fop == null ? 0.12 : o.fop); else S.poly(P.slice(1, -1), color, o.width || 2, 'none', null, false, o.dash);
    if (o.axis !== false) S.line(X(xs[0]), base, X(xs[xs.length - 1]), base, COL.text, 1.2);
    if (o.label) S.text(X(xs[0]) - 8, y0 + 6, o.label, COL.text, 12.5, 'end', 600);
    return { Y: Y, base: base };
  };
  DAM.Beam = Beam;

  /* ---------- tiết diện ---------- */
  function Section(rects) {
    this.rects = rects.map(function (r) { return { b: r.b, h: r.h, y0: r.y0 || 0, s: r.s || 1 }; });
    var A = 0, Ay = 0, self = this;
    this.rects.forEach(function (r) { A += r.s * r.b * r.h; Ay += r.s * r.b * r.h * (r.y0 + r.h / 2); });
    this.A = A; this.yc = Ay / A;
    this.I = 0; this.H = 0; this.B = 0;
    this.rects.forEach(function (r) { self.I += r.s * (r.b * r.h * r.h * r.h / 12 + r.b * r.h * Math.pow(r.y0 + r.h / 2 - self.yc, 2)); self.H = Math.max(self.H, r.y0 + r.h); self.B = Math.max(self.B, r.b); });
    this.ctop = this.H - this.yc; this.cbot = this.yc; this.c = Math.max(this.ctop, this.cbot);
    this.S = this.I / this.c; this.Stop = this.I / this.ctop; this.Sbot = this.I / this.cbot;
  }
  Section.prototype.width = function (y) { var w = 0; this.rects.forEach(function (r) { if (y >= r.y0 - 1e-9 && y <= r.y0 + r.h + 1e-9) w += r.s * r.b; }); return w; };
  /* bề rộng ngay trên / dưới mức y (dùng khi y trùng mép đổi bề rộng) */
  Section.prototype.widthSide = function (y, up) { return this.width(y + (up ? 1e-7 : -1e-7) * this.H); };
  Section.prototype.Q = function (y) {
    var q = 0, yc = this.yc;
    this.rects.forEach(function (r) { var lo = Math.max(r.y0, y), hi = r.y0 + r.h; if (hi > lo) q += r.s * r.b * (hi - lo) * ((lo + hi) / 2 - yc); });
    return q;
  };
  Section.prototype.areaAbove = function (y) { var a = 0; this.rects.forEach(function (r) { var lo = Math.max(r.y0, y), hi = r.y0 + r.h; if (hi > lo) a += r.s * r.b * (hi - lo); }); return a; };
  Section.prototype.integrate = function (f, cuts) {
    var F = 0;
    this.rects.forEach(function (r) {
      var pts = [r.y0, r.y0 + r.h]; cuts.forEach(function (c) { if (c > r.y0 && c < r.y0 + r.h) pts.push(c); });
      pts.sort(function (a, b) { return a - b; });
      for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], c = pts[i + 1], m = (a + c) / 2; F += r.s * r.b * (c - a) / 6 * (f(a) + 4 * f(m) + f(c)); }
    });
    return F;
  };
  Section.prototype.plastic = function (sY) {
    var lo = 0, hi = this.H, self = this, half = this.A / 2;
    for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2; if (self.A - self.areaAbove(m) < half) lo = m; else hi = m; }
    var yp = (lo + hi) / 2;
    return { Mp: this.integrate(function (y) { return sY * Math.abs(y - yp); }, [yp]), yp: yp };
  };
  /* cho độ cong kappa (1/đơn vị dài) → trục trung hòa yn và mômen M (vật liệu đàn dẻo lý tưởng) */
  Section.prototype.elastoplastic = function (sY, E, kappa) {
    var eY = sY / E, self = this;
    function sig(y, yn) { return Math.max(-sY, Math.min(sY, -E * kappa * (y - yn))); }
    function cuts(yn) { var yE = eY / kappa; return [yn - yE, yn, yn + yE]; }
    var lo = -this.H, hi = 2 * this.H;
    for (var k = 0; k < 70; k++) { var m = (lo + hi) / 2; if (self.integrate(function (y) { return sig(y, m); }, cuts(m)) > 0) hi = m; else lo = m; }
    var yn = (lo + hi) / 2;
    return { yn: yn, M: this.integrate(function (y) { return -sig(y, yn) * (y - yn); }, cuts(yn)), sig: function (y) { return sig(y, yn); } };
  };
  DAM.Section = Section;
  /* tiết diện mẫu (mm) */
  DAM.shapes = {
    rect: function (b, h) { return new Section([{ b: b, h: h, y0: 0 }]); },
    I: function (bt, tt, tw, hw, bb, tb) { bb = bb == null ? bt : bb; tb = tb == null ? tt : tb; return new Section([{ b: bb, h: tb, y0: 0 }, { b: tw, h: hw, y0: tb }, { b: bt, h: tt, y0: tb + hw }]); },
    T: function (bf, tf, tw, hw) { return new Section([{ b: tw, h: hw, y0: 0 }, { b: bf, h: tf, y0: hw }]); },
    Tinv: function (bf, tf, tw, hw) { return new Section([{ b: bf, h: tf, y0: 0 }, { b: tw, h: hw, y0: tf }]); },
    box: function (B, H, t) { return new Section([{ b: B, h: t, y0: 0 }, { b: 2 * t, h: H - 2 * t, y0: t }, { b: B, h: t, y0: H - t }]); }
  };

  /* ---------- SVG ---------- */
  var COL = { text: 'var(--text)', muted: 'var(--muted)', blue: 'var(--accent)', orange: 'var(--warn)', red: 'var(--bad)', green: 'var(--ex)', purple: 'var(--thm)', bg: 'var(--surface)', bg2: 'var(--surface-2)', border: 'var(--border)' };
  DAM.C = COL;
  function Svg(parent, W, H, aria) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H); s.setAttribute('width', '100%'); s.setAttribute('role', 'img');
    s.setAttribute('aria-label', aria || 'Hình minh họa'); s.style.display = 'block'; s.style.fontFamily = 'inherit'; s.style.userSelect = 'none';
    parent.appendChild(s);
    this.el = s; this.W = W; this.H = H;
  }
  Svg.prototype.size = function (W, H) { this.W = W; this.H = H; this.el.setAttribute('viewBox', '0 0 ' + W + ' ' + H); };
  Svg.prototype.clear = function () { while (this.el.firstChild) this.el.removeChild(this.el.firstChild); };
  Svg.prototype.add = function (tag, attrs, style) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (style) e.setAttribute('style', style);
    this.el.appendChild(e); return e;
  };
  function r1(v) { return Math.round(v * 10) / 10; }
  Svg.prototype.line = function (x1, y1, x2, y2, c, w, dash, op) {
    return this.add('line', { x1: r1(x1), y1: r1(y1), x2: r1(x2), y2: r1(y2) }, 'stroke:' + (c || COL.text) + ';stroke-width:' + (w || 1.5) + ';stroke-linecap:round' + (dash ? ';stroke-dasharray:' + dash : '') + (op ? ';stroke-opacity:' + op : ''));
  };
  Svg.prototype.poly = function (P, c, w, fill, fop, closed, dash) {
    var pts = P.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ');
    return this.add(closed === false ? 'polyline' : 'polygon', { points: pts }, 'stroke:' + (c || COL.text) + ';stroke-width:' + (w == null ? 1.5 : w) + ';fill:' + (fill || 'none') + (fop != null ? ';fill-opacity:' + fop : '') + ';stroke-linejoin:round;stroke-linecap:round' + (dash ? ';stroke-dasharray:' + dash : ''));
  };
  Svg.prototype.rect = function (x, y, w, h, c, sw, fill, fop) {
    return this.add('rect', { x: r1(x), y: r1(y), width: r1(Math.max(0, w)), height: r1(Math.max(0, h)) }, 'stroke:' + (c || COL.text) + ';stroke-width:' + (sw == null ? 1.5 : sw) + ';fill:' + (fill || COL.muted) + ';fill-opacity:' + (fop == null ? 0.22 : fop));
  };
  Svg.prototype.circle = function (x, y, r, c, w, fill, fop) {
    return this.add('circle', { cx: r1(x), cy: r1(y), r: r1(r) }, 'stroke:' + (c || COL.text) + ';stroke-width:' + (w || 1.5) + ';fill:' + (fill || 'none') + (fop != null ? ';fill-opacity:' + fop : ''));
  };
  Svg.prototype.text = function (x, y, s, c, size, anchor, weight, italic) {
    var e = this.add('text', { x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle', 'dominant-baseline': 'middle' }, 'fill:' + (c || COL.text) + ';font-size:' + (size || 13) + 'px' + (weight ? ';font-weight:' + weight : '') + (italic ? ';font-style:italic' : ''));
    e.textContent = s; return e;
  };
  Svg.prototype.arrow = function (x1, y1, x2, y2, c, w, head) {
    c = c || COL.red; head = head || 8; this.line(x1, y1, x2, y2, c, w || 2.2);
    var a = Math.atan2(y2 - y1, x2 - x1);
    return this.poly([[x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4)], [x2, y2], [x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4)]], c, w || 2, c, 1);
  };
  /* mũi tên cong quanh (x, y) bán kính r; cw = true: thuận chiều kim đồng hồ trên màn hình */
  Svg.prototype.couple = function (x, y, r, cw, c, w) {
    c = c || COL.purple; var a0 = 200 * Math.PI / 180, a1 = -20 * Math.PI / 180; if (!cw) { var t = a0; a0 = a1; a1 = t; }
    var P = []; for (var i = 0; i <= 24; i++) { var a = a0 + (a1 - a0) * i / 24; P.push([x + r * Math.cos(a), y - r * Math.sin(a)]); }
    this.poly(P, c, w || 2.2, 'none', null, false);
    var e = P[P.length - 1], p = P[P.length - 3], an = Math.atan2(e[1] - p[1], e[0] - p[0]);
    this.poly([[e[0] - 8 * Math.cos(an - 0.45), e[1] - 8 * Math.sin(an - 0.45)], e, [e[0] - 8 * Math.cos(an + 0.45), e[1] - 8 * Math.sin(an + 0.45)]], c, 2, c, 1);
  };
  Svg.prototype.hatch = function (x0, x1, y) {
    this.line(x0, y, x1, y, COL.text, 1.5); var n = Math.max(3, Math.round((x1 - x0) / 6));
    for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; this.line(x, y, x - 5, y + 6, COL.muted, 1); }
  };
  Svg.prototype.vhatch = function (x, y0, y1, left) {
    this.line(x, y0, x, y1, COL.text, 2); var n = Math.max(3, Math.round((y1 - y0) / 6));
    for (var i = 0; i <= n; i++) { var y = y0 + (y1 - y0) * i / n; this.line(x, y, x + (left ? -6 : 6), y + 5, COL.muted, 1); }
  };
  DAM.Svg = Svg;

  /* Vẽ sơ đồ dầm. o: {uF, uL, showR, labels:{x:'A'}, dims:[...], defl: mảng [x,y] chuẩn hóa} → trả y đáy */
  DAM.drawBeam = function (S, beam, X, yb, o) {
    o = o || {}; var uF = o.uF || 'kN', uL = o.uL || 'm', uM = uF + '·' + uL, f = DAM.f, L = beam.L;
    var qs = beam.loads.filter(function (l) { return l.t === 'q'; }), wm = 1;
    qs.forEach(function (l) { wm = Math.max(wm, Math.abs(l.w1), Math.abs(l.w2)); });
    if (o.wmax) wm = o.wmax;
    qs.forEach(function (l) {
      var k = 32 / wm, P = [[X(l.x1), yb - 8], [X(l.x1), yb - 8 - k * l.w1], [X(l.x2), yb - 8 - k * l.w2], [X(l.x2), yb - 8]];
      if (Math.abs(l.w1) + Math.abs(l.w2) < 1e-9) return;
      S.poly(P, COL.blue, 1.4, COL.blue, 0.12);
      var n = Math.max(2, Math.round((X(l.x2) - X(l.x1)) / 22));
      for (var i = 0; i <= n; i++) { var x = l.x1 + (l.x2 - l.x1) * i / n, w = l.w1 + (l.w2 - l.w1) * i / n; if (k * Math.abs(w) > 7) S.arrow(X(x), yb - 8 - k * w, X(x), yb - 8, COL.blue, 1.3, 6); }
      var same = Math.abs(l.w1 - l.w2) < 1e-9, wmx = Math.max(l.w1, l.w2);
      S.text(same ? (X(l.x1) + X(l.x2)) / 2 : (l.w2 > l.w1 ? X(l.x2) : X(l.x1)), yb - 8 - k * wmx - 10, f(wmx, 2) + ' ' + uF + '/' + uL, COL.blue, 12.5, same ? 'middle' : (l.w2 > l.w1 ? 'end' : 'start'));
    });
    S.rect(X(0), yb - 6, X(L) - X(0), 12, COL.text, 1.6, COL.muted, 0.3);
    if (o.defl) {
      S.poly(o.defl.map(function (p) { return [X(p[0]), yb + p[1]]; }), COL.green, 2.2, 'none', null, false, '6 4');
    }
    beam.sup.forEach(function (s) {
      var x = X(s.x);
      if (s.t === 'pin') { S.poly([[x, yb + 6], [x - 11, yb + 24], [x + 11, yb + 24]], COL.text, 1.5, COL.bg, 1); S.circle(x, yb + 6, 2.5, COL.text, 1.2, COL.text); S.hatch(x - 16, x + 16, yb + 24); }
      else if (s.t === 'roller') { S.poly([[x, yb + 6], [x - 10, yb + 18], [x + 10, yb + 18]], COL.text, 1.5, COL.bg, 1); S.circle(x - 5, yb + 22, 3.6, COL.text, 1.3); S.circle(x + 5, yb + 22, 3.6, COL.text, 1.3); S.hatch(x - 16, x + 16, yb + 26); }
      else S.vhatch(x, yb - 26, yb + 26, s.x === 0);
    });
    beam.loads.forEach(function (l) {
      if (l.t === 'P' && Math.abs(l.P) > 1e-9) {
        var x = X(l.x);
        if (l.P > 0) { S.arrow(x, yb - 56, x, yb - 8, COL.red, 2.4, 9); S.text(x, yb - 64, f(l.P, 2) + ' ' + uF, COL.red, 12.5, 'middle', 600); }
        else { S.arrow(x, yb + 48, x, yb + 8, COL.red, 2.4, 9); S.text(x + 6, yb + 54, f(-l.P, 2) + ' ' + uF, COL.red, 12.5, 'start', 600); }
      } else if (l.t === 'C' && Math.abs(l.C) > 1e-9) {
        S.couple(X(l.x), yb, 17, l.C > 0); S.text(X(l.x), yb - 30, f(Math.abs(l.C), 2) + ' ' + uM, COL.purple, 12.5, 'middle', 600);
      }
    });
    if (o.showR) {
      beam.R.forEach(function (r) {
        if (Math.abs(r.F) < 1e-9) return; var x = X(r.x) + 22;
        if (r.F > 0) S.arrow(x, yb + 66, x, yb + 32, COL.green, 2.2, 8); else S.arrow(x, yb + 32, x, yb + 66, COL.green, 2.2, 8);
        S.text(x + 5, yb + 58, f(Math.abs(r.F), 2) + ' ' + uF, COL.green, 12, 'start', 600);
      });
      beam.RC.forEach(function (r) { if (Math.abs(r.C) > 1e-9) S.text(X(r.x) + (r.x === 0 ? 8 : -8), yb + 40, 'M = ' + f(Math.abs(r.C), 2) + ' ' + uM, COL.green, 12, r.x === 0 ? 'start' : 'end', 600); });
    }
    if (o.labels) for (var k in o.labels) S.text(X(+k) - 11, yb + 40, o.labels[k], COL.text, 13.5, 'middle', 700, true);
    var yd = yb + (o.showR ? 84 : 52), pts = o.dims || beam.breaks();
    S.line(X(pts[0]), yd, X(pts[pts.length - 1]), yd, COL.muted, 1);
    pts.forEach(function (p) { S.line(X(p), yd - 5, X(p), yd + 5, COL.muted, 1.2); });
    for (var i = 0; i < pts.length - 1; i++) if (X(pts[i + 1]) - X(pts[i]) > 22) S.text((X(pts[i]) + X(pts[i + 1])) / 2, yd + 12, f(pts[i + 1] - pts[i], 2) + ' ' + uL, COL.muted, 12);
    return yd + 24;
  };

  /* Vẽ biểu đồ V hoặc M từ y0 đến y0 + h. which: 'V' | 'M' | 'q' | 'defl'. Trả {Y, base} */
  DAM.drawDiagram = function (S, beam, X, y0, h, which, o) {
    o = o || {}; var smp = beam.samples(o.n || 36), idx = which === 'V' ? 1 : 2;
    var vals = smp.map(function (t) { return t[idx]; });
    if (which === 'q') { smp = []; for (var i = 0; i <= 200; i++) { var x = beam.L * i / 200; smp.push([x, 0, 0]); } vals = smp.map(function (t) { return -beam.q(t[0]); }); }
    var mx = Math.max.apply(null, vals.concat([0])), mn = Math.min.apply(null, vals.concat([0]));
    if (o.range) { mx = Math.max(mx, o.range[1]); mn = Math.min(mn, o.range[0]); }
    var span = (mx - mn) || 1, k = (h - 28) / span, base = y0 + 14 + mx * k;
    function Y(v) { return base - v * k; }
    var color = o.color || (which === 'V' ? COL.blue : which === 'M' ? COL.orange : COL.blue);
    var P = [[X(smp[0][0]), base]].concat(smp.map(function (t, j) { return [X(t[0]), Y(vals[j])]; })).concat([[X(smp[smp.length - 1][0]), base]]);
    S.poly(P, color, 2, color, 0.14);
    S.line(X(0), base, X(beam.L), base, COL.text, 1.2);
    var unit = o.unit || (which === 'V' ? 'kN' : 'kN·m');
    S.text(X(0) - 8, y0 + 6, (which === 'q' ? 'q' : which) + ' (' + unit + ')', COL.text, 12.5, 'end', 600);
    if (o.values !== false && which !== 'q') {
      var seen = {}, br = beam.breaks();
      var add = function (x, v, side) {
        if (Math.abs(v) < 1e-6 * (span || 1)) return; var key = Math.round(X(x) / 16) + '|' + v.toFixed(2); if (seen[key]) return; seen[key] = 1;
        S.text(X(x) + (side < 0 ? -3 : side > 0 ? 3 : 0), Y(v) + (v > 0 ? -9 : 11), DAM.f(v, 2), color, 11.5, side < 0 ? 'end' : side > 0 ? 'start' : 'middle', 600);
      };
      br.forEach(function (b) {
        var l = beam.VM(b, -1), r = beam.VM(b, 1), key = which === 'V' ? 'V' : 'M';
        if (Math.abs(l[key] - r[key]) > 1e-6) { add(b, l[key], -1); add(b, r[key], 1); } else add(b, r[key], 0);
      });
      if (which === 'M') beam.zeroShear().forEach(function (z) { add(z, beam.VM(z, 1).M, 0); });
    }
    return { Y: Y, base: base };
  };

  /* Thanh trượt vị trí x dưới hình (kéo được) */
  DAM.dragX = function (S, X, Xinv, get, set, y0, y1) {
    var g = S.add('g', {}), active = false;
    function px(e) { var r = S.el.getBoundingClientRect(); return (e.clientX - r.left) * S.W / r.width; }
    S.el.addEventListener('pointerdown', function (e) { var x = px(e); if (Math.abs(x - X(get())) < 28) { active = true; S.el.setPointerCapture(e.pointerId); e.preventDefault(); } });
    S.el.addEventListener('pointermove', function (e) { if (active) set(Xinv(px(e))); });
    S.el.addEventListener('pointerup', function () { active = false; });
    return g;
  };

  window.DAM = DAM;
})();
