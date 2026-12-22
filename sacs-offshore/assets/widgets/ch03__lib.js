/* ch03__lib.js — Tiện ích riêng của Chương 3 (Tải trọng và tổ hợp), sách SACS – offshore và lifting.
   Dùng GeoWidget.Off (sacs-offshore.js): O.wave.k, O.wave.kin, O.morison, O.tube, O.rhoW, O.rhoS, O.g.
   Nạp được trong node để tự kiểm số (global.window = {}; require sacs-offshore.js rồi tệp này).

   var L3 = GeoWidget.ch03;
   L3.view(ui, B, bb, ratio, maxH, draw, keep)   đặt khung nhìn (keep = false: đúng bb, dùng cho đồ thị) rồi vẽ lại
   L3.axes(board, C, o)                           trục đồ thị: o = {x0,x1,y0,y1,ox,oy,xt,yt,xl,yl,X,Y,gridx,gridy}
   L3.curve(board, pts, o)                        đường gấp khúc {color,width,dash,fill,opacity}
   L3.verdict(r)                                  '✓ đạt' | '✗ không đạt'
   L3.tubeWeight(D, t, Lm, mode)                  ống D×t (mm) dài Lm (m), mode 'flooded' | 'sealed' | 'air'
        → {Ws (trọng lượng thép, kN), Ww (nước bên trong, kN), B (lực đẩy nổi, kN), Wsub (trọng lượng trong nước, kN), Vo, Vs (m³), m (t)}
   L3.uCur(Uc, z, d, p)                           vận tốc dòng chảy tại z (m, âm xuống) theo luật mũ Uc((z+d)/d)^p, p mặc định 1/7
   L3.legForce(o)                                 lực sóng (+ dòng chảy, hà bám) trên một ống đứng từ đáy biển (z = −d) tới mặt nước tĩnh (z = 0)
        o = {D (m), H, T, d, th (rad), Cd, Cm, Uc = 0, p = 1/7, kf = 1, mg = 0 (bề dày hà bám, m), mgz = d (hà bám từ z = 0 xuống −mgz),
             CdR = 1.05, CmR = 1.2, n = 120}
        → {FD, FM, F (kN), M (kN·m quanh đáy biển)}. Tích phân Simpson, không kể phần nước trên mặt tĩnh (Airy không kéo dãn).
   L3.scan(fn, N)                                 quét pha θ = 0…2π (N khoảng) với fn(θ) → {th[], FD[], FM[], F[], M[], iMax, Fmax (lớn nhất theo chiều sóng), Fmin, Mmax, thMax}
   L3.jacket(o)                                   jacket 4 chân đứng, ô vuông cạnh s (m), hướng sóng beta (độ), cộng lực từng chân với pha lệch k·x
        o = legForce(o) + {s, beta, Fw (lực gió lên topside, kN), hw (cao độ lực gió trên đáy biển, m)}
        → {F, M} tại pha θ (kN, kN·m), cộng thêm lực gió không đổi
*/
(function () {
  'use strict';
  var W = (typeof window !== 'undefined' ? window : global.window);
  var GW = W.GeoWidget || (W.GeoWidget = {});
  var O = GW.Off;

  function fit(ui, B, bb, ratio, maxH) {
    var Wd = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(Wd * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = Wd / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  function view(ui, B, bb, ratio, maxH, draw, keep) {
    if (!B) return;
    keep = keep !== false;
    var f = keep ? fit(ui, B, bb, ratio, maxH) : bb;
    if (B.board) B.board.setBoundingBox(f, keep); else B.bbox = f;
    B.build(draw);
  }
  function axes(board, C, o) {
    var M = GW.mech(board, C), X = o.X || function (v) { return v; }, Y = o.Y || function (v) { return v; };
    var ox = o.ox != null ? o.ox : o.x0, oy = o.oy != null ? o.oy : o.y0;
    var tx = o.tick || 0.012 * (Y(o.y1) - Y(o.y0)), ty = o.tickx || 0.008 * (X(o.x1) - X(o.x0));
    board.create('arrow', [[X(o.x0), Y(oy)], [X(o.x1), Y(oy)]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    board.create('arrow', [[X(ox), Y(o.y0)], [X(ox), Y(o.y1)]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    (o.xt || []).forEach(function (t) {
      M.line([X(t[0]), Y(oy) - tx], [X(t[0]), Y(oy) + tx], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([X(t[0]), Y(o.xtAt != null ? o.xtAt : oy) - 3.2 * tx], t[1], { color: C.muted, size: 12, ay: 'top' });
      if (o.gridx) M.line([X(t[0]), Y(o.y0)], [X(t[0]), Y(o.y1)], { color: C.border, width: 0.8, dash: 2 });
    });
    (o.yt || []).forEach(function (t) {
      M.line([X(ox) - ty, Y(t[0])], [X(ox) + ty, Y(t[0])], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([X(ox) - 1.6 * ty, Y(t[0])], t[1], { color: C.muted, size: 12, ax: 'right' });
      if (o.gridy) M.line([X(o.x0), Y(t[0])], [X(o.x1), Y(t[0])], { color: C.border, width: 0.8, dash: 2 });
    });
    if (o.xl) M.text([X(o.x1), Y(oy) + 3 * tx], o.xl, { color: C.muted, size: 13, ax: 'right', ay: 'bottom' });
    if (o.yl) M.text([X(ox) + 1.5 * ty, Y(o.y1)], o.yl, { color: C.muted, size: 13, ax: 'left', ay: 'top' });
    return M;
  }
  function curve(board, pts, o) {
    o = o || {};
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    return board.create('curve', [xs, ys], { fixed: true, highlight: false, strokeColor: o.color, strokeWidth: o.width || 2.5, dash: o.dash || 0,
      fillColor: o.fill || 'none', fillOpacity: o.fill ? (o.opacity != null ? o.opacity : 0.35) : 0 });
  }
  function verdict(r) { return r <= 1 + 1e-9 ? '✓ đạt' : '✗ không đạt'; }
  /* bước chia trục đẹp */
  function niceStep(span, n) {
    var raw = span / (n || 5), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }

  function tubeWeight(D, t, Lm, mode) {
    var s = O.tube(D, t), g = O.g;
    var Vs = s.A * 1e-6 * Lm, Vo = Math.PI / 4 * Math.pow(D / 1000, 2) * Lm, Vi = Vo - Vs;
    var Ws = O.rhoS * Vs * g, Ww = mode === 'flooded' ? O.rhoW * Vi * g : 0;
    var B = mode === 'air' ? 0 : O.rhoW * Vo * g;
    return { Ws: Ws, Ww: Ww, B: B, Wsub: Ws + Ww - B, Vo: Vo, Vs: Vs, Vi: Vi, m: O.rhoS * Vs, A: s.A };
  }
  function uCur(Uc, z, d, p) { if (!Uc) return 0; p = p == null ? 1 / 7 : p; var r = (z + d) / d; return r <= 0 ? 0 : Uc * Math.pow(r, p); }

  function legForce(o) {
    var n = o.n || 120, d = o.d, h = d / n, FD = 0, FM = 0, M = 0, kf = o.kf == null ? 1 : o.kf;
    var mg = o.mg || 0, mgz = o.mgz == null ? d : o.mgz, CdR = o.CdR == null ? 1.05 : o.CdR, CmR = o.CmR == null ? 1.2 : o.CmR;
    var k = O.wave.k(o.T, d), w = 2 * Math.PI / o.T, a0 = o.H / 2, sk = Math.sinh(k * d), c = Math.cos(o.th), s = Math.sin(o.th);
    for (var i = 0; i <= n; i++) {
      var z = -d + i * h, f = Math.cosh(k * (z + d)) / sk;
      var u = kf * a0 * w * f * c + uCur(o.Uc || 0, z, d, o.p), a = kf * a0 * w * w * f * s;
      var inMg = mg > 0 && z >= -mgz - 1e-9;
      var De = inMg ? o.D + 2 * mg : o.D, Cd = inMg ? CdR : o.Cd, Cm = inMg ? CmR : o.Cm;
      var r = O.morison(De, u, a, Cd, Cm);
      var wt = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
      FD += wt * r.fD; FM += wt * r.fM; M += wt * r.f * (z + d);
    }
    FD *= h / 3; FM *= h / 3; M *= h / 3;
    return { FD: FD, FM: FM, F: FD + FM, M: M };
  }
  function scan(fn, N) {
    N = N || 144;
    var R = { th: [], FD: [], FM: [], F: [], M: [], iMax: 0, Fmax: 0, Mmax: 0, Fmin: 0 };
    for (var i = 0; i <= N; i++) {
      var th = 2 * Math.PI * i / N, r = fn(th);
      R.th.push(th); R.FD.push(r.FD || 0); R.FM.push(r.FM || 0); R.F.push(r.F); R.M.push(r.M);
      if (i === 0 || r.F > R.Fmax + 1e-9) { R.Fmax = r.F; R.iMax = i; }
      if (i === 0 || r.F < R.Fmin) R.Fmin = r.F;
      if (i === 0 || r.M > R.Mmax) R.Mmax = r.M;
    }
    R.thMax = R.th[R.iMax];
    return R;
  }
  function jacket(o, th) {
    var k = O.wave.k(o.T, o.d), b = (o.beta || 0) * Math.PI / 180, h = o.s / 2;
    var legs = [[-h, -h], [h, -h], [h, h], [-h, h]], F = 0, M = 0, FD = 0, FM = 0;
    legs.forEach(function (p) {
      var x = p[0] * Math.cos(b) + p[1] * Math.sin(b);
      var r = legForce(Object.assign({}, o, { th: th + k * x }));
      F += r.F; M += r.M; FD += r.FD; FM += r.FM;
    });
    var Fw = o.Fw || 0;
    return { F: F + Fw, M: M + Fw * (o.hw || 0), FD: FD, FM: FM };
  }

  GW.ch03 = { fit: fit, view: view, axes: axes, curve: curve, verdict: verdict, niceStep: niceStep,
    tubeWeight: tubeWeight, uCur: uCur, legForce: legForce, scan: scan, jacket: jacket };
})();
