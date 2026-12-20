/* ch13_extradosed.js — So sánh cầu dây văng và Extradosed: tháp cao – dầm mảnh hay tháp thấp – dầm cứng */
(function () {
  'use strict';
  var PRESET = { stay: { h: 40, I: 4.533, A: 3.4 }, extra: { h: 14, I: 12, A: 5 } };
  GeoWidget.register('ch13_extradosed', function (ui, el) {
    var st = { kind: 'stay', h: 40, I: 4.533, A: 3.4, qL: 40, res: null };
    var inputs = {};
    var g = ui.group('Mô hình nửa cầu, hai nhịp 90 m, 4 cặp dây');
    ui.select({ label: 'Kiểu mẫu', value: 'stay', options: [['stay', 'Dây văng (tháp cao, dầm mảnh)'], ['extra', 'Extradosed (tháp thấp, dầm cứng)'], ['own', 'Tự nhập']], onChange: function (v) {
      st.kind = v; if (PRESET[v]) { st.h = PRESET[v].h; st.I = PRESET[v].I; st.A = PRESET[v].A; for (var k in inputs) inputs[k].value = st[k]; } calc(); draw(); } });
    [['h', 'Cao độ neo cao nhất trên tháp h (m)', 5, 60, 1], ['I', 'Mô men quán tính dầm I (m⁴)', 1, 30, 0.1], ['A', 'Diện tích dầm A (m²)', 1, 10, 0.1], ['qL', 'Hoạt tải q phủ nửa nhịp trái (kN/m)', 0, 100, 1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; st.kind = 'own'; calc(); draw(); } }, g);
    });
    var out = ui.readout([['hl', 'Tỉ số h/L (L = 180 m)'], ['al', 'Góc dây nhỏ nhất … lớn nhất'], ['dp', 'Chiều cao dầm tương đương √(12I/A)'], ['sh', 'Phần hoạt tải do dây gánh'], ['dn', 'Biến thiên lực dây lớn nhất'], ['ds', 'Biến thiên ứng suất lớn nhất'], ['tp', 'Chuyển vị ngang đỉnh tháp'], ['ty', 'Nhận xét']]);
    var K = MK.svg(ui, 600, 300, draw);
    function calc() {
      var p = { h: st.h, Id: st.I, Ad: st.A };
      st.res = { lv: CH13.live(p, st.qL), m: CH13.stay(p) };
    }
    function draw() {
      if (!st.res) calc();
      var C = K.C(); K.clear(); var r = st.res, m = r.m, lv = r.lv;
      var sx = 500 / 180, x0 = 50, yD = 230, sc = 3.2;
      function X(x) { return x0 + (x + 90) * sx; }
      var dp = Math.sqrt(12 * st.I / st.A);
      K.line(X(0), yD + 30, X(0), yD - st.h * sc - 8, { stroke: C.concrete, 'stroke-width': 12 });
      m.cab.forEach(function (c) { var a = m.nodes[c.d], b = m.nodes[c.t]; K.line(X(a[0]), yD, X(b[0]), yD - b[1] * sc, { stroke: C.orange, 'stroke-width': 2 }); });
      K.poly([[X(-90), yD], [X(90), yD], [X(90), yD + dp * 4], [X(-90), yD + dp * 4]], { fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
      K.line(X(-90), yD - 14, X(0), yD - 14, { stroke: C.red, 'stroke-width': 3 }); K.text(X(-45), yD - 22, 'q', { fill: C.red, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(0) + 16, yD - st.h * sc, 'h = ' + MK.f(st.h, 0) + ' m', { fill: C.muted, 'font-size': 20 });
      K.text(X(90) - 4, yD + dp * 4 + 26, 'dầm cao ≈ ' + MK.f(dp, 1) + ' m', { fill: C.muted, 'font-size': 19, 'text-anchor': 'end' });
      var angs = m.cab.filter(function (c) { return c.s === -1; }).map(function (c) { return CH13.dir(m, c).alpha * 180 / Math.PI; });
      var amin = Math.min.apply(null, angs), amax = Math.max.apply(null, angs);
      var dN = lv.dN.reduce(function (a, b) { return Math.abs(b) > Math.abs(a) ? b : a; }, 0), ds = dN / m.p.Ac / 1000;
      out('hl', '1/' + MK.f(180 / st.h, 1)); out('al', MK.f(amin, 1) + '° … ' + MK.f(amax, 1) + '°'); out('dp', MK.f(dp, 2) + ' m');
      out('sh', MK.f(lv.share * 100, 1) + ' %'); out('dn', MK.f(dN, 0) + ' kN'); out('ds', MK.f(ds, 0) + ' MPa'); out('tp', MK.f(lv.top * 1000, 1) + ' mm');
      out('ty', amin >= 25 ? 'Dây văng: dây dốc' : 'Extradosed: dây thoải');
      st.num = { amin: amin, amax: amax, dp: dp, share: lv.share, dN: dN, ds: ds, top: lv.top };
    }
    calc(); draw();
    el.__debug = function () { return st; };
  });
})();
