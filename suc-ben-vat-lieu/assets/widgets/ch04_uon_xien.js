(function () {
  'use strict';
  /* Mặt cắt chữ nhật b (theo z) × h (theo y) chịu mômen M hợp với trục z góc θ */
  GeoWidget.register('ch04_uon_xien', function (ui, el) {
    var Mm = 4e6;
    var D = { th: 30, b: 80, h: 120 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Góc mômen θ (so với trục z)', min: 0, max: 90, step: 1, value: st.th, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    var s2 = ui.slider({ label: 'Bề rộng b (theo z)', min: 40, max: 160, step: 5, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    var s3 = ui.slider({ label: 'Chiều cao h (theo y)', min: 40, max: 160, step: 5, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Mặt cắt vuông', function () { st.b = st.h; s2.set(st.b); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.th); s2.set(st.b); s3.set(st.h); redraw(); }, 'btn secondary');
    var out = ui.readout([['I', 'I_z; I_y'], ['c', 'M_z; M_y'], ['s', 'σ lớn nhất (ở hai góc đối nhau)'], ['p', 'Góc trục trung hòa φ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-130, 110, 130, -110], axis: false, grid: false, keepAspect: true, ratio: 0.8, maxH: 400,
      hint: 'Mũi tên đỏ: vectơ mômen. Đường cam: trục trung hòa. Màu: ứng suất (cam kéo, xanh nén)', aria: 'Mặt cắt chữ nhật chịu uốn xiên' });
    function calc() {
      var t = st.th * Math.PI / 180, Iz = st.b * Math.pow(st.h, 3) / 12, Iy = st.h * Math.pow(st.b, 3) / 12;
      var Mz = Mm * Math.cos(t), My = Mm * Math.sin(t);
      var smax = Mz * st.h / 2 / Iz + My * st.b / 2 / Iy;
      var phi = st.th >= 90 ? 90 : Math.atan(Iz / Iy * Math.tan(t)) * 180 / Math.PI;
      return { Iz: Iz, Iy: Iy, Mz: Mz, My: My, smax: smax, phi: phi, sig: function (y, z) { return -Mz * y / Iz + My * z / Iy; } };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), n = 14, i, j, bz = st.b / 2, hy = st.h / 2;
      /* trục z vẽ sang phải, y lên trên */
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
        var z0 = -bz + st.b * i / n, z1 = z0 + st.b / n, y0 = -hy + st.h * j / n, y1 = y0 + st.h / n;
        var v = r.sig((y0 + y1) / 2, (z0 + z1) / 2) / 60;
        M.poly([[z0, y0], [z1, y0], [z1, y1], [z0, y1]], { fill: M.heat(v), color: M.heat(v), width: 0.5 });
      }
      M.poly([[-bz, -hy], [bz, -hy], [bz, hy], [-bz, hy]], { fill: 'none', opacity: 0, color: C.text, width: 1.8 });
      M.line([-120, 0], [120, 0], { color: C.muted, width: 1, dash: 2 }); M.line([0, -100], [0, 100], { color: C.muted, width: 1, dash: 2 });
      M.text([123, -7], 'z', { color: C.muted, size: 13, ax: 'left' }); M.text([6, 103], 'y', { color: C.muted, size: 13, ax: 'left' });
      var t = st.th * Math.PI / 180, L = 70;
      board.create('arrow', [[0, 0], [L * Math.cos(t), L * Math.sin(t)]], { strokeColor: C.red, strokeWidth: 3, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false });
      board.create('arrow', [[0, 0], [(L - 12) * Math.cos(t), (L - 12) * Math.sin(t)]], { strokeColor: C.red, strokeWidth: 3, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false });
      M.text([(L + 12) * Math.cos(t), (L + 12) * Math.sin(t)], 'M', { color: C.red, size: 14 });
      var p = r.phi * Math.PI / 180, R = 125;
      M.line([-R * Math.cos(p), -R * Math.sin(p)], [R * Math.cos(p), R * Math.sin(p)], { color: C.orange, width: 2.5 });
      M.text([-R * Math.cos(p) * 0.8 - 8, -R * Math.sin(p) * 0.8 + 8], 'TTH', { color: C.orange, size: 12, ax: 'right' });
    }
    function redraw() {
      var r = calc();
      out('I', GeoWidget.fmt(r.Iz / 1e6, 2) + '; ' + GeoWidget.fmt(r.Iy / 1e6, 2) + ' ·10⁶ mm⁴');
      out('c', GeoWidget.fmt(r.Mz / 1e6, 3) + '; ' + GeoWidget.fmt(r.My / 1e6, 3) + ' kN·m');
      out('s', '±' + GeoWidget.fmt(r.smax, 1) + ' MPa');
      out('p', GeoWidget.fmt(r.phi, 1) + '° (mômen ' + st.th + '°)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
