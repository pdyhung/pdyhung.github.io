/* ch04_xuong_dam.js — Xưởng dầm: gối đơn / đầu thừa, công xôn, dầm có khớp; tự nhập tải. */
(function () {
  'use strict';
  GeoWidget.register('ch04_xuong_dam', function (ui, el) {
    var dau = { loai: 'khop', L: 7, xa: 0, xb: 7, h: 3, P1: 10, x1: 1.5, P2: 0, x2: 5, q: 8, c: 3, d: 7, w: 0, M0: 0, xm: 5 }, st = Object.assign({}, dau), inp = {}, S, m, B;
    var sel = ui.select({ label: 'Loại dầm', value: st.loai, options: [['goi', 'Hai gối (có thể có đầu thừa)'], ['cx', 'Công xôn ngàm trái'], ['khop', 'Ngàm trái + khớp + gối phải']], onChange: function (v) { st.loai = v; ve(); } });
    function nhom(title, ds) {
      var g = ui.group(title);
      ds.forEach(function (d) { inp[d[0]] = ui.number({ label: d[1], value: st[d[0]], min: d[2], max: d[3], onChange: function (v) { st[d[0]] = v; ve(); } }, g); });
    }
    nhom('Dầm (m)', [['L', 'Chiều dài L', 3, 12], ['xa', 'Gối A tại', 0, 12], ['xb', 'Gối B tại', 0, 12], ['h', 'Khớp C tại', 0.5, 11.5]]);
    nhom('Lực tập trung (kN, m)', [['P1', 'P₁', -40, 40], ['x1', 'vị trí P₁', 0, 12], ['P2', 'P₂', -40, 40], ['x2', 'vị trí P₂', 0, 12]]);
    nhom('Tải phân bố (kN/m)', [['q', 'tải đều q', 0, 20], ['w', 'tam giác tăng tới', 0, 20], ['c', 'từ (m)', 0, 12], ['d', 'đến (m)', 0, 12]]);
    nhom('Ngẫu lực', [['M0', 'M (kN·m, ngược kim dương)', -60, 60], ['xm', 'vị trí M (m)', 0, 12]]);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.loai; Object.keys(inp).forEach(function (k) { inp[k].value = st[k]; }); S.api && S.api.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực'], ['V', '|V| lớn nhất'], ['Mx', 'M lớn nhất'], ['Mn', 'M nhỏ nhất'], ['thep', 'Thép chịu kéo']]);
    function kep(k, a, b) { var v = CH04.clamp(st[k], a, b); if (v !== st[k]) { st[k] = v; inp[k].value = v; } }
    function tinh() {
      var L = st.L; ['x1', 'x2', 'xm', 'c', 'd'].forEach(function (k) { kep(k, 0, L); });
      kep('xa', 0, L - 0.5); kep('xb', st.xa + 0.5, L); kep('h', 0.5, L - 0.5);
      var lo = Math.min(st.c, st.d), hi = Math.max(st.c, st.d), q = [];
      if (st.q > 0 && hi > lo) q.push([lo, hi, st.q, st.q]);
      if (st.w > 0 && hi > lo) q.push([lo, hi, 0, st.w]);
      m = { L: L, P: [[st.x1, st.P1], [st.x2, st.P2]], q: q, M0: [[st.xm, st.M0]] };
      if (st.loai === 'goi') { m.A = st.xa; m.B = st.xb; }
      else { m.fixed = 0; if (st.loai === 'khop') { m.khop = [st.h]; m.roller = [L]; } }
      B = CH04.solve(m);
    }
    tinh();
    S = CH04.stack(ui, function () { return { m: m, B: B, x: null }; }, { aria: 'Xưởng dầm' });
    var t = function (v) { return CO.s(Math.abs(v) < 5e-3 ? 0 : v, 2); };
    function ve() {
      tinh();
      var an = { goi: ['h'], cx: ['h', 'xa', 'xb'], khop: ['xa', 'xb'] }[st.loai];
      ['h', 'xa', 'xb'].forEach(function (k) { inp[k].parentNode.style.display = an.indexOf(k) >= 0 ? 'none' : ''; });
      var e = CH04.ex(B, 'M'), v = CH04.ex(B, 'V'), R;
      if (st.loai === 'goi') R = 'A = ' + t(B.R[0].F) + ' kN ; B = ' + t(B.R[1].F) + ' kN';
      else R = 'A = ' + t(B.R[0].F) + ' kN ; mômen ngàm = ' + t(B.R[0].M) + ' kN·m' + (st.loai === 'khop' ? ' ; B = ' + t(B.RB) + ' kN' : '');
      out('R', R); out('V', t(Math.max(v.max.v, -v.min.v)) + ' kN'); out('Mx', t(e.max.v) + ' kN·m' + (e.max.v > 1e-6 ? ' tại x = ' + t(e.max.x) + ' m' : '')); out('Mn', t(e.min.v) + ' kN·m' + (e.min.v < -1e-6 ? ' tại x = ' + t(e.min.x) + ' m' : ''));
      out('thep', e.max.v > 1e-6 && e.min.v < -1e-6 ? 'cả dưới (vùng M > 0) và trên (vùng M < 0)' : e.max.v > 1e-6 ? 'phía dưới' : e.min.v < -1e-6 ? 'phía trên' : '—');
      S.update();
    }
    ve();
    el.__debug = function () { var e = CH04.ex(B, 'M'); return Object.assign({ Mmax: e.max.v, Mmin: e.min.v, R: B.R }, st); };
  });
})();
