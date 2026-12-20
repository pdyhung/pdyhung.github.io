/* ch14__lib.js — Đường ảnh hưởng của dầm liên tục tính bằng cách đặt lực đơn vị lần lượt tại nhiều vị trí và giải bằng
   GeoWidget.Frame.solve; tiện ích khung nhiều tầng cho bố trí hoạt tải bàn cờ. Chương 14. */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});

  /* Dầm liên tục: spans [L1, L2, …], sup: mảng loại gối tại các gối ('pin' | 'roller' | 'fixed'), m: số đoạn mỗi nhịp.
     extra: các hoành độ cần có nút (mặt cắt). Trả về { nodes, xs, supX, supN, model(loads) } */
  function contBeam(spans, o) {
    o = o || {};
    var m = o.m || 12, xs = [0], supX = [0], x = 0;
    spans.forEach(function (L) { for (var k = 1; k <= m; k++) xs.push(x + L * k / m); x += L; supX.push(x); });
    (o.extra || []).forEach(function (e) { if (e > 1e-9 && e < x - 1e-9 && !xs.some(function (p) { return Math.abs(p - e) < 1e-9; })) xs.push(e); });
    xs.sort(function (a, b) { return a - b; });
    var near = function (v) { var k = 0, d = 1e9; xs.forEach(function (p, i) { if (Math.abs(p - v) < d) { d = Math.abs(p - v); k = i; } }); return k; };
    var supN = supX.map(near), types = o.sup || supX.map(function (s, i) { return i === 0 ? 'pin' : 'roller'; });
    var EIs = o.EIs || spans.map(function () { return o.EI || 2e4; });
    var members = [];
    for (var i = 0; i < xs.length - 1; i++) {
      var mid = (xs[i] + xs[i + 1]) / 2, sp = 0;
      for (var s = 0; s < spans.length; s++) if (mid > supX[s] && mid < supX[s + 1]) sp = s;
      members.push({ i: i, j: i + 1, EI: EIs[sp], EA: 1e9 });
    }
    var supports = supN.map(function (n, k) { var t = types[k], sp = { n: n, type: t }; if (t === 'fixed') sp.dir = k === 0 ? [-1, 0] : [1, 0]; return sp; });
    if (!types.some(function (t) { return t === 'pin' || t === 'fixed'; })) supports[0].type = 'pin';
    var nodes = xs.map(function (p) { return [p, 0]; });
    return { xs: xs, nodes: nodes, members: members, supports: supports, supX: supX, supN: supN, L: x, near: near,
      model: function (loads) { return { nodes: nodes, members: members, supports: supports, loads: loads, EI: EIs[0], EA: 1e9 }; } };
  }

  /* Đại lượng q: {t:'R', s: chỉ số gối} | {t:'M', x} | {t:'V', x} (mặt cắt x phải là một nút, không trùng gối với V). Trả về mảng điểm [x, tung độ] (V có bước nhảy tại mặt cắt). */
  function influence(cb, q) {
    var pts = [], kC = q.t === 'M' || q.t === 'V' ? cb.near(q.x) : -1;
    cb.xs.forEach(function (x, k) {
      var r = GW.Frame.solve(cb.model([{ t: 'P', n: k, Fy: -1 }]));
      if (!r.ok) { pts.push([x, NaN]); return; }
      if (q.t === 'R') pts.push([x, r.R[cb.supN[q.s]][1]]);
      else if (q.t === 'M') {
        var mm = kC > 0 ? r.mem[kC - 1].M(r.mem[kC - 1].L) : r.mem[0].M(0);
        pts.push([x, mm]);
      } else {
        if (k === kC) {
          pts.push([x, kC < r.mem.length ? r.mem[kC].V(0) : 0]);                         // lực ngay bên trái mặt cắt
          pts.push([x, kC > 0 ? r.mem[kC - 1].V(r.mem[kC - 1].L) : 0]);                   // lực ngay bên phải mặt cắt
        } else {
          pts.push([x, kC < r.mem.length ? r.mem[kC].V(0) : r.mem[kC - 1].V(r.mem[kC - 1].L)]);
        }
      }
    });
    return pts;
  }

  /* Diện tích dương, âm của đường ảnh hưởng (để nhân với tải phân bố) */
  function areas(pts) {
    var pos = 0, neg = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], dx = b[0] - a[0];
      if (dx <= 0) continue;
      if (a[1] * b[1] >= 0) { var t = (a[1] + b[1]) / 2 * dx; if (t > 0) pos += t; else neg += t; }
      else { var xz = dx * a[1] / (a[1] - b[1]); var t1 = a[1] * xz / 2, t2 = b[1] * (dx - xz) / 2; if (t1 > 0) pos += t1; else neg += t1; if (t2 > 0) pos += t2; else neg += t2; }
    }
    return { pos: pos, neg: neg, net: pos + neg };
  }

  /* Đoạn có tung độ cùng dấu: [[x1, x2, dấu]] (để tô và chỉ chỗ đặt hoạt tải) */
  function signRuns(pts) {
    var runs = [], cur = null;
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1]; if (b[0] - a[0] <= 0) continue;
      var pieces = [[a[0], b[0], (a[1] + b[1]) / 2]];
      if (a[1] * b[1] < 0) { var xz = a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1]); pieces = [[a[0], xz, a[1]], [xz, b[0], b[1]]]; }
      pieces.forEach(function (p) { var sg = p[2] > 1e-12 ? 1 : p[2] < -1e-12 ? -1 : 0; if (cur && cur[2] === sg) cur[1] = p[1]; else { cur = [p[0], p[1], sg]; runs.push(cur); } });
    }
    return runs;
  }

  GW.ch14 = { contBeam: contBeam, influence: influence, areas: areas, signRuns: signRuns };
})();
