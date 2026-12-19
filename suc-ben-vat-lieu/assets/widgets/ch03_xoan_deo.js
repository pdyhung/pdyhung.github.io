(function () {
  'use strict';
  /* Trục đặc đàn hồi – dẻo: phân bố τ(ρ) theo φ/φY, đường T/T_Y, ứng suất dư sau dỡ tải */
  GeoWidget.register('ch03_xoan_deo', function (ui, el) {
    var c = 20, tY = 150, J = Math.PI * Math.pow(c, 4) / 2, TY = Math.PI / 2 * Math.pow(c, 3) * tY;
    var D = { k: 2, un: false };
    var st = Object.assign({}, D);
    var sk = ui.slider({ label: 'Góc xoắn φ / φ_Y', min: 0, max: 6, step: 0.05, value: st.k, decimals: 2, onInput: function (v) { st.k = v; redraw(); } });
    var cu = ui.checkbox('Dỡ tải (xem ứng suất dư)', st.un, function (v) { st.un = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sk.set(st.k); cu.checked = false; redraw(); }, 'btn secondary');
    var out = ui.readout([['ry', 'Bán kính lõi đàn hồi ρ_Y'], ['t', 'Mômen T'], ['r', 'T / T_Y'], ['res', 'Ứng suất dư ở mặt ngoài']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.15, 1.25, 2.45, -1.15], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 400,
      hint: 'Trái: τ theo ρ (tỉ lệ τ_Y, c). Phải: T/T_Y theo φ/φ_Y', aria: 'Phân bố ứng suất xoắn dẻo và đường mômen – góc xoắn' });
    function Tk(k) { if (k <= 1) return k; return 4 / 3 * (1 - 1 / (4 * k * k * k)); }        // T/T_Y
    function tau(x, k) { var e = Math.min(1, k * x); return e; }                               // τ/τ_Y tại ρ/c = x
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), k = st.k, T = Tk(k);
      /* trái: x ∈ [0, 1] ↦ [0, 1]; y = τ/τY ↦ [-1, 1] */
      M.line([0, 0], [1.05, 0], { color: C.muted, width: 1 }); M.line([0, -1.05], [0, 1.1], { color: C.muted, width: 1 });
      M.line([0, 1], [1, 1], { color: C.muted, width: 1, dash: 2 }); M.text([0.5, 1.08], 'τ_Y', { color: C.muted, size: 12 });
      M.text([1.05, -0.08], 'ρ/c', { color: C.muted, size: 12 });
      var pts = [], i, xy = k > 0 ? Math.min(1, 1 / k) : 1;
      for (i = 0; i <= 50; i++) { var x = i / 50; pts.push([x, tau(x, k)]); }
      M.poly([[0, 0]].concat(pts).concat([[1, 0]]), { fill: C.fillBlue, color: C.blue, width: 2 });
      if (k > 1) { M.line([xy, 0], [xy, 1], { color: C.orange, width: 1.5, dash: 2 }); M.text([xy / 2, 0.15], 'đàn hồi', { color: C.blue, size: 11 }); M.text([(1 + xy) / 2, 0.15], 'dẻo', { color: C.orange, size: 11 }); }
      if (st.un) {
        var tp = T * TY * c / J / tY;              // τ'/τY ở mặt ngoài khi dỡ tải
        var rp = []; for (i = 0; i <= 50; i++) { var x2 = i / 50; rp.push([x2, tau(x2, k) - tp * x2]); }
        board.create('curve', [rp.map(function (p) { return p[0]; }), rp.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false });
        M.text([0.75, -0.55], 'ứng suất dư', { color: C.red, size: 12 });
      }
      /* phải: φ/φY ∈ [0, 6] ↦ [1.25, 2.4]; T/TY ∈ [0, 1.4] ↦ [-1, 0.6] */
      var X = function (v) { return 1.3 + v / 6 * 1.1; }, Y = function (v) { return -1 + v / 1.4 * 1.6; };
      M.line([X(0), Y(0)], [X(6), Y(0)], { color: C.muted, width: 1 }); M.line([X(0), Y(0)], [X(0), Y(1.45)], { color: C.muted, width: 1 });
      M.line([X(0), Y(4 / 3)], [X(6), Y(4 / 3)], { color: C.muted, width: 1, dash: 2 }); M.text([X(6), Y(4 / 3) + 0.08], 'T_P = 4/3 T_Y', { color: C.muted, size: 11, ax: 'right' });
      M.line([X(0), Y(1)], [X(6), Y(1)], { color: C.border, width: 1, dash: 2 }); M.text([X(0) - 0.05, Y(1)], '1', { color: C.muted, size: 11, ax: 'right' });
      board.create('curve', [function (v) { return X(v); }, function (v) { return Y(Tk(v)); }, 0, 6], { strokeColor: C.green, strokeWidth: 2.5, fixed: true, highlight: false });
      M.dot([X(k), Y(T)], { color: C.orange, size: 4 });
      if (st.un) { var kr = k - T; M.line([X(k), Y(T)], [X(Math.max(0, kr)), Y(0)], { color: C.red, width: 1.5, dash: 2 }); }
      M.text([X(3), Y(0) - 0.12], 'φ/φ_Y', { color: C.muted, size: 12 });
    }
    function redraw() {
      var k = st.k, T = Tk(k), tp = T * TY * c / J;
      out('ry', k <= 1 ? 'cả mặt cắt còn đàn hồi' : GeoWidget.fmt(c / k, 2) + ' mm');
      out('t', GeoWidget.fmt(T * TY / 1e6, 3) + ' kN·m');
      out('r', GeoWidget.fmt(T, 3));
      out('res', st.un ? GeoWidget.fmt(Math.min(1, k) * tY - tp, 1) + ' MPa' : '(bật "Dỡ tải")');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, T: Tk(st.k) }; };
  });
})();
