(function () {
  'use strict';
  var f = function (x) { var s = (Math.round(x * 10) / 10).toString().replace('.', ','); return s; };
  var rad = function (d) { return d * Math.PI / 180; };
  var norm = function (a) { return ((a % 360) + 360) % 360; };
  /* Hình quạt tô màu từ góc a0 đến a1 (độ), tâm o, bán kính r; get() trả về [o, a0, a1, r] */
  function wedge(board, get, color, fill) {
    var X = function (t) { var g = get(), o = g[0], r = g[3], a; if (t < 0.08) return o[0] + r * Math.cos(rad(g[1])) * t / 0.08; if (t > 0.92) return o[0] + r * Math.cos(rad(g[2])) * (1 - t) / 0.08; a = g[1] + (g[2] - g[1]) * (t - 0.08) / 0.84; return o[0] + r * Math.cos(rad(a)); };
    var Y = function (t) { var g = get(), o = g[0], r = g[3], a; if (t < 0.08) return o[1] + r * Math.sin(rad(g[1])) * t / 0.08; if (t > 0.92) return o[1] + r * Math.sin(rad(g[2])) * (1 - t) / 0.08; a = g[1] + (g[2] - g[1]) * (t - 0.08) / 0.84; return o[1] + r * Math.sin(rad(a)); };
    return board.create('curve', [X, Y, 0, 1], { strokeColor: color, strokeWidth: 2, fillColor: fill, fillOpacity: 0.45, highlight: false });
  }
  function label(board, get, C, txt) {
    return board.create('text', [function () { var g = get(), m = rad((g[1] + g[2]) / 2), r = g[3] + 0.7; return g[0][0] + r * Math.cos(m); }, function () { var g = get(), m = rad((g[1] + g[2]) / 2), r = g[3] + 0.7; return g[0][1] + r * Math.sin(m); }, txt], { anchorX: 'middle', anchorY: 'middle', fontSize: 14, strokeColor: C.text, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_cat_tuyen', function (ui, el) {
    var st = { tau: 65, del: 0, pair: 'dv' };
    var PP = [1.5, 2], Y2 = -2;
    var s1, s2;
    s1 = ui.slider({ label: 'Góc nghiêng của cát tuyến t', min: 35, max: 145, step: 1, value: st.tau, decimals: 0, unit: '°', onInput: function (v) { st.tau = Math.round(v); refresh(); } });
    s2 = ui.slider({ label: 'Độ lệch của b so với a (0° = song song)', min: -20, max: 20, step: 1, value: st.del, decimals: 0, unit: '°', onInput: function (v) { st.del = Math.round(v); refresh(); } });
    ui.select({ label: 'Cặp góc cần xem', value: st.pair, options: [['dv', 'Đồng vị'], ['sl', 'So le trong'], ['tcp', 'Trong cùng phía']], onChange: function (v) { st.pair = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'b ∥ a', function () { st.del = 0; s2.set(0); refresh(); }, 'chip');
    ui.button(row, 'b lệch 10°', function () { st.del = 10; s2.set(10); refresh(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.tau = 65; st.del = 0; s1.set(65); s2.set(0); refresh(); }, 'btn secondary');
    var out = ui.readout([['g1', 'Góc thứ nhất (xanh, tại P)'], ['g2', 'Góc thứ hai (cam, tại Q)'], ['rel', 'Quan hệ của hai góc'], ['par', 'Hai đường a và b']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: false, grid: false, aria: 'Cát tuyến cắt hai đường thẳng a và b' });
    function geo() {
      var t = st.tau, s = (Y2 - PP[1]) / Math.sin(rad(t)), Q = [PP[0] + s * Math.cos(rad(t)), Y2], d = st.del;
      /* góc tại P: p1 trên-phải, p2 trên-trái, p3 dưới-trái, p4 dưới-phải; tại Q tương tự */
      var P = { 1: [0, t], 2: [t, 180], 3: [180, 180 + t], 4: [180 + t, 360] };
      var Qa = { 1: [d, t], 2: [t, 180 + d], 3: [180 + d, 180 + t], 4: [180 + t, 360 + d] };
      var pick = st.pair === 'dv' ? [1, 1] : st.pair === 'sl' ? [4, 2] : [4, 1];
      return { Q: Q, P: P, Qa: Qa, pick: pick };
    }
    function vals() { var g = geo(), a = g.P[g.pick[0]], b = g.Qa[g.pick[1]]; return [a[1] - a[0], b[1] - b[0]]; }
    function refresh() {
      var v = vals(), same = st.pair !== 'tcp', ok = same ? Math.abs(v[0] - v[1]) < 1e-9 : Math.abs(v[0] + v[1] - 180) < 1e-9;
      out('g1', f(v[0]) + '°'); out('g2', f(v[1]) + '°');
      out('rel', same ? (ok ? 'bằng nhau: ' + f(v[0]) + '° = ' + f(v[1]) + '°' : 'khác nhau: ' + f(v[0]) + '° ≠ ' + f(v[1]) + '°') : (ok ? 'bù nhau: ' + f(v[0]) + '° + ' + f(v[1]) + '° = 180°' : 'tổng ' + f(v[0] + v[1]) + '° ≠ 180°'));
      out('par', ok ? 'a ∥ b (hai góc thỏa dấu hiệu)' : 'a và b không song song');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var g0 = function () { return geo(); };
      board.create('line', [PP, [PP[0] + 1, PP[1]]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('line', [function () { return g0().Q; }, [function () { return g0().Q[0] + Math.cos(rad(st.del)); }, function () { return g0().Q[1] + Math.sin(rad(st.del)); }]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('line', [PP, [function () { return PP[0] + Math.cos(rad(st.tau)); }, function () { return PP[1] + Math.sin(rad(st.tau)); }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [-6.5, PP[1] + 0.4, 'a'], { fixed: true, strokeColor: C.blue, fontSize: 15 });
      board.create('text', [function () { return -6.5; }, function () { return g0().Q[1] - 0.4 - 6.5 * Math.tan(rad(st.del)) * -1 * 0; }, 'b'], { fixed: true, strokeColor: C.green, fontSize: 15 });
      board.create('text', [function () { return PP[0] + 4 * Math.cos(rad(st.tau)); }, function () { return PP[1] + 4 * Math.sin(rad(st.tau)); }, 't'], { fixed: true, strokeColor: C.text, fontSize: 15 });
      board.create('point', PP, { name: 'P', size: 4, color: C.text, fixed: true });
      board.create('point', [function () { return g0().Q[0]; }, function () { return g0().Q[1]; }], { name: 'Q', size: 4, color: C.text, fixed: true });
      var gp = function () { var g = geo(), a = g.P[g.pick[0]]; return [PP, a[0], a[1], 1.3]; };
      var gq = function () { var g = geo(), a = g.Qa[g.pick[1]]; return [g.Q, a[0], a[1], 1.3]; };
      wedge(board, gp, C.blue, C.fillBlue); wedge(board, gq, C.orange, C.fillOrange);
      label(board, gp, C, function () { return f(vals()[0]) + '°'; });
      label(board, gq, C, function () { return f(vals()[1]) + '°'; });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
