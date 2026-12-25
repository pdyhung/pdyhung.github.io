/* ch04_ve_V.js — Đi dọc dầm 8 m, vẽ dần biểu đồ lực cắt. */
(function () {
  'use strict';
  var L = 8;
  GeoWidget.register('ch04_ve_V', function (ui, el) {
    var dau = { P1: 16, a: 2, P2: 8, b: 6, q: 0, c: 0, d: 4, x: 8 }, st = Object.assign({}, dau), inp = {}, S, m, B, chay = false, truoc = null;
    var slx = ui.slider({ label: 'Bút đang ở x', min: 0, max: L, step: 0.02, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { chay = false; st.x = v; ve(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { if (st.x >= L) st.x = 0; chay = true; truoc = null; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { chay = false; st = Object.assign({}, dau); Object.keys(inp).forEach(function (k) { inp[k].value = st[k]; }); S.api && S.api.resetView(); ve(); }, 'btn secondary');
    var g = ui.group('Tải trọng');
    [['P1', 'P₁ (kN)', 0, 30], ['a', 'vị trí P₁ (m)', 0.5, 7.5], ['P2', 'P₂ (kN)', 0, 30], ['b', 'vị trí P₂ (m)', 0.5, 7.5], ['q', 'q (kN/m)', 0, 8], ['c', 'q từ (m)', 0, 8], ['d', 'q đến (m)', 0, 8]].forEach(function (d) {
      inp[d[0]] = ui.number({ label: d[1], value: st[d[0]], min: d[2], max: d[3], onChange: function (v) { st[d[0]] = v; ve(); } }, g);
    });
    var out = ui.readout([['R', 'A_y ; B_y'], ['V', 'V tại bút'], ['z', 'V = 0 tại x'], ['n', 'Bút đang làm gì']]);
    function tinh() { m = { L: L, A: 0, B: L, P: [[st.a, st.P1], [st.b, st.P2]], q: [[Math.min(st.c, st.d), Math.max(st.c, st.d), st.q, st.q]] }; B = KC.beam(m); }
    tinh();
    S = CH04.stack(ui, function () { return { m: m, B: B, x: st.x, den: st.x }; }, { noM: true, aria: 'Dầm và biểu đồ lực cắt vẽ dần' });
    var pan = CO.panel(ui), cu = '';
    function ve() {
      tinh(); slx.set(st.x);
      var x = st.x, V = x <= 0 ? B.V(0, 1) : B.V(x, -1), lo = Math.min(st.c, st.d), hi = Math.max(st.c, st.d), n;
      if ((st.P1 && Math.abs(x - st.a) < 0.03) || (st.P2 && Math.abs(x - st.b) < 0.03)) n = 'gặp lực tập trung: nhảy xuống';
      else if (x >= L - 1e-6) n = 'đến B: nhảy lên B_y, khép về 0'; else if (x <= 1e-6) n = 'tại A: nhảy lên A_y';
      else n = st.q && x > lo && x < hi ? 'đoạn có tải đều: đi xuống đều' : 'không tải: đi ngang';
      out('R', CO.s(B.R[0].F, 2) + ' ; ' + CO.s(B.R[1].F, 2) + ' kN'); out('V', CO.s(V, 2) + ' kN'); out('n', n);
      out('z', B.zeros.length ? B.zeros.map(function (z) { return CO.s(z, 2); }).join(' ; ') + ' m' : '—');
      var h = '$$A_y = ' + CO.n(B.R[0].F, 2) + '\\text{ kN},\\quad B_y = ' + CO.n(B.R[1].F, 2) + '\\text{ kN}$$';
      if (h !== cu) { cu = h; pan(h); }
      S.update();
    }
    ve();
    ui.loop(function (t) {
      if (!chay) return; if (truoc == null) { truoc = t; return; }
      st.x = Math.min(L, st.x + (t - truoc) / 1000 * 1.4); truoc = t; if (st.x >= L) chay = false; ve();
    });
    el.__debug = function () { return Object.assign({ V: B.V(st.x, -1) }, st); };
  });
})();
