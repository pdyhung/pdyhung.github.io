/* ch17_coc_phc.js - Coc ly tam PHC: suc chiu tai nen (TCVN 10304:2014, cong thuc Nhat Ban), vat lieu (TCVN 7888) va dieu kien dung ep */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch17_coc_phc', function (ui, el) {
    var st = { D: 600, ap: 0.5, ngr: 1, g0: 1.15, gk: 1.75, gn: 1.15, Ptk: 2200,
      L: [['c', 4, 14], ['s', 8, 12], ['c', 6, 14], ['s', 10, 10], ['s', 18, 6]],
      t: 90, nb: 18, db: 7.1, fcu: 80, sce: 4.3 };
    var g1 = ui.group('Nền đất và cọc');
    ui.select({ label: 'Đường kính cọc D', value: String(st.D), options: [['500', 'PHC D500'], ['600', 'PHC D600']], onChange: function (v) { st.D = +v; st.Ptk = st.D === 600 ? 2200 : 1750; calc(); } });
    ui.number({ label: 'αp·fL (đất dính)', value: st.ap, min: 0.2, max: 1.2, step: 0.05, onChange: function (v) { st.ap = v; calc(); } }, g1);
    st.L.forEach(function (l, i) {
      ui.select({ label: 'Lớp ' + (i + 1) + ' loại', value: l[0], options: [['c', 'Sét (cu = 6,25N)'], ['s', 'Cát (fs = 3,33N)']], onChange: function (v) { l[0] = v; calc(); } });
      ui.number({ label: 'Lớp ' + (i + 1) + ' SPT N', value: l[1], min: 1, max: 60, step: 1, onChange: function (v) { l[1] = v; calc(); } }, g1);
      ui.number({ label: 'Lớp ' + (i + 1) + ' dày (m)', value: l[2], min: 0, max: 40, step: 1, onChange: function (v) { l[2] = v; calc(); } }, g1);
    });
    var g2 = ui.group('Hệ số an toàn (TCVN 10304:2014)');
    ui.number({ label: 'γ0 (1,00 cọc đơn; 1,15 nhóm 2-5 cọc)', value: st.g0, min: 1, max: 1.2, step: 0.05, onChange: function (v) { st.g0 = v; calc(); } }, g2);
    ui.number({ label: 'γk (1,75 nhóm 1-5 cọc)', value: st.gk, min: 1.2, max: 2.5, step: 0.05, onChange: function (v) { st.gk = v; calc(); } }, g2);
    ui.number({ label: 'γn (tầm quan trọng)', value: st.gn, min: 1, max: 1.3, step: 0.05, onChange: function (v) { st.gn = v; calc(); } }, g2);
    ui.number({ label: 'Ptk sức chịu tải thiết kế (kN)', value: st.Ptk, min: 500, max: 5000, step: 50, onChange: function (v) { st.Ptk = v; calc(); } }, g2);
    var g3 = ui.group('Vật liệu cọc PHC (TCVN 7888:2014)');
    ui.number({ label: 'Chiều dày thành t (mm)', value: st.t, min: 60, max: 140, step: 5, onChange: function (v) { st.t = v; calc(); } }, g3);
    ui.number({ label: 'Số thép DƯL', value: st.nb, min: 6, max: 30, step: 1, onChange: function (v) { st.nb = v; calc(); } }, g3);
    ui.number({ label: 'Đường kính thép DƯL (mm)', value: st.db, min: 5, max: 12.6, step: 0.1, onChange: function (v) { st.db = v; calc(); } }, g3);
    var out = ui.readout([['Rf', 'Ma sát bên Rf = u·Σfi·li'], ['Rb', 'Sức chống mũi Rb = qb·Ab'], ['Rcu', 'Rc,u = Rf + Rb'], ['pf', 'Tỉ lệ ma sát / mũi'], ['Rck', 'Rc,k = γ0·Rc,u/(γk·γn)'], ['Pmin', 'Pmin = 2,00 Ptk (lực ép dừng)'], ['Pmax', 'Pmax = 2,25 Ptk'], ['Ptest', 'Ép cọc thử = 2,00 Ptk'], ['Ac', 'Ac thành cọc'], ['spt', 'σpt (sau mất mát tức thời)'], ['sce', 'σce (hữu hiệu, dài hạn)'], ['RaL', 'RaL = (σcu/3,5 − σce/4)·A0']]);
    function calc() {
      var D = st.D / 1000, u = Math.PI * D, Ab = Math.PI * D * D / 4, Rf = 0, i;
      st.L.forEach(function (l) { Rf += u * (l[0] === 's' ? 3.33 * l[1] : 6.25 * l[1] * st.ap) * l[2]; });
      var tip = st.L[st.L.length - 1], qb = tip[0] === 's' ? 300 * tip[1] : 9 * 6.25 * tip[1], Rb = qb * Ab, Rcu = Rf + Rb;
      var Rck = st.g0 * Rcu / (st.gk * st.gn);
      var Ac = Math.PI / 4 * (st.D * st.D - Math.pow(st.D - 2 * st.t, 2)), Ap = st.nb * Math.PI * st.db * st.db / 4;
      var n1 = 2e5 / (0.85 * 41500), spi = Math.min(0.8 * 1275, 0.7 * 1420), spt = (1 - 0.025 / 2) * spi / (1 + n1 * Ap / Ac);
      var n2 = 2e5 / 41500, scpt = spt * Ap / Ac, dpsi = (n2 * 2 * scpt + 2e5 * 0.00015) / (1 + (n2 * scpt / spt) * (1 + 2 / 2)), dr = 0.5 * 0.025 * spt, spe = spt - dpsi - dr, sce = spe * Ap / Ac;
      var RaL = (st.fcu / 3.5 - sce / 4) * Ac / 1000;
      out('Rf', f(Rf, 0) + ' kN'); out('Rb', f(Rb, 0) + ' kN (qb = ' + f(qb, 0) + ' kPa)'); out('Rcu', f(Rcu, 0) + ' kN');
      out('pf', f(100 * Rf / Rcu, 0) + ' % / ' + f(100 * Rb / Rcu, 0) + ' %'); out('Rck', f(Rck, 0) + ' kN ' + (Rck >= st.Ptk ? '≥ Ptk: đạt' : '< Ptk: thiếu'));
      out('Pmin', f(2 * st.Ptk, 0) + ' kN'); out('Pmax', f(2.25 * st.Ptk, 0) + ' kN'); out('Ptest', f(2 * st.Ptk, 0) + ' kN');
      out('Ac', f(Ac, 0) + ' mm²'); out('spt', f(spt, 1) + ' MPa'); out('sce', f(sce, 2) + ' MPa ' + (sce >= 4 ? '≥ 4: đạt' : '< 4: thiếu'));
      out('RaL', f(RaL, 0) + ' kN');
      var s = '<svg viewBox="0 0 460 300" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="Địa tầng và cọc">', y = 20, tot = 0;
      st.L.forEach(function (l) { tot += l[2]; });
      var sc = 250 / Math.max(tot, 1);
      st.L.forEach(function (l, j) {
        var h = l[2] * sc, col = l[0] === 's' ? '#e6c35c' : '#a0826d';
        s += '<rect x="120" y="' + y + '" width="190" height="' + h + '" fill="' + col + '" opacity="0.55" stroke="var(--muted)"/>';
        s += '<text x="318" y="' + (y + h / 2 + 4) + '" fill="var(--text)">' + (l[0] === 's' ? 'Cát' : 'Sét') + ' N=' + l[1] + ', ' + l[2] + ' m</text>';
        y += h;
      });
      s += '<rect x="196" y="6" width="38" height="' + (y - 6) + '" fill="var(--text)" opacity="0.35" stroke="var(--text)"/>';
      s += '<text x="4" y="14" fill="var(--text)">D' + st.D + '</text><text x="4" y="' + (y + 16) + '" fill="var(--text)">Rcu = ' + f(Rcu, 0) + ' kN</text></svg>';
      ui.stage.innerHTML = s; st.res = { Rf: Rf, Rb: Rb, Rcu: Rcu, Rck: Rck, Ac: Ac, spt: spt, sce: sce, RaL: RaL };
    }
    calc(); el.__debug = function () { return st; };
  });
})();
