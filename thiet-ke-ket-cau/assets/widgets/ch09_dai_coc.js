/* ch09_dai_coc.js - Dai coc: cat Q1 = alpha L1 h0 Rbt, choc thung cot/coc, cat nghieng, thep dai As = M/(0.9 Rs h0) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch09_dai_coc', function (ui, el) {
    var st = { h: 900, a: 50, L1: 3, Rbt: 0.9, al: 0.5, sumP: 1282, c1: 150, h0c: 780, bc: 200, lc: 200, Pc: 700, bw: 1.25, M: 96.25, Rs: 260, bm: 500 };
    var g1 = ui.group('Cắt đài');
    ui.number({ label: 'Chiều cao đài h (mm)', value: st.h, min: 300, max: 2000, step: 50, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Khoảng từ trọng tâm thép đến mép a (mm)', value: st.a, min: 30, max: 150, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng mặt cắt L1 (m)', value: st.L1, min: 0.5, max: 8, step: 0.1, onChange: function (v) { st.L1 = v; calc(); } }, g1);
    ui.select({ label: 'Rbt (MPa)', value: '0.9', options: [['0.9', 'B20: 0,9'], ['1.05', 'B25: 1,05'], ['1.2', 'B30: 1,2']], onChange: function (v) { st.Rbt = +v; calc(); } });
    ui.select({ label: 'Hệ số α', value: '0.5', options: [['0.5', '0,5 (giảng viên)'], ['0.7', '0,7 (tiêu chuẩn)']], onChange: function (v) { st.al = +v; calc(); } });
    ui.number({ label: 'Tổng phản lực cọc ngoài mặt cắt ΣP (kN)', value: st.sumP, min: 0, max: 8000, step: 10, onChange: function (v) { st.sumP = v; calc(); } }, g1);
    var g2 = ui.group('Chọc thủng và cắt nghiêng');
    ui.number({ label: 'c1 = c2 (mm)', value: st.c1, min: 20, max: 600, step: 10, onChange: function (v) { st.c1 = v; calc(); } }, g2);
    ui.number({ label: 'h0 cho chọc thủng (mm)', value: st.h0c, min: 200, max: 1800, step: 10, onChange: function (v) { st.h0c = v; calc(); } }, g2);
    ui.number({ label: 'Cạnh cột bc = lc (mm)', value: st.bc, min: 150, max: 800, step: 10, onChange: function (v) { st.bc = v; st.lc = v; calc(); } }, g2);
    ui.number({ label: 'Phản lực đầu cọc P (kN)', value: st.Pc, min: 0, max: 3000, step: 10, onChange: function (v) { st.Pc = v; calc(); } }, g2);
    ui.number({ label: 'Bề rộng đài b cho cắt nghiêng (m)', value: st.bw, min: 0.3, max: 6, step: 0.05, onChange: function (v) { st.bw = v; calc(); } }, g2);
    var g3 = ui.group('Thép dưới đài');
    ui.number({ label: 'Moment M (kN·m)', value: st.M, min: 0, max: 3000, step: 5, onChange: function (v) { st.M = v; calc(); } }, g3);
    ui.select({ label: 'Rs (MPa)', value: '260', options: [['210', '210'], ['260', '260'], ['280', '280']], onChange: function (v) { st.Rs = +v; calc(); } });
    var out = ui.readout([['h0', 'h0 = h − a'], ['Q1', 'Q1 = α·L1·h0·Rbt'], ['okQ', 'Cắt đài'], ['hmin', 'h0 tối thiểu để Q1 ≥ ΣP'], ['al1', 'α1 = 1,5√(1 + h0/c1)'], ['Pcc', 'Cột chọc thủng P_c'], ['Pcoc', 'Cọc chọc thủng P_c,cọc'], ['okP', 'Chọc thủng'], ['beta', 'β = min(0,7√(1+h0/c); 1,56)'], ['Qc', 'Q_c cắt nghiêng'], ['As', 'A_s = M/(0,9·Rs·h0)']]);
    function calc() {
      var h0 = st.h - st.a, rb = st.Rbt * 1000;
      var Q1 = st.al * st.L1 * h0 / 1000 * rb, need = st.sumP / (st.al * st.L1 * rb) * 1000;
      var al1 = 1.5 * Math.sqrt(1 + st.h0c / st.c1), b1 = 250 + 125;
      var Pc = (al1 * (st.bc + st.c1) + al1 * (st.lc + st.c1)) * st.h0c * st.Rbt / 1000;
      var Pcoc = 0.5 * (al1 * (b1 + 0.5 * st.c1) + al1 * (b1 + 0.5 * st.c1)) * st.h0c * st.Rbt / 1000;
      var beta = Math.min(0.7 * Math.sqrt(1 + st.h0c / st.c1), 1.56), Qc = beta * st.bw * st.h0c / 1000 * rb;
      var As = st.M * 1e6 / (0.9 * st.Rs * h0);
      out('h0', f(h0, 0) + ' mm'); out('Q1', f(Q1, 1) + ' kN');
      out('okQ', Q1 >= st.sumP ? 'Thỏa: Q1 ≥ ΣP' : 'Không thỏa: tăng h hoặc số cọc');
      out('hmin', f(need, 0) + ' mm → h ≥ ' + f(need + st.a, 0) + ' mm');
      out('al1', f(al1, 3)); out('Pcc', f(Pc, 1) + ' kN'); out('Pcoc', f(Pcoc, 1) + ' kN (b1 = 375 mm, cọc 250)');
      out('okP', (Pc >= st.Pc && Pcoc >= st.Pc) ? 'Thỏa: P ≤ P_c' : 'Không thỏa: tăng h0');
      out('beta', f(beta, 3)); out('Qc', f(Qc, 1) + ' kN'); out('As', f(As, 0) + ' mm² (≈ ' + f(As / (Math.PI * 64), 1) + ' thanh Ø16)');
      st.res = { h0: h0, Q1: Q1, need: need, Pc: Pc, Pcoc: Pcoc, Qc: Qc, As: As };
      draw(Q1, Pc, Pcoc);
    }
    function draw(Q1, Pc, Pcoc) {
      var W = 460, H = 220, mx = Math.max(Q1, st.sumP, Pc, Pcoc, st.Pc, 1) * 1.12;
      var bars = [['Q1 (cắt)', Q1, Q1 >= st.sumP ? '#2e9e5b' : '#c0392b'], ['ΣP', st.sumP, '#2f6fdb'], ['P_c (cột)', Pc, '#8e5bd1'], ['P_c,cọc', Pcoc, '#8e5bd1'], ['P cọc', st.Pc, '#e8872b']];
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:280px;font:12px sans-serif" role="img" aria-label="So sánh khả năng và lực tác dụng">';
      bars.forEach(function (b, i) {
        var y = 14 + i * 40, w = 260 * b[1] / mx;
        s += '<text x="6" y="' + (y + 15) + '" fill="var(--text)">' + b[0] + '</text><rect x="90" y="' + y + '" width="' + Math.max(w, 1) + '" height="22" fill="' + b[2] + '"/><text x="' + (94 + w) + '" y="' + (y + 15) + '" fill="var(--text)">' + f(b[1], 0) + '</text>';
      });
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
