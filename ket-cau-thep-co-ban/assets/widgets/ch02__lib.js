/* ch02__lib.js — Tiện ích riêng của Chương 2 (Liên kết).
   GeoWidget.ch02.view(ui, B, bb, ratio, maxH, draw): đặt khung nhìn cho đúng tỉ lệ khung vẽ rồi vẽ lại.
   GeoWidget.ch02.ok(r): chuỗi "0,87 ✓" hoặc "1,12 ✗".
   GeoWidget.ch02.weldMin(grade, electrode): cường độ đường hàn góc (hàn tay) → {fwf, fws, bf, bs, bfw, gov, beta, fw}
   GeoWidget.ch02.hfMin(t): chiều cao đường hàn góc tối thiểu theo chiều dày thép dày hơn (trị số thông dụng, hàn tay, f_y ≤ 430 MPa)
   GeoWidget.ch02.boltCap(o): khả năng chịu lực của một bulông thường → {vb, cb, tb, min, gov} (kN) */
(function () {
  'use strict';
  var S = GeoWidget.Steel, fmt = GeoWidget.fmt;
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
  function ok(r) { return fmt(r, 2) + (r <= 1 + 1e-9 ? ' ✓ đạt' : ' ✗ không đạt'); }
  var EL = {}; S.ELECTRODES.forEach(function (e) { EL[e[0]] = e[2]; });
  function weldMin(grade, el) {
    var g = S.grade(grade || 'CCT38'), w = S.weld(EL[el] || 180, g.fu);
    var metal = w.bf * w.fwf <= w.bs * w.fws;
    return { fwf: w.fwf, fws: w.fws, bf: w.bf, bs: w.bs, bfw: w.betaFw, gov: w.gov, beta: metal ? w.bf : w.bs, fw: metal ? w.fwf : w.fws, g: g };
  }
  // hf,min (mm) theo chiều dày thép dày hơn t (mm): hàn tay, thép f_y ≤ 430 MPa — trị số thông dụng, khi thiết kế tra bảng tiêu chuẩn
  var HFMIN = [[5, 4], [10, 5], [16, 6], [22, 7], [32, 8], [40, 9], [80, 10]];
  function hfMin(t) { for (var i = 0; i < HFMIN.length; i++) if (t <= HFMIN[i][0]) return HFMIN[i][1]; return 10; }
  // Diện tích nguyên thân bulông A = πd²/4 (mm²)
  function Abolt(d) { return Math.PI * d * d / 4; }
  // o = {cls:'5.6', d:20, grade:'CCT38', nv:1, st:10, gb:0.9}
  function boltCap(o) {
    var b = S.BOLTS[o.cls] || S.BOLTS['5.6'], g = S.grade(o.grade || 'CCT38'), gb = o.gb != null ? o.gb : 0.9;
    var A = Abolt(o.d), Abn = S.ABN[o.d] || 0.78 * A, fcb = S.fcb(g.fu);
    var vb = b.fvb * gb * A * (o.nv || 1) / 1000, cb = fcb * gb * o.d * o.st / 1000, tb = b.ftb * Abn / 1000;
    var mn = Math.min(vb, cb);
    return { vb: vb, cb: cb, tb: tb, min: mn, gov: vb <= cb ? 'cắt' : 'ép mặt', A: A, Abn: Abn, fcb: fcb, fvb: b.fvb, ftb: b.ftb, fub: b.fub };
  }
  // Ẩn/hiện một điều khiển do ui.slider/ui.select tạo
  function show(ctl, on) {
    var el = ctl && (ctl.input || ctl);
    var box = el && el.closest ? el.closest('.ctl') : null;
    if (box) box.style.display = on ? '' : 'none';
  }
  GeoWidget.ch02 = { fit: fit, view: view, ok: ok, weldMin: weldMin, hfMin: hfMin, Abolt: Abolt, boltCap: boltCap, show: show,
    GRADES: [['CCT34', 'CCT34 (f = 210 MPa)'], ['CCT38', 'CCT38 (f = 230 MPa)'], ['CCT42', 'CCT42 (f = 245 MPa)']],
    ELS: [['N42', 'N42 (f_wf = 180 MPa)'], ['N46', 'N46 (f_wf = 200 MPa)'], ['N50', 'N50 (f_wf = 215 MPa)']] };
})();
