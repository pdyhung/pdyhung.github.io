/* ch03_mach_rc.js — Nạp và phóng tụ qua điện trở: q(t), I(t), τ = RC. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_mach_rc', function (ui, el) {
    var D0 = { e: 12, R: 10, C: 100, x: 1, mode: 'nap' };
    var st = { e: D0.e, R: D0.R, C: D0.C, x: D0.x, mode: D0.mode, play: false, last: 0 };
    function tauMs() { return st.R * st.C; }            /* kΩ·μF = ms */
    function Q() { return st.e * st.C; }                /* V·μF = μC */
    function I0() { return st.e / st.R; }               /* V/kΩ = mA */
    function qn(x) { return st.mode === 'nap' ? 1 - Math.exp(-x) : Math.exp(-x); }
    function inn(x) { return Math.exp(-x); }
    function tstr(ms) { return ms >= 1000 ? f(ms / 1000, 3) + ' s' : f(ms, 2) + ' ms'; }
    var s1 = ui.slider({ label: 'Suất điện động ε', min: 1, max: 24, step: 0.5, value: st.e, decimals: 1, unit: 'V', onInput: function (v) { st.e = v; refresh(); } });
    var s2 = ui.slider({ label: 'Điện trở R', min: 1, max: 100, step: 1, value: st.R, decimals: 0, unit: 'kΩ', onInput: function (v) { st.R = v; refresh(); } });
    var s3 = ui.slider({ label: 'Điện dung C', min: 10, max: 1000, step: 10, value: st.C, decimals: 0, unit: 'μF', onInput: function (v) { st.C = v; refresh(); } });
    var s4 = ui.slider({ label: 'Thời gian t (tính theo τ)', min: 0, max: 6, step: 0.05, value: st.x, decimals: 2, unit: 'τ', onInput: function (v) { st.x = v; st.play = false; refresh(); } });
    var sel = ui.select({ label: 'Quá trình', value: st.mode, options: [['nap', 'Nạp tụ (từ q = 0)'], ['phong', 'Phóng tụ (từ tụ đã nạp đầy)']], onChange: function (v) { st.mode = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.x = 0; st.play = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.e = D0.e; st.R = D0.R; st.C = D0.C; st.x = D0.x; st.mode = D0.mode; st.play = false; sel.value = D0.mode; s1.set(D0.e); s2.set(D0.R); s3.set(D0.C); s4.set(D0.x); refresh(); }, 'btn secondary');
    var out = ui.readout([['tau', 'Hằng số thời gian τ = RC'], ['t', 'Thời điểm t'], ['q', 'Điện tích q của tụ'], ['I', 'Dòng điện I'], ['Vc', 'Hiệu điện thế tụ V_C'], ['Vr', 'Hiệu điện thế điện trở V_R'], ['W', 'Năng lượng trong tụ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 1.2, 6.4, -0.4], axis: true, grid: false, keepAspect: false, aria: 'Đồ thị điện tích và dòng điện theo thời gian trong mạch RC', hint: 'Đường xanh: q (so với giá trị cực đại) · Đường cam: I (so với I₀) · Trục ngang tính theo τ' });
    function refresh() {
      var x = st.x, qv = Q() * qn(x), iv = I0() * inn(x), vc = qv / st.C;
      out('tau', tstr(tauMs())); out('t', tstr(tauMs() * x) + ' (' + f(x) + ' τ)');
      out('q', f(qv) + ' μC (' + f(qn(x) * 100, 1) + ' % của Q)'); out('I', f(iv) + ' mA (' + f(inn(x) * 100, 1) + ' % của I₀)');
      out('Vc', f(vc) + ' V'); out('Vr', f(st.mode === 'nap' ? st.e - vc : vc) + ' V');
      out('W', f(0.5 * st.C * 1e-6 * vc * vc * 1e3, 3) + ' mJ');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return qn(x); }, 0, 6.2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { return inn(x); }, 0, 6.2], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('segment', [[1, 0], [1, 1.1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('text', [1.05, 1.07, 'x = 1 (t = τ)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('segment', [[function () { return st.x; }, 0], [function () { return st.x; }, function () { return qn(st.x); }]], { strokeColor: C.purple, dash: 2, fixed: true, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return qn(st.x); }], { name: '', size: 6, color: C.blue, fixed: true });
      board.create('point', [function () { return st.x; }, function () { return inn(st.x); }], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('text', [3.6, 0.93, 'q (xanh)'], { color: C.blue, fontSize: 13, fixed: true });
      board.create('text', [3.6, 0.83, 'I (cam)'], { color: C.orange, fontSize: 13, fixed: true });
      board.create('text', [5.6, -0.12, 't/τ'], { color: C.muted, fontSize: 13, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.play) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.x = Math.min(6, st.x + Math.min(0.1, (now - st.last) / 1000) * 0.8); st.last = now;
        s4.set(st.x); if (st.x >= 6) st.play = false; refresh();
      });
    }
    refresh();
    el.__debug = function () { var x = st.x; return { e: st.e, R: st.R, C: st.C, x: x, mode: st.mode, tauMs: tauMs(), q: Q() * qn(x), I: I0() * inn(x), Q: Q(), I0: I0() }; };
  });
})();
