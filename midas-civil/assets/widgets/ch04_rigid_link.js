/* ch04_rigid_link.js — Dầm chủ + bản mặt cầu nối bằng Rigid Link (cách nhau e): độ cứng chống uốn tương đương và độ võng */
(function () {
  'use strict';
  GeoWidget.register('ch04_rigid_link', function (ui, el) {
    var st = { b: 0.4, h: 0.9, B: 2.0, t: 0.2, e: 0.55, n: 1, L: 12, q: 20, link: true };
    var E1 = 3e7, res = null;
    var g = ui.group('Dầm chủ (phần tử 1)');
    ui.number({ label: 'Bề rộng sườn b (m)', value: st.b, min: 0.1, max: 2, step: 0.05, onChange: function (v) { st.b = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao h (m)', value: st.h, min: 0.2, max: 3, step: 0.05, onChange: function (v) { st.h = v; draw(); } }, g);
    var g2 = ui.group('Bản mặt cầu (phần tử 2)');
    ui.number({ label: 'Bề rộng tham gia B (m)', value: st.B, min: 0.3, max: 6, step: 0.1, onChange: function (v) { st.B = v; draw(); } }, g2);
    ui.number({ label: 'Bề dày t (m)', value: st.t, min: 0.05, max: 0.6, step: 0.01, onChange: function (v) { st.t = v; draw(); } }, g2);
    ui.number({ label: 'Tỉ số E bản / E dầm (n)', value: st.n, min: 0.2, max: 2, step: 0.05, onChange: function (v) { st.n = v; draw(); } }, g2);
    var g3 = ui.group('Liên kết và tải');
    ui.number({ label: 'Khoảng cách tim e (m)', value: st.e, min: 0, max: 3, step: 0.05, onChange: function (v) { st.e = v; draw(); } }, g3);
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 2, max: 60, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g3);
    ui.number({ label: 'Tải rải đều q (kN/m)', value: st.q, min: 0, max: 300, step: 1, onChange: function (v) { st.q = v; draw(); } }, g3);
    ui.checkbox('Có Rigid Link (làm việc chung)', st.link, function (v) { st.link = v; draw(); }, g3);
    var out = ui.readout([['I1', 'I dầm chủ'], ['I2', 'I bản (riêng)'], ['sum', 'EI không liên kết'], ['eq', 'EI có Rigid Link'], ['ratio', 'Tỉ số EI có / không'], ['f', 'Độ võng giữa nhịp (đang chọn)'], ['f0', 'Độ võng nếu không nối']]);
    var K = MK.svg(ui, 600, 400, draw);

    function calc() {
      var A1 = st.b * st.h, I1 = st.b * Math.pow(st.h, 3) / 12, A2 = st.B * st.t, I2 = st.B * Math.pow(st.t, 3) / 12, n = st.n;
      var EI1 = E1 * I1, EI2 = n * E1 * I2, EA1 = E1 * A1, EA2 = n * E1 * A2;
      var sum = EI1 + EI2, eq = sum + EA1 * EA2 / (EA1 + EA2) * st.e * st.e;
      var fac = 5 * st.q * Math.pow(st.L, 4) / 384;
      return { A1: A1, A2: A2, I1: I1, I2: I2, sum: sum, eq: eq, f: fac / (st.link ? eq : sum), f0: fac / sum };
    }
    function draw() {
      var C = K.C(); K.clear(); var r = res = calc();
      /* trên: nhìn dọc dầm */
      var x0 = 50, w = 500, yS = 60, yG = 60 + 70;
      K.text(x0, 24, 'Nhìn dọc dầm', { fill: C.muted, 'font-size': 18 });
      K.line(x0, yS, x0 + w, yS, { stroke: C.green, 'stroke-width': 6 }); K.text(x0 + w, yS - 10, 'bản', { 'text-anchor': 'end', fill: C.green, 'font-size': 18 });
      K.line(x0, yG, x0 + w, yG, { stroke: C.blue, 'stroke-width': 6 }); K.text(x0 + w, yG + 24, 'dầm chủ', { 'text-anchor': 'end', fill: C.blue, 'font-size': 18 });
      for (var i = 0; i <= 8; i++) { var x = x0 + w * i / 8; K.line(x, yS, x, yG, { stroke: st.link ? C.orange : C.muted, 'stroke-width': st.link ? 4 : 1.5, 'stroke-dasharray': st.link ? undefined : '3 4' }); K.circle(x, yS, 4, { fill: C.text }); K.circle(x, yG, 4, { fill: C.text }); }
      K.text(x0 + 6, (yS + yG) / 2 + 6, 'e = ' + MK.f(st.e, 2) + ' m', { fill: C.orange, 'font-size': 18 });
      /* dưới: mặt cắt ngang, vẽ theo tỉ lệ */
      var sc = Math.min(70 / Math.max(st.h + st.t, 0.5) * 2.2, 150 / Math.max(st.B, 0.5)); sc = Math.min(sc, 75);
      var cx = 300, top = 230, tpx = Math.max(st.t * sc, 4), hpx = Math.max(st.h * sc, 6), bpx = Math.max(st.b * sc, 6), Bpx = Math.max(st.B * sc, 10);
      var gap = Math.max(st.e * sc - (tpx + hpx) / 2, 0);
      K.text(x0, 214, 'Mặt cắt ngang (tỉ lệ gần đúng)', { fill: C.muted, 'font-size': 18 });
      K.el('rect', { x: cx - Bpx / 2, y: top, width: Bpx, height: tpx, fill: C.fillGreen, stroke: C.green, 'stroke-width': 2 });
      K.el('rect', { x: cx - bpx / 2, y: top + tpx + gap, width: bpx, height: hpx, fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      var yc1 = top + tpx / 2, yc2 = top + tpx + gap + hpx / 2;
      K.line(cx + Bpx / 2 + 14, yc1, cx + Bpx / 2 + 14, yc2, { stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': st.link ? undefined : '3 4' });
      K.text(cx + Bpx / 2 + 22, (yc1 + yc2) / 2 + 6, 'e', { fill: C.orange, 'font-size': 20 });
      K.circle(cx, yc1, 4, { fill: C.text }); K.circle(cx, yc2, 4, { fill: C.text });
      K.text(x0, 390, 'EI có link / không link = ' + MK.f(r.eq / r.sum, 2) + ' lần', { fill: C.text, 'font-size': 20 });
      out('I1', MK.f(r.I1, 5) + ' m⁴'); out('I2', MK.f(r.I2, 5) + ' m⁴');
      out('sum', MK.f(r.sum / 1000, 3) + ' MN·m²'); out('eq', MK.f(r.eq / 1000, 3) + ' MN·m²');
      out('ratio', MK.f(r.eq / r.sum, 2) + ' lần');
      out('f', MK.f(r.f * 1000, 2) + ' mm'); out('f0', MK.f(r.f0 * 1000, 2) + ' mm');
    }
    draw();
    el.__debug = function () { return { st: st, r: res }; };
  });
})();
