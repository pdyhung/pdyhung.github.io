/* ch04_nam_cham.js — Nam châm thanh và la bàn. Mô hình hai cực từ: B = Q/r² (mT, r tính bằng cm) hướng ra khỏi cực bắc, vào cực nam. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var L = 3, BE = 0.05;   // cực ở x = ±3 cm; từ trường Trái Đất 0,05 mT hướng bắc (+y)
  GeoWidget.register('ch04_nam_cham', function (ui, el) {
    var D0 = { Q: 20, px: 4, py: 3 };
    var st = { Q: D0.Q, px: D0.px, py: D0.py, earth: false, lines: true };
    function field(x, y, withEarth) {
      var bx = 0, by = 0;
      [[L, 1], [-L, -1]].forEach(function (p) {
        var dx = x - p[0], dy = y, r2 = Math.max(dx * dx + dy * dy, 1e-4), r = Math.sqrt(r2), m = p[1] * st.Q / (r2 * r);
        bx += m * dx; by += m * dy;
      });
      if (withEarth && st.earth) by += BE;
      return [bx, by];
    }
    function ang() { var b = field(st.px, st.py, true); return Math.atan2(b[1], b[0]); }
    var s1 = ui.slider({ label: 'Độ mạnh nam châm Q', min: 5, max: 60, step: 1, value: st.Q, decimals: 0, unit: 'mT·cm²', onInput: function (v) { st.Q = v; refresh(); } });
    var g = ui.group('Vị trí la bàn (cm)');
    var nx = ui.number({ label: 'x', value: st.px, min: -12, max: 12, step: 0.5, onChange: function (v) { st.px = v; P.moveTo([st.px, st.py]); refresh(); } }, g);
    var ny = ui.number({ label: 'y', value: st.py, min: -9, max: 9, step: 0.5, onChange: function (v) { st.py = v; P.moveTo([st.px, st.py]); refresh(); } }, g);
    ui.checkbox('Thêm từ trường Trái Đất (0,05 mT hướng bắc, +y)', false, function (c) { st.earth = c; refresh(); });
    ui.checkbox('Hiện đường sức từ của nam châm', true, function (c) { st.lines = c; if (B) B.build(draw); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.Q = D0.Q; st.px = D0.px; st.py = D0.py; s1.set(D0.Q); nx.value = st.px; ny.value = st.py; P.moveTo([st.px, st.py]); refresh(); }, 'btn secondary');
    var out = ui.readout([['pos', 'Vị trí la bàn (x; y)'], ['bx', 'Thành phần Bx'], ['by', 'Thành phần By'], ['B', 'Độ lớn B'], ['a', 'Hướng kim (so với +x)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-13, 10, 13, -10], axis: false, grid: false, aria: 'Nam châm thanh, đường sức từ và kim la bàn', hint: 'Kéo la bàn quanh nam châm' });
    var P = null;
    function lines() {
      var res = [];
      for (var k = 0; k < 16; k++) {
        var a = (k + 0.5) * Math.PI / 8, x = L + 0.35 * Math.cos(a), y = 0.35 * Math.sin(a), xs = [x], ys = [y];
        for (var i = 0; i < 1500; i++) {
          var bb = fieldUnit(x, y), mx = x + 0.08 * bb[0], my = y + 0.08 * bb[1], b2 = fieldUnit(mx, my);
          x += 0.16 * b2[0]; y += 0.16 * b2[1]; xs.push(x); ys.push(y);
          if (Math.hypot(x + L, y) < 0.35 || Math.abs(x) > 30 || Math.abs(y) > 30) break;
        }
        res.push([xs, ys]);
      }
      return res;
    }
    function fieldUnit(x, y) { var sv = st.earth; st.earth = false; var b = field(x, y, false); st.earth = sv; var n = Math.hypot(b[0], b[1]) || 1; return [b[0] / n, b[1] / n]; }
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function refresh() {
      var b = field(st.px, st.py, true), m = Math.hypot(b[0], b[1]);
      out('pos', '(' + f(st.px, 1) + '; ' + f(st.py, 1) + ') cm');
      out('bx', f(b[0], 3) + ' mT'); out('by', f(b[1], 3) + ' mT'); out('B', f(m, 3) + ' mT');
      out('a', f(ang() * 180 / Math.PI, 1) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (st.lines) lines().forEach(function (ln) {
        board.create('curve', [ln[0], ln[1]], { strokeColor: C.purple, strokeWidth: 1.5, highlight: false });
        var m = Math.min(22, ln[0].length - 2);
        if (m > 2) board.create('arrow', [[ln[0][m], ln[1][m]], [ln[0][m + 1], ln[1][m + 1]]], { strokeColor: C.purple, strokeWidth: 2, highlight: false, fixed: true });
      });
      board.create('polygon', [[-L - 0.9, -0.8], [0, -0.8], [0, 0.8], [-L - 0.9, 0.8]], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[0, -0.8], [L + 0.9, -0.8], [L + 0.9, 0.8], [0, 0.8]], { fillColor: C.fillOrange, borders: { strokeColor: C.red, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [-L - 0.15, -0.35, 'S'], { color: C.blue, fontSize: 15, fixed: true });
      board.create('text', [L - 0.15, -0.35, 'N'], { color: C.red, fontSize: 15, fixed: true });
      var u = function () { return Math.cos(ang()); }, w = function () { return Math.sin(ang()); };
      board.create('circle', [[function () { return st.px; }, function () { return st.py; }], 1.1], { strokeColor: C.muted, strokeWidth: 1.5, fillColor: 'none', fixed: true, highlight: false });
      board.create('polygon', [[function () { return st.px + 1.0 * u(); }, function () { return st.py + 1.0 * w(); }], [function () { return st.px - 0.22 * w(); }, function () { return st.py + 0.22 * u(); }], [function () { return st.px + 0.22 * w(); }, function () { return st.py - 0.22 * u(); }]], { fillColor: C.red, fillOpacity: 0.9, borders: { strokeColor: C.red }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[function () { return st.px - 1.0 * u(); }, function () { return st.py - 1.0 * w(); }], [function () { return st.px - 0.22 * w(); }, function () { return st.py + 0.22 * u(); }], [function () { return st.px + 0.22 * w(); }, function () { return st.py - 0.22 * u(); }]], { fillColor: C.blue, fillOpacity: 0.9, borders: { strokeColor: C.blue }, vertices: { visible: false }, fixed: true, highlight: false });
      P = board.create('point', [st.px, st.py], { name: '', size: 6, color: C.orange, fillColor: C.orange, strokeColor: C.orange, label: { visible: false } });
      P.on('drag', function () {
        st.px = Math.max(-12, Math.min(12, P.X())); st.py = Math.max(-9, Math.min(9, P.Y()));
        nx.value = f(st.px, 1).replace(',', '.').replace('−', '-'); ny.value = f(st.py, 1).replace(',', '.').replace('−', '-'); refresh();
      });
      fitBox(0, 0, 13, 9.5); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var b = field(st.px, st.py, true); return { Q: st.Q, px: st.px, py: st.py, bx: b[0], by: b[1], B: Math.hypot(b[0], b[1]), ang: ang() * 180 / Math.PI }; };
  });
})();
