/* ch06_quy_trinh.js — Lắp sơ đồ vật thể tự do theo 5 bước cho ba kết cấu. */
(function () {
  'use strict';
  var TEN = { dam: 'Tấm cầu: gối cố định + gối di động', ngam: 'Tay đỡ: ngàm vào tường', day: 'Thanh: chốt tại A + dây xiên' };
  var BUOC = ['1. Chọn vật', '2. Tách khỏi liên kết', '3. Đặt lực đã biết', '4. Thay liên kết bằng phản lực', '5. Ghi kích thước'];
  GeoWidget.register('ch06_quy_trinh', function (ui, el) {
    var dau = { k: 'dam', L: 6, a: 2, P: 4, b: 1 }, st = Object.assign({}, dau), B, P, sl;
    var sel = ui.select({ label: 'Kết cấu', value: st.k, options: Object.keys(TEN).map(function (k) { return [k, TEN[k]]; }), onChange: function (v) { st.k = v; lai(); } });
    var sb = ui.slider({ label: 'Bước', min: 1, max: 5, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = Math.round(v); lai(); } });
    var g = ui.group('Số liệu');
    var iL = ui.number({ label: 'Chiều dài AB (m)', value: st.L, min: 3, max: 8, step: 0.5, onChange: function (v) { st.L = Math.max(3, Math.min(8, v)); iL.value = st.L; if (st.a > st.L) { st.a = st.L; ia.value = st.a; } lai(); } }, g);
    var ia = ui.number({ label: 'Tải cách A (m)', value: st.a, min: 0.5, max: 8, step: 0.5, onChange: function (v) { st.a = Math.max(0.5, Math.min(st.L, v)); ia.value = st.a; lai(); } }, g);
    var iP = ui.number({ label: 'Tải P (kN)', value: st.P, min: 0.5, max: 20, step: 0.5, onChange: function (v) { st.P = Math.max(0.5, Math.min(20, v)); iP.value = st.P; lai(); } }, g);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.k; sb.set(st.b); iL.value = st.L; ia.value = st.a; iP.value = st.P; lai(); }, 'btn secondary');
    var out = ui.readout([['b', 'Bước đang làm'], ['n', 'Số ẩn phản lực'], ['d', 'Tải cách A'], ['g', 'Trọng tâm cách A']]);
    B = GeoWidget.board2d(ui, { bbox: [-2.6, 3.6, 10, -4], grid: false, axis: false, aria: 'Sơ đồ vật thể tự do dựng theo từng bước' }); P = CO.panel(ui);
    function draw(board, C) {
      var L = st.L, a = st.a, b = st.b, k = st.k, o = (8 - L) / 2, p = function (x, y) { return [x + o, y || 0]; };
      var cam = C.orange;
      CO.draw(board, CO.shape.bar(p(0), p(L), 0.24), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.text(board, p(-0.25, 0.5), 'A', C.text); CO.text(board, p(L + 0.25, 0.5), 'B', C.text);
      if (b === 1) CO.draw(board, CO.shape.rect(p(L / 2), L + 0.7, 1, 0), { color: cam, dash: 2, width: 2 });
      if (b === 1) {
        if (k === 'dam') { CO.draw(board, CO.shape.pin(p(0, -0.12), 0.8), { color: C.muted }); CO.draw(board, CO.shape.roller(p(L, -0.12), 0.8), { color: C.muted }); }
        if (k === 'ngam') CO.draw(board, CO.shape.fixed(p(0), 0.9), { color: C.muted });
        if (k === 'day') { CO.draw(board, CO.shape.pin(p(-0.12, 0), 0.8, -90), { color: C.muted }); CO.draw(board, [[p(L), p(0, 0.75 * Math.min(L, 4) * L / Math.max(L, 4))]], { color: C.text }); CO.draw(board, CO.shape.fixed(p(0, 0.75 * Math.min(L, 4) * L / Math.max(L, 4)), 0.4), { color: C.muted }); }
        CO.draw(board, [[p(a, 1.7), p(a, 0.15)]], { color: C.blue, width: 3 }); CO.draw(board, CO.shape.head(p(a, 0.12), [0, -1], 0.3), { color: C.blue, width: 3 });
        CO.text(board, p(a, 2.1), CO.s(st.P, 1) + ' kN', C.blue);
      }
      if (b >= 3) {
        CO.force(board, p(a, 0.12), [0, -1.6], C.blue, { into: true }); CO.text(board, p(a, 2.1), 'P = ' + CO.s(st.P, 1) + ' kN', C.blue);
        CO.force(board, p(L / 2), [0, -1.3], C.blue, {}); CO.text(board, p(L / 2 + 0.4, -1.2), 'W', C.blue);
        board.create('point', p(L / 2), { name: '', size: 3, color: C.text, fixed: true });
      }
      if (b >= 4) {
        CO.force(board, p(-0.12, 0), [1.3, 0], cam, { into: true }); CO.text(board, p(-1.4, 0.45), 'A_x', cam);
        CO.force(board, p(0, -0.12), [0, 1.4], cam, { into: true }); CO.text(board, p(-0.45, -1.35), 'A_y', cam);
        if (k === 'dam') { CO.force(board, p(L, -0.12), [0, 1.4], cam, { into: true }); CO.text(board, p(L + 0.45, -1.35), 'B_y', cam); }
        if (k === 'ngam') { CO.couple(board, p(0), 0.8, 1, C.purple); CO.text(board, p(-0.35, 1.2), 'M_A', C.purple); }
        if (k === 'day') { var u = CO.unit([-4, 3]); CO.force(board, p(L), CO.mul(1.7, u), cam, {}); CO.text(board, CO.add(p(L), CO.mul(2.05, u)), 'T', cam); }
      }
      if (b >= 5) {
        var xs = [0, a, L / 2, L].sort(function (x, y) { return x - y; }).filter(function (x, i, m) { return !i || x - m[i - 1] > 0.01; });
        for (var i = 1; i < xs.length; i++) { CO.draw(board, CO.shape.dim(p(xs[i - 1]), p(xs[i]), -2.4, 0.2), { color: C.muted, width: 1.3 }); if (xs[i] - xs[i - 1] > 0.4) CO.text(board, p((xs[i - 1] + xs[i]) / 2, -2.85), CO.s(xs[i] - xs[i - 1], 2) + (xs[i] - xs[i - 1] >= 1 ? ' m' : ''), C.muted); }
        if (k === 'day') CO.text(board, p(L - 1.9, 0.55), 'dốc 3:4', C.muted);
      }
    }
    function lai() {
      var an = st.b < 4 ? 'chưa thay liên kết' : { dam: '3 (A_x, A_y, B_y)', ngam: '3 (A_x, A_y, M_A)', day: '3 (A_x, A_y, T)' }[st.k];
      out('b', BUOC[st.b - 1]); out('n', an); out('d', CO.s(st.a, 2) + ' m'); out('g', CO.s(st.L / 2, 2) + ' m');
      var H = ['Vật được khoanh: thanh AB.', 'Chỉ còn thanh AB. Gối, dây, tường và người đã bỏ đi.', 'Lực đã biết: $\\vec P$ và trọng lượng $\\vec W$ tại giữa thanh.',
        { dam: 'A: gối cố định → $A_x, A_y$. B: gối di động → $B_y$.', ngam: 'Ngàm A → $A_x, A_y$ và mômen $M_A$.', day: 'Chốt A → $A_x, A_y$. Dây → một lực căng $T$ dọc dây.' }[st.k], 'Đủ kích thước: có thể lập $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_A = 0$.'];
      P(H[st.b - 1]);
      if (B) B.build(draw);
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
