/* ch05 bài 3: dàn mẫu hình thang nhịp 24 m — tải mái quy về nút (tĩnh tải, hoạt tải cả nhịp hoặc nửa nhịp),
   xà gồ đặt tại mắt hoặc cách 1,5 m (có lực giữa khoang, cánh trên chịu thêm uốn cục bộ). Giải bằng GeoWidget.Frame.solve. */
(function () {
  'use strict';
  GeoWidget.register('ch05_noi_luc', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { g: 1.6, p: 0.4, live: 'full', pur: '3', diag: 'N' }, Bk = 6, d = 3;
    var st = Object.assign({}, D), ctl = {};
    ctl.g = ui.slider({ label: 'Tĩnh tải tính toán g (mặt bằng)', min: 0.3, max: 3, step: 0.05, value: st.g, decimals: 2, unit: 'kN/m²', onInput: function (v) { st.g = v; redraw(); } });
    ctl.p = ui.slider({ label: 'Hoạt tải tính toán p (mặt bằng)', min: 0, max: 2, step: 0.05, value: st.p, decimals: 2, unit: 'kN/m²', onInput: function (v) { st.p = v; redraw(); } });
    ctl.live = ui.select({ label: 'Hoạt tải đặt trên', value: st.live, options: [['full', 'Cả nhịp'], ['left', 'Nửa nhịp trái'], ['right', 'Nửa nhịp phải'], ['none', 'Không có hoạt tải']], onChange: function (v) { st.live = v; redraw(); } });
    ctl.pur = ui.select({ label: 'Bước xà gồ', value: st.pur, options: [['3', '3 m: xà gồ tại mắt'], ['1.5', '1,5 m: có xà gồ giữa khoang']], onChange: function (v) { st.pur = v; redraw(); } });
    ctl.diag = ui.select({ label: 'Hiển thị', value: st.diag, options: [['N', 'Lực dọc N'], ['M', 'Mômen cục bộ cánh trên M']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Dàn mẫu', function () { st = Object.assign({}, D); ctl.g.set(st.g); ctl.p.set(st.p); ['live', 'pur', 'diag'].forEach(function (k) { ctl[k].value = st[k]; }); redraw(); }, 'btn secondary');
    var SHOW = [['T1', 'B0', 'xiên đầu dàn'], ['T3', 'T4', 'cánh trên giữa nhịp'], ['B2', 'B4', 'cánh dưới giữa nhịp'], ['T3', 'B4', 'xiên giữa trái'], ['T5', 'B4', 'xiên giữa phải'], ['B4', 'T4', 'thanh đứng đỉnh']];
    var out = ui.readout([['P', 'Lực nút P = (g+p)·B·d'], ['R', 'Phản lực R_A ; R_B']].concat(SHOW.map(function (q, i) { return ['f' + i, 'N ' + q[0] + '–' + q[1] + ' (' + q[2] + ')']; })).concat([['M', 'M cục bộ cánh trên: nhịp ; gối']]));
    var B = GeoWidget.board2d(ui, { bbox: [-2, 7, 26, -3], axis: false, grid: false, ratio: 0.45, maxH: 400,
      hint: 'Cam: kéo · Xanh: nén · Mũi tên đỏ: lực xà gồ (kN) · Chọn "Mômen cục bộ" khi xà gồ cách 1,5 m', aria: 'Dàn mẫu hình thang nhịp 24 m với lực dọc các thanh' });
    var t = L5.mau(), cur = null;
    function build() {
      var s = +st.pur, ld = [], nodeLoad = {};
      var regs = [[0, 24, st.g]];
      if (st.live === 'full') regs.push([0, 24, st.p]); else if (st.live === 'left') regs.push([0, 12, st.p]); else if (st.live === 'right') regs.push([12, 24, st.p]);
      var topByX = {}; t.top.forEach(function (q) { topByX[Math.round(t.nodes[q][0] * 10)] = q; });
      for (var x = 0; x <= 24 + 1e-9; x += s) {
        var a = Math.max(0, x - s / 2), b = Math.min(24, x + s / 2), F = 0;
        regs.forEach(function (r) { var aa = Math.max(a, r[0]), bb = Math.min(b, r[1]); if (bb > aa) F += r[2] * Bk * (bb - aa); });
        if (F <= 0) continue;
        var key = Math.round(x * 10);
        if (topByX[key] != null) nodeLoad[topByX[key]] = (nodeLoad[topByX[key]] || 0) + F;
        else {   // xà gồ giữa khoang: lực đặt trên thanh cánh trên
          var k = Math.floor(x / d), m = L5.find(t, 'T' + k, 'T' + (k + 1));
          ld.push({ t: 'Pg', m: m, a: L5.len(t, m) * (x - k * d) / d, Fx: 0, Fy: -F });
        }
      }
      Object.keys(nodeLoad).forEach(function (n) { ld.push({ t: 'P', n: +n, Fx: 0, Fy: -nodeLoad[n] }); });
      var m = L5.model(t, ld, { frameTop: s < 3, EI: 400, EA: 5e5 });
      return { m: m, r: GeoWidget.Frame.solve(m), frame: s < 3 };
    }
    function N(a, b) { return cur.r.mem[L5.find(t, a, b)].N(0); }
    function localM() {
      var mx = 0, mn = 0;
      if (!cur.frame) return [0, 0];
      t.kind.forEach(function (k, i) { if (k !== 'tren') return; var o = cur.r.mem[i]; o.samples.forEach(function (q) { mx = Math.max(mx, q.M); mn = Math.min(mn, q.M); }); });
      return [mx, mn];
    }
    function draw(board, C) {
      if (!cur.r.ok) return;
      var lab = t.name.map(function (nm) { return /^(B0|B8|B2|B4|T1|T3|T4|T5)$/.test(nm) ? nm : ''; });
      var off = t.nodes.map(function (p, i) { if (i === t.sup[0]) return [-1.9, -1.0]; if (i === t.sup[1]) return [1.9, -1.0]; return p[1] > 0 ? [0.9, 1.0] : [0, -1.4]; });
      var dg = st.diag === 'M' && cur.frame ? 'M' : 'N';
      var rr = cur.r;
      if (dg === 'N' && cur.frame) rr = Object.assign({}, cur.r, { mem: cur.r.mem.map(function (o) { return Object.assign({}, o, { truss: true }); }) });
      L5.draw(board, C, cur.m, rr, { size: 0.42, diagram: dg, showReactions: true, values: true, labels: lab, labelOff: off, loadValues: true, scale: dg === 'M' ? 1.4 : undefined });
    }
    function redraw() {
      cur = build();
      var P = (st.g + (st.live === 'none' ? 0 : st.p)) * Bk * d;
      out('P', fmt((st.g + st.p) * Bk * d, 1) + ' kN (cả nhịp) ; tĩnh tải ' + fmt(st.g * Bk * d, 1) + ' kN');
      void P;
      if (!cur.r.ok) { out('R', 'Hệ biến hình'); return; }
      out('R', fmt(cur.r.R[t.sup[0]][1], 2) + ' kN ; ' + fmt(cur.r.R[t.sup[1]][1], 2) + ' kN');
      SHOW.forEach(function (q, i) { var F = N(q[0], q[1]); if (Math.abs(F) < 1e-9) F = 0; out('f' + i, fmt(F, 2) + ' kN' + (F > 0 ? ' (kéo)' : F < 0 ? ' (nén)' : '')); });
      var mm = localM();
      out('M', cur.frame ? fmt(mm[0], 2) + ' kN·m ; ' + fmt(mm[1], 2) + ' kN·m' : '0 (tải đặt đúng mắt)');
      L5.view(ui, B, [-2.4, 3.4 + 3.0, 26.4, -2.6], 0.45, 400, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, ok: cur.r.ok, F: SHOW.map(function (q) { return N(q[0], q[1]); }), M: localM() }; };
  });
})();
