/* ch08_spt_tuong_quan.js — N-SPT → φ′, E′, su: giá trị giữa và dải tham khảo (KHÔNG thay thí nghiệm).
   φ′ (đất rời) = 27,1 + 0,3N − 0,00054N² (Wolff 1989), dải ±3°.   E′ cát = 500(N+15) kN/m² (Bowles, cát cố kết thường); E′ đất dính = 300(N+6); dải 0,6–2,0 lần.
   su (đất dính) = f1·N, f1 = 5 (dải 4–6) kN/m² (kiểu Stroud). Dải do sách đặt để minh họa mức phân tán. */
(function () {
  'use strict';
  GeoWidget.register('ch08_spt_tuong_quan', function (ui, el) {
    var LAY = [['1', 'Lớp 1 san lấp (N = 5)', 5, 'roi'], ['2', 'Lớp 2 sét mềm (N = 3)', 3, 'dinh'], ['3', 'Lớp 3 cát mịn (N = 15)', 15, 'roi'], ['4', 'Lớp 4 cát lẫn sét (N = 20)', 20, 'roi'], ['5', 'Lớp 5 sét nửa cứng (N = 32,5)', 32.5, 'dinh']];
    var st = { N: 15, loai: 'roi', ve: 'phi' }, nIn;
    var sel = ui.select({ label: 'Lấy N theo lớp Đồ án 1', value: '3', options: LAY.map(function (l) { return [l[0], l[1]]; }).concat([['0', 'Tự nhập']]), onChange: function (v) {
      var l = LAY.filter(function (x) { return x[0] === v; })[0]; if (!l) return; st.N = l[2]; st.loai = l[3]; nIn.value = l[2]; tSel.value = l[3]; draw();
    } });
    nIn = ui.number({ label: 'N-SPT (búa/30 cm)', value: st.N, min: 0, max: 60, step: 0.5, onChange: function (v) { st.N = v; sel.value = '0'; draw(); } });
    var tSel = ui.select({ label: 'Loại đất', value: 'roi', options: [['roi', 'Đất rời (cát, cuội sỏi)'], ['dinh', 'Đất dính (sét, bụi sét)']], onChange: function (v) { st.loai = v; sel.value = '0'; draw(); } });
    ui.select({ label: 'Đồ thị vẽ', value: 'phi', options: [['phi', 'φ′ (độ)'], ['E', 'E′ (MPa)'], ['su', 'su (kN/m²)']], onChange: function (v) { st.ve = v; draw(); } });
    var out = ui.readout([['phi', 'φ′'], ['E', 'E′'], ['su', 'su'], ['ct', 'Công thức dùng']]);
    var K = MK.svg(ui, 600, 400, draw);
    function phi(N) { return 27.1 + 0.3 * N - 0.00054 * N * N; }
    function Ef(N, l) { return (l === 'roi' ? 500 * (N + 15) : 300 * (N + 6)); }
    function f(ve, N, l) {
      if (ve === 'phi') return l === 'roi' ? [phi(N) - 3, phi(N), phi(N) + 3] : null;
      if (ve === 'E') { var e = Ef(N, l) / 1000; return [0.6 * e, e, 2 * e]; }
      return l === 'dinh' ? [4 * N, 5 * N, 6 * N] : null;
    }
    function rng(v, d, u) { return v ? MK.f(v[1], d) + u + ' (khoảng ' + MK.f(v[0], d) + ' – ' + MK.f(v[2], d) + ')' : 'không dùng cho loại đất này'; }
    function draw() {
      var C = K.C(); K.clear(); var x0 = 80, y0 = 40, w = 490, h = 290, i, ve = st.ve, l = st.loai, Nm = 50;
      var all = []; for (i = 0; i <= 50; i += 2) { var q = f(ve, i, l); if (q) all.push(q); }
      var lo = ve === 'phi' ? 20 : 0, hi = ve === 'phi' ? 45 : ve === 'E' ? 70 : 350;
      var X = function (N) { return x0 + w * N / Nm; }, Y = function (v) { return y0 + h * (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)); };
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      for (i = 0; i <= 5; i++) { K.text(X(i * 10), y0 + h + 26, String(i * 10), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 + h * (1 - i / 5) + 6, MK.f(lo + (hi - lo) * i / 5, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.line(x0, y0 + h * (1 - i / 5), x0 + w, y0 + h * (1 - i / 5), { stroke: C.border }); }
      K.text(x0 + w, y0 + h + 52, 'N-SPT', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      if (!all.length) { K.text(x0 + w / 2, y0 + h / 2, 'Không có tương quan cho loại đất này', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted }); }
      else {
        var up = [], dn = [], mid = []; for (i = 0; i <= 50; i++) { var r = f(ve, i, l), sc = ve === 'E' ? 1 : 1; up.push([X(i), Y(r[2])]); dn.unshift([X(i), Y(r[0])]); mid.push([X(i), Y(r[1])]); }
        K.poly(up.concat(dn), { fill: C.fillBlue, stroke: 'none' }); K.poly(mid, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
        var Nc = Math.min(st.N, Nm), rr = f(ve, Nc, l); K.line(X(Nc), y0, X(Nc), y0 + h, { stroke: C.muted, 'stroke-dasharray': '5 5' });
        K.line(X(Nc), Y(rr[0]), X(Nc), Y(rr[2]), { stroke: C.red, 'stroke-width': 5 }); K.circle(X(Nc), Y(rr[1]), 7, { fill: C.red });
      }
      K.text(x0 + 6, y0 - 12, ve === 'phi' ? 'φ′ (độ)' : ve === 'E' ? 'E′ (MPa)' : 'su (kN/m²)', { 'font-size': 18, fill: C.muted });
      if (st.N > Nm) K.text(x0 + w, y0 + 24, 'N > 50: ngoài đồ thị', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      var N = st.N, e = Ef(N, l) / 1000, e0 = [0.6 * e, e, 2 * e];
      out('phi', rng(f('phi', N, l), 1, '°')); out('E', rng(e0, 1, ' MPa')); out('su', rng(f('su', N, l), 0, ' kN/m²'));
      out('ct', l === 'roi' ? 'φ′ = 27,1 + 0,3N − 0,00054N²; E′ = 500(N+15)' : 'su = 5N (4–6N); E′ = 300(N+6)');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
