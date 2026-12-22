/* ch03_tao.js — Make Component: chọn đủ hay thiếu mặt, ô Replace selection with component, kết quả sau Create (3D). */
(function () {
  'use strict';
  GeoWidget.register('ch03_tao', function (ui, el) {
    var NAMES = ['Trước', 'Sau', 'Trái', 'Phải', 'Trên', 'Đáy'];
    var st = { sel: [true, true, true, true, true, false], rep: false, made: false, forced: false, moved: false };
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 2.4, 3.8], aria: 'Khối hộp; mặt đang chọn tô xanh, sau khi tạo component khối chuyển dời để kiểm tra' }), g = null;
    var W = 1.6, D = 1.2, H = 1.2;
    var F = [
      [[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], [[W, D, 0], [0, D, 0], [0, D, H], [W, D, H]], [[0, D, 0], [0, 0, 0], [0, 0, H], [0, D, H]],
      [[W, 0, 0], [W, D, 0], [W, D, H], [W, 0, H]], [[0, 0, H], [W, 0, H], [W, D, H], [0, D, H]], [[0, D, 0], [W, D, 0], [W, 0, 0], [0, 0, 0]]];
    var boxes = [], repBox;
    function count() { return st.sel.filter(Boolean).length; }
    function auto() { st.rep = count() === 6; st.made = false; st.moved = false; repBox.checked = st.rep; }
    function draw(reset) {
      var n = count(), inComp = st.made && st.rep;
      out('n', n + ' / 6 mặt' + (n < 6 ? ' — còn sót mặt ' + NAMES.filter(function (_, i) { return !st.sel[i]; }).join(', ').toLowerCase() : ''));
      out('rep', st.rep ? 'Đang tích' : 'Không tích' + (n < 6 ? ' (dấu hiệu chọn thiếu)' : ''));
      out('list', st.made ? 'Có 1 định nghĩa trong khay Components ▸ In Model' : 'Chưa tạo');
      out('res', !st.made ? 'Bấm Create để xem' : inComp ? (n === 6 ? 'Khối trong mô hình là một component' : 'Chỉ ' + n + ' mặt thành component, mặt còn lại nằm ngoài') : 'Định nghĩa được lưu nhưng khối vẫn là cạnh, mặt rời');
      out('mv', !st.moved ? '—' : (inComp && n === 6 ? 'Cả khối đi theo' : inComp ? 'Phần component đi, mặt sót ở lại' : 'Chỉ mặt nhấp đi, khối bị méo'));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(2.4, -0.6, { reset: reset });
      var G = new THREE.Group(); G.position.fromArray([-W / 2, -H / 2, D / 2]); g.add(G);
      var dx = st.moved ? 1.0 : 0;
      F.forEach(function (face, i) {
        var mv = st.moved && (inComp ? st.sel[i] : i === 4);
        var pts = face.map(function (p) { return [p[0] + (mv ? dx : 0), p[1], p[2]]; });
        SK.face(S, G, pts, { color: (st.sel[i] && !st.made) ? 0x9db8ff : 0xffffff, opacity: i === 0 || i === 4 || i === 3 ? 0.92 : 1, select: st.sel[i] && !st.made });
      });
      if (inComp) SK.bbox(S, G, [dx - 0.02, -0.02, -0.02], [dx + W + 0.02, D + 0.02, n === 6 ? H + 0.02 : H], 0x0050ff);
    }
    var a = ui.group('Mặt đang chọn');
    NAMES.forEach(function (nm, i) { boxes[i] = ui.checkbox(nm, st.sel[i], function (v) { st.sel[i] = v; auto(); draw(false); }, a); });
    var row = ui.row('Thao tác');
    ui.button(row, 'Nhấp 3 lần (chọn cả khối)', function () { st.sel = st.sel.map(function () { return true; }); boxes.forEach(function (b) { b.checked = true; }); auto(); draw(false); }, 'btn secondary');
    repBox = ui.checkbox('Replace selection with component', st.rep, function (v) { st.rep = v; st.made = false; st.moved = false; draw(false); });
    var row2 = ui.row('Hộp Create Component');
    ui.button(row2, 'Create', function () { st.made = true; st.moved = false; draw(false); });
    ui.button(row2, 'Thử Move', function () { if (st.made) { st.moved = !st.moved; draw(false); } }, 'btn secondary');
    var out = ui.readout([['n', 'Vùng chọn'], ['rep', 'Ô Replace selection'], ['list', 'Bảng Components'], ['res', 'Kết quả'], ['mv', 'Khi Move']]);
    draw(true);
    el.__debug = function () { return st; };
  });
})();
