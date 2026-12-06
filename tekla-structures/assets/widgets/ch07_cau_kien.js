/* ch07_cau_kien.js — Part và Assembly của một cột BT-01 (3D, dùng tk3d): thân H300, bản đế PL16, 2 sườn PL8.
   Nhập chiều dài cột, kéo "Độ nổ" để tách các part; chọn hàn xưởng / hàn công trường cho sườn; nhập prefix + start number để xem part mark, assembly mark. */
(function () {
  'use strict';
  var PROF = 'H-300X150X6.5X9', H = 300, B = 150, TW = 6.5, TF = 9;
  var BP = { a: 360, b: 180, t: 16 };                     /* bản đế PL-180X360X16 (chân cột H300 của BT-01) */
  var SF = { w: H - 2 * TF, d: (B - TW) / 2, t: 8 };     /* sườn PL8: giữa hai cánh, mỗi bên bụng */
  var RHO = 7850e-9;
  GeoWidget.register('ch07_cau_kien', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var st = { L: 6000, ex: 60, bp: true, stf: true, site: false, as: 1, ps: 1, pre: 'SC-' };
    var gA = ui.group('Cấu kiện cột (mm)');
    ui.number({ label: 'Chiều dài cột L', value: st.L, min: 1500, max: 12000, step: 100, onChange: function (v) { st.L = v; draw(); } }, gA);
    ui.number({ label: 'Assembly: số bắt đầu', value: st.as, min: 0, max: 99, step: 1, onChange: function (v) { st.as = Math.round(v); draw(); } }, gA);
    ui.number({ label: 'Part: số bắt đầu', value: st.ps, min: 0, max: 99, step: 1, onChange: function (v) { st.ps = Math.round(v); draw(); } }, gA);
    TK.selectIn(ui, { label: 'Assembly prefix', value: st.pre, options: [['SC-', 'SC- (cột)'], ['SB-', 'SB- (dầm)'], ['C-', 'C- (tự đặt)']], onChange: function (v) { st.pre = v; draw(); } }, gA);
    var sl = ui.slider({ label: 'Độ nổ (tách part)', min: 0, max: 100, step: 1, value: st.ex, decimals: 0, unit: '%', onInput: function (v) { st.ex = v; draw(); } });
    var g2 = ui.group('Có những part nào?');
    ui.checkbox('Bản đế PL16 (hàn xưởng)', st.bp, function (v) { st.bp = v; draw(); }, g2);
    ui.checkbox('2 sườn PL8', st.stf, function (v) { st.stf = v; draw(); }, g2);
    ui.checkbox('Sườn hàn tại công trường (Site)', st.site, function (v) { st.site = v; draw(); }, g2);
    var out = ui.readout([['asm', 'Assembly mark'], ['np', 'Part trong assembly'], ['na', 'Số assembly sinh ra'], ['pm', 'Part mark'], ['kg', 'Khối lượng assembly'], ['detail', 'Thân + bản đế + sườn'], ['area', 'Diện tích bề mặt part']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.6, 2.4, 4.2], aria: 'Cột thép với bản đế và sườn tăng cứng, có thể tách các part' });
    var g = null, calc = null;
    if (S && window.innerWidth < 700) { ui.stage.style.minHeight = '460px'; }

    function compute() {
      var Ag = 2 * B * TF + (H - 2 * TF) * TW, kgm = Ag * 7850e-6, per = 4 * B + 2 * H - 2 * TW;
      var kBody = kgm * st.L / 1000, kBp = st.bp ? BP.a * BP.b * BP.t * RHO : 0, kS1 = SF.w * SF.d * SF.t * RHO, kS = st.stf ? 2 * kS1 : 0;
      var aBody = per * st.L / 1e6, aBp = st.bp ? (2 * BP.a * BP.b + 2 * (BP.a + BP.b) * BP.t) / 1e6 : 0;
      var aS1 = (2 * SF.w * SF.d + 2 * (SF.w + SF.d) * SF.t) / 1e6, aS = st.stf ? 2 * aS1 : 0;
      var inAsm = 1 + (st.bp ? 1 : 0) + (st.stf && !st.site ? 2 : 0);
      var siteN = st.stf && st.site ? 2 : 0;
      var kgAsm = kBody + kBp + (st.site ? 0 : kS);
      calc = { kgm: kgm, kBody: kBody, kBp: kBp, kS: kS, kgAsm: kgAsm, area: aBody + aBp + aS, inAsm: inAsm, siteN: siteN, asm: st.pre + st.as };
    }
    function refresh() {
      compute();
      var pm = ['H300-' + st.ps + ' (thân)'];
      if (st.bp) pm.push('P16-' + st.ps + ' (bản đế)');
      if (st.stf) pm.push('S8-' + st.ps + ' (sườn, 2 cái)');
      out('asm', calc.asm + (calc.siteN ? ' (+ sườn rời S8-' + st.ps + ' × 2)' : ''));
      out('np', calc.inAsm + ' part' + (calc.siteN ? ' (còn ' + calc.siteN + ' sườn là part rời)' : ''));
      out('na', (1 + calc.siteN) + ' assembly' + (calc.siteN ? ' (1 cột + 2 sườn rời)' : ''));
      out('pm', pm.join('; '));
      out('kg', f(calc.kgAsm, 2) + ' kg' + (calc.siteN ? ' (chưa gồm sườn site ' + f(calc.kS, 2) + ' kg)' : ''));
      out('detail', f(calc.kBody, 2) + ' + ' + f(calc.kBp, 2) + ' + ' + f(calc.kS, 2) + ' kg');
      out('area', f(calc.area, 2) + ' m² (chưa trừ mặt tiếp xúc)');
    }
    function draw() {
      refresh();
      if (!S) return;
      var Lm = st.L / 1000, T = THREE;
      S.setView(Lm / 2 + 0.5, -Lm / 2 - 0.5, { reset: !g, targetY: 0.45 });
      if (g) S.dispose(g);
      g = new T.Group(); S.scene.add(g);
      g.position.fromArray(TK.P(0, 0, -Lm / 2));
      var e = st.ex / 100 * 0.6;
      TK.member(S, g, [0, 0, 0], [0, 0, Lm], PROF, { rot: 90, color: TK.COL.column });
      g.add(S.label(calc.asm, TK.P(0, 0, Lm + 0.35), 0.2));
      if (st.ex > 8) g.add(S.label('H300-' + st.ps, TK.P(0.38, 0, Lm * 0.6), 0.14));
      if (st.bp) {
        var A = BP.a / 2000, Bb = BP.b / 2000, t = BP.t / 1000;
        var m = TK.plate(S, g, [[-A, -Bb, -t / 2], [A, -Bb, -t / 2], [A, Bb, -t / 2], [-A, Bb, -t / 2]], BP.t, TK.COL.plate);
        m.position.y -= e;
        if (st.ex > 8) g.add(S.label('P16-' + st.ps, TK.P(0.3, 0.2, -t - e - 0.02), 0.14));
        if (st.ex <= 8) TK.weld(S, g, [[-0.15, -0.075, 0], [0.15, -0.075, 0], [0.15, 0.075, 0], [-0.15, 0.075, 0], [-0.15, -0.075, 0]]);
      }
      if (st.stf) {
        var zs = Math.max(0.3, Lm - 0.25), xw = SF.w / 2000, y0 = TW / 2000, y1 = B / 2000;
        [1, -1].forEach(function (s) {
          var q = TK.plate(S, g, [[-xw, s * y0, zs], [xw, s * y0, zs], [xw, s * y1, zs], [-xw, s * y1, zs]], SF.t, st.site ? TK.COL.pick : TK.COL.purlin);
          q.position.z -= s * e * 0.7; q.position.y += e * 0.25;
          if (st.ex > 8) g.add(S.label('S8-' + st.ps, TK.P(0, s * (y1 + e * 0.7 + 0.12), zs + 0.1), 0.13));
        });
      }
    }
    draw();
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, calc: calc }; };
  });
})();
