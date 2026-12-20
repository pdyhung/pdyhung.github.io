/* ch07_xep_tai.js — Vị trí xếp tải bất lợi nhất (Bài 5, Chương 7). Cần ch07_hl93.js và ch07_dah.js nạp trước (CH7.drawBeamIL, CH7.makeModel). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  var CH7 = window.CH7;
  var TYPES = [['1', 'Dầm giản đơn'], ['2', 'Dầm liên tục 2 nhịp'], ['3', 'Dầm liên tục 3 nhịp']];
  function spansOf(st) { var t = +st.type; return [st.L1, st.L2, st.L3].slice(0, t === 1 ? 1 : t === 2 ? 2 : 3); }
  function makeModel(st) {
    var sp = spansOf(st), mx = Math.max.apply(null, sp);
    return CH7.model(sp, Math.max(12, Math.min(40, Math.round(mx / 2.5))));
  }
  function spanInputs(ui, st, g, redo) {
    [['L1', 'Nhịp 1 (m)'], ['L2', 'Nhịp 2 (m)'], ['L3', 'Nhịp 3 (m)']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: 5, max: 150, step: 0.5, onChange: function (v) { st[p[0]] = v; redo(); } }, g);
    });
  }
  var makeModel = CH7.makeModel, drawBeamIL = CH7.drawBeamIL;

  /* ---------- Bài 5: vị trí xếp tải bất lợi ---------- */
  GeoWidget.register('ch07_xep_tai', function (ui, el) {
    var st = { type: '3', L1: 80, L2: 100, L3: 80, kind: 'M', x: 130, sup: 2, veh: 'truck', v: 4.3, lane: true, mode: 'max', x0: 0, manual: false };
    var m, il, best, lanes, fem;
    var g = ui.group('Dầm, đại lượng, xe');
    ui.select({ label: 'Sơ đồ', value: st.type, options: TYPES, onChange: function (v) { st.type = v; rebuild(); } });
    spanInputs(ui, st, g, rebuild);
    ui.select({ label: 'Đại lượng', value: st.kind, options: [['M', 'Mô men M tại mặt cắt'], ['V', 'Lực cắt V tại mặt cắt'], ['R', 'Phản lực gối']], onChange: function (v) { st.kind = v; rebuild(); } });
    ui.number({ label: 'Mặt cắt x (m)', value: st.x, min: 0, max: 450, step: 0.5, onChange: function (v) { st.x = v; rebuild(); } }, g);
    ui.number({ label: 'Gối số (khi chọn phản lực)', value: st.sup, min: 1, max: 4, step: 1, onChange: function (v) { st.sup = Math.round(v); rebuild(); } }, g);
    ui.select({ label: 'Cực trị cần tìm', value: st.mode, options: [['max', 'Lớn nhất (đại số)'], ['min', 'Nhỏ nhất (đại số)']], onChange: function (v) { st.mode = v; rebuild(); } });
    ui.select({ label: 'Hoạt tải', value: st.veh, options: [['truck', 'Xe tải HL-93'], ['tandem', 'Xe hai trục'], ['two', 'Hai xe tải cách 15 m, nhân 0,9']], onChange: function (v) { st.veh = v; rebuild(); } });
    ui.number({ label: 'Cự ly trục sau v (m)', value: st.v, min: 4.3, max: 9, step: 0.1, onChange: function (v) { st.v = v; rebuild(); } }, g);
    ui.checkbox('Kèm tải trọng làn 9,3 kN/m', st.lane, function (v) { st.lane = v; rebuild(); }, g);
    var sl = ui.slider({ label: 'Kéo xe thử: vị trí trục đầu x₀ (m)', min: -30, max: 300, step: 0.1, value: 0, decimals: 1, unit: 'm', onInput: function (v) { st.x0 = v; st.manual = true; draw(); } });
    var row = ui.row();
    ui.button(row, 'Về vị trí bất lợi nhất', function () { st.manual = false; draw(); }, 'btn');
    var out = ui.readout([['pos', 'Trục đầu ở x₀, chiều chạy'], ['hv', 'Xe tại vị trí đang vẽ: ΣP·y'], ['hb', 'Xe bất lợi nhất: ΣP·y'], ['hl', 'Tải làn: q × diện tích ĐAH cùng dấu'], ['ht', 'Tổng bất lợi nhất (có hệ số 0,9 nếu hai xe)'], ['hf', 'Giải trực tiếp bằng FEM']]);
    var K = MK.svg(ui, 600, 320, draw);
    function rebuild() {
      m = makeModel(st);
      st.sup = Math.min(Math.max(st.sup, 1), m.supX.length); st.x = Math.min(Math.max(st.x, 0), m.L);
      il = CH7.il(m, st.kind, st.kind === 'R' ? st.sup - 1 : st.x);
      var ax = CH7.axles(st.veh, st.v), r = CH7.scan(il, ax, { step: 0.25 });
      best = r[st.mode];
      var sign = st.mode === 'max' ? 1 : -1;
      lanes = st.lane ? CH7.regions(il, sign) : [];
      var laneVal = 0;
      lanes.forEach(function (a) { var sub = { xs: [], y: [] }; });
      var udl = lanes.map(function (a) { return { a: a[0], b: a[1], w: CH7.LANE }; });
      var pts = CH7.place(ax, best.x0, best.dir);
      var sv = CH7.solve(m, pts, []), vv = CH7.eff(m, sv, st.kind, st.kind === 'R' ? st.sup - 1 : st.x);
      var sl2 = CH7.solve(m, [], udl), lv = CH7.eff(m, sl2, st.kind, st.kind === 'R' ? st.sup - 1 : st.x);
      var f = st.veh === 'two' ? 0.9 : 1;
      fem = { veh: vv, lane: lv, total: f * (vv + lv), f: f };
      st.x0 = best.x0; sl.set(best.x0); st.manual = false;
      draw();
    }
    function draw() {
      var C = K.C(); K.clear();
      var ax = CH7.axles(st.veh, st.v), dir = best.dir, x0 = st.manual ? st.x0 : best.x0;
      var d = drawBeamIL(K, C, m, il, { yb: 100, yz: 232, hmax: 62 });
      var pts = CH7.place(ax, x0, dir), sum = 0, lab = [];
      pts.forEach(function (p, j) {
        var yv = CH7.at(il, p.x); if (p.x >= 0 && p.x <= m.L) sum += p.P * yv;
        var px = d.X(p.x); if (px < 8 || px > 592) return;
        var on = p.x >= 0 && p.x <= m.L;
        K.arrow(px, 40, px, 94, on ? C.red : C.muted, 3);
        lab.push({ x: px, P: p.P, on: on });
      });
      /* trục quá sát nhau: gộp nhãn thành 35+145+145 */
      lab.sort(function (a, b) { return a.x - b.x; });
      var grp = []; lab.forEach(function (q) { var last = grp[grp.length - 1]; if (last && q.x - last[last.length - 1].x < 40) last.push(q); else grp.push([q]); });
      grp.forEach(function (gr) { var cx = (gr[0].x + gr[gr.length - 1].x) / 2; K.text(Math.min(Math.max(cx, 50), 550), 30, gr.map(function (q) { return q.P; }).join('+'), { 'text-anchor': 'middle', 'font-size': 18, fill: gr.some(function (q) { return q.on; }) ? C.red : C.muted }); });
      var sign = st.mode === 'max' ? 1 : -1;
      lanes.forEach(function (a) { K.poly([[d.X(a[0]), 104], [d.X(a[1]), 104], [d.X(a[1]), 112], [d.X(a[0]), 112]], { fill: C.fillOrange, stroke: C.orange }); });
      K.text(300, 312, 'ĐAH (dương vẽ lên trên); cam: đoạn đặt tải làn', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var laneApprox = 0, ar = 0;
      lanes.forEach(function (a) { var s = 0, n = 200; for (var i = 0; i < n; i++) s += CH7.at(il, a[0] + (a[1] - a[0]) * (i + 0.5) / n) * (a[1] - a[0]) / n; ar += s; });
      laneApprox = CH7.LANE * ar;
      out('pos', MK.f(x0, 2) + ' m, ' + (dir > 0 ? 'sang phải' : 'sang trái'));
      out('hv', MK.f(sum, 1));
      out('hb', MK.f(fem.veh, 1));
      out('hl', MK.f(laneApprox, 1));
      out('ht', MK.f(fem.total, 1) + (fem.f < 1 ? ' (đã nhân 0,9)' : ''));
      out('hf', MK.f(fem.veh + fem.lane, 1) + ' (xe + làn, trước 0,9)');
      st.res = { best: best, fem: fem, lane: laneApprox };
    }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
