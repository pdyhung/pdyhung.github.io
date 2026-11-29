(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_sigma', function (ui, el) {

    var E = {
      a: { t: 'k', f: function (k) { return k; } },
      b: { t: '2k + 1', f: function (k) { return 2 * k + 1; } },
      c: { t: 'k²', f: function (k) { return k * k; } },
      d: { t: '3 · 2ᵏ', f: function (k) { return 3 * Math.pow(2, k); } },
      e: { t: '10 − 2k', f: function (k) { return 10 - 2 * k; } }
    };
    var D = { e: 'b', lo: 1, hi: 5 };
    var st = { e: D.e, lo: D.lo, hi: D.hi };
    ui.select({ label: 'Biểu thức a(k)', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sl = ui.slider({ label: 'Cận dưới (k bắt đầu từ)', min: 0, max: 8, step: 1, value: st.lo, decimals: 0, onInput: function (v) { st.lo = Math.round(v); if (st.hi < st.lo) { st.hi = st.lo; sh.set(st.lo); } B.build(draw); } });
    var sh = ui.slider({ label: 'Cận trên (k kết thúc ở)', min: 0, max: 10, step: 1, value: st.hi, decimals: 0, onInput: function (v) { st.hi = Math.round(v); if (st.lo > st.hi) { st.lo = st.hi; sl.set(st.hi); } B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = D.e; st.lo = D.lo; st.hi = D.hi; el.querySelector('select').value = D.e; sl.set(D.lo); sh.set(D.hi); D.e; D.lo; D.hi; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sg', 'Ký hiệu'], ['n', 'Số số hạng'], ['kt', 'Các số hạng'], ['s', 'Tổng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 12, -5], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của tổng sigma' });
    function sum() { var s = 0; for (var k = st.lo; k <= st.hi; k++) s += E[st.e].f(k); return s; }
    function refresh() {
      var L = [], k, e = E[st.e];
      for (k = st.lo; k <= st.hi; k++) L.push(f(e.f(k)));
      out('sg', 'Σ (k = ' + st.lo + ' → ' + st.hi + ') ' + e.t);
      out('n', String(st.hi - st.lo + 1));
      out('kt', L.length > 8 ? L.slice(0, 5).join(' + ') + ' + … + ' + L[L.length - 1] : L.join(' + '));
      out('s', f(sum()));
    }
    function draw(board, C) {
      var e = E[st.e], lo = 0, hi = 0, k;
      for (k = 0; k <= 10; k++) { lo = Math.min(lo, e.f(k)); hi = Math.max(hi, e.f(k)); }
      var pad = Math.max(2, (hi - lo) * 0.12);
      board.setBoundingBox([-1, hi + pad, 11, lo - pad], false);
      for (k = 0; k <= 10; k++) {
        var on = k >= st.lo && k <= st.hi, h = e.f(k);
        board.create('polygon', [[k - 0.35, 0], [k + 0.35, 0], [k + 0.35, h], [k - 0.35, h]], { vertices: { visible: false }, borders: { strokeColor: on ? C.blue : C.muted, strokeWidth: 1 }, fillColor: on ? C.fillBlue : 'none', fillOpacity: on ? 0.5 : 0, highlight: false, fixed: true });
      }
      board.create('text', [0, function () { return hi + pad * 0.4; }, function () { return 'Tổng = ' + f(sum()); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
