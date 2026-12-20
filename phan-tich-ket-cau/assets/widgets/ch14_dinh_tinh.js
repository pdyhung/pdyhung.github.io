(function () {
  'use strict';
  /* Đường ảnh hưởng định tính (Müller-Breslau) của dầm liên tục: hình dạng (chuẩn hoá), vùng dương/âm,
     và chỗ đặt hoạt tải phân bố để được giá trị dương lớn nhất hoặc âm lớn nhất. Hình dạng tính thật bằng bộ giải. */
  GeoWidget.register('ch14_dinh_tinh', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { n: cfg.n || 4, q: cfg.q || 'M', s: cfg.s != null ? cfg.s : 1, x: cfg.x != null ? cfg.x : 0.5, sign: cfg.sign || 'pos' };
    var st = JSON.parse(JSON.stringify(D0)), L = 6, sl = {};
    var QN = { R: 'Phản lực tại gối', Ms: 'Mômen tại gối', M: 'Mômen tại mặt cắt trong nhịp', V: 'Lực cắt tại mặt cắt trong nhịp' };
    ui.select({ label: 'Đại lượng', value: st.q, options: Object.keys(QN).map(function (k) { return [k, QN[k]]; }), onChange: function (v) { st.q = v; redraw(); } });
    sl.n = ui.slider({ label: 'Số nhịp (mỗi nhịp 6 m)', min: 2, max: 5, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    sl.s = ui.slider({ label: 'Gối số (đếm từ 0 ở trái)', min: 0, max: 5, step: 1, value: st.s, onInput: function (v) { st.s = v; redraw(); } });
    sl.x = ui.slider({ label: 'Mặt cắt: nhịp số + vị trí (vd 1,5 = giữa nhịp 2)', min: 0.05, max: 4.95, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; redraw(); } });
    ui.select({ label: 'Mục tiêu', value: st.sign, options: [['pos', 'Giá trị dương lớn nhất'], ['neg', 'Giá trị âm lớn nhất (về độ lớn)']], onChange: function (v) { st.sign = v; redraw(); } });
    var out = ui.readout([['rel', 'Giải phóng (Müller-Breslau)'], ['load', 'Đặt hoạt tải trên']]);
    var cb, il, runs, sx;
    function q() {
      var s = Math.min(st.s, st.n);
      if (st.q === 'R') return { t: 'R', s: s };
      if (st.q === 'Ms') return { t: 'M', x: s * L, s: s };
      var u = Math.min(st.x, st.n - 0.05);
      if (st.q === 'V' && Math.abs(u - Math.round(u)) < 0.02) u = Math.round(u) + 0.05;
      return { t: st.q, x: u * L };
    }
    function compute() {
      var Q = q(), sp = []; for (var i = 0; i < st.n; i++) sp.push(L);
      cb = GeoWidget.ch14.contBeam(sp, { m: 12, extra: Q.x != null ? [Q.x] : [] });
      il = GeoWidget.ch14.influence(cb, Q);
      runs = GeoWidget.ch14.signRuns(il);
      return Q;
    }
    function relText(Q) {
      if (Q.t === 'R') return 'bỏ gối ' + Q.s + ', đẩy điểm đó lên một đơn vị';
      if (st.q === 'Ms') return 'đặt khớp tại gối ' + Q.s + ', xoay tương đối một đơn vị';
      if (Q.t === 'M') return 'đặt khớp tại x = ' + GeoWidget.fmt(Q.x, 2) + ' m, xoay tương đối một đơn vị';
      return 'cắt bằng liên kết trượt tại x = ' + GeoWidget.fmt(Q.x, 2) + ' m, hai mép lệch nhau một đơn vị, giữ song song';
    }
    function loadText() {
      var want = st.sign === 'pos' ? 1 : -1, parts = [];
      runs.forEach(function (r) { if (r[2] === want && r[1] - r[0] > 0.05) parts.push(GeoWidget.fmt(r[0], 1) + '–' + GeoWidget.fmt(r[1], 1) + ' m'); });
      return parts.length ? parts.join('; ') : 'không đoạn nào';
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 4.2, 31.5, -4.4], axis: false, grid: false, keepAspect: false, ratio: 0.5, maxH: 380,
      hint: 'Trên: dầm và hoạt tải (đỏ) đặt theo mục tiêu. Dưới: hình dạng đường ảnh hưởng (Müller-Breslau), cam là phần dương, xanh là phần âm. Tung độ đã chuẩn hoá: chỉ đọc hình dạng.', aria: 'Đường ảnh hưởng định tính của dầm liên tục' });
    function draw(board, C) {
      var Ltot = cb.L, s = 30 / Ltot, X = function (x) { return x * s; }, M = GeoWidget.mech(board, C), Q = q(), sz = 0.42;
      var yb = 2.2, y0 = -1.4, mx = 1e-12;
      il.forEach(function (p) { if (isFinite(p[1])) mx = Math.max(mx, Math.abs(p[1])); });
      var k = 2.2 / mx, want = st.sign === 'pos' ? 1 : -1;
      // hoạt tải
      runs.forEach(function (r) {
        if (r[2] !== want || r[1] - r[0] < 0.05) return;
        M.poly([[X(r[0]), yb + 0.12], [X(r[0]), yb + 0.9], [X(r[1]), yb + 0.9], [X(r[1]), yb + 0.12]], { fill: C.red, opacity: 0.25, color: C.red, width: 1 });
        var nA = Math.max(1, Math.round((r[1] - r[0]) * s / 1.2));
        for (var i = 0; i <= nA; i++) { var xa = X(r[0] + (r[1] - r[0]) * i / nA); board.create('arrow', [[xa, yb + 0.9], [xa, yb + 0.15]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.3, lastArrow: { type: 2, size: 3 } }); }
      });
      M.line([X(0), yb], [X(Ltot), yb], { width: 4 });
      cb.supX.forEach(function (x, i) { if (i === 0) M.pin([X(x), yb], sz); else M.roller([X(x), yb], sz); M.text([X(x), yb - 1.15], String(i), { color: C.muted, size: 12 }); });
      // giải phóng
      if (Q.t === 'R') M.force([X(cb.supX[Q.s]), yb - 1.9], [X(cb.supX[Q.s]), yb - 0.95], '', { color: C.purple, width: 2.5 });
      else { M.dot([X(Q.x), yb], { size: 5, color: C.purple, fill: C.bg }); M.line([X(Q.x), yb + 1.2], [X(Q.x), y0 - 2.6], { color: C.purple, width: 1, dash: 2 }); }
      // đường ảnh hưởng
      M.line([X(0), y0], [X(Ltot), y0], { color: C.muted, width: 1 });
      runs.forEach(function (r) {
        if (!r[2]) return;
        var poly = [[X(r[0]), y0]];
        il.forEach(function (p) { if (p[0] >= r[0] - 1e-9 && p[0] <= r[1] + 1e-9) poly.push([X(p[0]), y0 + p[1] * k]); });
        poly.push([X(r[1]), y0]);
        if (poly.length > 2) M.poly(poly, { fill: r[2] > 0 ? C.fillOrange : C.fillBlue, opacity: 1, color: 'none', width: 0 });
      });
      board.create('curve', [il.map(function (p) { return X(p[0]); }), il.map(function (p) { return y0 + p[1] * k; })], { strokeColor: C.text, strokeWidth: 2.4, fixed: true, highlight: false });
      M.text([X(0) + 0.1, y0 - 2.7], 'ĐAH (hình dạng, tung độ chuẩn hoá)', { color: C.muted, size: 12, ax: 'left' });
    }
    function redraw() {
      var Q = compute();
      out('rel', relText(Q));
      out('load', loadText());
      if (B) { B.build(draw); }
    }
    redraw();
    el.__debug = function () { return { st: st, runs: runs, il: il }; };
  });
})();
