/* ch05__lib.js — Tiện ích riêng của Chương 5 (Phân tích nâng).
   Mọi hệ số nâng ở đây là GIÁ TRỊ MINH HỌA ở dạng thường gặp (tinh thần DNV-ST-N001); khi thiết kế tra tiêu chuẩn và yêu cầu marine warranty của dự án.
   Đơn vị: lực kN, khối lượng t, chiều dài m, kích thước tấm mm, ứng suất MPa.

   var L5 = GeoWidget.ch05;
   L5.view(ui, B, bb, ratio, maxH, draw, keep)   đặt khung nhìn rồi vẽ lại (keep = true: tỉ lệ 1:1)
   L5.ucText(uc)                                 "0,87 ✓" | "1,12 ✗"
   L5.ucColor(C, uc)                             xanh lá < 0,8; vàng 0,8–1,0; đỏ > 1
   L5.lift4({W, Lx, Ly, xg, yg, h})              nâng 4 điểm ở 4 góc chữ nhật, móc ngay trên trọng tâm, cao h trên mặt phẳng điểm nâng.
        W (kN). Phân phối tải đứng theo O.lift.split4 (giả thiết hai cặp sling chéo chia tải như nhau).
        → {V[4], P[4] (toạ độ điểm nâng), hook [xg, yg, h], len[4], ang[4] (độ, so với phương ngang), T[4], H[4], Hx[4], Hy[4],
           N12, N34, N14, N23 (lực nén trong 4 cạnh nếu coi khung chữ nhật chỉ nhận thành phần ngang, kN, dương = nén)}
   L5.factors(o)                                  chuỗi hệ số: o = {Wnet (t), est (bool), rig (t), where, cog, skew, share, ang (độ)}
        → {gw, Wc, SHL, daf, DHL, Vd, Fs, Fpe, Fmem, kTot}  (Wc, SHL, DHL theo t; Vd, Fs, Fpe kN)
   L5.padeye(o)                                   o = {F (kN), ang (độ), R, dh, t, Rc, tc, dp, B, H (mm), Fy}
        → {tt, sb, ucB, tau, ucS, st, ucT, sa, sbi, sbo, tb, svm, ucVM, clr, ucMax}
   L5.bendEff(Dd)                                 hệ số giảm bền sling khi uốn qua chốt: 1 − 0,5/√(D/d)
*/
(function () {
  'use strict';
  var O = GeoWidget.Off;
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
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
  function ucText(uc) { return isFinite(uc) ? GeoWidget.fmt(uc, 2) + (uc <= 1 + 1e-9 ? ' ✓' : ' ✗') : '∞ ✗'; }
  function ucColor(C, uc) { return uc > 1 + 1e-9 ? C.red : uc >= 0.8 ? C.yellow : C.green; }

  function lift4(o) {
    var V = O.lift.split4(o.W, o.xg, o.yg, o.Lx, o.Ly);
    var P = [[0, 0], [o.Lx, 0], [o.Lx, o.Ly], [0, o.Ly]], r = { V: V, P: P, hook: [o.xg, o.yg, o.h], len: [], ang: [], T: [], H: [], Hx: [], Hy: [] };
    for (var i = 0; i < 4; i++) {
      var dx = o.xg - P[i][0], dy = o.yg - P[i][1], hz = Math.sqrt(dx * dx + dy * dy), L = Math.sqrt(hz * hz + o.h * o.h);
      r.len.push(L); r.ang.push(Math.atan2(o.h, hz) * 180 / Math.PI);
      r.T.push(V[i] * L / o.h); r.H.push(V[i] * hz / o.h); r.Hx.push(V[i] * dx / o.h); r.Hy.push(V[i] * dy / o.h);
    }
    // khung chữ nhật chỉ nhận thành phần ngang: mỗi cạnh tự cân bằng với phân phối split4
    r.N34 = Math.abs(r.Hx[3]); r.N14 = Math.abs(r.Hy[0]); r.N23 = Math.abs(r.Hy[1]); r.N12 = Math.abs(r.Hx[0]);
    r.Tmax = Math.max.apply(null, r.T); r.angMin = Math.min.apply(null, r.ang);
    return r;
  }

  function factors(o) {
    var gw = o.est ? 1.10 : 1.05, Wc = o.Wnet * gw, SHL = Wc + (o.rig || 0), daf = O.lift.daf(SHL, o.where || 'offshore');
    var DHL = SHL * daf, kTot = daf * o.cog * o.skew;
    var Vd = Wc * O.g * kTot * o.share, Fs = Vd / Math.sin(o.ang * Math.PI / 180);
    return { gw: gw, Wc: Wc, SHL: SHL, daf: daf, DHL: DHL, kTot: kTot, Vd: Vd, Fs: Fs, Fpe: Fs * 1.30, Fmem: Fs * 1.15 };
  }

  function padeye(o) {
    var Fy = o.Fy || 345, F = o.F * 1000, tt = o.t + 2 * o.tc, th = o.ang * Math.PI / 180;
    var r = { tt: tt };
    r.sb = F / (o.dp * tt); r.ucB = r.sb / (0.9 * Fy);
    var Av = 2 * ((o.R - o.dh / 2) * o.t + 2 * (o.Rc - o.dh / 2) * o.tc);
    r.tau = F / Av; r.ucS = r.tau / (0.4 * Fy);
    var An = (2 * o.R - o.dh) * o.t + 2 * (2 * o.Rc - o.dh) * o.tc;
    r.st = F / An; r.ucT = r.st / (0.6 * Fy);
    var Fv = F * Math.sin(th), Fh = F * Math.cos(th), Fo = 0.05 * F, A = o.B * o.t;
    r.Fv = Fv / 1000; r.Fh = Fh / 1000; r.Fo = Fo / 1000;
    r.sa = Fv / A; r.sbi = Fh * o.H / (o.t * o.B * o.B / 6); r.sbo = Fo * o.H / (o.B * o.t * o.t / 6);
    r.tb = Math.sqrt(Fh * Fh + Fo * Fo) / A;
    r.svm = Math.sqrt(Math.pow(r.sa + r.sbi + r.sbo, 2) + 3 * r.tb * r.tb); r.ucVM = r.svm / (0.66 * Fy);
    r.clr = o.dh - o.dp; r.clrPct = 100 * r.clr / o.dp;
    r.ucMax = Math.max(r.ucB, r.ucS, r.ucT, r.ucVM);
    return r;
  }
  function bendEff(Dd) { return 1 - 0.5 / Math.sqrt(Dd); }

  GeoWidget.ch05 = { fit: fit, view: view, ucText: ucText, ucColor: ucColor, lift4: lift4, factors: factors, padeye: padeye, bendEff: bendEff };
})();
