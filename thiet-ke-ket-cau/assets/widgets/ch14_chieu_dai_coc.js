/* ch14_chieu_dai_coc.js - Lmin, Lmax, Ltk tu cac ho khoan; Pep,min = 150-200% Ptk; Pep,max = 200-300% Ptk va <= PVL (TCVN 9394:2012) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch14_chieu_dai_coc', function (ui, el) {
    var st = { Ptk: 574, kmin: 1.5, kmax: 2, Pvl: 1844, L1: 45, L2: 50, L3: 55 };
    var g1 = ui.group('Chiều dài dự báo theo từng hố khoan (m)');
    ui.number({ label: 'HK1 (m)', value: st.L1, min: 5, max: 90, step: 1, onChange: function (v) { st.L1 = v; calc(); } }, g1);
    ui.number({ label: 'HK2 (m)', value: st.L2, min: 5, max: 90, step: 1, onChange: function (v) { st.L2 = v; calc(); } }, g1);
    ui.number({ label: 'HK3 (m)', value: st.L3, min: 5, max: 90, step: 1, onChange: function (v) { st.L3 = v; calc(); } }, g1);
    var g2 = ui.group('Lực ép');
    ui.number({ label: 'Tải trọng thiết kế Ptk (kN)', value: st.Ptk, min: 50, max: 20000, step: 10, onChange: function (v) { st.Ptk = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số lực ép nhỏ nhất (1,5 đến 2,0)', value: st.kmin, min: 1, max: 3, step: 0.1, onChange: function (v) { st.kmin = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số lực ép lớn nhất (2,0 đến 3,0)', value: st.kmax, min: 1, max: 4, step: 0.1, onChange: function (v) { st.kmax = v; calc(); } }, g2);
    ui.number({ label: 'Sức chịu tải vật liệu cọc PVL (kN)', value: st.Pvl, min: 100, max: 50000, step: 50, onChange: function (v) { st.Pvl = v; calc(); } }, g2);
    var out = ui.readout([['lmin', 'Lmin (m)'], ['ltk', 'Ltk = trung bình (m)'], ['lmax', 'Lmax (m)'], ['pmin', 'Pép,min = kmin·Ptk (kN)'], ['pmax', 'Pép,max = kmax·Ptk (kN)'], ['k1', 'Hệ số nằm trong khoảng cho phép?'], ['k2', 'Pép,max ≤ PVL?'], ['k3', 'Cọc dài nhất cần nối thêm so với Ltk (m)']]);
    function calc() {
      var a = [st.L1, st.L2, st.L3], lmin = Math.min.apply(null, a), lmax = Math.max.apply(null, a), ltk = (st.L1 + st.L2 + st.L3) / 3, pmin = st.kmin * st.Ptk, pmax = st.kmax * st.Ptk;
      var okk = st.kmin >= 1.5 && st.kmin <= 2 && st.kmax >= 2 && st.kmax <= 3;
      out('lmin', f(lmin, 1)); out('ltk', f(ltk, 2)); out('lmax', f(lmax, 1)); out('pmin', f(pmin, 1)); out('pmax', f(pmax, 1));
      out('k1', okk ? 'ĐẠT ✔' : 'NGOÀI KHOẢNG 150–200% / 200–300% ✘');
      out('k2', pmax <= st.Pvl ? f(pmax, 0) + ' ≤ ' + f(st.Pvl, 0) + ' ✔' : f(pmax, 0) + ' > ' + f(st.Pvl, 0) + ' ✘ cọc có thể vỡ: giảm kmax hoặc tăng tiết diện');
      out('k3', f(lmax - ltk, 2));
      draw(a, ltk);
      st.res = { lmin: lmin, lmax: lmax, ltk: ltk, pmin: pmin, pmax: pmax };
    }
    function draw(a, ltk) {
      var Wd = 460, H = 260, mx = Math.max.apply(null, a.concat([ltk, 1])) * 1.1, i, s, ys = function (v) { return 40 + v / mx * 190; };
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:320px;font:12px sans-serif" role="img" aria-label="Ba hố khoan và chiều dài cọc dự báo">';
      s += '<line x1="20" y1="40" x2="440" y2="40" stroke="var(--text)" stroke-width="2"/><text x="22" y="32" fill="var(--muted)">đáy đài</text>';
      s += '<line x1="20" y1="' + ys(ltk) + '" x2="440" y2="' + ys(ltk) + '" stroke="#2e9b57" stroke-dasharray="6 4"/><text x="300" y="' + (ys(ltk) - 4) + '" fill="#2e9b57">Ltk = ' + f(ltk, 1) + ' m</text>';
      for (i = 0; i < 3; i++) {
        var x = 90 + i * 130, tag = a[i] === Math.min.apply(null, a) ? ' (Lmin)' : a[i] === Math.max.apply(null, a) ? ' (Lmax)' : '';
        s += '<rect x="' + (x - 14) + '" y="40" width="28" height="' + (ys(a[i]) - 40) + '" fill="#8f9bb3" opacity="0.7"/>';
        s += '<text x="' + x + '" y="' + (ys(a[i]) + 16) + '" text-anchor="middle" fill="var(--text)">HK' + (i + 1) + ': ' + f(a[i], 0) + ' m' + tag + '</text>';
      }
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
