/* ch02_duc_khoi.js — Đục lỗ cửa bằng Push/Pull: đẩy chưa tới, đúng mặt sau (On Face), đẩy quá thành khối lồi phía sau. */
(function () {
  'use strict';
GeoWidget.register('ch02_duc_khoi', function (ui, el) {
    var f = SK.f, st = { t: 200, d: 100, back: false };
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 1.9, 4.6], aria: 'Tường có ô cửa đang được đẩy vào' }), g = null;
    var G0 = ui.group('Tường (mm)');
    ui.number({ label: 'Độ dày tường', value: st.t, min: 100, max: 500, step: 10, onChange: function (v) { st.t = v; draw(false); } }, G0);
    var sl = ui.slider({ label: 'Đẩy ô cửa vào', min: 0, max: 900, step: 10, value: st.d, unit: ' mm', onInput: function (v) { st.d = v; draw(false); } });
    var row = ui.row('Thử');
    ui.button(row, 'Đúng mặt sau', function () { st.d = st.t; sl.set(st.d); draw(false); }, 'chip');
    ui.button(row, 'Đẩy quá tay', function () { st.d = st.t + 500; sl.set(st.d); draw(false); }, 'chip');
    ui.checkbox('Xem từ phía sau tường', st.back, function (v) { st.back = v; draw(false); });
    var out = ui.readout([['d', 'Ô Distance'], ['tt', 'Con trỏ / nhãn'], ['kq', 'Kết quả']]);
    function draw(reset) {
      var t = st.t / 1000, d = st.d / 1000;
      var state = st.d === st.t ? 'thung' : st.d < st.t ? 'lom' : 'loi';
      out('d', f(st.d, 0) + ' mm');
      out('tt', state === 'thung' ? 'On Face (mặt sau nhấp nháy)' : state === 'lom' ? 'Chưa chạm mặt sau' : 'Đã vượt mặt sau');
      out('kq', state === 'thung' ? 'Thủng: thành lỗ cửa' : state === 'lom' ? 'Hốc lõm sâu ' + f(st.d, 0) + ' mm, còn ' + f(st.t - st.d, 0) + ' mm' : 'Khối lồi ngược ra sau ' + f(st.d - st.t, 0) + ' mm (“đeo ba lô ngược”)');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(2.7, -1.35, { reset: reset });
      var G = new THREE.Group(); G.position.y = -1.3; g.add(G); G.rotation.y = st.back ? Math.PI : 0;
      var out2 = [[-1.6, 0], [1.6, 0], [1.6, 2.6], [-1.6, 2.6]], hole = [[-0.5, 0.8], [0.5, 0.8], [0.5, 1.9], [-0.5, 1.9]];
      var y0 = -t / 2;
      /* mặt trước tường nằm ở y = y0, tường dày về phía +y */
      SK.push(S, G, out2, t, { wall: true, y: y0, holes: [hole], color: SK.COL.wall });
      if (state === 'lom') SK.push(S, G, hole, t - d, { wall: true, y: y0 + d, color: 0xbcd0ff, select: true });
      if (state === 'loi') {
        var e = d - t, y1 = y0 + t;
        var P = function (x, z, y) { return [x, y, z]; };
        [[[-0.5, 0.8], [0.5, 0.8]], [[0.5, 0.8], [0.5, 1.9]], [[0.5, 1.9], [-0.5, 1.9]], [[-0.5, 1.9], [-0.5, 0.8]]].forEach(function (s) {
          SK.face(S, G, [P(s[0][0], s[0][1], y1), P(s[1][0], s[1][1], y1), P(s[1][0], s[1][1], y1 + e), P(s[0][0], s[0][1], y1 + e)], { color: SK.COL.back });
        });
        SK.face(S, G, [P(-0.5, 0.8, y1 + e), P(0.5, 0.8, y1 + e), P(0.5, 1.9, y1 + e), P(-0.5, 1.9, y1 + e)], { color: 0xbcd0ff, select: true });
      }
      SK.dim(S, G, [1.6, y0, 0], [1.6, y0 + t, 0], f(st.t, 0), [0.35, 0, 0]);
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
