/* ch02_push_pull.js — Push/Pull: kéo thường, nhấp đúp lặp lại, Ctrl cộng khối, bắt 2 điểm cho độ đua. */
(function () {
  'use strict';
GeoWidget.register('ch02_push_pull', function (ui, el) {
    var f = SK.f, st = { mode: 'keo', h: 3000, n: 1, dbl: 0, dua: 600, pick: false };
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 2.4, 5], aria: 'Các biến thể của lệnh Push/Pull' }), g = null;
    ui.select({ label: 'Biến thể', value: st.mode, options: [['keo', 'Kéo thường (gõ khoảng cách)'], ['dup', 'Nhấp đúp: lặp khoảng cách'], ['cong', 'Ctrl: cộng khối từng tầng'], ['hai', 'Bắt 2 điểm: chép độ đua']], onChange: function (v) { st.mode = v; vis(); draw(true); } });
    var gA = ui.group('Kích thước (mm)');
    ui.number({ label: 'Khoảng kéo (tầng cao)', value: st.h, min: 200, max: 5000, step: 100, onChange: function (v) { st.h = v; draw(false); } }, gA);
    var gD = ui.group('Nhấp đúp');
    var rowD = document.createElement('div'); gD.appendChild(rowD);
    ui.button(rowD, 'Nhấp đúp mặt tiếp theo', function () { st.dbl = Math.min(3, st.dbl + 1); draw(false); }, 'btn');
    ui.button(rowD, 'Làm lại', function () { st.dbl = 0; draw(false); }, 'btn secondary');
    var gC = ui.group('Cộng khối');
    ui.number({ label: 'Số tầng', value: st.n, min: 1, max: 5, step: 1, onChange: function (v) { st.n = Math.round(v); draw(false); } }, gC);
    var gH = ui.group('Mái đua mẫu');
    ui.number({ label: 'Đoạn CD trên nhà 2 (mm)', value: st.dua, min: 200, max: 1500, step: 50, onChange: function (v) { st.dua = v; st.pick = false; draw(false); } }, gH);
    ui.checkbox('Đã chọn mặt, bắt C rồi D', false, function (v) { st.pick = v; draw(false); }, gH);
    function vis() { gD.style.display = st.mode === 'dup' ? '' : 'none'; gC.style.display = st.mode === 'cong' ? '' : 'none'; gH.style.display = st.mode === 'hai' ? '' : 'none'; gA.style.display = st.mode === 'hai' ? 'none' : ''; }
    var out = ui.readout([['d', 'Ô Distance'], ['kq', 'Kết quả'], ['v', 'Thể tích / độ đua']]);
    function draw(reset) {
      var h = st.h / 1000;
      if (st.mode === 'keo') { out('d', f(st.h, 0) + ' mm'); out('kq', 'Mặt 3 × 2 m thành khối cao ' + f(h) + ' m'); out('v', f(6 * h) + ' m³'); }
      if (st.mode === 'dup') { out('d', f(st.h, 0) + ' mm (được nhớ)'); out('kq', (st.dbl + 1) + ' khối cùng cao ' + f(h) + ' m'); out('v', f((st.dbl + 1) * 2 * h) + ' m³'); }
      if (st.mode === 'cong') { out('d', f(st.h, 0) + ' mm mỗi lần'); out('kq', st.n + ' tầng, giữa các tầng có đường phân chia; cao ' + f(st.n * h) + ' m'); out('v', f(6 * st.n * h) + ' m³'); }
      if (st.mode === 'hai') { out('d', st.pick ? f(st.dua, 0) + ' mm (lấy từ CD)' : '—'); out('kq', st.pick ? 'Mái nhà 1 đua đúng bằng nhà 2' : 'Nhà 1 chưa có mái đua: chọn mặt trước, rồi bắt 2 điểm'); out('v', 'Độ đua nhà 1: ' + (st.pick ? f(st.dua, 0) : '0') + ' mm'); }
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var G = new THREE.Group(); g.add(G);
      if (st.mode === 'keo') {
        S.setView(Math.max(h, 3) * 1.2, -h / 2, { reset: reset }); G.position.set(-1.5, -h / 2, 1);
        SK.box(S, G, [0, 0, 0], [3, 2, h]); SK.face(S, G, [[0, 0, h + 0.004], [3, 0, h + 0.004], [3, 2, h + 0.004], [0, 2, h + 0.004]], { color: 0xbcd0ff, select: true });
        SK.dim(S, G, [3, 0, 0], [3, 0, h], f(st.h, 0), [0.6, -0.2, 0]); SK.dim(S, G, [0, 0, 0], [3, 0, 0], '3000', [0, -0.6, 0]);
      } else if (st.mode === 'dup') {
        S.setView(Math.max(h * 1.1, 4.2), -h / 2, { reset: reset, targetY: -0.3 }); G.position.set(-3.25, -h / 2, 0.5);
        for (var i = 0; i < 4; i++) {
          var x = i * 1.8;
          if (i <= st.dbl) { SK.box(S, G, [x, 0, 0], [x + 1, 1, h]); } else SK.face(S, G, [[x, 0, 0], [x + 1, 0, 0], [x + 1, 1, 0], [x, 1, 0]], { color: SK.COL.back });
          G.add(S.label(i === 0 ? 'kéo tay' : i <= st.dbl ? 'nhấp đúp' : 'chưa đẩy', SK.P(x + 0.5, -0.5, 0), 0.16));
        }
        SK.dim(S, G, [0, 0, 0], [0, 0, h], f(st.h, 0), [-0.45, 0, 0]);
      } else if (st.mode === 'cong') {
        var T = st.n * h;
        S.setView(Math.max(T * 0.75, 3), -T / 2, { reset: reset }); G.position.set(-1.5, -T / 2, 1);
        for (var k = 0; k < st.n; k++) SK.box(S, G, [0, 0, k * h], [3, 2, (k + 1) * h], { color: k === st.n - 1 ? 0xdbe6ff : SK.COL.front });
        SK.dim(S, G, [3, 0, 0], [3, 0, T], f(st.n * st.h, 0), [0.6, -0.2, 0]);
      } else {
        S.setView(4.4, -1.5, { reset: reset }); G.position.set(-4, -1.5, 1);
        var d = st.dua / 1000;
        [[0, 'Nhà 1 (cần sửa)', st.pick ? d : 0], [5, 'Nhà 2 (mẫu)', d]].forEach(function (q) {
          var x = q[0];
          SK.box(S, G, [x, 0, 0], [x + 3, 2, 2.6]);
          SK.box(S, G, [x - q[2], 0, 2.6], [x + 3, 2, 2.85], { color: SK.COL.roof });
          G.add(S.label(q[1], SK.P(x + 1.5, -0.2, -0.35), 0.19));
        });
        G.add(S.dot(SK.P(5 - d, 0, 2.6), 0x2f9e44, 0.03)); G.add(S.dot(SK.P(5, 0, 2.6), 0x2f9e44, 0.03));
        G.add(S.label('C', SK.P(5 - d, -0.15, 3.15), 0.2)); G.add(S.label('D', SK.P(5, -0.15, 3.15), 0.2));
        SK.poly(S, G, [[5 - d, -0.02, 2.6], [5, -0.02, 2.6]], { color: SK.COL.pick });
      }
    }
    vis(); draw(true);
    el.__debug = function () { return st; };
  });
})();
