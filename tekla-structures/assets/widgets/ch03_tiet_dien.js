/* ch03_tiet_dien.js — Tiết diện H: nhập h, b, tw, tf, chiều dài → hình 3D cột đúng tỷ lệ + A, kg/m, khối lượng. Dùng tk3d. */
(function () {
  'use strict';
  var PRE = { h300: [300, 150, 6.5, 9], h350: [350, 175, 7, 11], h250: [250, 125, 6, 9], fc: [250, 200, 6, 8], h200: [200, 100, 5.5, 8], cus: null };
  GeoWidget.register('ch03_tiet_dien', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var key0 = el.getAttribute('data-preset') || 'h300';
    var st = { h: PRE[key0][0], b: PRE[key0][1], tw: PRE[key0][2], tf: PRE[key0][3], L: +(el.getAttribute('data-L') || 6), ok: true };
    var inputs = {};
    var sel = TK.selectIn(ui, { label: 'Tiết diện mẫu', value: key0, options: [['h300', 'H-300X150X6.5X9 (cột BT-01)'], ['h350', 'H-350X175X7X11 (cột giữa)'], ['h250', 'H-250X125X6X9 (dầm BT-01)'], ['fc', 'H-250X200X6X8 (tổ hợp BT-02)'], ['h200', 'H-200X100X5.5X8 (sàn thao tác)'], ['cus', 'Tự nhập']], onChange: function (v) {
      if (PRE[v]) { st.h = PRE[v][0]; st.b = PRE[v][1]; st.tw = PRE[v][2]; st.tf = PRE[v][3]; sync(); draw(); }
    } });
    var g = ui.group('Tiết diện (mm) và chiều dài (m)');
    function mk(k, label, min, max, step) {
      inputs[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: step, onChange: function (v) { st[k] = v; sel.value = 'cus'; draw(); } }, g);
    }
    mk('h', 'Chiều cao h', 100, 800, 1); mk('b', 'Bề rộng cánh b', 50, 400, 1); mk('tw', 'Dày bụng tw', 3, 30, 0.5); mk('tf', 'Dày cánh tf', 4, 40, 0.5); mk('L', 'Chiều dài cột L (m)', 0.5, 20, 0.1);
    function sync() { ['h', 'b', 'tw', 'tf', 'L'].forEach(function (k) { inputs[k].value = st[k]; inputs[k].classList.remove('invalid'); }); }
    var out = ui.readout([['name', 'Tên profile (Tekla)'], ['A', 'Diện tích A'], ['kg', 'Đơn trọng g'], ['m', 'Khối lượng cột'], ['fl', 'Cánh / bụng trong A'], ['chk', 'Kiểm tra']]);
    var S = GeoWidget.scene3d(ui, { cam: [2.9, 1.8, 3.4], aria: 'Cột thép H ba chiều' });
    var grp = null;
    function pname() { return 'H-' + TK.f(st.h, 1).replace(',', '.') + 'X' + st.b + 'X' + TK.f(st.tw, 1).replace(',', '.') + 'X' + TK.f(st.tf, 1).replace(',', '.'); }
    function draw(reset) {
      var ok = st.tw < st.b && 2 * st.tf < st.h && st.tw > 0 && st.tf > 0;
      st.ok = ok;
      var A = 2 * st.b * st.tf + (st.h - 2 * st.tf) * st.tw, kg = A * 7850e-6;
      out('name', ok ? pname() : '—');
      out('A', ok ? f(A, 1) + ' mm²' : '—');
      out('kg', ok ? f(kg, 2) + ' kg/m' : '—');
      out('m', ok ? f(kg * st.L, 2) + ' kg (L = ' + f(st.L, 1) + ' m)' : '—');
      out('fl', ok ? f(100 * 2 * st.b * st.tf / A, 1) + '% / ' + f(100 * (st.h - 2 * st.tf) * st.tw / A, 1) + '%' : '—');
      out('chk', ok ? 'Hợp lệ (tw < b, 2tf < h)' : 'Sai: cần tw < b và 2tf < h');
      if (!S) return;
      var d = Math.max(st.h, st.b) / 1000;
      S.setView(1.25 + d, -0.65, { reset: !grp || reset });
      if (grp) S.dispose(grp);
      grp = new THREE.Group(); S.scene.add(grp);
      grp.position.fromArray(TK.P(0, 0, -0.5));
      if (!ok) return;
      TK.member(S, grp, [0, 0, 0], [0, 0, 1], pname(), { rot: 90, color: TK.COL.column });
      var hh = st.h / 2000, bb = st.b / 2000;
      grp.add(S.label('h = ' + f(st.h, 1), TK.P(hh + 0.12, 0, 1.06), 0.1));
      grp.add(S.label('b = ' + f(st.b, 1), TK.P(0, -bb - 0.14, 1.06), 0.1));
      grp.add(S.label('tw = ' + f(st.tw, 1) + '  tf = ' + f(st.tf, 1), TK.P(0, 0, 1.2), 0.09));
    }
    draw(true);
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { var A = 2 * st.b * st.tf + (st.h - 2 * st.tf) * st.tw; return { st: st, A: A, kg: A * 7850e-6 }; };
  });
})();
