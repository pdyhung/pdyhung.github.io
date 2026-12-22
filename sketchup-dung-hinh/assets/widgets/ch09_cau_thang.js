/* ch09_cau_thang.js — Dựng thang hai vế theo từng bước; ba kiểu: khối hộp, bản sàn, gấp giấy. */
(function () {
  'use strict';
  var STEPS = ['1. Một khối hộp = một bậc (component)', '2. Copy chéo, gõ x7: một vế 8 khối', '3. Kéo dài khối cuối thành chiếu nghỉ', '4. Xoay-copy 180° và đưa lên cao', '5. Thêm bậc chiếu tới (bậc 17)', '6. Scale cao 3100, xóa chiếu tới', '7. Scale dài 2800, rộng 2000', '8. Chiếu nghỉ sâu 900, vế 900, khe 200'];
  GeoWidget.register('ch09_cau_thang', function (ui, el) {
    var f = SK.f, st = { step: 8, kind: 'hop', t: 120, wrong: false };
    var S = GeoWidget.scene3d(ui, { cam: [-2.2, 3, 5.6], aria: 'Cầu thang hai vế dựng từng bước' }), g = null;
    var sel = ui.select({ label: 'Bước dựng', value: String(st.step), options: STEPS.map(function (s, i) { return [String(i + 1), s]; }), onChange: function (v) { st.step = +v; draw(true); } });
    var row = ui.row();
    ui.button(row, '◀ Bước trước', function () { go(-1); }, 'btn secondary'); ui.button(row, 'Bước sau ▶', function () { go(1); }, 'btn');
    ui.select({ label: 'Kiểu đáy thang', value: st.kind, options: [['hop', 'Khối hộp (chưa quyết định)'], ['ban', 'Bản sàn: đáy phẳng'], ['giay', 'Gấp giấy: đáy giật bậc']], onChange: function (v) { st.kind = v; draw(false); } });
    var gr = ui.group('Bản thang (mm)');
    ui.number({ label: 'Bề dày', value: st.t, min: 60, max: 180, step: 10, onChange: function (v) { st.t = v; draw(false); } }, gr);
    ui.checkbox('Lỗi: scale chiếu nghỉ sai mặt (mặt ngoài cùng)', false, function (v) { st.wrong = v; draw(false); });
    function go(d) { st.step = Math.max(1, Math.min(8, st.step + d)); sel.value = String(st.step); draw(true); }
    var out = ui.readout([['n', 'Số khối'], ['L', 'Dài tổng'], ['W', 'Rộng tổng'], ['H', 'Cao đến mặt bậc trên cùng'], ['D', 'Sâu chiếu nghỉ'], ['nx', 'Ghi chú']]);
    function draw(reset) {
      var s = st.step;
      // kích thước tạm (m) khi chưa scale
      var b = 0.3, h = 0.15, w = 1.1, gap = 0.4, D = s >= 3 ? 0.75 : b;
      if (s >= 6) h = 3.1 / 17;
      var total = 7 * b + D, b2 = b, wid = 2 * w + gap;
      if (s >= 7) { var kx = 2.8 / total; b2 = b * kx; D = D * kx; w = w * 2 / wid; gap = gap * 2 / wid; }
      if (s >= 8) { D = 0.9; w = 0.9; gap = 0.2; if (!st.wrong) b2 = (2.8 - 0.9) / 7; }
      var fl = 7 * b2, L = fl + (s >= 3 ? D : b2), W = 2 * w + gap, t = st.t / 1000;
      var nA = s === 1 ? 1 : 8, up = s >= 4, toi = s === 5;
      var H = (up ? (toi ? 17 : 16) : nA) * h;
      var nbox = s === 1 ? 1 : s < 4 ? 8 : toi ? 17 : 16;
      out('n', String(nbox) + (s >= 6 ? ' khối (bậc 17 là sàn tầng trên)' : ' khối'));
      out('L', f(L * 1000, 0) + ' mm'); out('W', up ? f(W * 1000, 0) + ' mm' : f(w * 1000, 0) + ' mm (một vế)');
      out('H', f(H * 1000, 0) + ' mm'); out('D', s >= 3 ? f(D * 1000, 0) + ' mm' : 'chưa có');
      var nx = STEPS[s - 1].slice(3);
      if (st.wrong && s >= 8) nx = 'LỖI: kéo mặt ngoài cùng thì dài tổng thành ' + f(L * 1000, 0) + ' mm chứ không còn 2800. Hãy kéo mặt giáp các bậc (chiều dài vế tự co lại).';
      else if (s === 6) nx = 'Tổng cao 17 bậc = 3100, mỗi bậc ' + f(3100 / 17, 1) + ' mm. Bỏ bậc 17 còn 16 khối.';
      out('nx', nx);
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var G = new THREE.Group(); g.add(G);
      // một vế: lens = độ dài từng khối theo thứ tự từ thấp lên cao
      function flight(base, lens, dirx, x0, y0) {
        var n = lens.length, i, c = [0], k = st.kind;
        for (i = 0; i < n; i++) c.push(c[i] + lens[i]);
        function X(u) { return x0 + dirx * u; }
        if (k === 'hop' || n === 1) {
          for (i = 0; i < n; i++) SK.box(S, G, [Math.min(X(c[i]), X(c[i + 1])), y0, base + i * h], [Math.max(X(c[i]), X(c[i + 1])), y0 + w, base + (i + 1) * h], { color: s >= 3 && lens[i] > b2 + 1e-6 ? 0xffd8a8 : SK.COL.front });
          return;
        }
        var pts = [[0, base]], U = c[n], zt = base + n * h;
        for (i = 0; i < n; i++) pts.push([c[i], base + (i + 1) * h], [c[i + 1], base + (i + 1) * h]);
        pts.push([U, zt - t]);
        if (k === 'giay') { for (i = n - 1; i >= 1; i--) pts.push([c[i] + t, base + (i + 1) * h - t], [c[i] + t, base + i * h - t]); pts.push([t, base + h - t], [t, base]); }
        else if (lens[0] > lens[n - 1] + 1e-6) pts.push([c[1], base + h - t], [0, base + h - t]);
        else pts.push([c[n - 1], zt - t], [c[n - 1], zt - h - t], [b2 * t / h, base]);
        var P = pts.map(function (p) { return [X(p[0]), p[1]]; });
        if (dirx < 0) P.reverse();
        SK.push(S, G, P, w, { wall: true, y: y0 });
      }
      var lensA = []; for (var i = 0; i < nA; i++) lensA.push(i === 7 && s >= 3 ? D : b2);
      flight(0, lensA, 1, 0, 0);
      if (up) flight(8 * h, lensA.slice().reverse(), -1, fl + D, w + gap);
      if (toi) SK.box(S, G, [-b2, w + gap, 16 * h], [0, W, 17 * h], { color: 0xbcd0ff, select: true });
      if (s === 1) G.add(S.label('bậc 1', SK.P(b2 / 2, 0, h + 0.25), 0.16));
      var zmax = Math.max(H, 0.4), xmin = toi ? -b2 : 0;
      SK.dim(S, G, [0, 0, 0], [L, 0, 0], f(L * 1000, 0), [0, -0.35, 0]);
      SK.dim(S, G, [L, 0, 0], [L, 0, H], f(H * 1000, 0), [0.35, 0, 0]);
      if (up) SK.dim(S, G, [L, 0, 0], [L, W, 0], f(W * 1000, 0), [0.75, 0, 0]);
      var cx = (xmin + L + 0.4) / 2, cy = (up ? W : w) / 2, cz = zmax / 2;
      var R = Math.hypot(L + 0.8 - xmin, up ? W : w, zmax) / 2;
      S.setView(Math.max(0.9, R * 1.12), -cz, { reset: reset });
      G.position.set(-cx, -cz, cy);
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
