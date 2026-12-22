/* ch04 bài 6: bảng UC mẫu theo nhóm phần tử (kiểu bảng tóm tắt của bước kiểm tra cấu kiện), tổ hợp bão giả định.
   Nội lực là số liệu tự đặt để minh họa; UC tính bằng O.api.uc. Chọn một nhóm, đổi D, t, L, K và xem UC của nhóm thay đổi.
   (Giữ nội lực cố định: trong mô hình thật, đổi tiết diện làm đổi độ cứng, trọng lượng, tải sóng nên phải chạy lại phân tích.) */
(function () {
  'use strict';
  GeoWidget.register('ch04_bang_uc', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    // [mã, tên, D, t, L (m), K, N (kN, nén +), My, Mz (kN·m)]
    var BASE = [
      ['LG1', 'Chân jacket', 1524, 50, 15, 1.0, 36000, 4000, 2500],
      ['DG1', 'Giằng chéo chính', 610, 19, 14, 0.8, 4000, 300, 150],
      ['DG2', 'Giằng chéo đáy', 762, 19, 17, 0.8, 4800, 450, 200],
      ['HB1', 'Giằng ngang', 508, 12.7, 16, 0.8, 2400, 260, 100],
      ['HB2', 'Giằng ngang phụ', 406.4, 12.7, 10, 0.7, 600, 60, 30]
    ];
    var G, sel = 3, storm = true, ctl = {};
    function reset() { G = BASE.map(function (g) { return { code: g[0], name: g[1], D: g[2], t: g[3], L: g[4], K: g[5], N: g[6], My: g[7], Mz: g[8] }; }); }
    reset();
    var sG = ui.select({ label: 'Nhóm đang sửa', value: String(sel), options: BASE.map(function (g, i) { return [String(i), g[0] + ' · ' + g[1]]; }),
      onChange: function (v) { sel = +v; sync(); redraw(); } });
    ctl.D = ui.slider({ label: 'Đường kính D', min: 200, max: 2500, step: 0.1, value: G[sel].D, decimals: 1, unit: 'mm', onInput: function (v) { G[sel].D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 80, step: 0.1, value: G[sel].t, decimals: 1, unit: 'mm', onInput: function (v) { G[sel].t = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Chiều dài không giằng L', min: 2, max: 40, step: 0.1, value: G[sel].L, decimals: 1, unit: 'm', onInput: function (v) { G[sel].L = v; redraw(); } });
    ctl.K = ui.slider({ label: 'Hệ số K', min: 0.5, max: 2.1, step: 0.05, value: G[sel].K, decimals: 2, unit: '', onInput: function (v) { G[sel].K = v; redraw(); } });
    var cb = ui.checkbox(' Tổ hợp bão: tăng 1/3 ứng suất cho phép', storm, function (v) { storm = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Bảng gốc', function () { reset(); storm = true; cb.checked = true; sync(); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'Nhóm ; tiết diện ; KL/r'], ['f', 'fa ; fb (MPa)'], ['F', 'Fa ; Fb ; F′e (MPa)'], ['u', 'uc1 ; uc2 → UC'], ['amp', 'Hệ số khuếch đại 1/(1 − fa/F′e)'], ['m', 'Khối lượng nhóm trên 1 m'], ['sum', 'Toàn bảng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 6, 1.9, -0.6], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 400,
      hint: 'Thanh UC theo nhóm: xanh lá < 0,8; vàng 0,8–1,0; đỏ > 1,0. Hàng tô nền là nhóm đang sửa.', aria: 'Bảng tỉ số sử dụng theo nhóm phần tử' });
    var res = [];
    function sync() { ['D', 't', 'L', 'K'].forEach(function (k) { ctl[k].set(G[sel][k]); }); }
    function calc() {
      res = G.map(function (g) {
        var t = Math.min(g.t, g.D / 2 - 1);
        var r = O.api.uc({ D: g.D, t: t, Fy: 345, L: g.L, K: g.K, N: g.N, My: g.My, Mz: g.Mz, inc: storm ? 1.333 : 1 });
        r.t = t; r.m = O.tube(g.D, t).m; return r;
      });
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), n = G.length, Xm = 1.6;
      M.line([0, 0], [Xm, 0], { color: C.muted, width: 1.2 });
      [0, 0.5, 1, 1.5].forEach(function (v) { M.line([v, 0], [v, n + 0.1], { color: v === 1 ? C.red : C.border, width: v === 1 ? 1.5 : 0.8, dash: 2 }); M.text([v, -0.25], fmt(v, 1), { size: 12, color: v === 1 ? C.red : C.muted }); });
      G.forEach(function (g, i) {
        var y = n - i - 0.5, r = res[i], v = isFinite(r.uc) ? Math.min(r.uc, Xm) : Xm, col = L4.ucColor(C, r.uc);
        if (i === sel) M.poly([[-0.98, y - 0.45], [1.85, y - 0.45], [1.85, y + 0.45], [-0.98, y + 0.45]], { fill: C.fillPurple, color: C.purple, width: 1, opacity: 0.6 });
        M.text([-0.04, y + 0.12], g.code + ' · ' + fmt(g.D, 1) + '×' + fmt(r.t, 1), { size: 13, ax: 'right' });
        M.text([-0.04, y - 0.18], g.name, { size: 11, ax: 'right', color: C.muted });
        M.poly([[0, y - 0.28], [v, y - 0.28], [v, y + 0.28], [0, y + 0.28]], { fill: col, color: col, width: 1, opacity: 0.85 });
        M.text([v + 0.03, y], isFinite(r.uc) ? fmt(r.uc, 2) : '∞', { size: 13, ax: 'left', color: col });
      });
      M.text([Xm, -0.5], 'UC', { size: 12, color: C.muted, ax: 'right' });
    }
    function redraw() {
      calc(); var g = G[sel], r = res[sel];
      out('g', g.code + ' ; ' + fmt(g.D, 1) + '×' + fmt(r.t, 1) + ' ; ' + fmt(r.KLr, 1));
      out('f', fmt(r.fa, 1) + ' ; ' + fmt(r.fb, 1));
      out('F', fmt(r.Fa, 1) + ' ; ' + fmt(r.Fb, 1) + ' ; ' + fmt(r.Fe, 0) + (storm ? ' (đã × 1,333)' : ''));
      out('u', (isFinite(r.uc1) ? fmt(r.uc1, 3) : '∞') + ' ; ' + fmt(r.uc2, 3) + ' → ' + L4.ucText(r.uc));
      out('amp', r.mode === 'comb' && r.fa < r.Fe ? fmt(1 / (1 - r.fa / r.Fe), 3) : '— (không dùng)');
      out('m', fmt(r.m, 1) + ' kg/m (gốc ' + fmt(O.tube(BASE[sel][2], BASE[sel][3]).m, 1) + ' kg/m)');
      var nbad = res.filter(function (q) { return !(q.uc <= 1); }).length, mx = Math.max.apply(null, res.map(function (q) { return isFinite(q.uc) ? q.uc : 99; }));
      out('sum', nbad ? nbad + ' nhóm UC > 1 ✗ (lớn nhất ' + fmt(mx, 2) + ')' : 'mọi nhóm đạt ✓ (lớn nhất ' + fmt(mx, 2) + ')');
      L4.view(ui, B, [-1, G.length + 0.3, 1.9, -0.65], 0.6, 400, draw, false);
    }
    redraw();
    el.__debug = function () { return { uc: res.map(function (q) { return q.uc; }), sel: sel, storm: storm }; };
  });
})();
