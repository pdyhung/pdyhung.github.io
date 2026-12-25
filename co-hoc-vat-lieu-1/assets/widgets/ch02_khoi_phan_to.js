/* Chương 2 bài 1: khối phân tố lập phương với sáu thành phần ứng suất (3D). Kéo để xoay, nhập số để đổi giá trị. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, XAM = 0x8899aa, LA = 0x2f9e5f;
  var TEN = ['x', 'y', 'z'], KHOA = ['x', 'y', 'z', 'xy', 'yz', 'zx'];
  GeoWidget.register('ch02_khoi_phan_to', function (ui, el) {
    var dau = { x: 80, y: -40, z: 30, xy: 50, yz: -20, zx: 0, am: 1 }, st = Object.assign({}, dau), sl = {};
    var NHAN = { x: 'σx', y: 'σy', z: 'σz', xy: 'τxy = τyx', yz: 'τyz = τzy', zx: 'τzx = τxz' };
    KHOA.forEach(function (k) { sl[k] = ui.slider({ label: NHAN[k], min: -100, max: 100, step: 5, value: st[k], decimals: 0, unit: 'MPa', onInput: function (v) { st[k] = v; ve(); } }); });
    var cb = ui.checkbox('Hiện mũi tên trên ba mặt âm', true, function (v) { st.am = v ? 1 : 0; ve(); });
    var row = ui.row();
    function dat(o) { Object.assign(st, o); KHOA.forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    ui.button(row, 'Kéo một trục', function () { dat({ x: 80, y: 0, z: 0, xy: 0, yz: 0, zx: 0 }); }, 'chip');
    ui.button(row, 'Trượt thuần túy', function () { dat({ x: 0, y: 0, z: 0, xy: 60, yz: 0, zx: 0 }); }, 'chip');
    ui.button(row, 'Nén đều ba phương', function () { dat({ x: -50, y: -50, z: -50, xy: 0, yz: 0, zx: 0 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['px', 'Mặt +x (σx; τxy; τxz)'], ['py', 'Mặt +y (τyx; σy; τyz)'], ['pz', 'Mặt +z (τzx; τzy; σz)'], ['k', 'Trạng thái']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Khối phân tố lập phương với các mũi tên ứng suất', cam: [4.6, 3.2, 6] }), P = CO.panel(ui);
    function T(i, j) { return i === j ? st[TEN[i]] : st[['xy', 'zx', 'yz'][i + j - 1]]; }
    var dai = function (v) { return 0.35 + 0.75 * Math.min(100, Math.abs(v)) / 100; };
    var lai = CO.group3(S, function (g) {
      var a = 1, i, s;
      for (i = 0; i < 3; i++) for (s = -1; s <= 1; s += 2) {
        var u = [0, 0, 0], v = [0, 0, 0]; u[(i + 1) % 3] = 1; v[(i + 2) % 3] = 1;
        var c = [0, 0, 0]; c[i] = s * a;
        var q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (p) { return CO.add(c, CO.mul(p[0] * a, u), CO.mul(p[1] * a, v)); });
        CO.plate3(S, q, XAM, g, 0.09);
        if (s < 0 && !st.am) continue;
        var nv = [0, 0, 0]; nv[i] = s;
        var sig = T(i, i);
        if (sig) {
          var g0 = CO.add(c, CO.mul(0.08, nv)), g1 = CO.add(c, CO.mul(0.08 + dai(sig), nv));
          CO.arrow3(S, sig > 0 ? g0 : g1, sig > 0 ? g1 : g0, XANH, g, { r: 0.03 });
          if (s > 0) g.add(S.label('σ' + TEN[i], CO.p3(CO.add(g1, CO.mul(0.22, nv))), 0.27));
        }
        [1, 2].forEach(function (d) {
          var j = (i + d) % 3, t = T(i, j); if (!t) return;
          var w = [0, 0, 0]; w[j] = s * (t > 0 ? 1 : -1);
          var o = CO.add(c, CO.mul(0.05, nv)), e = [0, 0, 0]; e[j] = s * (t > 0 ? 1 : -1);
          var p0 = CO.add(o, CO.mul(0.1, w)), p1 = CO.add(o, CO.mul(Math.min(0.95, dai(t)), w));
          CO.arrow3(S, p0, p1, CAM, g, { r: 0.026 });
          if (s > 0) g.add(S.label('τ' + TEN[i] + TEN[j], CO.p3(CO.add(p1, CO.mul(0.2, w), CO.mul(0.12, nv))), 0.21));
        });
      }
      [[2.9, 0, 0], [0, 2.9, 0], [0, 0, 2.7]].forEach(function (v, k) {
        var o = [0, 0, 0]; o[k] = 1; g.add(S.line(CO.p3(o), CO.p3(v), { color: XAM, dashed: true }));
        g.add(S.label(TEN[k], CO.p3(CO.mul(1.06, v)), 0.26));
      });
    });
    function ve() {
      var f = function (v) { return CO.s(v, 0); };
      out('px', f(st.x) + '; ' + f(st.xy) + '; ' + f(st.zx) + ' MPa');
      out('py', f(st.xy) + '; ' + f(st.y) + '; ' + f(st.yz) + ' MPa');
      out('pz', f(st.zx) + '; ' + f(st.yz) + '; ' + f(st.z) + ' MPa');
      var phang = !st.z && !st.yz && !st.zx;
      out('k', KHOA.every(function (k) { return !st[k]; }) ? 'Không có ứng suất' : phang ? 'Ứng suất phẳng trong mặt xy (Bài 2)' : 'Ứng suất ba chiều');
      var m = [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return CO.n(T(i, j), 0); }).join(' & '); }).join(' \\\\ ');
      P('$$[\\sigma] = \\begin{bmatrix} ' + m + ' \\end{bmatrix} \\text{ MPa}$$');
      lai();
    }
    if (S) S.setView(2.9, -2.5, { reset: true, cell: 1, targetY: 0.1 });
    ve();
    el.__debug = function () { return st; };
  });
})();
