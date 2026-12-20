(function () {
  'use strict';
  /* ch06_khung_khong_giang: hệ số phóng đại mômen do chuyển vị ngang δs của một tầng khung không giằng (ACI 318-19, 6.6.4.3 và 6.6.4.6).
     Cách 1: chỉ số ổn định Q = ΣPu·Δo/(Vus·lc), δs = 1/(1 − Q), chỉ dùng khi δs ≤ 1,5.
     Cách 2: δs = 1/(1 − ΣPu/(0,75ΣPc)) ≥ 1, Pc = π²(EI)eff/(k·lu)² cho từng cột (ở đây: n cột giống nhau, (EI)eff = 0,4EcIg/(1 + βds)).
     Cấu hình: {"sumPu":18000,"d0":8,"Vus":600,"lc":4,"nc":6,"hc":500,"fc":30,"k":1.3,"lu":3.6,"bds":0,"M2ns":40,"M2s":180} */
  GeoWidget.register('ch06_khung_khong_giang', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sumPu: cfg.sumPu || 18000, d0: cfg.d0 != null ? cfg.d0 : 8, Vus: cfg.Vus || 600, lc: cfg.lc || 4, nc: cfg.nc || 6, hc: cfg.hc || 500, fc: cfg.fc || 30,
      k: cfg.k || 1.3, lu: cfg.lu || 3.6, bds: cfg.bds || 0, M2ns: cfg.M2ns != null ? cfg.M2ns : 40, M2s: cfg.M2s != null ? cfg.M2s : 180 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    function S(k, label, min, max, step, unit, dec) { W[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit || '', onInput: function (v) { st[k] = v; redraw(); } }); }
    S('sumPu', 'Tổng lực dọc của tầng ΣPu', 1000, 60000, 500, 'kN');
    S('d0', 'Chuyển vị ngang tương đối bậc nhất Δo', 0, 40, 0.5, 'mm', 1);
    S('Vus', 'Lực cắt tầng Vus', 50, 3000, 10, 'kN');
    S('lc', 'Chiều cao tầng lc (tim nút)', 2.8, 6, 0.1, 'm', 1);
    S('nc', 'Số cột của tầng (giống nhau)', 2, 30, 1, '');
    S('hc', 'Cạnh cột vuông', 250, 1000, 25, 'mm');
    S('fc', 'f\'c', 20, 50, 1, 'MPa');
    S('k', 'Hệ số k (không giằng: > 1)', 1, 2.5, 0.05, '', 2);
    S('lu', 'Chiều dài không giằng lu', 2.4, 6, 0.1, 'm', 1);
    S('bds', 'βds (tải ngang dài hạn / tổng tải ngang)', 0, 1, 0.05, '', 2);
    S('M2ns', 'Mômen đầu cột do tải không gây lệch ngang M2ns', 0, 400, 5, 'kN·m');
    S('M2s', 'Mômen đầu cột do tải gây lệch ngang M2s', 0, 600, 5, 'kN·m');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0)); Object.keys(W).forEach(function (k) { W[k].set(st[k]); }); redraw();
    }, 'btn secondary');
    var out = ui.readout([['Q', 'Q = ΣPu·Δo/(Vus·lc)'], ['d1', 'Cách 1: δs = 1/(1 − Q)'], ['Pc', '(EI)eff mỗi cột ; Pc ; ΣPc'], ['d2', 'Cách 2: δs = 1/(1 − ΣPu/(0,75ΣPc))'], ['M2', 'M2 = M2ns + δs·M2s (cách 1 ; cách 2)']]);
    var g = {};
    function solve() {
      var m = L.aciMat(st.fc, 420);
      g.Q = st.sumPu * st.d0 / (st.Vus * st.lc * 1000);
      g.d1 = g.Q < 1 ? 1 / (1 - g.Q) : Infinity;
      g.ok1 = g.d1 <= 1.5;
      g.EI = L.aci.EIeff({ method: 'a', Ec: m.Ec, Ig: Math.pow(st.hc, 4) / 12, bdns: st.bds });
      g.Pc = L.aci.Pc(g.EI, st.k, st.lu); g.sumPc = st.nc * g.Pc;
      g.d2 = L.aci.deltaS(st.sumPu, g.sumPc);
      g.M21 = st.M2ns + g.d1 * st.M2s; g.M22 = st.M2ns + g.d2 * st.M2s;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.07, 2.04, 0.47, 0.73], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 460,
      hint: 'Trục ngang: chỉ số ổn định Q · Trục đứng: δs · Đường xanh: δs = 1/(1 − Q) · Nét cam: δs theo ΣPc', aria: 'Đồ thị hệ số phóng đại mômen do chuyển vị ngang theo chỉ số ổn định Q' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), v, X1 = 0.45, Y0 = 0.8, Y1 = 2.0;
      for (v = 0; v <= X1 + 1e-9; v += 0.05) { Mh.line([v, Y0], [v, Y1], { color: C.border, width: 1 }); if (Math.abs(v * 20 - Math.round(v * 20)) < 1e-6 && Math.round(v * 100) % 10 === 0) Mh.text([v, Y0 - 0.02], F(v, 1), { size: 11, color: C.muted, ay: 'top' }); }
      for (v = 0.8; v <= Y1 + 1e-9; v += 0.2) { Mh.line([0, v], [X1, v], { color: C.border, width: 1 }); Mh.text([-0.006, v], F(v, 1), { size: 11, color: C.muted, ax: 'right' }); }
      Mh.text([X1, Y0 + 0.03], 'Q', { size: 13, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0.055, Y1 - 0.02], 'δs', { size: 13, color: C.muted, ax: 'left', ay: 'top' });
      board.create('polygon', [[0, Y0], [0.05, Y0], [0.05, Y1], [0, Y1]], { fixed: true, highlight: false, fillColor: C.fillGreen, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      Mh.text([0.025, 1.93], 'xem là', { size: 11, color: C.green }); Mh.text([0.025, 1.87], 'có giằng', { size: 11, color: C.green });
      Mh.line([0, 1.5], [X1, 1.5], { color: C.red, width: 1.5, dash: 2 });
      Mh.text([0.06, 1.515], 'δs = 1,5: giới hạn dùng cách 1', { size: 11, color: C.red, ax: 'left', ay: 'bottom' });
      var xs = [], ys = [];
      for (var i = 0; i <= 90; i++) { var q = X1 * i / 90, d = 1 / (1 - q); if (d > Y1) break; xs.push(q); ys.push(d); }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      if (isFinite(g.d2) && g.d2 <= Y1) { Mh.line([0, g.d2], [X1, g.d2], { color: C.orange, width: 2, dash: 3 }); Mh.text([0.06, g.d2 + 0.02], 'cách 2: δs = ' + F(g.d2, 3), { size: 12, color: C.orange, ax: 'left', ay: 'bottom' }); }
      var qx = Math.min(X1, g.Q), qy = Math.min(Y1, g.d1);
      Mh.dot([qx, qy], { color: g.ok1 ? C.blue : C.red, size: 6 });
      Mh.text([qx + 0.006, qy - 0.03], 'Q = ' + F(g.Q, 3) + ' ; δs = ' + (isFinite(g.d1) ? F(g.d1, 3) : '∞'), { size: 12, color: g.ok1 ? C.blue : C.red, ax: 'left', ay: 'top' });
    }
    function redraw() {
      solve();
      out('Q', F(g.Q, 3) + (g.Q <= 0.05 ? ' ≤ 0,05: tầng xem là có giằng' : ' > 0,05: tầng không giằng'));
      out('d1', (isFinite(g.d1) ? F(g.d1, 3) : '∞') + (g.ok1 ? '' : ' > 1,5: không dùng được cách này'));
      out('Pc', F(g.EI / 1e12, 2) + '·10¹² N·mm² ; ' + F(g.Pc, 0) + ' kN ; ' + F(g.sumPc, 0) + ' kN');
      out('d2', isFinite(g.d2) ? F(g.d2, 3) : '∞ (ΣPu ≥ 0,75ΣPc: tầng mất ổn định)');
      out('M2', (g.ok1 ? F(g.M21, 1) : '—') + ' ; ' + (isFinite(g.M22) ? F(g.M22, 1) : '—') + ' kN·m');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { Q: g.Q, d1: g.d1, Pc: g.Pc, sumPc: g.sumPc, d2: g.d2, M21: g.M21, M22: g.M22 }; };
    redraw();
  });
})();
