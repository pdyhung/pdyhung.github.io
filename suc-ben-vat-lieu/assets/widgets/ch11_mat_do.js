(function () {
  'use strict';
  /* Mật độ năng lượng biến dạng: diện tích dưới đường σ – ε (đàn hồi – dẻo có tăng bền đơn giản) */
  var MAT = {
    thep: { name: 'Thép (E = 200 GPa, σ_Y = 250 MPa)', E: 200000, sY: 250, sU: 400, eH: 0.02, eU: 0.20, eR: 0.30 },
    nhom: { name: 'Hợp kim nhôm (E = 70 GPa, σ_Y = 270 MPa)', E: 70000, sY: 270, sU: 310, eH: 0.004, eU: 0.10, eR: 0.15 },
    gang: { name: 'Gang (giòn, E = 100 GPa, σ_U = 200 MPa)', E: 100000, sY: 200, sU: 200, eH: 0.002, eU: 0.002, eR: 0.002 }
  };
  function sig(m, e) {
    var eY = m.sY / m.E;
    if (e <= eY) return m.E * e;
    if (e > m.eR) return 0;
    if (e <= m.eH) return m.sY;
    if (e <= m.eU) { var t = (e - m.eH) / (m.eU - m.eH); return m.sY + (m.sU - m.sY) * Math.sin(t * Math.PI / 2); }
    var t2 = (e - m.eU) / (m.eR - m.eU); return m.sU - (m.sU - 0.85 * m.sU) * t2;
  }
  GeoWidget.register('ch11_mat_do', function (ui, el) {
    var st = { m: 'thep', e: 0.001 };
    var sel = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MAT).map(function (k) { return [k, MAT[k].name]; }), onChange: function (v) { st.m = v; st.e = Math.min(st.e, MAT[v].eR); se.set(st.e * 100); redraw(); } });
    var se = ui.slider({ label: 'Biến dạng ε', min: 0, max: 30, step: 0.01, value: st.e * 100, decimals: 2, unit: '%', onInput: function (v) { st.e = Math.min(v / 100, MAT[st.m].eR); redraw(); } });
    var cz = ui.checkbox('Phóng to vùng đàn hồi', true, function (v) { st.z = v; redraw(); }); st.z = true;
    var row = ui.row();
    ui.button(row, 'Tới điểm chảy', function () { st.e = MAT[st.m].sY / MAT[st.m].E; se.set(st.e * 100); redraw(); }, 'chip');
    ui.button(row, 'Tới lúc đứt', function () { st.e = MAT[st.m].eR; se.set(st.e * 100); redraw(); }, 'chip');
    void cz;
    var out = ui.readout([['s', 'σ tại ε đang xét'], ['u', 'Mật độ năng lượng u (diện tích)'], ['y', 'Môđun đàn hồi năng lượng u_Y'], ['t', 'Môđun dai (tới lúc đứt)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.08, 1.15, 1.1, -0.12], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 360,
      hint: 'Xanh: phần năng lượng đàn hồi tới điểm chảy; cam: phần thêm khi biến dạng dẻo', aria: 'Diện tích dưới đường ứng suất – biến dạng' });
    function area(m, e) { var n = 600, s = 0; for (var i = 0; i < n; i++) { var x = e * (i + 0.5) / n; s += sig(m, x) * e / n; } return s; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), m = MAT[st.m], eMax = st.z ? Math.max(3 * m.sY / m.E, Math.min(st.e * 1.3, m.eR)) : m.eR * 1.05, X = function (e) { return e / eMax; }, Y = function (s) { return s / 450; }, i, pts = [];
      M.line([0, 0], [1.05, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.05], { color: C.muted, width: 1 });
      M.text([1.05, -0.06], 'ε', { color: C.muted, size: 12 }); M.text([0.02, 1.05], 'σ', { color: C.muted, size: 12, ax: 'left' });
      var eY = m.sY / m.E, eu = Math.min(st.e, eY);
      M.poly([[0, 0], [X(eu), Y(sig(m, eu))], [X(eu), 0]], { fill: C.fillBlue, opacity: 0.9, color: C.blue, width: 1 });
      if (st.e > eY) { var sh = [[X(eY), 0], [X(eY), Y(m.sY)]]; for (i = 0; i <= 80; i++) { var e = eY + (Math.min(st.e, eMax) - eY) * i / 80; sh.push([X(e), Y(sig(m, e))]); } sh.push([X(Math.min(st.e, eMax)), 0]); M.poly(sh, { fill: C.orange, opacity: 0.45, color: C.orange, width: 1 }); }
      for (i = 0; i <= 300; i++) { var e2 = eMax * i / 300; if (e2 > m.eR) break; pts.push([X(e2), Y(sig(m, e2))]); }
      board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.text, strokeWidth: 2.2, fixed: true, highlight: false });
      if (st.e <= eMax) M.dot([X(st.e), Y(sig(m, st.e))], { color: C.red, size: 4 });
    }
    function redraw() {
      var m = MAT[st.m];
      out('s', GeoWidget.fmt(sig(m, st.e), 1) + ' MPa');
      out('u', GeoWidget.sig(area(m, st.e), 3) + ' MJ/m³');
      out('y', GeoWidget.sig(m.sY * m.sY / (2 * m.E), 3) + ' MJ/m³');
      out('t', GeoWidget.sig(area(m, m.eR), 3) + ' MJ/m³');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
