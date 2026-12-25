/* ch05_b5b.js — Trạng thái 3D: bất biến I1, I2, I3, ba ứng suất chính và ba vòng tròn Mohr. */
(function () {
  'use strict';
  GeoWidget.register('ch05_b5b', function (ui, el) {
    var dau = { x: 40, y: 20, z: 30, xy: 30, yz: 0, zx: 0 }, st = Object.assign({}, dau), B;
    var ten = [['x', 'σ_x'], ['y', 'σ_y'], ['z', 'σ_z'], ['xy', 'τ_xy'], ['yz', 'τ_yz'], ['zx', 'τ_zx']], o = {};
    var g = ui.group('Ma trận ứng suất (MPa)');
    ten.forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -200, max: 200, step: 1, onChange: function (v) { st[q[0]] = v; ve(); } }, g); });
    function nap(v) { Object.keys(v).forEach(function (k) { st[k] = v[k]; o[k].value = v[k]; o[k].classList.remove('invalid'); }); ve(); }
    var row = ui.row('Mẫu');
    ui.button(row, 'Phương z là phương chính', function () { nap({ x: 40, y: -40, z: 25, xy: 30, yz: 0, zx: 0 }); }, 'chip');
    ui.button(row, 'Ba ứng suất tiếp bằng nhau', function () { nap({ x: 40, y: 40, z: 40, xy: 20, yz: 20, zx: 20 }); }, 'chip');
    ui.button(ui.row(), '↺ Đặt lại', function () { nap(dau); B && B.resetView(); }, 'btn secondary');
    var out = ui.readout([['I1', 'I1'], ['I2', 'I2'], ['I3', 'I3'], ['l', 'σ1 ; σ2 ; σ3'], ['t', 'τ max tuyệt đối']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 4.6, 6, -5], ratio: 1.3, maxH: 480, aria: 'Ba vòng tròn Mohr', hint: 'Đổi các thành phần ở ô số' });
    var L = [0, 0, 0];
    function view() { var lo = Math.min(0, L[2]), hi = Math.max(0, L[0]), k = Math.min(10 / Math.max(hi - lo, 20), 3.4 / Math.max((L[0] - L[2]) / 2, 10)); return { k: k, ox: -k * (lo + hi) / 2 }; }
    function tinh() {
      L = VL.eig3([[st.x, st.xy, st.zx], [st.xy, st.y, st.yz], [st.zx, st.yz, st.z]]);
      return {
        I1: st.x + st.y + st.z,
        I2: st.x * st.y + st.y * st.z + st.z * st.x - st.xy * st.xy - st.yz * st.yz - st.zx * st.zx,
        I3: st.x * st.y * st.z + 2 * st.xy * st.yz * st.zx - st.x * st.yz * st.yz - st.y * st.zx * st.zx - st.z * st.xy * st.xy
      };
    }
    function ve() {
      var q = tinh();
      out('I1', CH05.s(q.I1)); out('I2', CH05.s(q.I2, 0)); out('I3', CH05.s(q.I3, 0));
      out('l', L.map(function (v) { return CH05.s(v); }).join(' ; '));
      out('t', CH05.s((L[0] - L[2]) / 2) + ' MPa');
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      var X = function (a) { var v = view(); return v.ox + v.k * a; };
      CO.draw(board, function () { var x0 = X(0); return [[[-5.6, 0], [5.5, 0]], [[x0, 3.9], [x0, -3.9]]].concat(CO.shape.head([5.5, 0], [1, 0], 0.2), CO.shape.head([x0, -3.9], [0, -1], 0.2)); }, { color: C.muted, width: 1.3 });
      CO.text(board, [5.4, 0.35], 'σ', C.muted); CO.text(board, function () { return [X(0) + 0.3, -3.9]; }, 'τ', C.muted);
      [[0, 2, C.purple], [0, 1, C.blue], [1, 2, C.green]].forEach(function (q) {
        CO.draw(board, function () { var r = view().k * (L[q[0]] - L[q[1]]) / 2; return r > 0.02 ? CO.shape.circle([X((L[q[0]] + L[q[1]]) / 2), 0], r) : []; }, { color: q[2], width: 2.4 });
      });
      ['σ₁', 'σ₂', 'σ₃'].forEach(function (t, i) {
        board.create('point', [function () { return X(L[i]); }, function () { return 0; }], { size: 3.5, color: C.text, name: '', fixed: true, highlight: false });
        CO.text(board, function () { return [X(L[i]) + (i === 2 ? -0.3 : 0.3), i === 1 ? 0.4 : -0.4]; }, t, C.text, { fontSize: 15 });
      });
    }
    tinh();
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
