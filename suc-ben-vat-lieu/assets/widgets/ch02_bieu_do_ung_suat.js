(function () {
  'use strict';
  /* Đường cong ứng suất – biến dạng điển hình (để học): ε không thứ nguyên → σ (MPa) */
  var MAT = {
    thep: { name: 'Thép cacbon thấp', eB: 0.30, ymax: 450,
      f: function (e) {
        if (e <= 0.00125) return 200000 * e;
        if (e <= 0.02) return 250;
        if (e <= 0.20) { var u = (0.20 - e) / 0.18; return 250 + 150 * (1 - u * u); }
        var w = (e - 0.20) / 0.10; return 400 - 80 * w * w;
      },
      zone: function (e) { return e <= 0.00125 ? 'Đàn hồi tuyến tính' : e <= 0.02 ? 'Thềm chảy (σ ≈ σ_Y = 250 MPa)' : e < 0.20 ? 'Củng cố' : e <= 0.30 ? 'Thắt, sắp đứt' : 'Đã đứt'; },
      marks: [[0.00125, 'σ_Y'], [0.20, 'σ_U']] },
    nhom: { name: 'Hợp kim nhôm', eB: 0.17, ymax: 360,
      f: function (e) {
        if (e <= 0.12) return 275 * Math.tanh(70000 * e / 275) + 300 * e;
        return 275 * Math.tanh(70000 * 0.12 / 275) + 36 - (e - 0.12) / 0.05 * 25;
      },
      zone: function (e) { return e <= 0.0035 ? 'Gần như đàn hồi tuyến tính' : e <= 0.12 ? 'Dẻo, củng cố dần (không có thềm chảy)' : e <= 0.17 ? 'Thắt, sắp đứt' : 'Đã đứt'; },
      marks: [[0.12, 'σ_U']] },
    gang: { name: 'Gang xám (giòn)', eB: 0.006, ymax: 200,
      f: function (e) { return 170 * (1 - Math.exp(-e * 100000 / 170)); },
      zone: function (e) { return e <= 0.006 ? 'Không có vùng chảy, đường cong thoải dần' : 'Đã đứt (đứt giòn)'; },
      marks: [] }
  };
  GeoWidget.register('ch02_bieu_do_ung_suat', function (ui, el) {
    var D = { m: 'thep', e: 10, zoom: false };   // e tính bằng ‰
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Vật liệu', value: st.m, options: [['thep', MAT.thep.name], ['nhom', MAT.nhom.name], ['gang', MAT.gang.name]], onChange: function (v) { st.m = v; redraw(); } });
    var sE = ui.slider({ label: 'Biến dạng ε', min: 0, max: 310, step: 0.05, value: st.e, decimals: 2, unit: '‰', onInput: function (v) { st.e = v; redraw(); } });
    var cz = ui.checkbox('Phóng to vùng đàn hồi (ε ≤ 10‰)', st.zoom, function (v) { st.zoom = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.m; sE.set(st.e); cz.checked = st.zoom; redraw(); }, 'btn secondary');
    var out = ui.readout([['e', 'Biến dạng ε'], ['s', 'Ứng suất σ'], ['z', 'Vùng làm việc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.02, 470, 0.32, -50], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 420,
      hint: 'Trục ngang: biến dạng ε; trục đứng: ứng suất σ (MPa)', aria: 'Biểu đồ ứng suất biến dạng' });
    function view() {
      var m = MAT[st.m], xm = st.zoom ? 0.010 : m.eB * 1.08;
      if (st.m === 'gang') xm = Math.min(xm, 0.0068);
      return { m: m, xm: xm, ym: m.ymax };
    }
    function draw(board, C) {
      var v = view(), m = v.m, xm = v.xm, ym = v.ym, e = st.e / 1000;
      board.setBoundingBox([-xm * 0.1, ym * 1.08, xm * 1.04, -ym * 0.13], false);
      var M = GeoWidget.mech(board, C);
      M.line([0, 0], [xm, 0], { color: C.muted, width: 1.2 }); M.line([0, 0], [0, ym * 1.02], { color: C.muted, width: 1.2 });
      var stepx = xm / 5, sy = ym >= 400 ? 100 : 50, i;
      for (i = 1; i <= 5; i++) { var x = stepx * i; M.line([x, 0], [x, ym], { color: C.border, width: 0.6 }); M.text([x, -ym * 0.05], GeoWidget.fmt(x * 1000, xm < 0.02 ? 1 : 0) + '‰', { color: C.muted, size: 11 }); }
      for (var y = sy; y <= ym; y += sy) { M.line([0, y], [xm, y], { color: C.border, width: 0.6 }); M.text([-xm * 0.05, y], String(y), { color: C.muted, size: 11 }); }
      var eEnd = Math.min(m.eB, xm);
      board.create('curve', [function (t) { return t; }, function (t) { return m.f(t); }, 0, eEnd], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false, numberPointsHigh: 600, numberPointsLow: 300 });
      if (m.eB <= xm) { M.dot([m.eB, m.f(m.eB)], { color: C.red, size: 4 }); M.text([m.eB, m.f(m.eB) + ym * 0.06], 'đứt', { color: C.red, size: 12 }); }
      m.marks.forEach(function (k) { if (k[0] <= xm) M.text([k[0], m.f(k[0]) + ym * 0.06], k[1], { color: C.purple, size: 13 }); });
      if (e <= xm) {
        var ee = Math.min(e, m.eB), s = m.f(ee);
        M.line([ee, 0], [ee, s], { color: C.orange, width: 1, dash: 2 }); M.line([0, s], [ee, s], { color: C.orange, width: 1, dash: 2 });
        M.dot([ee, s], { color: C.orange, size: 5 });
      }
      M.text([xm * 0.98, ym * 1.0], m.name, { ax: 'right', size: 14 });
    }
    function redraw() {
      var m = MAT[st.m], e = st.e / 1000, s = e <= m.eB ? m.f(e) : 0;
      out('e', GeoWidget.fmt(st.e, 2) + ' ‰ = ' + GeoWidget.fmt(e * 100, 3) + ' %');
      out('s', e <= m.eB ? GeoWidget.fmt(s, 1) + ' MPa' : '— (mẫu đã đứt)');
      out('z', m.zone(e) + (st.zoom || e <= view().xm ? '' : ' (ngoài khung nhìn)'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, s: MAT[st.m].f(st.e / 1000) }; };
  });
})();
