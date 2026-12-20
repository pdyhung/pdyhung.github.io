/* ch14_ngam.js — Chiều sâu ngàm theo cân bằng mô men giới hạn (free earth support / công xôn) bằng PK.pa, PK.pp (D.solve) và hệ số an toàn đẩy trồi */
(function () {
  'use strict';
  GeoWidget.register('ch14_ngam', function (ui, el) {
    var D = window.DA3W, st = { H: D.H, zs: D.struts[0].z, Fp: 1.5, q: D.q, prop: true, mode: 'A' }, u = {}, g = ui.group('Hố và yêu cầu');
    ui.number({ label: 'Độ sâu đào H (m)', value: st.H, min: 1, max: 8, step: 0.5, onChange: function (v) { st.H = v; draw(); } }, g);
    ui.number({ label: 'Độ sâu thanh chống (m)', value: st.zs, min: 0.25, max: 4, step: 0.25, onChange: function (v) { st.zs = v; draw(); } }, g);
    ui.number({ label: 'Fp yêu cầu (Mp / Md)', value: st.Fp, min: 1, max: 3, step: 0.1, onChange: function (v) { st.Fp = v; draw(); } }, g);
    ui.number({ label: 'Tải mặt q (kN/m²)', value: st.q, min: 0, max: 40, step: 5, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.checkbox('Có thanh chống (bỏ chọn = công xôn)', true, function (v) { st.prop = v; draw(); }, g);
    ui.select({ label: 'Đất sét', value: 'A', options: [['A', 'Drained: c′, φ′ hữu hiệu + nước'], ['B', 'Undrained: su, φ = 0 (lớp sét)']], onChange: function (v) { st.mode = v; draw(); } });
    var out = ui.readout([['d1', 'd nhỏ nhất (Fp = 1)'], ['dF', 'd yêu cầu (Fp đã chọn)'], ['da', 'Đoạn ngàm có sẵn L − H'], ['fa', 'Fp thực có với L = 12 m'], ['ok', 'Kết luận'], ['hv', 'Đẩy trồi Fs (Nc = 5,7)'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.H = D.num(st.H, 1, 8, D.H); u.zs = Math.min(u.H - 0.25, D.num(st.zs, 0.25, 4, D.struts[0].z)); u.Fp = D.num(st.Fp, 1, 3, 1.5); u.q = D.num(st.q, 0, 40, D.q); u.prop = st.prop; u.mode = st.mode;
      var o = { H: u.H, zs: u.prop ? u.zs : null, mode: u.mode, q: u.q }, d1 = D.solve(o, 1), dF = D.solve(o, u.Fp), da = D.L - u.H, i;
      var Lp = u.H + (dF === null ? 12 : dF), y0 = 50, s = 380 / Math.max(Lp, 8), x0 = 300, mx = 10, z, p;
      for (z = 0.1; z < Lp; z += 0.5) { p = D.press(o, z, Lp); mx = Math.max(mx, p.pa, p.pp); } mx = Math.ceil(mx / 50) * 50; var sc = 150 / mx;
      K.line(x0, y0, x0, y0 + Lp * s, { stroke: C.text, 'stroke-width': 6 });
      var A = [[x0, y0]], B = []; for (z = 0.05; z < Lp; z += 0.1) { p = D.press(o, z, Lp); A.push([x0 - sc * p.pa, y0 + z * s]); if (z > u.H) B.push([x0 + sc * p.pp, y0 + z * s]); }
      A.push([x0, y0 + Lp * s]); B.unshift([x0, y0 + u.H * s]); B.push([x0, y0 + Lp * s]);
      K.poly(A, { fill: C.red, 'fill-opacity': 0.25, stroke: C.red, 'stroke-width': 2 }); K.poly(B, { fill: C.green, 'fill-opacity': 0.25, stroke: C.green, 'stroke-width': 2 });
      K.line(x0 + 10, y0 + u.H * s, 590, y0 + u.H * s, { stroke: C.muted, 'stroke-dasharray': '6 4' }); K.text(590, y0 + u.H * s - 6, 'đáy hố −' + MK.f(u.H, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      if (u.prop) { K.line(x0 + 4, y0 + u.zs * s, 400, y0 + u.zs * s, { stroke: C.orange, 'stroke-width': 6 }); K.text(404, y0 + u.zs * s + 6, 'chống', { 'font-size': 18, fill: C.orange }); }
      K.text(x0 - 10, y0 + Lp * s + 26, 'pa (sau cừ)', { 'text-anchor': 'end', 'font-size': 18, fill: C.red }); K.text(x0 + 10, y0 + Lp * s + 26, 'pp (trước cừ)', { 'font-size': 18, fill: C.green });
      K.text(20, 36, 'Vẽ với L = H + d yêu cầu = ' + MK.f(Lp, 2) + ' m; cực đại thang áp lực ' + MK.f(mx, 0) + ' kN/m²', { 'font-size': 18, fill: C.muted });
      var fa = D.L > u.H ? D.mom(o, D.L).fs : 0, hv = D.heave({ H: u.H, q: u.q });
      out('d1', d1 === null ? 'trên 30 m' : MK.f(d1, 2) + ' m'); out('dF', dF === null ? 'trên 30 m' : MK.f(dF, 2) + ' m'); out('da', MK.f(da, 1) + ' m'); out('fa', MK.f(fa, 2));
      out('ok', dF !== null && da >= dF ? 'đạt: ngàm có sẵn đủ' : 'không đạt: ngàm có sẵn thiếu'); out('hv', hv.Fs === null ? 'đáy hố không nằm trong bùn/sét có su' : MK.f(hv.Fs, 2));
      out('used', 'H = ' + MK.f(u.H, 1) + ', ' + (u.prop ? 'chống −' + MK.f(u.zs, 2) : 'công xôn') + ', Fp = ' + MK.f(u.Fp, 1) + ', q = ' + MK.f(u.q, 0) + (u.mode === 'A' ? ', Drained' : ', Undrained'));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
