/* ch04_ve_M.js — Biểu đồ V và M của dầm gối đơn 6 m; lật được quy ước vẽ M. */
(function () {
  'use strict';
  var L = 6;
  GeoWidget.register('ch04_ve_M', function (ui, el) {
    var dau = { q: 4, d: 3, P: 6, a: 4.5, M0: 0, c: 4, lat: false }, st = Object.assign({}, dau), sl = {}, S, m, B, chk;
    function s(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    s('q', 'Tải đều q', 0, 8, 0.5, 'kN/m'); s('d', 'q phủ từ A đến', 0.5, 6, 0.1, 'm'); s('P', 'Lực P', 0, 24, 1, 'kN'); s('a', 'Vị trí P', 0.5, 5.5, 0.1, 'm'); s('M0', 'Ngẫu lực (dương: ngược kim)', -30, 30, 1, 'kN·m'); s('c', 'Vị trí ngẫu lực', 0.5, 5.5, 0.1, 'm');
    chk = ui.checkbox('Vẽ M dương lên trên (kiểu Anh–Mỹ)', st.lat, function (v) { st.lat = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); chk.checked = false; S.api && S.api.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực A ; B'], ['x', 'V = 0 (đổi dấu) tại x'], ['Mx', 'M lớn nhất'], ['Mn', 'M nhỏ nhất'], ['qu', 'Quy ước đang vẽ']]);
    function tinh() { m = { L: L, A: 0, B: L, q: [[0, st.d, st.q, st.q]], P: [[st.a, st.P]], M0: [[st.c, st.M0]] }; B = KC.beam(m); }
    tinh();
    S = CH04.stack(ui, function () { return { m: m, B: B, x: null, lat: st.lat }; });
    function ve() {
      tinh(); var e = CH04.ex(B, 'M');
      out('R', CO.s(B.R[0].F, 2) + ' ; ' + CO.s(B.R[1].F, 2) + ' kN');
      out('x', B.zeros.length ? B.zeros.map(function (z) { return CO.s(z, 3) + ' m'; }).join(' ; ') : '—');
      out('Mx', CO.s(e.max.v, 2) + ' kN·m tại x = ' + CO.s(e.max.x, 2) + ' m'); out('Mn', CO.s(e.min.v, 2) + ' kN·m' + (e.min.v < -1e-6 ? ' tại x = ' + CO.s(e.min.x, 2) + ' m' : ''));
      out('qu', st.lat ? 'M dương lên trên' : 'về phía thớ căng (M dương xuống dưới)');
      S.update();
    }
    ve();
    el.__debug = function () { var e = CH04.ex(B, 'M'); return Object.assign({ Mmax: e.max.v, xMmax: e.max.x }, st); };
  });
})();
