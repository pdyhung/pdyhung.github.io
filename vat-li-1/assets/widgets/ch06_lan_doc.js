/* ch06_lan_doc.js — Đua lăn không trượt xuống mặt phẳng nghiêng: a = g·sinα/(1 + k), k = I/(MR²); v = √(2gh/(1 + k)). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  var OB = [{ id: 'ring', name: 'vành', k: 1, c: 'blue' }, { id: 'disk', name: 'đĩa', k: 0.5, c: 'orange' }, { id: 'sphere', name: 'cầu đặc', k: 0.4, c: 'green' }, { id: 'slide', name: 'trượt', k: 0, c: 'muted' }];
  GeoWidget.register('ch06_lan_doc', function (ui, el) {
    var D0 = { al: 30, L: 4 };
    var st = { al: D0.al, L: D0.L, t: 0, playing: false, last: 0 };
    function acc(o) { return G * Math.sin(st.al * RAD) / (1 + o.k); }
    function T(o) { return Math.sqrt(2 * st.L / acc(o)); }
    function V(o) { return Math.sqrt(2 * G * st.L * Math.sin(st.al * RAD) / (1 + o.k)); }
    function S(o, t) { return Math.min(st.L, 0.5 * acc(o) * t * t); }
    function rv() { return 0.045 * st.L + 0.08; }
    var B;
    var sa = ui.slider({ label: 'Góc nghiêng α', min: 5, max: 60, step: 1, value: st.al, decimals: 0, unit: '°', onInput: function (v) { st.al = v; st.playing = false; fit(); refresh(); } });
    var sl = ui.slider({ label: 'Chiều dài dốc L', min: 1, max: 8, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; st.playing = false; fit(); refresh(); } });
    var stt = ui.slider({ label: 'Thời điểm t', min: 0, max: 8, step: 0.01, value: 0, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.al = D0.al; st.L = D0.L; st.t = 0; sa.set(D0.al); sl.set(D0.L); stt.set(0); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['h', 'Độ cao dốc h = L·sinα'], ['ring', 'Vành (k = 1)'], ['disk', 'Đĩa đặc (k = ½)'], ['sphere', 'Cầu đặc (k = ⅖)'], ['slide', 'Khối trượt không ma sát (k = 0)'], ['cur', 'Quãng đường đã xuống: vành / đĩa / cầu / trượt']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 6, 8, -1], axis: false, grid: false, aria: 'Bốn vật cùng thả xuống bốn mặt dốc song song', hint: 'Đổi α, L rồi bấm ▶ Thả: cầu về nhất, vành về cuối, khối trượt thắng tất cả' });
    function dirv() { return [Math.cos(st.al * RAD), -Math.sin(st.al * RAD)]; }
    function nrm() { return [Math.sin(st.al * RAD), Math.cos(st.al * RAD)]; }
    function gap() { return 3.2 * rv(); }
    function start(i) { var n = nrm(); return [n[0] * i * gap(), st.L * Math.sin(st.al * RAD) + n[1] * i * gap()]; }
    function fit() {
      if (!B || !B.board) return;
      var d = dirv(), n = nrm(), s3 = start(3), H = st.L * Math.sin(st.al * RAD), D = st.L * Math.cos(st.al * RAD), lab = 0.3 * Math.max(st.L, 2);
      var top = s3[1] + 3.2 * rv(), bot = -rv() - 0.3; fitBox(B.board, -lab - 0.6, bot - 0.15 * (top - bot), D + s3[0] + 2 * rv() + 0.3, top);
    }
    function refresh() {
      out('h', f(st.L * Math.sin(st.al * RAD)) + ' m');
      OB.forEach(function (o) { out(o.id, 'a = ' + f(acc(o)) + ' m/s² · t = ' + f(T(o)) + ' s · v cuối = ' + f(V(o)) + ' m/s'); });
      out('cur', OB.map(function (o) { return f(S(o, st.t)); }).join(' / ') + ' m');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var lab = function () { return 0.3 * Math.max(st.L, 2); };
      OB.forEach(function (o, idx) {
        var i = idx, col = C[o.c];
        function P0() { return start(i); }
        function ctr(s) { var p = P0(), d = dirv(), n = nrm(); return [p[0] + d[0] * s + n[0] * rv(), p[1] + d[1] * s + n[1] * rv()]; }
        board.create('segment', [[function () { return P0()[0]; }, function () { return P0()[1]; }], [function () { return P0()[0] + dirv()[0] * st.L; }, function () { return P0()[1] + dirv()[1] * st.L; }]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        board.create('text', [function () { return P0()[0] - lab() - 0.2; }, function () { return P0()[1] + 0.1; }, o.name], { color: col, fontSize: 12, fixed: true });
        var cxf = function () { return ctr(S(o, st.t))[0]; }, cyf = function () { return ctr(S(o, st.t))[1]; };
        if (o.k > 0) {
          var cp = board.create('point', [cxf, cyf], { visible: false, fixed: true });
          board.create('circle', [cp, function () { return rv(); }], { strokeColor: col, strokeWidth: 3, fillColor: col, fillOpacity: o.id === 'ring' ? 0.05 : 0.3, fixed: true, highlight: false });
          var e = board.create('point', [function () { return cxf() + rv() * Math.cos(-S(o, st.t) / rv()); }, function () { return cyf() + rv() * Math.sin(-S(o, st.t) / rv()); }], { visible: false, fixed: true });
          board.create('segment', [cp, e], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
        } else {
          var corner = function (a, b) { return function () { var d = dirv(), n = nrm(), c = ctr(S(o, st.t)), q = rv() * 0.9; return [c[0] + d[0] * a * q + n[0] * b * q, c[1] + d[1] * a * q + n[1] * b * q]; }; };
          var vs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (ab) { var cf = corner(ab[0], ab[1]); return [function () { return cf()[0]; }, function () { return cf()[1]; }]; });
          board.create('polygon', vs, { fillColor: col, fillOpacity: 0.4, borders: { strokeColor: col, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
        }
      });
      board.create('text', [function () { return board.getBoundingBox()[0] + 0.1; }, function () { return board.getBoundingBox()[3] + 0.09 * (board.getBoundingBox()[1] - board.getBoundingBox()[3]); }, function () { return 'α = ' + f(st.al) + '° · L = ' + f(st.L) + ' m · t = ' + f(st.t) + ' s'; }], { color: C.text, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    function fitBox(board, x0, y0, x1, y1) {
      var A = board.canvasWidth / board.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h > A) h = w / A; else w = h * A;
      board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(8, st.t + (now - st.last) / 1000); st.last = now;
        stt.set(st.t);
        if (st.t >= T(OB[0]) + 0.3) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { al: st.al, L: st.L, t: st.t, h: st.L * Math.sin(st.al * RAD), ring: { a: acc(OB[0]), T: T(OB[0]), v: V(OB[0]) }, disk: { a: acc(OB[1]), T: T(OB[1]), v: V(OB[1]) }, sphere: { a: acc(OB[2]), T: T(OB[2]), v: V(OB[2]) }, slide: { a: acc(OB[3]), T: T(OB[3]), v: V(OB[3]) } }; };
  });
})();
