/* ch03_spc.js — Máy tính đặc trưng mặt cắt (kiểu SPC): chữ nhật, T, I, hộp -> A, yb, Iyy, Izz, J */
(function () {
  'use strict';
  function jRect(b, t) { var a = Math.max(b, t), s = Math.min(b, t); return a * s * s * s * (1 / 3 - 0.21 * (s / a) * (1 - Math.pow(s, 4) / (12 * Math.pow(a, 4)))); }
  GeoWidget.register('ch03_spc', function (ui, el) {
    var st = { shape: 'box', B1: 400, t1: 40, B2: 200, t2: 40, tw: 40, H: 200, sc: 1 };
    var inp = {};
    var show = { rect: ['B1', 'H'], T: ['B1', 't1', 'tw', 'H'], I: ['B1', 't1', 'B2', 't2', 'tw', 'H'], box: ['B1', 't1', 't2', 'tw', 'H'] };
    var lab = { B1: 'Bề rộng B (cánh trên) (cm)', t1: 'Dày cánh trên t1 (cm)', B2: 'Rộng cánh dưới B2 (cm)', t2: 'Dày cánh/đáy dưới t2 (cm)', tw: 'Dày bụng tw (cm)', H: 'Chiều cao H (cm)' };
    ui.select({ label: 'Hình dạng', value: st.shape, options: [['rect', 'Chữ nhật đặc'], ['T', 'Chữ T'], ['I', 'Chữ I (2 cánh)'], ['box', 'Hộp 1 ngăn (2 bụng)']], onChange: function (v) { st.shape = v; defaults(v); vis(); draw(); } });
    var g = ui.group('Kích thước (cm)');
    ['B1', 't1', 'B2', 't2', 'tw', 'H'].forEach(function (k) {
      inp[k] = ui.number({ label: lab[k], value: st[k], min: 1, max: 1000, step: 1, onChange: function (v) { st[k] = v; draw(); } }, g);
    });
    function defaults(v) {
      var d = { rect: { B1: 30, H: 50 }, T: { B1: 200, t1: 20, tw: 30, H: 100 }, I: { B1: 60, t1: 12, B2: 40, t2: 15, tw: 14, H: 120 }, box: { B1: 400, t1: 25, t2: 20, tw: 40, H: 200 } }[v];
      for (var k in d) { st[k] = d[k]; inp[k].value = d[k]; }
    }
    function vis() { for (var k in inp) inp[k].parentNode.style.display = show[st.shape].indexOf(k) >= 0 ? '' : 'none'; }
    var out = ui.readout([['A', 'A (m²)'], ['yb', 'y_b từ đáy (m)'], ['yt', 'y_t từ đỉnh (m)'], ['Iy', 'Iyy ngang (m⁴)'], ['Iz', 'Izz đứng (m⁴)'], ['Wb', 'W_b = Iyy/y_b (m³)'], ['Wt', 'W_t = Iyy/y_t (m³)'], ['J', 'J xoắn (m⁴)']]);
    var K = MK.svg(ui, 600, 380, draw);
    function rects(p) {
      var B1 = p.B1 / 100, B2 = p.B2 / 100, t1 = p.t1 / 100, t2 = p.t2 / 100, tw = p.tw / 100, H = p.H / 100;
      if (p.shape === 'rect') return [{ x0: -B1 / 2, x1: B1 / 2, y0: 0, y1: H, s: 1 }];
      if (p.shape === 'T') return [{ x0: -B1 / 2, x1: B1 / 2, y0: H - t1, y1: H, s: 1 }, { x0: -tw / 2, x1: tw / 2, y0: 0, y1: H - t1, s: 1 }];
      if (p.shape === 'I') return [{ x0: -B1 / 2, x1: B1 / 2, y0: H - t1, y1: H, s: 1 }, { x0: -B2 / 2, x1: B2 / 2, y0: 0, y1: t2, s: 1 }, { x0: -tw / 2, x1: tw / 2, y0: t2, y1: H - t1, s: 1 }];
      return [{ x0: -B1 / 2, x1: B1 / 2, y0: 0, y1: H, s: 1 }, { x0: -(B1 / 2 - tw), x1: B1 / 2 - tw, y0: t2, y1: H - t1, s: -1 }];
    }
    function calc(p) {
      var R = rects(p), A = 0, S = 0, i, r;
      var B1 = p.B1 / 100, t1 = p.t1 / 100, t2 = p.t2 / 100, tw = p.tw / 100, H = p.H / 100;
      for (i = 0; i < R.length; i++) { r = R[i]; r.A = r.s * (r.x1 - r.x0) * (r.y1 - r.y0); r.yc = (r.y0 + r.y1) / 2; A += r.A; S += r.A * r.yc; }
      var yb = S / A, Iy = 0, Iz = 0;
      for (i = 0; i < R.length; i++) { r = R[i]; var w = r.x1 - r.x0, h = r.y1 - r.y0; Iy += r.s * (w * h * h * h / 12) + r.A * Math.pow(r.yc - yb, 2); Iz += r.s * (h * w * w * w / 12); }
      var J;
      if (p.shape === 'rect') J = jRect(p.B1 / 100, H);
      else if (p.shape === 'T') J = jRect(B1, t1) + jRect(tw, H - t1);
      else if (p.shape === 'I') J = jRect(B1, t1) + jRect(p.B2 / 100, t2) + jRect(tw, H - t1 - t2);
      else { var bm = B1 - tw, hm = H - (t1 + t2) / 2, om = bm * hm; J = 4 * om * om / (bm / t1 + bm / t2 + 2 * hm / tw); }
      return { R: R, A: A, yb: yb, yt: H - yb, Iy: Iy, Iz: Iz, J: J, Wb: Iy / yb, Wt: Iy / (H - yb) };
    }
    function valid(p) {
      var H = p.H, ok = p.B1 > 0 && p.H > 0;
      if (p.shape === 'T') ok = ok && p.t1 < H && p.tw <= p.B1;
      if (p.shape === 'I') ok = ok && p.t1 + p.t2 < H && p.tw <= Math.min(p.B1, p.B2);
      if (p.shape === 'box') ok = ok && p.t1 + p.t2 < H && 2 * p.tw < p.B1;
      return ok;
    }
    function draw() {
      var C = K.C(); K.clear();
      if (!valid(st)) { K.text(300, 190, 'Kích thước không hợp lý (bụng, cánh vượt quá H hoặc B)', { 'text-anchor': 'middle', fill: C.red, 'font-size': 20 }); ['A', 'yb', 'yt', 'Iy', 'Iz', 'Wb', 'Wt', 'J'].forEach(function (k) { out(k, '—'); }); st.res = null; return; }
      var r = calc(st); st.res = r;
      out('A', MK.f(r.A, 4)); out('yb', MK.f(r.yb, 4)); out('yt', MK.f(r.yt, 4));
      out('Iy', MK.f(r.Iy, 6)); out('Iz', MK.f(r.Iz, 6)); out('Wb', MK.f(r.Wb, 5)); out('Wt', MK.f(r.Wt, 5)); out('J', MK.f(r.J, 6));
      var Wm = Math.max(st.B1, st.B2 || 0) / 100, Hm = st.H / 100;
      var sc = Math.min(330 / Wm, 270 / Hm), ox = 70 + 165, oy = 320;
      function X(x) { return ox + x * sc; } function Y(y) { return oy - y * sc; }
      r.R.forEach(function (q) {
        if (q.s > 0) K.poly([[X(q.x0), Y(q.y0)], [X(q.x1), Y(q.y0)], [X(q.x1), Y(q.y1)], [X(q.x0), Y(q.y1)]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      });
      r.R.forEach(function (q) {
        if (q.s < 0) K.poly([[X(q.x0), Y(q.y0)], [X(q.x1), Y(q.y0)], [X(q.x1), Y(q.y1)], [X(q.x0), Y(q.y1)]], { fill: C.bg, stroke: C.text, 'stroke-width': 2 });
      });
      var yc = Y(r.yb);
      K.line(ox - Wm * sc / 2 - 14, yc, ox + Wm * sc / 2 + 14, yc, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
      K.circle(ox, yc, 5, { fill: C.red });
      K.text(ox + Wm * sc / 2 + 22, yc + 6, 'trọng tâm', { fill: C.red, 'font-size': 18 });
      K.line(ox, Y(0), ox, Y(Hm), { stroke: C.muted, 'stroke-dasharray': '2 5' });
      var xd = ox - Wm * sc / 2 - 28; K.line(xd, Y(0), xd, yc, { stroke: C.blue, 'stroke-width': 2 });
      K.text(xd - 6, (Y(0) + yc) / 2 + 6, 'y_b', { fill: C.blue, 'text-anchor': 'end', 'font-size': 20 });
      K.text(ox + Wm * sc / 2 + 22, Y(0) + 4, 'H = ' + MK.f(st.H, 0) + ' cm', { fill: C.muted, 'font-size': 18 });
    }
    defaults('box'); vis(); draw();
    el.__debug = function () { return st; };
  });
})();
