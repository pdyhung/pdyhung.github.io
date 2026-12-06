/* ch03_kirchhoff_nut.js — Mạch hai vòng ba nhánh: giải I₁, I₂, I₃ từ định luật nút và định luật vòng. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_kirchhoff_nut', function (ui, el) {
    var D0 = { e1: 12, e2: 4, R1: 2, R2: 2, R3: 3 };
    var st = { e1: D0.e1, e2: D0.e2, R1: D0.R1, R2: D0.R2, R3: D0.R3 };
    function sol() {
      var i3 = (st.e1 / st.R1 + st.e2 / st.R2) / (1 + st.R3 / st.R1 + st.R3 / st.R2);
      return { I3: i3, I1: (st.e1 - i3 * st.R3) / st.R1, I2: (st.e2 - i3 * st.R3) / st.R2 };
    }
    var s1 = ui.slider({ label: 'ε₁', min: 0, max: 24, step: 0.5, value: st.e1, decimals: 1, unit: 'V', onInput: function (v) { st.e1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'ε₂', min: 0, max: 24, step: 0.5, value: st.e2, decimals: 1, unit: 'V', onInput: function (v) { st.e2 = v; refresh(); } });
    var s3 = ui.slider({ label: 'R₁', min: 0.5, max: 10, step: 0.5, value: st.R1, decimals: 1, unit: 'Ω', onInput: function (v) { st.R1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'R₂', min: 0.5, max: 10, step: 0.5, value: st.R2, decimals: 1, unit: 'Ω', onInput: function (v) { st.R2 = v; refresh(); } });
    var s5 = ui.slider({ label: 'R₃', min: 0.5, max: 10, step: 0.5, value: st.R3, decimals: 1, unit: 'Ω', onInput: function (v) { st.R3 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e1 = D0.e1; st.e2 = D0.e2; st.R1 = D0.R1; st.R2 = D0.R2; st.R3 = D0.R3; s1.set(D0.e1); s2.set(D0.e2); s3.set(D0.R1); s4.set(D0.R2); s5.set(D0.R3); refresh(); }, 'btn secondary');
    var out = ui.readout([['I1', 'I₁ (nhánh ε₁, chiều lên)'], ['I2', 'I₂ (nhánh ε₂, chiều lên)'], ['I3', 'I₃ (nhánh R₃, chiều xuống)'], ['nut', 'Định luật nút: I₁ + I₂ − I₃'], ['v1', 'Vòng 1: ε₁ − I₁R₁ − I₃R₃'], ['v2', 'Vòng 2: ε₂ − I₂R₂ − I₃R₃']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5, 7, -5], axis: false, grid: false, aria: 'Mạch hai vòng với ba nhánh', hint: 'Mũi tên là chiều giả định; dòng âm nghĩa là chiều thực ngược lại (mũi tên đỏ)' });
    function fit(cx, cy, w, h) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    function refresh() {
      var s = sol();
      out('I1', f(s.I1) + ' A'); out('I2', f(s.I2) + ' A'); out('I3', f(s.I3) + ' A');
      out('nut', f(s.I1 + s.I2 - s.I3) + ' A'); out('v1', f(st.e1 - s.I1 * st.R1 - s.I3 * st.R3) + ' V'); out('v2', f(st.e2 - s.I2 * st.R2 - s.I3 * st.R3) + ' V');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      function wire(a, b, c, d) { board.create('segment', [[a, b], [c, d]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false }); }
      function res(x, y, t) {
        board.create('polygon', [[x - 0.4, y - 0.8], [x + 0.4, y - 0.8], [x + 0.4, y + 0.8], [x - 0.4, y + 0.8]], { vertices: { visible: false }, borders: { strokeColor: C.orange, strokeWidth: 2 }, fillColor: C.orange, fillOpacity: 0.35, fixed: true, highlight: false });
        board.create('text', [x + 0.55, y - 0.1, t], { color: C.text, fontSize: 13, fixed: true });
      }
      function bat(x, y, t) {
        board.create('segment', [[x - 0.6, y + 0.25], [x + 0.6, y + 0.25]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
        board.create('segment', [[x - 0.3, y - 0.25], [x + 0.3, y - 0.25]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
        board.create('text', [x + 0.75, y - 0.1, t], { color: C.text, fontSize: 13, fixed: true });
      }
      function cur(x, y, up, key, name) {
        var d = up ? 1 : -1;
        board.create('arrow', [[x, y - 0.5 * d], [x, y + 0.5 * d]], { strokeColor: function () { return sol()[key] < 0 ? C.red : C.green; }, strokeWidth: 4, fixed: true, highlight: false });
        board.create('text', [x - 2.6, y - 0.1, function () { return name + ' = ' + f(sol()[key]) + ' A'; }], { color: function () { return sol()[key] < 0 ? C.red : C.green; }, fontSize: 13, fixed: true });
      }
      wire(-4, 3, 4, 3); wire(-4, -3, 4, -3);
      wire(-4, 3, -4, 2.3); wire(-4, 0.7, -4, -0.95); wire(-4, -1.45, -4, -3);
      wire(0, 3, 0, 0.8); wire(0, -0.8, 0, -3);
      wire(4, 3, 4, 2.3); wire(4, 0.7, 4, -0.95); wire(4, -1.45, 4, -3);
      res(-4, 1.5, 'R₁'); res(0, 0, 'R₃'); res(4, 1.5, 'R₂');
      bat(-4, -1.2, 'ε₁'); bat(4, -1.2, 'ε₂');
      cur(-4, 0, true, 'I1', 'I₁'); cur(0, 2.2, false, 'I3', 'I₃'); cur(4, 0, true, 'I2', 'I₂');
      board.create('point', [0, 3], { name: 'A', size: 4, color: C.purple, fixed: true, label: { offset: [6, 8] } });
      board.create('point', [0, -3], { name: 'B', size: 4, color: C.purple, fixed: true, label: { offset: [6, -14] } });
      fit(0, 0, 14, 10); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(function () { fit(0, 0, 14, 10); }).observe(ui.stage); }
    refresh();
    el.__debug = function () { var s = sol(); return { e1: st.e1, e2: st.e2, R1: st.R1, R2: st.R2, R3: st.R3, I1: s.I1, I2: s.I2, I3: s.I3 }; };
  });
})();
