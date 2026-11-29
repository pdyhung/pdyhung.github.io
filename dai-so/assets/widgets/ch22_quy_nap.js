(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_quy_nap', function (ui, el) {

    function isPrime(m) { if (m < 2) return false; for (var d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; }
    var E = {
      a: { t: 'n² + n + 41 có là số nguyên tố?', f: function (n) { return n * n + n + 41; }, ok: isPrime },
      b: { t: '2^(2^n) + 1 (Fermat) có là số nguyên tố?', f: function (n) { return Math.pow(2, Math.pow(2, n)) + 1; }, ok: isPrime, maxn: 5 },
      c: { t: 'Tổng n số lẻ đầu có bằng n²?', f: function (n) { var s = 0; for (var k = 1; k <= n; k++) s += 2 * k - 1; return s; }, ok: function (m, n) { return m === n * n; } }
    };
    var D = { e: 'a', n: 10 };
    var st = { e: D.e, n: D.n };
    function mx() { return E[st.e].maxn || 60; }
    ui.select({ label: 'Mệnh đề thử', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; if (st.n > mx()) { st.n = mx(); sn.set(st.n); } B.build(draw); } });
    var sn = ui.slider({ label: 'n: giá trị đang xét', min: 0, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.min(mx(), Math.round(v)); if (st.n !== Math.round(v)) sn.set(st.n); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = D.e; st.n = D.n; el.querySelector('select').value = D.e; sn.set(D.n); D.e; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['gt', 'Giá trị tại n'], ['kq', 'Mệnh đề tại n'], ['dung', 'Đúng liên tiếp từ n = 0 tới'], ['sai', 'Phản ví dụ đầu tiên']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 1.6, 62, -0.6], axis: true, grid: false, keepAspect: false, aria: 'Mệnh đề đúng (1) hay sai (0) với từng n' });
    function ok(n) { var e = E[st.e]; return e.ok(e.f(n), n); }
    function firstBad() { for (var k = 0; k <= mx(); k++) if (!ok(k)) return k; return -1; }
    function refresh() {
      var e = E[st.e], fb = firstBad();
      out('gt', 'n = ' + st.n + ': ' + e.f(st.n));
      out('kq', ok(st.n) ? 'Đúng' : 'SAI');
      out('dung', fb < 0 ? 'n = ' + mx() + ' (chưa gặp ngoại lệ)' : 'n = ' + (fb - 1));
      out('sai', fb < 0 ? 'không có (n ≤ ' + mx() + ')' : 'n = ' + fb + ' (giá trị ' + e.f(fb) + ')');
    }
    function draw(board, C) {
      for (var k = 0; k <= mx(); k++) board.create('point', [k, ok(k) ? 1 : 0], { name: '', size: k === st.n ? 6 : 3, color: k > st.n ? C.muted : (ok(k) ? C.blue : C.red), fixed: true, highlight: false });
      board.create('text', [0, 1.3, 'Mức 1: mệnh đề đúng; mức 0: sai. Điểm đỏ là phản ví dụ.'], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
