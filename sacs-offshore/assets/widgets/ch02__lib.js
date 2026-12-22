/* ch02__lib.js — Tiện ích riêng của Chương 2 (Mô hình jacket và topside).
   GeoWidget.ch02.view(ui, B, bb, ratio, maxH, draw): đặt khung nhìn giữ tỉ lệ 1:1 (nới cho vừa bảng) rồi vẽ lại.
   GeoWidget.ch02.jacket(o): hình học mặt đứng một mặt jacket 4 chân (mặt có độ dốc chân).
     o = { d: độ sâu nước (m), top: cao độ đỉnh jacket so với MSL (m), w0: khoảng cách hai chân ở cao độ đỉnh (m),
           n: độ dốc chân 1:n (ngang : đứng), N: số khoang giằng, mode: 'equal' (khoang cao đều) | 'prop' (khoang tăng theo bề rộng, góc giằng không đổi),
           brace: 'X' | 'K' | 'D' (giằng chéo đơn đổi chiều từng khoang) }
     → { H, wb, levels: [{z, w}] (từ đỉnh xuống đáy), nodes: [[x, z]], members: [{i, j, kind: 'leg'|'hor'|'brace'}], angles: [độ] (góc giằng với phương ngang từng khoang),
         legNodes: [[chỉ số nút chân trái], [chân phải]] }
     Gốc toạ độ: x = 0 ở trục đối xứng, z = 0 ở mực nước tĩnh (MSL), z dương hướng lên.
   GeoWidget.ch02.sec(D, t): đặc trưng ống cho bộ giải khung (kN, m): {EA (kN), EI (kN·m²), A (m²), I (m⁴), m (t/m)}. */
(function () {
  'use strict';
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  function view(ui, B, bb, ratio, maxH, draw) {
    if (!B) return;
    var f = fit(ui, B, bb, ratio, maxH);
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(draw);
  }
  function inter(p1, p2, p3, p4) {   // giao điểm hai đoạn thẳng p1p2 và p3p4
    var d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    var a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  }
  function jacket(o) {
    var H = o.top + o.d, wb = o.w0 + 2 * H / o.n, N = Math.max(1, Math.round(o.N)), lev = [];
    for (var i = 0; i <= N; i++) {
      var s;
      if (o.mode === 'equal') s = H * i / N;
      else { var q = Math.pow(wb / o.w0, 1 / N); s = o.n / 2 * (o.w0 * Math.pow(q, i) - o.w0); }
      if (i === N) s = H;
      lev.push({ z: o.top - s, w: o.w0 + 2 * s / o.n });
    }
    var nodes = [], members = [], L = [], R = [];
    lev.forEach(function (l) { L.push(nodes.length); nodes.push([-l.w / 2, l.z]); R.push(nodes.length); nodes.push([l.w / 2, l.z]); });
    for (i = 0; i < N; i++) {
      members.push({ i: L[i + 1], j: L[i], kind: 'leg' }); members.push({ i: R[i + 1], j: R[i], kind: 'leg' });
    }
    for (i = 0; i <= N; i++) members.push({ i: L[i], j: R[i], kind: 'hor' });
    var ang = [];
    for (i = 0; i < N; i++) {
      var a = nodes[L[i]], b = nodes[R[i]], c = nodes[L[i + 1]], e = nodes[R[i + 1]], h = a[1] - c[1];
      if (o.brace === 'X') {
        var x = inter(c, b, e, a), k = nodes.length; nodes.push(x);
        members.push({ i: L[i + 1], j: k, kind: 'brace' }); members.push({ i: k, j: R[i], kind: 'brace' });
        members.push({ i: R[i + 1], j: k, kind: 'brace' }); members.push({ i: k, j: L[i], kind: 'brace' });
        ang.push(Math.atan2(h, (b[0] - c[0])) * 180 / Math.PI);
      } else if (o.brace === 'K') {
        // nút K ở giữa thanh ngang phía trên: chia thanh ngang làm đôi
        var km = nodes.length; nodes.push([0, a[1]]);
        members.push({ i: L[i + 1], j: km, kind: 'brace' }); members.push({ i: R[i + 1], j: km, kind: 'brace' });
        ang.push(Math.atan2(h, e[0]) * 180 / Math.PI);
      } else {
        if (i % 2 === 0) { members.push({ i: L[i + 1], j: R[i], kind: 'brace' }); ang.push(Math.atan2(h, b[0] - c[0]) * 180 / Math.PI); }
        else { members.push({ i: R[i + 1], j: L[i], kind: 'brace' }); ang.push(Math.atan2(h, e[0] - a[0]) * 180 / Math.PI); }
      }
    }
    if (o.brace === 'K') {   // thay thanh ngang có nút K bằng hai nửa
      var keep = [];
      members.forEach(function (m) {
        if (m.kind !== 'hor') { keep.push(m); return; }
        var z = nodes[m.i][1], kn = -1;
        nodes.forEach(function (p, idx) { if (Math.abs(p[0]) < 1e-9 && Math.abs(p[1] - z) < 1e-9) kn = idx; });
        if (kn < 0) { keep.push(m); return; }
        keep.push({ i: m.i, j: kn, kind: 'hor' }); keep.push({ i: kn, j: m.j, kind: 'hor' });
      });
      members = keep;
    }
    return { H: H, wb: wb, levels: lev, nodes: nodes, members: members, angles: ang, legNodes: [L, R], N: N };
  }
  function sec(D, t) {
    var s = GeoWidget.Off.tube(D, t), E = GeoWidget.Off.E * 1e3;   // E kN/m²
    return { EA: E * s.A * 1e-6, EI: E * s.I * 1e-12, A: s.A * 1e-6, I: s.I * 1e-12, m: s.m / 1000 };
  }
  GeoWidget.ch02 = { fit: fit, view: view, jacket: jacket, sec: sec, inter: inter };
})();
