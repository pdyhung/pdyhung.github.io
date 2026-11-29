(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  GeoWidget.register('ch21_parabol', function (ui, el) {
    var D = { xF: 1, yF: 2, d: -2, vert: '0', u: 3 };
    var st = { xF: D.xF, yF: D.yF, d: D.d, vert: D.vert, u: D.u };
    var g = ui.group('Tiêu điểm F và đường chuẩn');
    var ix = ui.number({ label: 'xF =', value: st.xF, min: -8, max: 8, step: 0.5, onChange: function (v) { st.xF = v; sync(); } }, g);
    var iy = ui.number({ label: 'yF =', value: st.yF, min: -8, max: 8, step: 0.5, onChange: function (v) { st.yF = v; sync(); } }, g);
    var id = ui.number({ label: 'đường chuẩn =', value: st.d, min: -9, max: 9, step: 0.5, onChange: function (v) { st.d = v; sync(); } }, g);
    ui.select({ label: 'Đường chuẩn', value: st.vert, options: [['0', 'nằm ngang  y = d'], ['1', 'thẳng đứng  x = d']], onChange: function (v) { st.vert = v; sync(); } });
    var su = ui.slider({ label: 'Điểm M (tọa độ chạy)', min: -9, max: 9, step: 0.25, value: st.u, decimals: 2, onInput: function () { st.u = su.get(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.xF = D.xF; st.yF = D.yF; st.d = D.d; st.vert = D.vert; st.u = D.u; sync(); su.set(st.u); }, 'btn secondary');
    var out = ui.readout([['F', 'Tiêu điểm F'], ['dir', 'Đường chuẩn'], ['V', 'Đỉnh'], ['p', 'Tham số tiêu p (đỉnh–tiêu điểm)'], ['eq', 'Phương trình'], ['M', 'Điểm M'], ['mf', 'MF'], ['md', 'Khoảng cách từ M đến đường chuẩn'], ['dg', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Parabol với tiêu điểm và đường chuẩn' });
    function V() { return st.vert === '1'; }
    function geo() {
      var s = V() ? st.xF - st.d : st.yF - st.d; // có dấu
      var mid = V() ? (st.xF + st.d) / 2 : (st.yF + st.d) / 2;
      return { s: s, mid: mid, ok: Math.abs(s) > 1e-9 };
    }
    function pt(u) { var G = geo(); if (!G.ok) return [NaN, NaN]; var w = (u - (V() ? st.yF : st.xF)); var v = w * w / (2 * G.s) + G.mid; return V() ? [v, u] : [u, v]; }
    function sync() { ix.value = st.xF; iy.value = st.yF; id.value = st.d; B.build(draw); }
    function refresh() {
      var G = geo();
      out('F', '(' + f(st.xF) + '; ' + f(st.yF) + ')'); out('dir', (V() ? 'x = ' : 'y = ') + f(st.d));
      if (!G.ok) { ['V', 'p', 'eq', 'M', 'mf', 'md', 'dg'].forEach(function (k) { out(k, '—'); }); out('eq', 'F nằm trên đường chuẩn: không có parabol'); return; }
      var m = pt(st.u), mf = Math.hypot(m[0] - st.xF, m[1] - st.yF), md = Math.abs(V() ? m[0] - st.d : m[1] - st.d);
      out('V', V() ? '(' + f(G.mid) + '; ' + f(st.yF) + ')' : '(' + f(st.xF) + '; ' + f(G.mid) + ')');
      out('p', f(Math.abs(G.s) / 2));
      out('eq', V() ? sq(st.yF, 'y') + ' = ' + f(2 * G.s) + '·' + (G.mid === 0 ? 'x' : '(x' + sg(-G.mid) + ')') : sq(st.xF, 'x') + ' = ' + f(2 * G.s) + '·' + (G.mid === 0 ? 'y' : '(y' + sg(-G.mid) + ')'));
      out('M', '(' + f(m[0]) + '; ' + f(m[1]) + ')'); out('mf', f(mf)); out('md', f(md)); out('dg', f(Math.abs(mf - md)));
    }
    function draw(board, C) {
      var G = geo();
      if (V()) board.create('line', [[st.d, 0], [st.d, 1]], { strokeColor: C.red, strokeWidth: 2, dash: 2, highlight: false });
      else board.create('line', [[0, st.d], [1, st.d]], { strokeColor: C.red, strokeWidth: 2, dash: 2, highlight: false });
      var F = board.create('point', [st.xF, st.yF], { name: 'F', size: 5, color: C.blue, fixed: true });
      if (G.ok) {
        board.create('curve', [function (u) { return pt(u)[0]; }, function (u) { return pt(u)[1]; }, -30, 30], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        board.create('point', [function () { return V() ? G.mid : st.xF; }, function () { return V() ? st.yF : G.mid; }], { name: 'đỉnh', size: 3, color: C.muted, fixed: true });
        var M = board.create('point', [function () { return pt(st.u)[0]; }, function () { return pt(st.u)[1]; }], { name: 'M', size: 5, color: C.green, fixed: true });
        var foot = board.create('point', [function () { return V() ? st.d : pt(st.u)[0]; }, function () { return V() ? pt(st.u)[1] : st.d; }], { name: 'H', size: 3, color: C.red, fixed: true });
        board.create('segment', [M, F], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
        board.create('segment', [M, foot], { strokeColor: C.red, dash: 2, strokeWidth: 2, highlight: false });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
