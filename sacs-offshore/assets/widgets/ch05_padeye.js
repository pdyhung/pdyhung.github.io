/* ch05 bài 5: thiết kế padeye — vẽ mặt đứng tấm chính, tấm má (cheek plate), lỗ chốt, chốt ma ní; kiểm tra ép mặt, cắt xé, kéo, ứng suất chân (von Mises)
   theo ứng suất cho phép kiểu AISC-ASD (giá trị minh họa, cách làm thường gặp), lực ngang ngoài mặt phẳng 5 %. Đơn vị vẽ: mm. */
(function () {
  'use strict';
  GeoWidget.register('ch05_padeye', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { F: 1096, ang: 60, R: 175, dh: 94, dp: 90, t: 40, Rc: 125, tc: 20, B: 600, H: 300 };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) {
      ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } });
    }
    sl('F', 'Tải thiết kế padeye F (đã × 1,30)', 50, 4000, 1, 0, 'kN');
    sl('ang', 'Góc sling trong mặt phẳng padeye (so với phương ngang)', 30, 90, 1, 0, '°');
    sl('R', 'Bán kính tấm chính R', 60, 400, 1, 0, 'mm');
    sl('dh', 'Đường kính lỗ d_h', 30, 250, 1, 0, 'mm');
    sl('dp', 'Đường kính chốt ma ní d_p', 25, 245, 1, 0, 'mm');
    sl('t', 'Chiều dày tấm chính t', 10, 100, 1, 0, 'mm');
    sl('Rc', 'Bán kính tấm má R_c', 40, 380, 1, 0, 'mm');
    sl('tc', 'Chiều dày mỗi tấm má t_c (0 = không có)', 0, 50, 1, 0, 'mm');
    sl('B', 'Chiều dài chân padeye B', 150, 1500, 10, 0, 'mm');
    sl('H', 'Chiều cao tâm lỗ trên chân H', 80, 900, 5, 0, 'mm');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1–2', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Bỏ tấm má', function () { st.tc = 0; ctl.tc.set(0); redraw(); }, 'chip');
    var out = ui.readout([['tt', 'Tổng chiều dày tại lỗ t + 2t_c'], ['b', 'Ép mặt F/(d_p Σt) ≤ 0,9F_y'], ['s', 'Cắt xé F/A_v ≤ 0,4F_y'], ['tn', 'Kéo qua lỗ F/A_n ≤ 0,6F_y'],
      ['vm', 'Chân padeye: σ_vm ≤ 0,66F_y'], ['c', 'Khe hở d_h − d_p'], ['kl', 'Kết luận (F_y = 345 MPa)']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-500, 700, 500, -150], axis: false, grid: false, ratio: 0.8, maxH: 500,
      hint: 'Mặt đứng padeye · Xám: tấm chính · Xanh: tấm má · Đen: chốt · Đỏ: mặt cắt xé · Mũi tên: lực sling', aria: 'Hình padeye và các kiểm tra' });
    var cur = null;
    function calc() {
      var o = Object.assign({}, st, { Fy: 345 });
      var r = L5.padeye(o);
      r.warn = [];
      if (st.dp >= st.dh) r.warn.push('chốt phải nhỏ hơn lỗ');
      if (st.tc > 0 && st.Rc >= st.R) r.warn.push('R_c phải nhỏ hơn R');
      if (st.tc > 0 && st.Rc <= st.dh / 2 + 10) r.warn.push('tấm má quá nhỏ so với lỗ');
      if (st.R <= st.dh / 2 + 10) r.warn.push('R quá nhỏ so với lỗ');
      if (st.B < 2 * st.R) r.warn.push('chân nên rộng ít nhất 2R');
      return r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), R = st.R, H = st.H, B = st.B, th = st.ang * Math.PI / 180;
      // đường viền tấm chính: hai cạnh xiên tiếp tuyến với cung tròn bán kính R
      var pts = [[-B / 2, 0]];
      var aL = Math.PI, aR = 0;
      for (var k = 0; k <= 40; k++) { var q = aL - (aL - aR) * k / 40; pts.push([R * Math.cos(q), H + R * Math.sin(q)]); }
      pts.push([B / 2, 0]);
      M.poly(pts, { fill: C.bg, color: C.text, width: 1.5 });
      M.hatch([-B / 2 - 60, 0], [B / 2 + 60, 0], [0, -1], 30, 16);
      if (st.tc > 0) board.create('circle', [[0, H], st.Rc], { fixed: true, highlight: false, strokeColor: C.blue, strokeWidth: 1.5, fillColor: C.fillBlue, fillOpacity: 1 });
      board.create('circle', [[0, H], st.dh / 2], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1.5, fillColor: C.dark ? '#0f1117' : '#ffffff', fillOpacity: 1 });
      // chốt tựa vào mép lỗ phía lực kéo
      var e = (st.dh - st.dp) / 2, pc = [e * Math.cos(th), H + e * Math.sin(th)];
      board.create('circle', [pc, st.dp / 2], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1.5, fillColor: C.muted, fillOpacity: 0.55 });
      // hai mặt cắt xé song song phương lực
      [-1, 1].forEach(function (sg) {
        var n = [-Math.sin(th) * sg, Math.cos(th) * sg], u = [Math.cos(th), Math.sin(th)];
        var a = [n[0] * st.dp / 2 * 0.9 + u[0] * Math.sqrt(Math.max(0, st.dh * st.dh / 4 - st.dp * st.dp * 0.81 / 4)), H + n[1] * st.dp / 2 * 0.9 + u[1] * Math.sqrt(Math.max(0, st.dh * st.dh / 4 - st.dp * st.dp * 0.81 / 4))];
        var b = [a[0] + u[0] * (R - st.dh / 2), a[1] + u[1] * (R - st.dh / 2)];
        M.line(a, b, { color: C.red, width: 2.5 });
      });
      var Lf = Math.max(160, R * 1.3), tip = [Lf * Math.cos(th) + 1.2 * R * Math.cos(th), H + (Lf + 1.2 * R) * Math.sin(th)], tail = [1.2 * R * Math.cos(th), H + 1.2 * R * Math.sin(th)];
      M.force(tail, tip, 'F = ' + fmt(st.F, 0) + ' kN', { color: C.orange, labelAt: [tip[0] + 20, tip[1] + 25] });
      M.dim([-R, H], [R, H], '2R = ' + fmt(2 * R, 0), [0, -R - 40], { ty: -18 });
      M.dim([-B / 2, 0], [B / 2, 0], 'B = ' + fmt(B, 0), [0, -70], { ty: -18 });
      M.dim([-B / 2 - 20, 0], [-B / 2 - 20, H], 'H', [-60, 0], { tx: -20, ty: 0 });
      M.text([0, H + R + 45], 'd_h = ' + fmt(st.dh, 0) + ', d_p = ' + fmt(st.dp, 0) + ' mm', { size: 12, color: C.muted });
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('tt', fmt(r.tt, 0) + ' mm');
      out('b', fmt(r.sb, 1) + ' MPa → ' + L5.ucText(r.ucB));
      out('s', fmt(r.tau, 1) + ' MPa → ' + L5.ucText(r.ucS));
      out('tn', fmt(r.st, 1) + ' MPa → ' + L5.ucText(r.ucT));
      out('vm', 'σ_a ' + fmt(r.sa, 1) + ' + σ_b ' + fmt(r.sbi, 1) + ' + σ_b,ngoài ' + fmt(r.sbo, 1) + ' ; τ ' + fmt(r.tb, 1) + ' → σ_vm = ' + fmt(r.svm, 1) + ' MPa → ' + L5.ucText(r.ucVM));
      out('c', fmt(r.clr, 0) + ' mm = ' + fmt(r.clrPct, 1) + ' % d_p' + (r.clr <= 0 ? ' ✗' : r.clrPct <= 6 ? ' (khe nhỏ ✓, minh họa)' : ' (khe lớn: ép mặt tập trung)'));
      out('kl', r.warn.length ? 'hình học chưa hợp lý: ' + r.warn.join('; ') : 'UC lớn nhất ' + L5.ucText(r.ucMax));
      var top = st.H + Math.max(st.R, 1.2 * st.R + Math.max(160, st.R * 1.3)) + 90, w = Math.max(st.B / 2 + 140, st.R + 350);
      L5.view(ui, Bd, [-w, top, w, -130], 0.8, 500, draw);
    }
    redraw();
    el.__debug = function () { return { sb: cur.sb, ucB: cur.ucB, tau: cur.tau, ucS: cur.ucS, st: cur.st, ucT: cur.ucT, svm: cur.svm, ucVM: cur.ucVM, ucMax: cur.ucMax }; };
  });
})();
