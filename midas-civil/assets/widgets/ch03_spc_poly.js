/* ch03_spc_poly.js — Mặt cắt đa giác bất kỳ (kiểu SPC nhập DXF): đặc trưng bằng công thức đa giác (Green) */
(function () {
  'use strict';
  function ring(P) { var A = 0; for (var i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length]; A += P[i][0] * q[1] - q[0] * P[i][1]; } return A < 0 ? P.slice().reverse() : P; }
  function integ(P) {
    P = ring(P); var A = 0, Sy = 0, Iy0 = 0, Iz0 = 0;
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], cr = a[0] * b[1] - b[0] * a[1];
      A += cr / 2; Sy += (a[1] + b[1]) * cr / 6; Iy0 += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * cr / 12; Iz0 += (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) * cr / 12;
    }
    return { A: A, Sy: Sy, Iy0: Iy0, Iz0: Iz0 };
  }
  GeoWidget.register('ch03_spc_poly', function (ui, el) {
    var st = { shape: 'hop', B: 800, bw: 500, bb: 350, H: 200, t1: 25, t2: 22, tw: 40, v: 15, tf: 20 };
    var inp = {};
    var show = { hop: ['B', 'bw', 'bb', 'H', 't1', 't2', 'tw'], I: ['B', 'bb', 'H', 't1', 't2', 'tw', 'v'] };
    var lab = { B: 'Rộng bản mặt B (cm)', bw: 'Rộng hộp ở đỉnh bw (cm)', bb: 'Rộng đáy bb (cm)', H: 'Chiều cao H (cm)', t1: 'Dày bản mặt t1 (cm)', t2: 'Dày bản đáy t2 (cm)', tw: 'Dày bụng ngang tw (cm)', v: 'Vút v (cm)' };
    var def = { hop: { B: 800, bw: 500, bb: 350, H: 200, t1: 25, t2: 22, tw: 40 }, I: { B: 120, bb: 60, H: 160, t1: 18, t2: 20, tw: 20, v: 12 } };
    ui.select({ label: 'Mặt cắt', value: st.shape, options: [['hop', 'Hộp 1 ngăn, bụng nghiêng, cánh hẫng'], ['I', 'Dầm I có vút, bầu dưới']], onChange: function (v) { st.shape = v; for (var k in def[v]) { st[k] = def[v][k]; inp[k].value = def[v][k]; } vis(); draw(); } });
    var g = ui.group('Kích thước (cm)');
    ['B', 'bw', 'bb', 'H', 't1', 't2', 'tw', 'v'].forEach(function (k) { inp[k] = ui.number({ label: lab[k], value: st[k], min: 1, max: 2000, step: 1, onChange: function (v) { st[k] = v; draw(); } }, g); });
    function vis() { for (var k in inp) inp[k].parentNode.style.display = show[st.shape].indexOf(k) >= 0 ? '' : 'none'; }
    var out = ui.readout([['A', 'A (m²)'], ['yb', 'y_b từ đáy (m)'], ['yt', 'y_t từ đỉnh (m)'], ['Iy', 'Iyy ngang (m⁴)'], ['Iz', 'Izz đứng (m⁴)'], ['Wb', 'W_b (m³)'], ['Wt', 'W_t (m³)'], ['J', 'J (xấp xỉ, m⁴)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function polys(p) {
      var B = p.B / 100, bw = p.bw / 100, bb = p.bb / 100, H = p.H / 100, t1 = p.t1 / 100, t2 = p.t2 / 100, tw = p.tw / 100, v = p.v / 100, ok;
      if (p.shape === 'hop') {
        ok = bw <= B && bb > 2 * tw && bw > 2 * tw && t1 + t2 < H;
        var out1 = [[-B / 2, H], [B / 2, H], [B / 2, H - t1], [bw / 2, H - t1], [bb / 2, 0], [-bb / 2, 0], [-bw / 2, H - t1], [-B / 2, H - t1]];
        var hole = [[-(bb / 2 - tw), t2], [bb / 2 - tw, t2], [bw / 2 - tw, H - t1], [-(bw / 2 - tw), H - t1]];
        return { ok: ok, rings: [[out1, 1], [hole, -1]] };
      }
      var w2 = tw / 2;
      ok = t1 + t2 + 2 * v < H && tw < bb && tw < B;
      var pp = [[-bb / 2, 0], [bb / 2, 0], [bb / 2, t2], [w2, t2 + v], [w2, H - t1 - v], [w2 + v, H - t1], [B / 2, H - t1], [B / 2, H], [-B / 2, H], [-B / 2, H - t1], [-w2 - v, H - t1], [-w2, H - t1 - v], [-w2, t2 + v], [-bb / 2, t2]];
      return { ok: ok, rings: [[pp, 1]] };
    }
    function jbox(p) {
      var bw = p.bw / 100, bb = p.bb / 100, H = p.H / 100, t1 = p.t1 / 100, t2 = p.t2 / 100, tw = p.tw / 100;
      var yt = H - t1 / 2, yb = t2 / 2, xo = function (y) { return bb / 2 + (bw / 2 - bb / 2) * y / (H - t1); };
      var xt = xo(yt) - tw / 2, xbm = xo(yb) - tw / 2, dy = yt - yb, L = Math.sqrt(Math.pow(xt - xbm, 2) + dy * dy);
      var om = (xt + xbm) * dy, sum = 2 * xt / t1 + 2 * xbm / t2 + 2 * L * L / (tw * dy);
      return 4 * om * om / sum;
    }
    function jrect(b, t) { var a = Math.max(b, t), s = Math.min(b, t); return a * s * s * s * (1 / 3 - 0.21 * (s / a) * (1 - Math.pow(s, 4) / (12 * Math.pow(a, 4)))); }
    function calc(p) {
      var g = polys(p); if (!g.ok) return null;
      var A = 0, Sy = 0, I0 = 0, Z0 = 0;
      g.rings.forEach(function (r) { var q = integ(r[0]); A += r[1] * q.A; Sy += r[1] * q.Sy; I0 += r[1] * q.Iy0; Z0 += r[1] * q.Iz0; });
      var yb = Sy / A, H = p.H / 100, Iy = I0 - A * yb * yb;
      var J = p.shape === 'hop' ? jbox(p) : jrect(p.B / 100, p.t1 / 100) + jrect(p.tw / 100, H - (p.t1 + p.t2) / 100) + jrect(p.bb / 100, p.t2 / 100);
      return { g: g, A: A, yb: yb, yt: H - yb, Iy: Iy, Iz: Z0, J: J, Wb: Iy / yb, Wt: Iy / (H - yb) };
    }
    function draw() {
      var C = K.C(); K.clear();
      var r = calc(st); st.res = r;
      if (!r) { K.text(300, 160, 'Kích thước không hợp lý', { 'text-anchor': 'middle', fill: C.red, 'font-size': 22 }); ['A', 'yb', 'yt', 'Iy', 'Iz', 'Wb', 'Wt', 'J'].forEach(function (k) { out(k, '—'); }); return; }
      out('A', MK.f(r.A, 4)); out('yb', MK.f(r.yb, 4)); out('yt', MK.f(r.yt, 4)); out('Iy', MK.f(r.Iy, 5)); out('Iz', MK.f(r.Iz, 5));
      out('Wb', MK.f(r.Wb, 4)); out('Wt', MK.f(r.Wt, 4)); out('J', MK.f(r.J, 5));
      var Wm = st.B / 100, Hm = st.H / 100, sc = Math.min(540 / Wm, 250 / Hm), ox = 300, oy = 295;
      function X(x) { return ox + x * sc; } function Y(y) { return oy - y * sc; }
      r.g.rings.forEach(function (q) { K.poly(q[0].map(function (a) { return [X(a[0]), Y(a[1])]; }), { fill: q[1] > 0 ? C.concrete : C.bg, stroke: C.text, 'stroke-width': 2 }); });
      var yc = Y(r.yb);
      K.line(ox - Wm * sc / 2 - 8, yc, ox + Wm * sc / 2 + 8, yc, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '8 5' }); K.circle(ox, yc, 5, { fill: C.red });
      K.text(ox + 12, yc - 8, 'trọng tâm y_b = ' + MK.f(r.yb, 3) + ' m', { fill: C.red, 'font-size': 18 });
      K.text(ox, 24, 'H = ' + MK.f(st.H, 0) + ' cm,  B = ' + MK.f(st.B, 0) + ' cm', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
    }
    vis(); draw();
    el.__debug = function () { return st; };
  });
})();
