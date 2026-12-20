(function () {
  'use strict';
  /* ch06_phong_dai_giang: phóng đại mômen cột khung có giằng theo ACI 318-19 (6.2.5.1, 6.6.4.4.4, 6.6.4.5).
     Quy ước dấu ACI 318-19: M1/M2 âm khi cột uốn cong một chiều, dương khi uốn cong hai chiều; M2 ≥ |M1| luôn dương.
     Cấu hình: {"b":450,"h":450,"a":65,"n":3,"d":25,"fc":30,"lu":5,"k":1,"Pu":2200,"M2":120,"r":-0.67,"bdns":0.6,"method":"a"} */
  GeoWidget.register('ch06_phong_dai_giang', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 450, h: cfg.h || 450, a: cfg.a || 65, n: cfg.n || 3, d: cfg.d || 25, fc: cfg.fc || 30, lu: cfg.lu || 5, k: cfg.k || 1,
      Pu: cfg.Pu != null ? cfg.Pu : 2200, M2: cfg.M2 != null ? cfg.M2 : 120, r: cfg.r != null ? cfg.r : -0.667, bdns: cfg.bdns != null ? cfg.bdns : 0.6, method: cfg.method || 'a' };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    function S(k, label, min, max, step, unit, dec) { W[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit || '', onInput: function (v) { st[k] = v; redraw(); } }); }
    S('h', 'Cạnh h (theo phương uốn)', 250, 900, 25, 'mm');
    S('b', 'Cạnh b', 250, 900, 25, 'mm');
    S('fc', 'f\'c', 20, 50, 1, 'MPa');
    S('lu', 'Chiều dài không giằng lu', 2.5, 9, 0.1, 'm', 1);
    S('k', 'Hệ số chiều dài tính toán k (có giằng: ≤ 1)', 0.5, 1, 0.05, '', 2);
    S('Pu', 'Lực dọc Pu', 100, 8000, 50, 'kN');
    S('M2', 'Mômen đầu lớn M2', 0, 600, 5, 'kN·m');
    S('r', 'Tỉ số M1/M2 (âm: cong một chiều)', -1, 1, 0.001, '', 3);
    S('bdns', 'βdns (tải dài hạn / tổng tải dọc)', 0, 1, 0.05, '', 2);
    W.method = ui.select({ label: 'Cách tính (EI)eff', value: st.method, options: [['a', '0,4EcIg/(1 + βdns)'], ['b', '(0,2EcIg + EsIse)/(1 + βdns), cốt thép đặt đều']], onChange: function (v) { st.method = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { if (W[k].set) W[k].set(st[k]); else W[k].value = st[k]; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['sl', 'klu/r ; giới hạn 34 + 12(M1/M2) ≤ 40'], ['ei', '(EI)eff ; Pc'], ['cm', 'Cm ; Pu/(0,75Pc)'], ['dl', 'δ'], ['mm', 'M2,min = Pu(15 + 0,03h) ; M2 dùng'], ['mc', 'Mc = δ·M2']]);
    var g = {};
    function solve() {
      var m = L.aciMat(st.fc, 420), sec = L.rect({ b: st.b, h: st.h, a: st.a, nb: st.n, nh: st.n, d: st.d });
      g.r6 = 0.3 * st.h; g.slr = st.k * st.lu * 1000 / g.r6; g.lim = L.aci.slenderLimit(false, st.r);
      g.slender = g.slr > g.lim;
      g.EI = L.aci.EIeff({ method: st.method, Ec: m.Ec, Ig: st.b * Math.pow(st.h, 3) / 12, Es: 200000, Ise: sec.Isx, bdns: st.bdns });
      g.Pc = L.aci.Pc(g.EI, st.k, st.lu);
      g.M2min = L.aci.M2min(st.Pu, st.h);
      g.useMin = g.slender && g.M2min > st.M2; // M2,min chỉ áp dụng cho cột mảnh (6.6.4.5.4)
      g.Cm = g.useMin ? 1 : L.aci.Cm(st.r); // khi M2,min khống chế: lấy Cm = 1 (cách an toàn)
      g.M2u = Math.max(st.M2, g.M2min);
      g.delta = g.slender ? L.aci.delta(g.Cm, st.Pu, g.Pc) : 1;
      g.Mc = g.delta * g.M2u;
      g.sec = sec;
    }
    // Hai khung trong một bảng: trái là biểu đồ giới hạn độ mảnh, phải là cột với biểu đồ mômen
    var B = GeoWidget.board2d(ui, { bbox: [0, 11.2, 21, -1.4], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 470,
      hint: 'Trái: giới hạn độ mảnh 34 + 12(M1/M2) (tô: được bỏ qua hiệu ứng bậc hai), chấm tím: cột đang xét · Phải: mômen bậc nhất (xanh) và Mc (cam đứt)', aria: 'Giới hạn độ mảnh và phóng đại mômen cột khung có giằng' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C);
      // khung trái: x = 1,2..9,6 ứng với M1/M2 = −1..1 ; y = 0..10 ứng với klu/r = 10..60
      var X = function (r) { return 1.2 + (r + 1) * 4.2; }, Y = function (s) { return (s - 10) / 5; };
      var v;
      for (v = -1; v <= 1.001; v += 0.5) { Mh.line([X(v), Y(10)], [X(v), Y(60)], { color: C.border, width: 1 }); Mh.text([X(v), Y(10) - 0.25], F(v, 1), { size: 11, color: C.muted, ay: 'top' }); }
      for (v = 10; v <= 60; v += 10) { Mh.line([X(-1), Y(v)], [X(1), Y(v)], { color: C.border, width: 1 }); Mh.text([X(-1) - 0.12, Y(v)], String(v), { size: 11, color: C.muted, ax: 'right' }); }
      var pts = [[X(-1), Y(22)], [X(0.5), Y(40)], [X(1), Y(40)]];
      board.create('polygon', [[X(-1), Y(10)]].concat(pts).concat([[X(1), Y(10)]]), { fixed: true, highlight: false, fillColor: C.fillGreen, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      Mh.text([X(-0.95), Y(57)], 'klu/r', { size: 12, color: C.muted, ax: 'left' });
      Mh.text([X(0), Y(10) - 0.95], 'M1/M2   (← cong một chiều | cong hai chiều →)', { size: 11, color: C.muted });
      Mh.text([X(0.15), Y(40) + 0.35], '40', { size: 11, color: C.green });
      Mh.text([X(-0.98), Y(22) + 0.45], '22', { size: 11, color: C.green, ax: 'left' });
      Mh.text([X(-0.55), Y(14)], 'cột ngắn', { size: 12, color: C.green });
      var yp = Math.min(60, Math.max(10, g.slr));
      Mh.dot([X(st.r), Y(yp)], { color: C.purple, size: 6 });
      Mh.text([X(st.r), Y(yp) + 0.45], F(g.slr, 1), { size: 12, color: C.purple, ay: 'bottom' });
      // khung phải: cột từ y = 0,5 (chân, M1) đến y = 9,5 (đỉnh, M2); mômen vẽ ngang quanh x0 = 15,6
      var x0 = 15.0, y0 = 0.6, y1 = 9.6, Mref = Math.max(isFinite(g.Mc) ? g.Mc : 0, g.M2u, 10), sc = 2.9 / Mref;
      Mh.line([x0, y0 - 0.3], [x0, y1 + 0.3], { color: C.text, width: 4 });
      Mh.line([x0 - 1, y1 + 0.3], [x0 + 1, y1 + 0.3], { color: C.muted, width: 2 });
      Mh.line([x0 - 1, y0 - 0.3], [x0 + 1, y0 - 0.3], { color: C.muted, width: 2 });
      var Mtop = g.useMin ? g.M2u : st.M2, Mbot = g.useMin ? g.M2u : -st.r * st.M2; // cùng phía: cong một chiều
      board.create('polygon', [[x0, y1], [x0 + Mtop * sc, y1], [x0 + Mbot * sc, y0], [x0, y0]], { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false }, vertices: { visible: false } });
      Mh.text([x0 + Mtop * sc + (Mtop >= 0 ? 0.15 : -0.15), y1 + 0.05], (g.useMin ? 'M2,min = ' : 'M2 = ') + F(Mtop, 1), { size: 12, color: C.blue, ax: Mtop >= 0 ? 'left' : 'right', ay: 'bottom' });
      Mh.text([x0 + Mbot * sc + (Mbot >= 0 ? 0.15 : -0.15), y0 - 0.05], (g.useMin ? 'M2,min' : 'M1 = ' + F(Math.abs(st.r * st.M2), 1)), { size: 12, color: C.blue, ax: Mbot >= 0 ? 'left' : 'right', ay: 'top' });
      if (g.slender && isFinite(g.Mc)) {
        var xm = x0 + g.Mc * sc;
        Mh.line([xm, y0], [xm, y1], { color: C.orange, width: 2.5, dash: 2 });
        Mh.text([xm + 0.12, (y0 + y1) / 2], 'Mc = ' + F(g.Mc, 1), { size: 12, color: C.orange, ax: 'left' });
      } else Mh.text([x0 + 0.3, (y0 + y1) / 2], g.slender ? 'Pu ≥ 0,75Pc: mất ổn định' : 'cột ngắn: Mc = M2', { size: 12, color: g.slender ? C.red : C.green, ax: 'left' });
      Mh.text([x0 - 0.3, y1 + 0.85], 'Pu = ' + F(st.Pu, 0) + ' kN', { size: 12, color: C.muted, ax: 'right' });
      Mh.text([x0 + 0.3, y1 + 0.85], (g.useMin ? 'M2,min khống chế' : st.r < 0 ? 'cong một chiều' : st.r > 0 ? 'cong hai chiều' : 'M1 = 0'), { size: 12, color: C.muted, ax: 'left' });
    }
    function redraw() {
      solve();
      out('sl', F(g.slr, 1) + ' ; ' + F(g.lim, 1) + (g.slender ? ' → cột mảnh, phải phóng đại' : ' → bỏ qua hiệu ứng bậc hai'));
      out('ei', F(g.EI / 1e12, 2) + '·10¹² N·mm² ; ' + F(g.Pc, 0) + ' kN');
      out('cm', F(g.Cm, 3) + (g.useMin ? ' (lấy 1,0 vì M2,min khống chế)' : '') + ' ; ' + F(st.Pu / (0.75 * g.Pc), 3));
      out('dl', g.slender ? (isFinite(g.delta) ? F(g.delta, 3) : '∞ (Pu ≥ 0,75Pc)') : '1 (không cần phóng đại)');
      out('mm', F(g.M2min, 1) + ' kN·m ; ' + F(g.M2u, 1) + ' kN·m');
      out('mc', isFinite(g.Mc) ? F(g.Mc, 1) + ' kN·m' : '—');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { slr: g.slr, lim: g.lim, EI: g.EI, Pc: g.Pc, Cm: g.Cm, delta: g.delta, M2min: g.M2min, Mc: g.Mc }; };
    redraw();
  });
})();
