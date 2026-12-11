/* ch07_tich_phan — tiêu chuẩn tích phân: tổng Σ 1/kᵖ kẹp giữa hai tích phân của y = 1/xᵖ (hình chữ nhật trên và dưới đường cong). */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 30;
  GeoWidget.register('ch07_tich_phan', function (ui, el) {
    var st = { p: 2, N: 8 };
    var f = function (x) { return Math.pow(x, -st.p); };
    var I = function (a, b) { return Math.abs(st.p - 1) < 1e-9 ? Math.log(b / a) : (Math.pow(b, 1 - st.p) - Math.pow(a, 1 - st.p)) / (1 - st.p); };
    var SN = function () { var s = 0; for (var k = 1; k <= st.N; k++) s += f(k); return s; };
    var sP = ui.slider({ label: 'Số mũ p (y = 1/xᵖ)', min: 0.5, max: 3, step: 0.1, value: st.p, decimals: 1, onInput: function (x) { st.p = x; upd(); } });
    var sN = ui.slider({ label: 'Số hình chữ nhật N', min: 1, max: NMAX, step: 1, value: st.N, decimals: 0, onInput: function (x) { st.N = Math.round(x); upd(); } });
    var row = ui.row();
    ui.button(row, 'p = 1', function () { st.p = 1; sP.set(1); upd(); }, 'chip');
    ui.button(row, 'p = 2', function () { st.p = 2; sP.set(2); upd(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.p = 2; st.N = 8; sP.set(2); sN.set(8); upd(); }, 'btn secondary');
    var out = ui.readout([['lo', 'Cận dưới ∫₁ᴺ⁺¹ f dx'], ['s', 'Tổng Sɴ = f(1) + … + f(N)'], ['hi', 'Cận trên f(1) + ∫₁ᴺ f dx'], ['inf', 'Tích phân suy rộng ∫₁^∞ f dx'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 1.25, NMAX + 2, -0.2], axis: true, grid: false, keepAspect: false, aria: 'Hình chữ nhật trên và dưới đường cong y = 1/x^p' });
    function refresh() {
      var s = SN(), lo = I(1, st.N + 1), hi = f(1) + I(1, st.N);
      out('lo', F(lo, 5)); out('s', F(s, 5)); out('hi', F(hi, 5));
      out('inf', st.p > 1 ? F(1 / (st.p - 1), 5) + ' (hữu hạn)' : '+∞ (phân kỳ)');
      out('kl', st.p > 1 ? 'Σ 1/nᵖ hội tụ (p > 1); tổng ≤ ' + F(1 + 1 / (st.p - 1), 4) : 'Σ 1/nᵖ phân kỳ (p ≤ 1)');
    }
    function upd() { if (B && B.board) B.board.update(); refresh(); }
    function stair(board, upper, attrs) {
      var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 1.5, highlight: false, fixed: true }, attrs));
      c.updateDataArray = function () {
        var X = [1], Y = [0], k;
        if (upper) { for (k = 1; k <= st.N; k++) { X.push(k, k + 1); Y.push(f(k), f(k)); } X.push(st.N + 1); Y.push(0); }
        else { for (k = 2; k <= st.N; k++) { X.push(k - 1, k); Y.push(f(k), f(k)); } X.push(Math.max(st.N, 1)); Y.push(0); }
        this.dataX = X; this.dataY = Y;
      };
      return c;
    }
    function draw(board, C) {
      stair(board, true, { strokeColor: C.orange, fillColor: C.orange, fillOpacity: 0.3 });
      stair(board, false, { strokeColor: C.green, fillColor: C.green, fillOpacity: 0.35 });
      board.create('functiongraph', [function (x) { return f(x); }, 0.9, NMAX + 1.8], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, S: SN(), lo: I(1, st.N + 1), hi: f(1) + I(1, st.N) }; };
  });
})();
