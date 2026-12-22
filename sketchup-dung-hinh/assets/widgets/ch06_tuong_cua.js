/* ch06_tuong_cua.js — Dựng tường có cửa sổ: đẩy tường, đẩy bệ cửa, cộng khối P + Ctrl, đục xuyên. */
(function () {
  'use strict';
  GeoWidget.register('ch06_tuong_cua', function (ui, el) {
    var st = { step: 3, H: 3200, t: 220, sill: 950, wh: 1450, ww: 1200, cut: 220, ctrl: true };
    var S = GeoWidget.scene3d(ui, { cam: [4.2, 3, 6.5], aria: 'Đoạn tường có lỗ cửa sổ' }), g = null;
    function draw() {
      if (st.sill + st.wh > st.H - 100) st.wh = st.H - 100 - st.sill;
      var H = st.H / 1000, t = st.t / 1000, s = st.sill / 1000, h = st.wh / 1000, w = st.ww / 1000, L = 4, x0 = -w / 2, x1 = w / 2, y0 = -t / 2, y1 = t / 2;
      var cut = st.cut / 1000, state;
      if (S) {
        if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
        var W = { color: SK.COL.wall };
        [[-L / 2, x0], [x1, L / 2]].forEach(function (r) {
          if (st.step === 1) SK.face(S, g, [[r[0], y0, 0], [r[1], y0, 0], [r[1], y1, 0], [r[0], y1, 0]], {});
          else SK.box(S, g, [r[0], y0, 0], [r[1], y1, H], W);
        });
        if (st.step === 1) SK.face(S, g, [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], {});
        else if (st.step === 2) SK.box(S, g, [x0, y0, 0], [x1, y1, s], W);
        else if (!st.ctrl) SK.box(S, g, [x0, y0, 0], [x1, y1, H], W);
        else {
          SK.box(S, g, [x0, y0, 0], [x1, y1, s], W);
          SK.box(S, g, [x0, y0, s + h], [x1, y1, H], W);
          if (st.step === 3) SK.box(S, g, [x0, y0, s], [x1, y1, s + h], { color: 0xffd8a8 });
          else if (cut < t - 0.001) SK.box(S, g, [x0, y0 + cut, s], [x1, y1, s + h], { color: SK.COL.back });
          else if (cut > t + 0.001) SK.box(S, g, [x0, y1, s], [x1, y0 + cut, s + h], { color: 0xffa8a8 });
        }
        SK.man(S, g, [-L / 2 - 0.55, -0.4, 0]);
        SK.dim(S, g, [L / 2, y0, 0], [L / 2, y0, H], SK.f(st.H, 0), [0.45, 0, 0]);
        if (st.step >= 3 && st.ctrl) SK.dim(S, g, [x0, y0, 0], [x0, y0, s], SK.f(st.sill, 0), [-0.25, -0.05, 0]);
      }
      if (st.step === 1) state = 'mặt tường phẳng trên mặt bằng';
      else if (st.step === 2) state = 'hai mảng tường cao, dưới cửa đẩy đến bậu';
      else if (!st.ctrl) state = 'P không Ctrl: mảng liền, không có nét chia để đục';
      else if (st.step === 3) state = 'ba khối chồng: bậu, ô cửa (cam), dạ cửa';
      else state = st.cut < st.t ? 'đẩy thiếu ' + (st.t - st.cut) + ' mm: chỉ thành hốc' : st.cut > st.t ? 'đẩy quá ' + (st.cut - st.t) + ' mm: lòi khối ra sau' : 'thủng đúng: ô cửa xuyên tường';
      var hole = st.step === 4 && st.ctrl ? st.ww * st.wh * Math.min(st.cut, st.t) / 1e9 : 0;
      var vol = st.step === 1 ? 0 : st.step === 2 ? ((4000 - st.ww) * st.H + st.ww * st.sill) * st.t / 1e9 : 4000 * st.H * st.t / 1e9 - hole;
      out('state', state);
      out('head', st.sill + st.wh + ' mm');
      out('vol', SK.f(vol, 3) + ' m³');
    }
    ui.select({ label: 'Bước dựng', value: '3', options: [['1', '1. Mặt bằng đã phủ mặt'], ['2', '2. Đẩy tường và bậu cửa'], ['3', '3. Cộng khối đến dạ cửa, lên đỉnh'], ['4', '4. Đục ô cửa']], onChange: function (v) { st.step = +v; draw(); } });
    ui.checkbox('Giữ Ctrl khi cộng khối', st.ctrl, function (v) { st.ctrl = v; draw(); });
    var gp = ui.group('Kích thước (mm, ví dụ)');
    [['H', 'Cao tường', 2600, 4200, 100], ['t', 'Dày tường', 110, 450, 10], ['sill', 'Cao bậu cửa', 0, 1500, 50], ['wh', 'Cao ô cửa', 600, 2400, 50], ['ww', 'Rộng ô cửa', 600, 2400, 100], ['cut', 'Khoảng đẩy đục', 50, 600, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, gp);
    });
    var out = ui.readout([['state', 'Trạng thái'], ['head', 'Cao độ dạ cửa'], ['vol', 'Thể tích tường']]);
    if (S) S.setView(2.5, 0, { reset: true, targetY: 1.5 });
    draw();
    el.__debug = function () { return st; };
  });
})();
