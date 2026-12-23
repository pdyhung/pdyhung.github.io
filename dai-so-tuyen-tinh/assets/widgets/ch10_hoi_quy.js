/* ch10_hoi_quy.js — Khớp đường thẳng / parabol qua 5 điểm; ô vuông sai số. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var tup = function (v) { return '(' + v.map(f).join('; ') + ')'; };
  var dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  GeoWidget.register('ch10_hoi_quy', function (ui, el) {
    var DEF = [[0, 1], [1, 3], [2, 4], [3, 5], [4, 4]];
    var st = { pts: DEF.map(function (p) { return p.slice(); }), m: 0.5, c: 1, mode: 'tay', sq: true };
    ui.select({ label: 'Đường đang vẽ', value: st.mode, options: [['tay', 'Đường thẳng tự chọn'], ['thang', 'Đường thẳng tốt nhất'], ['parabol', 'Parabol tốt nhất']], onChange: function (v) { st.mode = v; redraw(); } });
    var sm = ui.slider({ label: 'Hệ số góc m (đường tự chọn)', min: -3, max: 3, step: 0.05, value: st.m, decimals: 2, onInput: function (v) { st.m = v; st.mode = 'tay'; syncSel(); redraw(); } });
    var sc = ui.slider({ label: 'Tung độ gốc c', min: -4, max: 6, step: 0.05, value: st.c, decimals: 2, onInput: function (v) { st.c = v; st.mode = 'tay'; syncSel(); redraw(); } });
    function syncSel() { var s = ui.side.querySelector('select'); if (s) s.value = st.mode; }
    var mi = LA.matrixInput(ui, { label: 'Dữ liệu: mỗi dòng là $(x;\\ y)$', value: DEF, onChange: function (M) { st.pts = LA.num(M); redraw(); } });
    ui.checkbox('Vẽ ô vuông sai số', st.sq, function (v) { st.sq = v; redraw(); });
    var out = ui.readout([['f', 'Đường đang vẽ'], ['s', 'Tổng bình phương sai số'], ['l', 'Đường thẳng tốt nhất'], ['ls', 'Tổng nhỏ nhất (đường thẳng)'], ['p', 'Tổng nhỏ nhất (parabol)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8, 8, -1.5], axis: true, grid: true, aria: 'Các điểm dữ liệu, đường khớp và ô vuông sai số' });
    function fit(deg) {
      var A = st.pts.map(function (p) { return deg === 1 ? [p[0], 1] : [p[0] * p[0], p[0], 1]; });
      return LA.rank(A) < deg + 1 ? null : LA.num(LA.lsq(A, st.pts.map(function (p) { return p[1]; })));
    }
    function val(k, x) { return k.reduce(function (s, a) { return s * x + a; }, 0); }
    function sse(k) { return st.pts.reduce(function (s, p) { var e = p[1] - val(k, p[0]); return s + e * e; }, 0); }
    function eq(k) {
      var names = k.length === 3 ? ['x²', 'x', ''] : ['x', ''];
      return 'y = ' + k.map(function (a, i) { return (i ? (a < 0 ? ' − ' : ' + ') : (a < 0 ? '−' : '')) + f(Math.abs(a)) + names[i]; }).join('');
    }
    function current() { return st.mode === 'tay' ? [st.m, st.c] : fit(st.mode === 'thang' ? 1 : 2); }
    function info() {
      var k = current(), l = fit(1), p = fit(2);
      out('f', k ? eq(k) : 'không xác định'); out('s', k ? f(sse(k)) : '—');
      out('l', l ? eq(l) : 'không duy nhất'); out('ls', l ? f(sse(l)) : '—'); out('p', p ? f(sse(p)) : '—');
    }
    function redraw() { if (B) B.build(draw); else info(); }
    function draw(board, C) {
      info();
      var k = current();
      if (k) board.create('functiongraph', [function (x) { return val(k, x); }], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      st.pts.forEach(function (p, i) {
        if (k) {
          var yh = val(k, p[0]), e = p[1] - yh, s = Math.abs(e);
          if (st.sq && s > 0.01) board.create('polygon', [[p[0], yh], [p[0] + s, yh], [p[0] + s, p[1]], [p[0], p[1]]], { fillColor: C.red, fillOpacity: 0.16, highlight: false, fixed: true, vertices: { visible: false, withLabel: false }, borders: { strokeColor: C.red, strokeWidth: 1, highlight: false, fixed: true } });
          board.create('segment', [[p[0], p[1]], [p[0], yh]], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false });
        }
        var P = board.create('point', p.slice(), { size: 5, color: C.purple, withLabel: false });
        P.on('up', function () {
          var nx = Math.round(P.X() * 2) / 2, ny = Math.round(P.Y() * 2) / 2;
          if (nx === st.pts[i][0] && ny === st.pts[i][1]) return;
          st.pts[i] = [nx, ny]; mi.set(st.pts); setTimeout(redraw, 0);
        });
      });
    }
    redraw();
    el.__debug = function () { return st; };
  });
})();
