(function () {
  'use strict';
  /* ch06_he_so_phi: hệ số giảm cường độ φ của ACI 318-19 (Bảng 21.2.2) theo biến dạng kéo εt của lớp thép chịu kéo ngoài cùng.
     εty = fy/Es; εt ≤ εty → kiểm soát nén (φ = 0,65 đai thường, 0,75 đai xoắn); εt ≥ εty + 0,003 → kiểm soát kéo (φ = 0,90); giữa: nội suy.
     Cấu hình: {"tie":"tied"|"spiral", "fy":420, "et":3.5 (‰)} */
  GeoWidget.register('ch06_he_so_phi', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { tie: cfg.tie || 'tied', fy: cfg.fy || 420, et: cfg.et != null ? cfg.et : 3.5 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.tie = ui.select({ label: 'Cốt đai', value: st.tie, options: [['tied', 'Đai thường (tied)'], ['spiral', 'Đai xoắn (spiral)']], onChange: function (v) { st.tie = v; redraw(); } });
    W.fy = ui.select({ label: 'Cốt thép dọc', value: String(st.fy), options: [['280', 'Grade 280 (fy = 280 MPa)'], ['420', 'Grade 420 (fy = 420 MPa)'], ['520', 'Grade 520 (fy = 520 MPa)']], onChange: function (v) { st.fy = +v; redraw(); } });
    W.et = ui.slider({ label: 'Biến dạng kéo εt của lớp thép ngoài cùng', min: -1, max: 10, step: 0.05, value: st.et, decimals: 2, unit: '‰', onInput: function (v) { st.et = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0)); W.tie.value = st.tie; W.fy.value = String(st.fy); W.et.set(st.et); redraw();
    }, 'btn secondary');
    var out = ui.readout([['ety', 'εty = fy/Es ; giới hạn kiểm soát kéo εty + 3‰'], ['cd', 'Tỉ số c/dt tương ứng = 0,003/(0,003 + εt)'], ['lim', 'c/dt tại hai giới hạn'], ['phi', 'Vùng làm việc ; φ']]);
    var g = {};
    function mat() { return L.aciMat(28, st.fy, { tie: st.tie }); }
    function solve() {
      var m = mat();
      g.ety = st.fy / 200000; g.phi = L.aciPhi(st.et / 1000, m);
      g.pc = st.tie === 'spiral' ? 0.75 : 0.65;
      g.zone = st.et / 1000 <= g.ety ? 'kiểm soát nén' : st.et / 1000 >= g.ety + 0.003 ? 'kiểm soát kéo' : 'vùng chuyển tiếp';
    }
    // toạ độ vẽ: x = εt (‰), y = φ
    var B = GeoWidget.board2d(ui, { bbox: [-1.9, 1.02, 10.6, 0.47], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 460,
      hint: 'Trục ngang: εt (‰), dương là kéo · Trục đứng: φ · Nét đậm: loại đai đang chọn, nét mờ: loại đai còn lại', aria: 'Đồ thị hệ số giảm cường độ phi theo biến dạng kéo của thép' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), x, y;
      var X0 = -1, X1 = 10, Y0 = 0.5, Y1 = 1.0;
      for (x = 0; x <= 10; x += 1) { Mh.line([x, Y0], [x, Y1], { color: C.border, width: 1 }); Mh.text([x, Y0 - 0.008], F(x, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (y = 0.5; y <= 1.0001; y += 0.05) { Mh.line([X0, y], [X1, y], { color: C.border, width: 1 }); Mh.text([X0 - 0.08, y], F(y, 2), { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([0, Y0], [0, Y1], { color: C.muted, width: 1.5 });
      Mh.text([X1, Y0 + 0.012], 'εt (‰)', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([X0 + 0.1, Y1 - 0.006], 'φ', { size: 14, color: C.muted, ax: 'left', ay: 'top' });
      var e1 = g.ety * 1000, e2 = e1 + 3;
      // vùng
      board.create('polygon', [[X0, Y0], [e1, Y0], [e1, Y1], [X0, Y1]], { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 0.6, withLines: false, vertices: { visible: false } });
      board.create('polygon', [[e2, Y0], [X1, Y0], [X1, Y1], [e2, Y1]], { fixed: true, highlight: false, fillColor: C.fillGreen, fillOpacity: 0.7, withLines: false, vertices: { visible: false } });
      Mh.line([e1, Y0], [e1, Y1], { color: C.blue, width: 1.5, dash: 2 });
      Mh.line([e2, Y0], [e2, Y1], { color: C.green, width: 1.5, dash: 2 });
      Mh.text([(X0 + e1) / 2, 0.535], 'kiểm soát nén', { size: 12, color: C.blue });
      Mh.text([(e1 + e2) / 2, 0.535], 'chuyển tiếp', { size: 12, color: C.muted });
      Mh.text([(e2 + X1) / 2, 0.535], 'kiểm soát kéo', { size: 12, color: C.green });
      Mh.text([e1, 0.975], 'εty = ' + F(e1, 2) + '‰ ', { size: 11, color: C.blue, ax: 'right' });
      Mh.text([e2, 0.955], ' εty + 3‰ = ' + F(e2, 2) + '‰', { size: 11, color: C.green, ax: 'left' });
      // đường φ của loại đai còn lại (mờ) và loại đang chọn (đậm)
      var other = g.pc === 0.65 ? 0.75 : 0.65;
      var line = function (pc, col, w, dash) {
        board.create('curve', [[X0, e1, e2, X1], [pc, pc, 0.9, 0.9]], { strokeColor: col, strokeWidth: w, dash: dash || 0, fixed: true, highlight: false });
      };
      line(other, C.muted, 1.5, 2);
      line(g.pc, C.orange, 3.5);
      Mh.text([X0 + 0.15, other + 0.012], (other === 0.65 ? 'đai thường 0,65' : 'đai xoắn 0,75'), { size: 11, color: C.muted, ax: 'left', ay: 'bottom' });
      Mh.text([X0 + 0.15, g.pc + 0.012], (g.pc === 0.65 ? 'đai thường 0,65' : 'đai xoắn 0,75'), { size: 12, color: C.orange, ax: 'left', ay: 'bottom' });
      Mh.text([X1 - 0.1, 0.912], '0,90', { size: 12, color: C.orange, ax: 'right', ay: 'bottom' });
      // điểm hiện tại
      var xe = Math.max(X0, Math.min(X1, st.et));
      Mh.line([xe, Y0], [xe, g.phi], { color: C.purple, width: 1.2, dash: 1 });
      Mh.dot([xe, g.phi], { color: C.purple, size: 6 });
      Mh.text([xe - 0.15, g.phi + 0.012], 'φ = ' + F(g.phi, 3), { size: 13, color: C.purple, ax: 'right', ay: 'bottom' });
    }
    function redraw() {
      solve();
      var e1 = g.ety, e2 = g.ety + 0.003, et = st.et / 1000;
      out('ety', F(e1 * 1000, 2) + '‰ ; ' + F(e2 * 1000, 2) + '‰');
      out('cd', et > -0.003 + 1e-9 ? F(0.003 / (0.003 + et), 3) + (et < 0 ? ' (> 1: c vượt quá dt, toàn bộ thép chịu nén)' : '') : '—');
      out('lim', 'cân bằng ' + F(0.003 / (0.003 + e1), 3) + ' ; kiểm soát kéo ' + F(0.003 / (0.003 + e2), 3));
      out('phi', g.zone + ' ; φ = ' + F(g.phi, 3));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { phi: g.phi, ety: g.ety, zone: g.zone }; };
    redraw();
  });
})();
