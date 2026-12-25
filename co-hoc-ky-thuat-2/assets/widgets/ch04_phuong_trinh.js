/* ch04_phuong_trinh.js — Phương trình V(x), M(x) cho dầm gối đơn (P, q) và công xôn tải tam giác. */
(function () {
  'use strict';
  GeoWidget.register('ch04_phuong_trinh', function (ui, el) {
    var dau = { loai: 'don', L: 6, a: 4, P: 15, q: 0, w: 6, x: 2.5 }, st = Object.assign({}, dau), inp = {}, pan, S, m, B;
    var sel = ui.select({ label: 'Loại dầm', value: st.loai, options: [['don', 'Gối đơn: lực P và tải đều q'], ['cx', 'Công xôn ngàm phải, tải tam giác']], onChange: function (v) { st.loai = v; ve(); } });
    var g = ui.group('Số liệu (gõ rồi Enter)');
    [['L', 'Nhịp L (m)', 3, 10], ['a', 'P cách A, a (m)', 0.2, 9.8], ['P', 'Lực P (kN)', 0, 40], ['q', 'Tải đều q (kN/m)', 0, 12], ['w', 'Cường độ ở ngàm w₀ (kN/m)', 0.5, 20]].forEach(function (d) {
      inp[d[0]] = ui.number({ label: d[1], value: st[d[0]], min: d[2], max: d[3], onChange: function (v) { st[d[0]] = v; ve(); } }, g);
    });
    var slx = ui.slider({ label: 'Đọc giá trị tại x', min: 0, max: 10, step: 0.05, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.loai; Object.keys(inp).forEach(function (k) { inp[k].value = st[k]; }); S.api && S.api.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['V', 'V(x)'], ['M', 'M(x)'], ['Mm', '|M| lớn nhất']]);
    function tinh() {
      if (st.a > st.L - 0.2) { st.a = +(st.L - 0.2).toFixed(2); inp.a.value = st.a; }
      if (st.x > st.L) st.x = st.L;
      m = st.loai === 'don' ? { L: st.L, A: 0, B: st.L, P: [[st.a, st.P]], q: [[0, st.L, st.q, st.q]] } : { L: st.L, fixed: st.L, q: [[0, st.L, 0, st.w]] };
      B = KC.beam(m); slx.set(st.x);
    }
    tinh();
    S = CH04.stack(ui, function () { return { m: m, B: B, x: st.x }; });
    pan = CO.panel(ui);
    var n = function (v) { return CO.n(Math.abs(v) < 5e-4 ? 0 : v, 3); };
    function da(c) {        // ghép đa thức: [[hệ số, biến]]
      var s = ''; c.forEach(function (t) { if (Math.abs(t[0]) < 5e-4) return; var v = n(Math.abs(t[0])); if (v === '1' && t[1]) v = ''; s += (s ? (t[0] < 0 ? ' - ' : ' + ') : (t[0] < 0 ? '-' : '')) + v + t[1]; }); return s || '0';
    }
    function ve() {
      tinh();
      var x = st.x, V = B.V(x, x >= st.L ? -1 : 1), M = B.M(x, x >= st.L ? -1 : 1), e = CH04.ex(B, 'M');
      ['a', 'P', 'q'].forEach(function (k) { inp[k].parentNode.style.display = st.loai === 'don' ? '' : 'none'; }); inp.w.parentNode.style.display = st.loai === 'don' ? 'none' : '';
      out('V', CO.s(V, 2) + ' kN'); out('M', CO.s(M, 2) + ' kN·m'); out('Mm', CO.s(Math.max(e.max.v, -e.min.v), 2) + ' kN·m');
      var h;
      if (st.loai === 'don') {
        var A = B.R[0].F, q = st.q;
        h = '<p>$A_y = ' + n(A) + '$ kN, $B_y = ' + n(B.R[1].F) + '$ kN</p><p><b>Đoạn 1</b> $0 < x < ' + n(st.a) + '$:</p>$$V = ' + da([[A, ''], [-q, 'x']]) + '$$$$M = ' + da([[A, 'x'], [-q / 2, 'x^2']]) + '$$' +
          '<p><b>Đoạn 2</b> $' + n(st.a) + ' < x < ' + n(st.L) + '$:</p>$$V = ' + da([[A - st.P, ''], [-q, 'x']]) + '$$$$M = ' + da([[st.P * st.a, ''], [A - st.P, 'x'], [-q / 2, 'x^2']]) + '$$';
      } else h = '<p>$w(x) = ' + da([[st.w / st.L, 'x']]) + '$ (kN/m)</p>$$V = ' + da([[-st.w / (2 * st.L), 'x^2']]) + '$$$$M = ' + da([[-st.w / (6 * st.L), 'x^3']]) + '$$';
      pan(h); S.update();
    }
    ve();
    el.__debug = function () { return Object.assign({ V: B.V(st.x), M: B.M(st.x) }, st); };
  });
})();
