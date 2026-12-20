(function () {
  'use strict';
  /* Widget ch04_do_manh: so độ mảnh của cột với giới hạn bỏ qua uốn dọc.
     TCVN 5574:2018: λ = l0/i ≤ 14 (chữ nhật i = 0,289h).
     ACI 318-19 (6.2.5.1): khung không giằng k·lu/r ≤ 22; khung có giằng k·lu/r ≤ 34 + 12(M1/M2) và ≤ 40,
     M1/M2 âm khi cột uốn cong một chiều, dương khi uốn cong hai chiều; r = 0,3h (6.2.5.2).
     Cấu hình: {"h":450, "lu":3.9, "k":1.0, "sway":false, "m":-0.6} */
  GeoWidget.register('ch04_do_manh', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { h: cfg.h || 450, lu: cfg.lu || 3.9, k: cfg.k || 1.0, sway: !!cfg.sway, m: cfg.m != null ? cfg.m : -0.6 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.sway = ui.select({ label: 'Khung', value: st.sway ? '1' : '0', options: [['0', 'Có giằng (không chuyển vị ngang)'], ['1', 'Không giằng (có chuyển vị ngang)']], onChange: function (v) { st.sway = v === '1'; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h theo phương uốn', min: 200, max: 1000, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.lu = ui.slider({ label: 'Chiều dài cột lu (TCVN: l)', min: 2, max: 9, step: 0.1, decimals: 1, value: st.lu, unit: 'm', onInput: function (v) { st.lu = v; redraw(); } });
    W.k = ui.slider({ label: 'Hệ số k (TCVN: ψ)', min: 0.5, max: 2.5, step: 0.05, decimals: 2, value: st.k, onInput: function (v) { st.k = v; redraw(); } });
    W.m = ui.slider({ label: 'Tỉ số M₁/M₂ (âm: cong một chiều)', min: -1, max: 1, step: 0.05, decimals: 2, value: st.m, onInput: function (v) { st.m = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      W.sway.value = st.sway ? '1' : '0'; W.h.set(st.h); W.lu.set(st.lu); W.k.set(st.k); W.m.set(st.m);
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['t', 'TCVN: λ = l₀/i (i = 0,289h) ; l₀/h'], ['tk', 'TCVN: kết luận'], ['a', 'ACI: k·lu/r (r = 0,3h) ; giới hạn'], ['ak', 'ACI: kết luận'], ['cv', 'Dạng uốn của cột']]);
    var g = {};
    function solve() {
      g.l0 = st.k * st.lu * 1000;
      g.lam = g.l0 / (st.h / Math.sqrt(12));
      g.slA = g.l0 / (0.3 * st.h);
      g.lim = L.aci.slenderLimit(st.sway, st.m);
    }
    var Y1 = 70;
    var B = GeoWidget.board2d(ui, { bbox: [-1.25, Y1 * 1.08, 2.05, -Y1 * 0.14], axis: false, grid: false, keepAspect: false, ratio: 0.72, maxH: 500,
      hint: 'Trục ngang: M₁/M₂ · Trục đứng: độ mảnh · Đường xanh: giới hạn ACI (có giằng), cam: 22 (không giằng), lục: λ = 14 (TCVN) · Bên phải: dạng uốn', aria: 'Biểu đồ giới hạn độ mảnh theo TCVN và ACI' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), k;
      // lưới
      for (k = 0; k <= Y1; k += 10) { Mh.line([-1, k], [1, k], { color: C.border, width: 1 }); Mh.text([-1.03, k], String(k), { size: 11, color: C.muted, ax: 'right' }); }
      for (k = -1; k <= 1.001; k += 0.5) { Mh.line([k, 0], [k, Y1], { color: C.border, width: 1 }); Mh.text([k, -Y1 * 0.035], F(k, 1), { size: 11, color: C.muted, ay: 'top' }); }
      Mh.line([-1, 0], [1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, 0], [0, Y1], { color: C.muted, width: 1 });
      Mh.text([1, -Y1 * 0.1], 'M₁/M₂', { size: 12, color: C.muted, ax: 'right' });
      Mh.text([-0.5, -Y1 * 0.1], 'cong một chiều', { size: 11, color: C.muted });
      Mh.text([0.5, -Y1 * 0.1], 'cong hai chiều', { size: 11, color: C.muted });
      // giới hạn ACI có giằng: 34 + 12x, chặn 40 (gãy tại x = 0,5)
      board.create('curve', [[-1, 0.5, 1], [22, 40, 40]], { strokeColor: C.blue, strokeWidth: st.sway ? 1.5 : 3.5, dash: st.sway ? 2 : 0, fixed: true, highlight: false });
      Mh.text([0.05, 36.8], '34 + 12M₁/M₂', { size: 12, color: C.blue, ax: 'right', ay: 'bottom' });
      Mh.text([0.98, 41], '40', { size: 12, color: C.blue, ax: 'right', ay: 'bottom' });
      Mh.line([-1, 22], [1, 22], { color: C.orange, width: st.sway ? 3.5 : 1.5, dash: st.sway ? 0 : 2 });
      Mh.text([0.98, 20.5], '22 (không giằng)', { size: 12, color: C.orange, ax: 'right', ay: 'top' });
      Mh.line([-1, 14], [1, 14], { color: C.green, width: 2 });
      Mh.text([0.98, 12.5], 'λ = 14 (TCVN)', { size: 12, color: C.green, ax: 'right', ay: 'top' });
      // điểm cột
      var yA = Math.min(g.slA, Y1), okA = g.slA <= g.lim;
      Mh.dot([st.m, yA], { color: okA ? C.green : C.red, size: 6 });
      Mh.text([st.m + (st.m > 0.4 ? -0.03 : 0.03), yA - 1.5], 'ACI: ' + F(g.slA, 1), { size: 12, color: okA ? C.green : C.red, ax: st.m > 0.4 ? 'right' : 'left', ay: 'top' });
      var yT = Math.min(g.lam, Y1);
      Mh.line([-1, yT], [1, yT], { color: C.purple, width: 1.5, dash: 3 });
      Mh.text([st.m > 0 ? -0.98 : 0.98, yT + 0.8], 'TCVN: λ = ' + F(g.lam, 1), { size: 12, color: C.purple, ax: st.m > 0 ? 'left' : 'right', ay: 'bottom' });
      // sơ đồ cột và dạng uốn (bên phải)
      var cx = 1.62, y0 = 8, y1 = 58, amp = 0.22, n = 40, xs = [], ys = [], i;
      var r = st.m; // M1 = r·M2 ; M2 ở đầu trên
      for (i = 0; i <= n; i++) {
        var t = i / n, w; // t = 0 chân, 1 đầu trên; độ võng do mômen hai đầu (biểu đồ M tuyến tính)
        // ACI: cong một chiều khi r < 0 (hai mômen đầu cùng làm căng một phía)
        var Mb = -r, Mt = 1; // mômen theo cùng quy ước thớ căng: cong một chiều → cùng dấu
        w = ((2 * Mb + Mt) * t - 3 * Mb * t * t + (Mb - Mt) * t * t * t) / 6; // võng dầm đơn giản do mômen đầu tuyến tính
        xs.push(cx + amp * 8 * w); ys.push(y0 + (y1 - y0) * t);
      }
      Mh.line([cx, y0], [cx, y1], { color: C.border, width: 6 });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3.5, fixed: true, highlight: false });
      Mh.text([cx, y1 + 6], 'M₂ = 1', { size: 12 });
      Mh.text([cx, y0 - 5], 'M₁ = ' + F(Math.abs(r), 2), { size: 12 });
      Mh.text([cx, Y1 * 1.03], r < 0 ? 'cong một chiều' : r > 0 ? 'cong hai chiều' : 'M₁ = 0', { size: 12, color: C.muted });
      Mh.dot([cx, y0], { size: 3 }); Mh.dot([cx, y1], { size: 3 });
    }
    function redraw() {
      solve();
      out('t', F(g.lam, 1) + ' ; ' + F(g.l0 / st.h, 2));
      out('tk', g.lam <= 14 ? 'λ ≤ 14: bỏ qua uốn dọc (η = 1)' : 'λ > 14: phải xét uốn dọc (tính η)');
      out('a', F(g.slA, 1) + ' ; ' + F(g.lim, 1) + (st.sway ? ' (không giằng)' : ' (có giằng)'));
      out('ak', g.slA <= g.lim ? 'Bỏ qua hiệu ứng bậc hai (cột ngắn)' : 'Phải xét hiệu ứng bậc hai (phóng đại mômen, Chương 6)');
      out('cv', st.m < 0 ? 'Cong một chiều (M₁/M₂ < 0): bất lợi hơn' : st.m > 0 ? 'Cong hai chiều (M₁/M₂ > 0): có điểm uốn trong cột' : 'Một đầu không có mômen');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { lam: g.lam, slA: g.slA, lim: g.lim }; };
    redraw();
  });
})();
