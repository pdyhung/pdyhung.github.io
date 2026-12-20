(function () {
  'use strict';
  /* Widget ch10_neo_noi: chiều dài neo và nối chồng thanh có gờ theo TCVN 5574:2018 và ACI 318-19 (công thức trong sách).
     TCVN: Rbond = η1·η2·Rbt (η1 = 2,5; η2 = 1 khi d ≤ 32, 0,9 khi d 36–40); l0,an = Rs·d/(4Rbond);
           neo lan = α·l0,an·As,cal/As,ef (α 1,0 kéo, 0,75 nén) ≥ max(0,3l0,an; 15d; 200);
           nối ll = α·l0,an·As,cal/As,ef (α 1,2 kéo, 0,9 nén) ≥ max(0,4α·l0,an; 20d; 250).
     ACI : ld = fy·ψt·ψe·ψg/(2,1λ√f'c)·db (db ≤ 19) hoặc /(1,7λ√f'c) (db ≥ 22), ψt = ψe = λ = 1 (thanh đứng, không phủ epoxy, bê tông thường), ≥ 300;
           nối kéo loại B 1,3ld; neo nén ldc = max(0,24fy/(λ√f'c); 0,043fy)·db ≥ 200 (ψr = 1); nối nén 0,071fy·db ≥ 300 (fy ≤ 420).
     Cấu hình: {"d":22,"B":"B25","thep":"CB400-V","fc":28,"fy":420,"r":1} */
  GeoWidget.register('ch10_neo_noi', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { d: cfg.d || 22, B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V', fc: cfg.fc || 28, fy: cfg.fy || 420, r: cfg.r || 1 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.d = ui.select({ label: 'Đường kính thanh', value: String(st.d), options: [12, 14, 16, 18, 20, 22, 25, 28, 32, 36].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rbt = ' + F(L.TCVN_BT[k].Rbt, 2) + ')']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.thep = ui.select({ label: 'TCVN: cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rs = ' + L.TCVN_THEP[k].Rs + ')']; }), onChange: function (v) { st.thep = v; redraw(); } });
    W.fc = ui.slider({ label: 'ACI: f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    W.fy = ui.select({ label: 'ACI: fy', value: String(st.fy), options: [['280', 'Grade 280'], ['420', 'Grade 420'], ['550', 'Grade 550 (ψg = 1,15)']], onChange: function (v) { st.fy = +v; redraw(); } });
    W.r = ui.slider({ label: 'TCVN: As,cal / As,ef', min: 0.3, max: 1, step: 0.01, decimals: 2, value: st.r, onInput: function (v) { st.r = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['tb', 'TCVN: Rbond ; l0,an'], ['tn', 'TCVN: neo kéo ; neo nén'], ['tl', 'TCVN: nối chồng kéo ; nối chồng nén'],
      ['ad', 'ACI: ld (kéo) ; nối kéo loại B'], ['ac', 'ACI: ldc (nén) ; nối nén'], ['nd', 'Quy ra số lần đường kính: TCVN nối nén ; ACI nối nén']]);
    var g = {};
    function solve() {
      var d = st.d, m = L.tcvnMat(st.B, st.thep), r = st.r;
      g.Rbond = 2.5 * (d <= 32 ? 1 : 0.9) * m.Rbt;
      g.l0 = m.Rs * d / (4 * g.Rbond);
      g.lanT = Math.max(1.0 * g.l0 * r, 0.3 * g.l0, 15 * d, 200);
      g.lanC = Math.max(0.75 * g.l0 * r, 0.3 * g.l0, 15 * d, 200);
      g.llT = Math.max(1.2 * g.l0 * r, 0.4 * 1.2 * g.l0, 20 * d, 250);
      g.llC = Math.max(0.9 * g.l0 * r, 0.4 * 0.9 * g.l0, 20 * d, 250);
      var sq = Math.sqrt(st.fc), psig = st.fy >= 550 ? 1.15 : 1.0;
      g.ld = Math.max(st.fy * psig / ((d <= 19 ? 2.1 : 1.7) * sq) * d, 300);
      g.lsT = 1.3 * g.ld;
      g.ldc = Math.max(Math.max(0.24 * st.fy / sq, 0.043 * st.fy) * d, 200);
      g.lsC = st.fy <= 420 ? Math.max(0.071 * st.fy * d, 300) : NaN;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 9, 10, -1], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 420,
      hint: 'Thanh ngang: chiều dài (mm) · xanh: TCVN 5574:2018 · cam: ACI 318-19', aria: 'Biểu đồ so sánh chiều dài neo và nối của hai tiêu chuẩn' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), q = span / 5 / p; return (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C);
      var rows = [['Neo kéo', g.lanT, g.ld], ['Neo nén', g.lanC, g.ldc], ['Nối kéo', g.llT, g.lsT], ['Nối nén', g.llC, g.lsC]];
      var mx = 0; rows.forEach(function (r) { mx = Math.max(mx, r[1], isFinite(r[2]) ? r[2] : 0); }); mx *= 1.18;
      var x0 = mx * 0.17;
      board.setBoundingBox([-mx * 0.02, 9.4, x0 + mx, -1.1], false);
      var stp = nice(mx), k;
      for (k = 0; k <= mx; k += stp) { Mh.line([x0 + k, -0.2], [x0 + k, 8.6], { color: C.border, width: 1 }); Mh.text([x0 + k, -0.55], F(k, 0), { size: 11, color: C.muted }); }
      rows.forEach(function (r, i) {
        var y = 7.6 - i * 2.1;
        Mh.text([x0 - mx * 0.015, y - 0.45], r[0], { size: 13, ax: 'right' });
        Mh.poly([[x0, y], [x0 + r[1], y], [x0 + r[1], y - 0.7], [x0, y - 0.7]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
        Mh.text([x0 + r[1] + mx * 0.01, y - 0.35], F(r[1], 0), { size: 12, color: C.blue, ax: 'left' });
        if (isFinite(r[2])) {
          Mh.poly([[x0, y - 0.8], [x0 + r[2], y - 0.8], [x0 + r[2], y - 1.5], [x0, y - 1.5]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
          Mh.text([x0 + r[2] + mx * 0.01, y - 1.15], F(r[2], 0), { size: 12, color: C.orange, ax: 'left' });
        } else Mh.text([x0 + mx * 0.01, y - 1.15], 'fy > 420: đối chiếu tiêu chuẩn', { size: 12, color: C.orange, ax: 'left' });
      });
      Mh.text([x0 + mx * 0.5, 8.85], 'Φ' + st.d + ' ; TCVN ' + st.B + ' ' + st.thep + ' ; ACI f\'c ' + st.fc + ' MPa, fy ' + st.fy + ' MPa', { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      out('tb', F(g.Rbond, 3) + ' MPa ; ' + F(g.l0, 0) + ' mm');
      out('tn', F(g.lanT, 0) + ' ; ' + F(g.lanC, 0) + ' mm');
      out('tl', F(g.llT, 0) + ' ; ' + F(g.llC, 0) + ' mm');
      out('ad', F(g.ld, 0) + ' ; ' + F(g.lsT, 0) + ' mm');
      out('ac', F(g.ldc, 0) + ' ; ' + (isFinite(g.lsC) ? F(g.lsC, 0) + ' mm' : 'fy > 420: đối chiếu tiêu chuẩn'));
      out('nd', F(g.llC / st.d, 1) + 'd ; ' + (isFinite(g.lsC) ? F(g.lsC / st.d, 1) + 'd' : '—'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return g; };
    redraw();
  });
})();
