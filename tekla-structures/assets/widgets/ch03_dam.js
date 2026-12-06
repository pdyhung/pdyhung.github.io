/* ch03_dam.js — Lưới dầm chính / dầm phụ trên một sàn (BT-01), có Split dầm chính phương Y thành k đoạn. Dùng tk3d.
   data-mode="build" (bài 3: dựng dầm) hoặc "split" (bài 5: Split/Combine). Dầm chính theo trục; dầm phụ song song trục X, chia ô theo bước tối đa. */
(function () {
  'use strict';
  var PB = 'H-250X125X6X9', PC = 'H-300X150X6.5X9';
  function counts(s) {
    var nsec = Math.max(0, Math.ceil(s.dy / s.step) - 1);
    var mx = (s.ny + 1) * s.nx, my = (s.nx + 1) * s.ny, sec = s.nx * s.ny * nsec;
    var myParts = my * s.k, total = mx + myParts + sec;
    var kg = require_kg();
    var lenX = mx * s.dx, lenY = my * s.dy, lenS = sec * s.dx, len = lenX + lenY + lenS;
    return { nsec: nsec, mx: mx, my: my, myParts: myParts, sec: sec, total: total, len: len, kg: len / 1000 * kg, conn: 2 * total, cols: (s.nx + 1) * (s.ny + 1) };
  }
  function require_kg() { return window.TK.prof(PB).kg; }
  window.CH03_DAM = function (s) { return counts(s); };
  GeoWidget.register('ch03_dam', function (ui, el) {
    var TK = window.TK, f = TK.f, mode = el.getAttribute('data-mode') || 'build';
    var st = { nx: 2, ny: 2, dx: 3000, dy: 3000, step: 1500, k: mode === 'split' ? 2 : 1, H: 3000 };
    var g1 = ui.group('Lưới và sàn');
    ui.number({ label: 'Số ô theo X', value: st.nx, min: 1, max: 4, step: 1, onChange: function (v) { st.nx = Math.round(v); draw(true); } }, g1);
    ui.number({ label: 'Số ô theo Y', value: st.ny, min: 1, max: 3, step: 1, onChange: function (v) { st.ny = Math.round(v); draw(true); } }, g1);
    ui.number({ label: 'Nhịp theo X (mm)', value: st.dx, min: 1500, max: 8000, step: 100, onChange: function (v) { st.dx = v; draw(true); } }, g1);
    ui.number({ label: 'Nhịp theo Y (mm)', value: st.dy, min: 1500, max: 8000, step: 100, onChange: function (v) { st.dy = v; draw(true); } }, g1);
    var g2 = ui.group('Dầm phụ và Split');
    ui.number({ label: 'Bước dầm phụ tối đa (mm)', value: st.step, min: 500, max: 4000, step: 100, onChange: function (v) { st.step = v; draw(); } }, g2);
    ui.number({ label: 'Split dầm theo Y thành k đoạn', value: st.k, min: 1, max: 4, step: 1, onChange: function (v) { st.k = Math.round(v); draw(); } }, g2);
    var out = ui.readout([['mx', 'Dầm chính theo X'], ['my', 'Dầm chính theo Y (part)'], ['sec', 'Dầm phụ (SB phụ)'], ['tot', 'Tổng số dầm (part)'], ['len', 'Tổng chiều dài dầm'], ['kg', 'Khối lượng dầm H250'], ['con', 'Số đầu liên kết cần làm'], ['piece', 'Chiều dài mỗi đoạn dầm theo Y']]);
    var S = GeoWidget.scene3d(ui, { cam: [5.2, 3.8, 6.4], aria: 'Lưới dầm chính và dầm phụ ba chiều' });
    var grp = null;
    function draw(reset) {
      var c = counts(st);
      out('mx', c.mx + ' dầm (mỗi dầm dài ' + f(st.dx, 0) + ' mm)');
      out('my', c.my + ' dầm → ' + c.myParts + ' part');
      out('sec', c.sec + ' dầm (' + c.nsec + ' dầm/ô, bước thực ' + (c.nsec ? f(st.dy / (c.nsec + 1), 0) : '–') + ' mm)');
      out('tot', c.total + ' dầm');
      out('len', f(c.len / 1000, 2) + ' m');
      out('kg', f(c.kg, 2) + ' kg (' + f(TK.prof(PB).kg, 2) + ' kg/m)');
      out('con', c.conn + ' (2 đầu × ' + c.total + ' dầm)');
      out('piece', f(st.dy / st.k, 0) + ' mm' + (st.k > 1 ? ' (cắt ' + (st.k - 1) + ' điểm)' : ' (chưa cắt)'));
      if (!S) return;
      var X = st.nx * st.dx / 1000, Y = st.ny * st.dy / 1000, Z = st.H / 1000;
      if (!grp || reset) S.setView(Math.max(X, Y) * 0.8 + 0.8, -Z / 2 - 0.4, { reset: !grp });
      if (grp) S.dispose(grp);
      grp = new THREE.Group(); S.scene.add(grp); grp.position.fromArray(TK.P(-X / 2, -Y / 2, -Z / 2));
      var xs = [], ys = []; for (var i = 0; i <= st.nx; i++) xs.push(i * st.dx / 1000); for (var j = 0; j <= st.ny; j++) ys.push(j * st.dy / 1000);
      TK.grids(S, grp, xs, ys, { z: 0, ext: 0.6, size: 0.25 });
      xs.forEach(function (x) { ys.forEach(function (y) { TK.member(S, grp, [x, y, 0], [x, y, Z], PC, { rot: 90, color: TK.COL.column }); }); });
      var tx = 0.15, ty = 0.075, cols = [0xd9822b, 0xe9a64f, 0xc4661f, 0xf0b968];
      ys.forEach(function (y) { for (var i = 0; i < st.nx; i++) TK.member(S, grp, [xs[i] + tx, y, Z], [xs[i + 1] - tx, y, Z], PB, { depth: 'top', color: TK.COL.beam }); });
      xs.forEach(function (x) { for (var j = 0; j < st.ny; j++) {
        var L = st.dy / st.k / 1000, y0 = ys[j];
        for (var q = 0; q < st.k; q++) {
          var a = y0 + q * L + (q === 0 ? ty : 0.006), b = y0 + (q + 1) * L - (q === st.k - 1 ? ty : 0.006);
          TK.member(S, grp, [x, a, Z], [x, b, Z], PB, { depth: 'top', rot: 0, color: cols[q % 4] });
          if (q > 0) grp.add(S.dot(TK.P(x, y0 + q * L, Z + 0.02), 0xe03131, 0.05));
        }
      } });
      for (var i2 = 0; i2 < st.nx; i2++) for (var j2 = 0; j2 < st.ny; j2++) for (var m = 1; m <= c.nsec; m++) {
        var yy = ys[j2] + m * st.dy / 1000 / (c.nsec + 1);
        TK.member(S, grp, [xs[i2] + ty, yy, Z], [xs[i2 + 1] - ty, yy, Z], PB, { depth: 'top', color: 0x6c9b3a });
      }
    }
    draw(true);
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, c: counts(st) }; };
  });
})();
