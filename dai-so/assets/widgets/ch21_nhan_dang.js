(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  var PRE = [['1,1,-4,6,-12', 'x² + y² − 4x + 6y − 12 = 0'], ['0,1,-6,-4,1', 'x² − 6x − 4y + 1 = 0 (A = 0 hoặc C = 0)'], ['4,9,-16,18,-11', '4x² + 9y² − 16x + 18y − 11 = 0'], ['1,-4,-6,-16,-23', 'x² − 4y² − 6x − 16y − 23 = 0'], ['-1,4,0,0,-16', '−x² + 4y² − 16 = 0']];
  GeoWidget.register('ch21_nhan_dang', function (ui, el) {
    var st = { A: 1, C: 1, D: -4, E: 6, F: -12 };
    var g = ui.group('Ax² + Cy² + Dx + Ey + F = 0');
    var inp = {};
    ['A', 'C', 'D', 'E', 'F'].forEach(function (key) {
      inp[key] = ui.number({ label: key + ' =', value: st[key], min: -30, max: 30, step: 1, onChange: function (v) { st[key] = v; B.build(draw); } }, g);
    });
    ui.select({ label: 'Ví dụ có sẵn', value: '1,1,-4,6,-12', options: PRE, onChange: function (v) { var a = v.split(',').map(Number); st.A = a[0]; st.C = a[1]; st.D = a[2]; st.E = a[3]; st.F = a[4]; ['A', 'C', 'D', 'E', 'F'].forEach(function (k) { inp[k].value = st[k]; }); B.build(draw); } });
    var out = ui.readout([['type', 'Loại đường'], ['canon', 'Dạng chính tắc'], ['ctr', 'Tâm / đỉnh'], ['info', 'Số đo đặc trưng']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Đường conic từ phương trình khai triển' });
    function analyze() {
      var A = st.A, C = st.C, D = st.D, E = st.E, F = st.F, R = { curves: [], type: '', canon: '—', ctr: '—', info: '—' };
      if (!A && !C) { R.type = 'không phải conic (bậc nhất)'; return R; }
      if (!A || !C) {
        var sec = C ? 'y' : 'x', q2 = C || A, lin = C ? D : E, mid = C ? E : D;
        if (!lin) { R.type = 'suy biến (hai đường thẳng song song, một đường thẳng hoặc rỗng)'; return R; }
        var u0 = -mid / (2 * q2), v0 = -(q2 * u0 * u0 + mid * u0 + F) / lin, k4 = -lin / q2;
        R.type = 'parabol'; R.ctr = 'đỉnh ' + (C ? '(' + f(v0) + '; ' + f(u0) + ')' : '(' + f(u0) + '; ' + f(v0) + ')');
        R.canon = sq(u0, sec) + ' = ' + f(k4) + '·(' + (C ? 'x' : 'y') + sg(-v0) + ')';
        R.info = 'p = ' + f(Math.abs(k4) / 4) + ' (khoảng cách đỉnh – tiêu điểm)';
        R.curves.push(C ? [function (t) { return v0 + (t - u0) * (t - u0) / k4; }, function (t) { return t; }, -30, 30] : [function (t) { return t; }, function (t) { return v0 + (t - u0) * (t - u0) / k4; }, -30, 30]);
        return R;
      }
      var h = -D / (2 * A), k = -E / (2 * C), G = A * h * h + C * k * k - F;
      R.ctr = 'tâm (' + f(h) + '; ' + f(k) + ')';
      if (Math.abs(G) < 1e-9) { R.type = A * C > 0 ? 'suy biến (một điểm)' : 'suy biến (hai đường thẳng cắt nhau)'; return R; }
      if (A * C > 0) {
        if (G / A < 0) { R.type = 'tập rỗng (không có điểm nào)'; return R; }
        var p2 = G / A, q2b = G / C, p = Math.sqrt(p2), q = Math.sqrt(q2b);
        if (A === C) { R.type = 'đường tròn'; R.canon = sq(h, 'x') + ' + ' + sq(k, 'y') + ' = ' + f(p2); R.info = 'bán kính r = ' + f(p); }
        else { R.type = 'elip'; R.canon = sq(h, 'x') + '/' + f(p2) + ' + ' + sq(k, 'y') + '/' + f(q2b) + ' = 1'; R.info = 'bán trục ngang ' + f(p) + ', bán trục dọc ' + f(q) + ', c = ' + f(Math.sqrt(Math.abs(p2 - q2b))); }
        R.curves.push([function (t) { return h + p * Math.cos(t); }, function (t) { return k + q * Math.sin(t); }, 0, 2 * Math.PI]);
        return R;
      }
      R.type = 'hypebol';
      if (G / A > 0) {
        var a2 = G / A, b2 = -G / C, a = Math.sqrt(a2), b = Math.sqrt(b2);
        R.canon = sq(h, 'x') + '/' + f(a2) + ' − ' + sq(k, 'y') + '/' + f(b2) + ' = 1'; R.info = 'mở sang trái – phải; a = ' + f(a) + ', b = ' + f(b) + ', c = ' + f(Math.sqrt(a2 + b2));
        [1, -1].forEach(function (s) { R.curves.push([function (t) { return h + s * a * Math.cosh(t); }, function (t) { return k + b * Math.sinh(t); }, -3, 3]); });
      } else {
        var a2v = G / C, b2v = -G / A, av = Math.sqrt(a2v), bv = Math.sqrt(b2v);
        R.canon = sq(k, 'y') + '/' + f(a2v) + ' − ' + sq(h, 'x') + '/' + f(b2v) + ' = 1'; R.info = 'mở lên – xuống; a = ' + f(av) + ', b = ' + f(bv) + ', c = ' + f(Math.sqrt(a2v + b2v));
        [1, -1].forEach(function (s) { R.curves.push([function (t) { return h + bv * Math.sinh(t); }, function (t) { return k + s * av * Math.cosh(t); }, -3, 3]); });
      }
      return R;
    }
    function draw(board, C) {
      var R = analyze();
      out('type', R.type); out('canon', R.canon); out('ctr', R.ctr); out('info', R.info);
      R.curves.forEach(function (c) { board.create('curve', c, { strokeColor: C.orange, strokeWidth: 3, highlight: false }); });
    }
    if (B) B.build(draw);
    el.__debug = function () { return st; };
  });
})();
