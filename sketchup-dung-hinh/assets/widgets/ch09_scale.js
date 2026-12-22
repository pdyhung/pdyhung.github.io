/* ch09_scale.js — Scale: ba loại tay nắm, Ctrl/Shift, gõ hệ số hay gõ kích thước, -1 lấy đối xứng. */
(function () {
  'use strict';
  var DIR = { goc: [1, 1, 1], canh: [1, 0, 1], mat: [1, 0, 0] };
  GeoWidget.register('ch09_scale', function (ui, el) {
    var f = SK.f, st = { grip: 'mat', ctrl: false, shift: false, how: 'factor', k: 1.5 };
    var B = [1200, 800, 1000]; // mm: dài (đỏ), sâu (xanh lá), cao (xanh dương)
    var S = GeoWidget.scene3d(ui, { cam: [2.4, 2.6, 5.4], aria: 'Lệnh Scale trên một khối không đối xứng' }), g = null;
    ui.select({ label: 'Tay nắm đang kéo', value: st.grip, options: [['mat', 'Mặt: 1 chiều (đỏ)'], ['canh', 'Cạnh: 2 chiều (đỏ, xanh dương)'], ['goc', 'Góc: 3 chiều đồng dạng']], onChange: function (v) { st.grip = v; draw(true); } });
    ui.checkbox('Giữ Ctrl: co giãn quanh tâm', false, function (v) { st.ctrl = v; draw(true); });
    ui.checkbox('Giữ Shift: đảo chế độ đồng dạng', false, function (v) { st.shift = v; draw(true); });
    ui.select({ label: 'Cách gõ vào ô Measurements', value: st.how, options: [['factor', 'Chỉ gõ số (hệ số)'], ['mm', 'Gõ số kèm mm (kích thước)']], onChange: function (v) { st.how = v; draw(true); } });
    var box = ui.group('Số gõ vào');
    ui.number({ label: 'Giá trị', value: st.k, min: -5000, max: 10000, step: 0.1, onChange: function (v) { st.k = v; draw(true); } }, box);
    var out = ui.readout([['go', 'Đã gõ'], ['he', 'Hệ số (đỏ; xanh lá; xanh dương)'], ['kt', 'Kích thước mới (mm)'], ['nx', 'Nhận xét']]);
    function dirs() { var d = DIR[st.grip].slice(); if (st.shift) d = st.grip === 'goc' ? d : [1, 1, 1]; return d; }
    function draw(reset) {
      var d = dirs(), k = st.how === 'mm' ? st.k / B[0] : st.k;
      var free = st.shift && st.grip === 'goc';
      var fac = d.map(function (on) { return on ? k : 1; });
      if (free) fac = [k, 1 + (k - 1) / 2, 1 + (k - 1) / 4];
      var sz = B.map(function (b, i) { return Math.abs(b * fac[i]); });
      var bad = !isFinite(k) || Math.abs(k) < 0.05;
      out('go', f(st.k, 2) + (st.how === 'mm' ? 'mm' : ''));
      out('he', fac.map(function (v) { return f(v, 3); }).join('; '));
      out('kt', sz.map(function (v) { return f(v, 0); }).join(' × '));
      var nx = 'Bình thường.';
      if (bad) nx = 'Hệ số gần 0 làm khối bẹp: nhập số khác.';
      else if (st.how === 'factor' && Math.abs(st.k) >= 50) nx = 'LỖI hay gặp: muốn dài ' + f(st.k, 0) + ' mm mà gõ số trơn, khối phóng ' + f(st.k, 0) + ' lần! Gõ ' + f(st.k, 0) + 'mm. (Hình chỉ vẽ tới 3 lần.)';
      else if (k < 0) nx = 'Hệ số âm: lật đối xứng sang phía bên kia' + (Math.abs(k + 1) < 1e-9 ? ', giữ nguyên kích thước (mirror).' : '.');
      else if (free) nx = 'Shift trên tay nắm góc: co giãn tự do, ba hệ số khác nhau (kéo chuột; minh họa dùng hệ số khác nhau).';
      else if (st.shift) nx = 'Shift trên tay nắm mặt/cạnh: co giãn đồng dạng cả 3 chiều.';
      out('nx', nx);
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var G = new THREE.Group(); g.add(G);
      var show = fac.map(function (v) { return Math.max(-3, Math.min(3, bad ? 1 : v)); });
      var U = [B[0] / 1000, B[1] / 1000, B[2] / 1000];
      var anc = [0, 0, 0], c = [U[0] / 2, U[1] / 2, U[2] / 2];
      var piv = [0, 1, 2].map(function (i) { return st.ctrl ? c[i] : anc[i]; });
      function T(p) { return p.map(function (v, i) { return piv[i] + (v - piv[i]) * show[i]; }); }
      var prof = [[0, 0], [U[0], 0], [U[0], U[2] * 0.45], [U[0] * 0.45, U[2]], [0, U[2]]];
      function solid(map, o) {
        var p = prof.map(function (q) { var a = map([q[0], 0, q[1]]); return [a[0], a[2]]; });
        var y0 = map([0, 0, 0])[1], y1 = map([0, U[1], 0])[1];
        if (show[0] * show[2] < 0) p.reverse();
        SK.push(S, G, p, Math.abs(y1 - y0), Object.assign({ wall: true, y: Math.min(y0, y1) }, o));
      }
      SK.poly(S, G, prof.map(function (q) { return [q[0], 0, q[1]]; }), { close: true, color: 0x868e96, dashed: true });
      SK.poly(S, G, prof.map(function (q) { return [q[0], U[1], q[1]]; }), { close: true, color: 0x868e96, dashed: true });
      solid(T, { color: 0xdbe6ff, select: true });
      var hi = st.grip === 'mat' ? [U[0], U[1] / 2, U[2] / 2] : st.grip === 'canh' ? [U[0], U[1] / 2, U[2]] : [U[0], U[1], U[2]];
      var op = hi.map(function (v, i) { return st.ctrl ? 2 * c[i] - v : (st.grip === 'goc' || DIR[st.grip][i] ? U[i] - v : v); });
      G.add(S.dot(SK.P.apply(null, T(hi)), 0xd92d20, 0.045)); G.add(S.dot(SK.P.apply(null, st.ctrl ? c : op), 0xd92d20, 0.045));
      var mn = [0, 0, 0], mx = [0, 0, 0];
      [0, 1, 2].forEach(function (i) { var a = T([0, 0, 0])[i], b = T(U)[i]; mn[i] = Math.min(a, b, 0); mx[i] = Math.max(a, b, U[i]); });
      var cen = [0, 1, 2].map(function (i) { return (mn[i] + mx[i]) / 2; });
      var R = Math.hypot(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) / 2;
      S.setView(Math.max(1.3, R * 1.15), -(mx[2] - mn[2]) / 2, { reset: reset });
      G.position.set(-cen[0], -cen[2], cen[1]);
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
