(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  GeoWidget.register('ch21_elip', function (ui, el) {
    var D = { h: 0, k: 0, p: 5, q: 3, t: 40 };
    var st = { h: D.h, k: D.k, p: D.p, q: D.q, t: D.t };
    var g = ui.group('Tâm và hai bán trục');
    var ih = ui.number({ label: 'h =', value: st.h, min: -6, max: 6, step: 0.5, onChange: function (v) { st.h = v; sync(); } }, g);
    var ik = ui.number({ label: 'k =', value: st.k, min: -6, max: 6, step: 0.5, onChange: function (v) { st.k = v; sync(); } }, g);
    var ip = ui.number({ label: 'bán trục ngang =', value: st.p, min: 0.5, max: 9, step: 0.5, onChange: function (v) { st.p = Math.max(0.5, v); sync(); } }, g);
    var iq = ui.number({ label: 'bán trục dọc =', value: st.q, min: 0.5, max: 9, step: 0.5, onChange: function (v) { st.q = Math.max(0.5, v); sync(); } }, g);
    var stt = ui.slider({ label: 'Điểm M (góc t)', min: 0, max: 360, step: 5, value: st.t, decimals: 0, unit: '°', onInput: function () { st.t = stt.get(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.h = D.h; st.k = D.k; st.p = D.p; st.q = D.q; st.t = D.t; sync(); stt.set(st.t); }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['axis', 'Trục lớn'], ['ab', 'a (lớn), b (bé)'], ['c', 'c = √(a² − b²)'], ['F', 'Tiêu điểm F₁, F₂'], ['e', 'Tâm sai e = c/a'], ['M', 'Điểm M'], ['d1', 'MF₁'], ['d2', 'MF₂'], ['sum', 'MF₁ + MF₂ (= 2a)']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Elip với hai tiêu điểm' });
    function geo() {
      var horiz = st.p >= st.q, a = horiz ? st.p : st.q, b = horiz ? st.q : st.p, c = Math.sqrt(Math.max(0, a * a - b * b));
      return { horiz: horiz, a: a, b: b, c: c, F1: horiz ? [st.h - c, st.k] : [st.h, st.k - c], F2: horiz ? [st.h + c, st.k] : [st.h, st.k + c] };
    }
    function Mxy() { var t = st.t * Math.PI / 180; return [st.h + st.p * Math.cos(t), st.k + st.q * Math.sin(t)]; }
    function sync() { ih.value = st.h; ik.value = st.k; ip.value = st.p; iq.value = st.q; B.build(draw); }
    function refresh() {
      var G = geo(), m = Mxy();
      var d1 = Math.hypot(m[0] - G.F1[0], m[1] - G.F1[1]), d2 = Math.hypot(m[0] - G.F2[0], m[1] - G.F2[1]);
      out('eq', sq(st.h, 'x') + '/' + f(st.p * st.p) + ' + ' + sq(st.k, 'y') + '/' + f(st.q * st.q) + ' = 1');
      out('axis', G.c === 0 ? 'đường tròn (a = b)' : G.horiz ? 'nằm ngang' : 'thẳng đứng');
      out('ab', f(G.a) + ' ; ' + f(G.b)); out('c', f(G.c));
      out('F', '(' + f(G.F1[0]) + '; ' + f(G.F1[1]) + ') và (' + f(G.F2[0]) + '; ' + f(G.F2[1]) + ')');
      out('e', f(G.c / G.a)); out('M', '(' + f(m[0]) + '; ' + f(m[1]) + ')');
      out('d1', f(d1)); out('d2', f(d2)); out('sum', f(d1 + d2) + ' (2a = ' + f(2 * G.a) + ')');
    }
    function draw(board, C) {
      var G = geo();
      board.create('curve', [function (t) { return st.h + st.p * Math.cos(t); }, function (t) { return st.k + st.q * Math.sin(t); }, 0, 2 * Math.PI], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [st.h, st.k], { name: 'I', size: 3, color: C.muted, fixed: true });
      var F1 = board.create('point', [function () { return geo().F1[0]; }, function () { return geo().F1[1]; }], { name: 'F₁', size: 4, color: C.red, fixed: true });
      var F2 = board.create('point', [function () { return geo().F2[0]; }, function () { return geo().F2[1]; }], { name: 'F₂', size: 4, color: C.red, fixed: true });
      var M = board.create('point', Mxy(), { name: 'M', size: 5, color: C.orange });
      board.create('segment', [M, F1], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('segment', [M, F2], { strokeColor: C.purple, dash: 2, strokeWidth: 2, highlight: false });
      M.on('drag', function () {
        var t = Math.atan2((M.Y() - st.k) / st.q, (M.X() - st.h) / st.p);
        st.t = ((t * 180 / Math.PI) % 360 + 360) % 360; st.t = Math.round(st.t);
        var m = Mxy(); M.moveTo(m); stt.set(st.t); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
