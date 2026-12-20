/* ch05__lib.js — Tiện ích riêng của Chương 5 (tháp và trụ thép).
   GeoWidget.ch05.face(type, n, H, b0, bt) → hình học một mặt tháp dàn thu hẹp dần:
     type: 'tamgiac' (thanh xiên đơn đổi chiều + thanh ngang) | 'X' (chữ X, có nút ở giao điểm) | 'K' (chữ K, hai thanh xiên gặp nhau ở giữa thanh ngang)
     trả { nodes, members:[[i,j]], kind:['canh'|'ngang'|'xien'], L:[chỉ số nút cánh trái theo mức], R:[…], n, H, b0, bt }
   GeoWidget.ch05.faceModel(f, o) → mô hình cho GeoWidget.Frame.solve; o: { P (lực gió mỗi mức, đặt ở cánh đón gió), Ptop, G (lực đứng mỗi nút đỉnh), EAc, EAb }
   GeoWidget.ch05.kz(z) hệ số độ cao minh họa (z/10)^0,18 ; eta(phi) hệ số che chắn minh họa 1,05 − 1,5φ ; wind(o) gió theo đoạn tháp
   GeoWidget.ch05.angle(b, t) đặc trưng thép góc đều cạnh (mm) tính từ kích thước danh nghĩa (bỏ qua góc lượn): A (cm²), ix, iv (cm), z0 (cm), m (kg/m)
   GeoWidget.ch05.ANGLES danh sách cỡ thép góc ; phi(lb, fE) hệ số uốn dọc theo độ mảnh quy ước (công thức một đường cong, TCVN 5575:2012)
   GeoWidget.ch05.view(ui, B, bb, ratio, maxH, draw) nới khung nhìn cho đúng tỉ lệ khung vẽ */
(function () {
  'use strict';
  function face(type, n, H, b0, bt) {
    var nodes = [], mem = [], kind = [], L = [], R = [], h = H / n, j;
    function w(z) { return (b0 - (b0 - bt) * z / H) / 2; }
    for (j = 0; j <= n; j++) { var z = j * h; L.push(nodes.length); nodes.push([-w(z), z]); R.push(nodes.length); nodes.push([w(z), z]); }
    function add(a, b, k) { mem.push([a, b]); kind.push(k); }
    for (j = 0; j < n; j++) { add(L[j], L[j + 1], 'canh'); add(R[j], R[j + 1], 'canh'); }
    for (j = 0; j < n; j++) {
      var a = nodes[L[j]], b = nodes[R[j]], c = nodes[R[j + 1]], d = nodes[L[j + 1]];
      if (type === 'X') {
        var p = inter(a, c, b, d), k = nodes.length; nodes.push(p);
        add(L[j], k, 'xien'); add(k, R[j + 1], 'xien'); add(R[j], k, 'xien'); add(k, L[j + 1], 'xien');
        add(L[j + 1], R[j + 1], 'ngang');
      } else if (type === 'K') {
        var m = nodes.length; nodes.push([(c[0] + d[0]) / 2, c[1]]);
        add(L[j], m, 'xien'); add(R[j], m, 'xien'); add(L[j + 1], m, 'ngang'); add(m, R[j + 1], 'ngang');
      } else {
        if (j % 2 === 0) add(L[j], R[j + 1], 'xien'); else add(R[j], L[j + 1], 'xien');
        add(L[j + 1], R[j + 1], 'ngang');
      }
    }
    return { nodes: nodes, members: mem, kind: kind, L: L, R: R, n: n, H: H, b0: b0, bt: bt, type: type };
  }
  function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function inter(p1, p2, q1, q2) {
    var r = [p2[0] - p1[0], p2[1] - p1[1]], s = [q2[0] - q1[0], q2[1] - q1[1]], d = cross(r, s);
    var t = cross([q1[0] - p1[0], q1[1] - p1[1]], s) / d;
    return [p1[0] + t * r[0], p1[1] + t * r[1]];
  }
  function faceModel(f, o) {
    o = o || {};
    var loads = [];
    for (var j = 1; j <= f.n; j++) {
      var P = (o.P || 0) + (j === f.n ? (o.Ptop || 0) : 0);
      if (P) loads.push({ t: 'P', n: f.L[j], Fx: P, Fy: 0 });
    }
    if (o.G) { loads.push({ t: 'P', n: f.L[f.n], Fx: 0, Fy: -o.G }); loads.push({ t: 'P', n: f.R[f.n], Fx: 0, Fy: -o.G }); }
    return {
      nodes: f.nodes,
      members: f.members.map(function (m, k) { return { i: m[0], j: m[1], type: 'truss', EA: f.kind[k] === 'canh' ? (o.EAc || 4e5) : (o.EAb || 1.5e5) }; }),
      supports: [{ n: f.L[0], type: 'pin' }, { n: f.R[0], type: 'pin' }], loads: loads, EA: 2e5
    };
  }
  function kz(z) { return Math.pow(Math.max(z, 0.5) / 10, 0.18); }
  function eta(phi) { return Math.max(0.1, Math.min(1, 1.05 - 1.5 * phi)); }
  /* Gió lên tháp dàn 4 mặt, chia n đoạn đều. o: {H,b0,bt,n,W0,gQ,cx,phi,cA} → {seg:[{z1,z2,zm,A,k,F}], Fa, V(z), M(z), ct, eta} */
  function wind(o) {
    var n = o.n || 8, h = o.H / n, e = eta(o.phi), ct = o.cx * (1 + e), seg = [];
    function b(z) { return o.b0 - (o.b0 - o.bt) * z / o.H; }
    for (var i = 0; i < n; i++) {
      var z1 = i * h, z2 = z1 + h, zm = (z1 + z2) / 2, A = (b(z1) + b(z2)) / 2 * h, k = kz(zm);
      seg.push({ z1: z1, z2: z2, zm: zm, A: A, k: k, An: o.phi * A, F: o.W0 * o.gQ * k * ct * o.phi * A });
    }
    var Fa = o.W0 * o.gQ * kz(o.H) * (o.cA || 0);
    function V(z) { var s = Fa; seg.forEach(function (g) { if (g.zm > z + 1e-9) s += g.F; }); return s; }
    function M(z) { var s = Fa * (o.H - z); seg.forEach(function (g) { if (g.zm > z + 1e-9) s += g.F * (g.zm - z); }); return s; }
    return { seg: seg, Fa: Fa, V: V, M: M, ct: ct, eta: e, b: b };
  }
  function angle(bm, tm) {
    var b = bm / 10, t = tm / 10, A = t * (2 * b - t), A1 = b * t, A2 = t * (b - t);
    var xc = (A1 * b / 2 + A2 * t / 2) / A;
    var Ix = b * t * t * t / 12 + A1 * Math.pow(t / 2 - xc, 2) + t * Math.pow(b - t, 3) / 12 + A2 * Math.pow(t + (b - t) / 2 - xc, 2);
    var Ixy = A1 * (b / 2 - xc) * (t / 2 - xc) + A2 * (t / 2 - xc) * (t + (b - t) / 2 - xc);
    var Iv = Ix - Math.abs(Ixy), Iu = Ix + Math.abs(Ixy);
    return { b: bm, t: tm, A: A, z0: xc, Ix: Ix, Iv: Iv, Iu: Iu, ix: Math.sqrt(Ix / A), iv: Math.sqrt(Iv / A), m: A * 0.785, name: 'L' + bm + '×' + tm };
  }
  var ANGLES = [[50, 5], [63, 6], [75, 6], [75, 8], [90, 8], [100, 8], [100, 10], [110, 8], [125, 10], [140, 10], [160, 12], [160, 14]];
  function phi(lb, fE) {
    fE = fE == null ? 210 / 2.1e5 : fE;
    if (lb <= 0) return 1;
    if (lb <= 2.5) return 1 - (0.073 - 5.53 * fE) * lb * Math.sqrt(lb);
    if (lb <= 4.5) return 1.47 - 13 * fE - (0.371 - 27.3 * fE) * lb + (0.0275 - 5.53 * fE) * lb * lb;
    return 332 / (lb * lb * (51 - lb));
  }
  function view(ui, B, bb, ratio, maxH, drawFn) {
    if (!B) return;
    var W = (B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H, f;
    if (w / h > a) { var d = (w / a - h) / 2; f = [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    else { var e = (h * a - w) / 2; f = [bb[0] - e, bb[1], bb[2] + e, bb[3]]; }
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(drawFn);
  }
  GeoWidget.ch05 = { face: face, faceModel: faceModel, kz: kz, eta: eta, wind: wind, angle: angle, ANGLES: ANGLES, phi: phi, view: view, inter: inter };
})();
