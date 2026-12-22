/* ch01 bài 5: một mặt khung jacket phẳng (2 chân nghiêng, thanh ngang đỉnh, giằng) giải bằng GeoWidget.Frame.solve, gọi tên theo SAP2000 hoặc SACS.
   Tải: LOADCN 1 = lực đứng P ở hai đỉnh chân, LOADCN 2 = lực ngang F ở đỉnh trái; tổ hợp LCOMB 1,0·LC1 + 1,0·LC2 (cộng tác dụng, tuyến tính).
   Kiểm tra chân ống theo API RP 2A-WSD bằng GeoWidget.Off.api.uc (K = 1,0 là giả thiết của ví dụ, L = chiều dài chân, Cm = 0,85),
   tăng 1/3 khi tổ hợp có tải môi trường cực hạn (AMOD 1,333). Đơn vị: kN, m; tiết diện mm. Mặc định khớp Ví dụ 2–3 của Bài 5. */
(function () {
  'use strict';
  GeoWidget.register('ch01_sap_sacs', function (ui, el) {
    var O = GeoWidget.Off, L1 = GeoWidget.ch01s, fmt = GeoWidget.fmt, E = 2e8;
    var LEG = [[914, 25], [1067, 25], [1219, 32]], BR = [[406, 13], [508, 16], [610, 19]];
    var D = { name: 'sacs', br: 'X', sup: 'fixed', lc: 'comb', diag: 'N', F: 1500, P: 5000, h: 20, leg: 1, brc: 1, storm: true };
    var st = Object.assign({}, D), ctl = {};
    ui.select({ label: 'Gọi tên theo', value: st.name, options: [['sacs', 'SACS'], ['sap', 'SAP2000']], onChange: function (v) { st.name = v; redraw(); } });
    ui.select({ label: 'Trường hợp hiển thị', value: st.lc, options: [['comb', 'Tổ hợp LC1 + LC2'], ['lc1', 'LC1: lực đứng P'], ['lc2', 'LC2: lực ngang F']], onChange: function (v) { st.lc = v; redraw(); } });
    ui.select({ label: 'Biểu đồ', value: st.diag, options: [['N', 'Lực dọc N'], ['M', 'Mômen M'], ['def', 'Biến dạng']], onChange: function (v) { st.diag = v; redraw(); } });
    ui.select({ label: 'Giằng', value: st.br, options: [['X', 'Chữ X (hai thanh không nối ở giữa)'], ['single', 'Chéo đơn'], ['none', 'Không giằng (khung cổng)']], onChange: function (v) { st.br = v; redraw(); } });
    ui.select({ label: 'Liên kết chân', value: st.sup, options: [['fixed', 'Ngàm'], ['pin', 'Khớp']], onChange: function (v) { st.sup = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('F', 'Lực ngang F (LC2)', 0, 4000, 50, 0, 'kN');
    sl('P', 'Lực đứng P mỗi chân (LC1)', 0, 10000, 100, 0, 'kN');
    sl('h', 'Chiều cao khoang h', 10, 30, 0.5, 1, 'm');
    ui.select({ label: 'Ống chân (LG1)', value: String(st.leg), options: LEG.map(function (s, i) { return [String(i), s[0] + ' × ' + s[1]]; }), onChange: function (v) { st.leg = +v; redraw(); } });
    ui.select({ label: 'Ống giằng (BR1)', value: String(st.brc), options: BR.map(function (s, i) { return [String(i), s[0] + ' × ' + s[1]]; }), onChange: function (v) { st.brc = +v; redraw(); } });
    ui.checkbox(' Tổ hợp có tải môi trường cực hạn (ứng suất cho phép × 1,333)', st.storm, function (v) { st.storm = v; redraw(); });
    var out = ui.readout([['map', 'Tên gọi'], ['d', 'Chuyển vị ngang đỉnh trái'], ['n', 'Chân trái ; chân phải: N (kN), |M|max (kN·m)'], ['b', 'Giằng: N (kN)'], ['u', 'UC chân (API RP 2A-WSD)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 26, 14, -4], axis: false, grid: false, ratio: 0.72, maxH: 460,
      hint: 'Mặt khung X–Z (m), Z hướng lên · N > 0 kéo · Nhãn đổi theo cách gọi SAP2000 / SACS', aria: 'Mặt khung jacket giải bằng phương pháp độ cứng' });
    var b = 16, a = 12, cur;
    function sec(D_, t_) { var s = O.tube(D_, t_); return { EI: E * s.I * 1e-12, EA: E * s.A * 1e-6 }; }
    function model(lc) {
      var lg = LEG[st.leg], bg = BR[st.brc], hz = [610, 19];
      var nodes = [[-b / 2, 0], [b / 2, 0], [-a / 2, st.h], [a / 2, st.h]];
      var mem = [Object.assign({ i: 0, j: 2, type: 'frame', g: 'LG1' }, sec(lg[0], lg[1])), Object.assign({ i: 1, j: 3, type: 'frame', g: 'LG1' }, sec(lg[0], lg[1])),
        Object.assign({ i: 2, j: 3, type: 'frame', g: 'HZ1' }, sec(hz[0], hz[1]))];
      if (st.br !== 'none') mem.push(Object.assign({ i: 0, j: 3, type: 'frame', g: 'BR1' }, sec(bg[0], bg[1])));
      if (st.br === 'X') mem.push(Object.assign({ i: 1, j: 2, type: 'frame', g: 'BR1' }, sec(bg[0], bg[1])));
      var P = lc === 'lc2' ? 0 : st.P, F = lc === 'lc1' ? 0 : st.F;
      return { nodes: nodes, members: mem, supports: [{ n: 0, type: st.sup }, { n: 1, type: st.sup }],
        loads: [{ t: 'P', n: 2, Fx: F, Fy: -P }, { t: 'P', n: 3, Fx: 0, Fy: -P }] };
    }
    function ext(m) { var Nmin = 1e18, Mabs = 0; for (var i = 0; i <= 40; i++) { var x = m.L * i / 40; Nmin = Math.min(Nmin, m.N(x)); Mabs = Math.max(Mabs, Math.abs(m.M(x))); } return { N: Nmin, M: Mabs, L: m.L }; }
    function calc() {
      var md = model(st.lc), r = GeoWidget.Frame.solve(md), res = { md: md, r: r, ok: r.ok };
      if (!r.ok) return res;
      res.dx = r.d[2][0] * 1000;
      res.m = r.mem.map(ext);
      var lg = LEG[st.leg];
      res.uc = [0, 1].map(function (k) { return O.api.uc({ D: lg[0], t: lg[1], Fy: 345, L: res.m[k].L, K: 1, N: -res.m[k].N, My: res.m[k].M, inc: st.storm ? 1.333 : 1 }); });
      return res;
    }
    var NM = { sap: { LG1: 'Frame Section LEG', HZ1: 'Frame Section BEAM', BR1: 'Frame Section BRACE', lc1: 'Load Pattern DEAD', lc2: 'Load Pattern WAVE', comb: 'Load Combo', chk: 'Steel Design D/C', sup: 'Joint Restraint' },
      sacs: { LG1: 'GRUP LG1', HZ1: 'GRUP HZ1', BR1: 'GRUP BR1', lc1: 'LOADCN 1', lc2: 'LOADCN 2', comb: 'LCOMB 101', chk: 'POST: UC', sup: 'JOINT 1001 ngàm' } };
    function draw(board, C) {
      var r = cur, nm = NM[st.name], M = GeoWidget.mech(board, C);
      M.hatch([-12, 0], [12, 0], [0, -1], 0.6, 24);
      if (r.ok) GeoWidget.drawFrame(board, C, r.md, r.r, { size: 0.8, diagram: st.diag, scale: 2.2, defScale: 3, showLoads: false, showReactions: false, values: true, memberColor: function (mi) { var g = r.md.members[mi].g; return g === 'LG1' ? C.text : g === 'HZ1' ? C.green : C.blue; } });
      else M.text([0, st.h / 2], 'Hệ biến hình — không giải được', { color: C.red, size: 15 });
      var t = r.md.nodes;
      M.text([(t[0][0] + t[2][0]) / 2 - 1.2, st.h / 2], nm.LG1, { color: C.text, size: 12, ax: 'right' });
      M.text([0, st.h + 1.2], nm.HZ1, { color: C.green, size: 12 });
      if (st.br !== 'none') M.text([-4.2, st.h * 0.12], nm.BR1, { color: C.blue, size: 12, ax: 'left' });
      if (st.lc !== 'lc1' && st.F > 0) M.force([t[2][0] - 6, st.h], [t[2][0] - 0.3, st.h], 'F · ' + nm.lc2, { lx: 0, ly: 1.1 });
      if (st.lc !== 'lc2' && st.P > 0) { M.force([t[2][0], st.h + 4], [t[2][0], st.h + 0.3], '', {}); M.force([t[3][0], st.h + 4], [t[3][0], st.h + 0.3], 'P · ' + nm.lc1, { lx: 1, ly: 0.5, anchorX: 'left' }); }
      M.text([-b / 2, -1.6], nm.sup, { color: C.muted, size: 12 });
      M.text([0, -3], (st.lc === 'comb' ? nm.comb + ' = LC1 + LC2' : st.lc === 'lc1' ? nm.lc1 : nm.lc2), { color: C.purple, size: 13 });
    }
    function redraw() {
      cur = calc(); var r = cur, nm = NM[st.name];
      out('map', nm.LG1 + ' / ' + nm.BR1 + ' ; ' + nm.lc1 + ', ' + nm.lc2 + ' ; ' + nm.comb + ' ; ' + nm.chk);
      if (!r.ok) { ['d', 'n', 'b', 'u'].forEach(function (k) { out(k, '—'); }); }
      else {
        out('d', fmt(r.dx, 2) + ' mm');
        out('n', fmt(r.m[0].N, 0) + ', ' + fmt(r.m[0].M, 0) + ' ; ' + fmt(r.m[1].N, 0) + ', ' + fmt(r.m[1].M, 0));
        out('b', st.br === 'none' ? 'không có' : r.m.slice(3).map(function (m) { return fmt(m.N, 0); }).join(' ; '));
        var u = Math.max(r.uc[0].uc, r.uc[1].uc);
        out('u', fmt(r.uc[0].uc, 3) + ' ; ' + fmt(r.uc[1].uc, 3) + ' → UC = ' + fmt(u, 2) + ' ' + L1.verdict(u));
      }
      L1.view(ui, B, [-13, st.h + 6, 13, -4], 0.72, 460, draw);
    }
    redraw();
    el.__debug = function () { return cur.ok ? { dx: cur.dx, m: cur.m, uc: cur.uc.map(function (x) { return x.uc; }) } : cur; };
  });
})();
