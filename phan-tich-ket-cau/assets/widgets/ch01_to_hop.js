/* ch01 bài 4: tổ hợp tải trọng và cách chất hoạt tải — dầm nhịp 6 m có đầu thừa.
   Hệ số tải trọng mặc định 1,1 (tĩnh tải) và 1,3 (hoạt tải) chỉ là SỐ MINH HỌA; khi thiết kế lấy theo tiêu chuẩn hiện hành. */
(function () {
  'use strict';
  GeoWidget.register('ch01_to_hop', function (ui, el) {
    var fmt = GeoWidget.fmt, LS = 6;
    var D = { g: 12, p: 10, a: 2, gD: 1.1, gL: 1.3, show: 2 };
    var st = Object.assign({}, D), ctl = {};
    ctl.g = ui.slider({ label: 'Tĩnh tải tiêu chuẩn g', min: 2, max: 30, step: 1, value: st.g, unit: 'kN/m', onInput: function (v) { st.g = v; redraw(); } });
    ctl.p = ui.slider({ label: 'Hoạt tải tiêu chuẩn p', min: 0, max: 30, step: 1, value: st.p, unit: 'kN/m', onInput: function (v) { st.p = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Chiều dài đầu thừa', min: 1, max: 4, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    ctl.gD = ui.slider({ label: 'Hệ số tải trọng tĩnh tải γ_g', min: 0.9, max: 1.5, step: 0.05, value: st.gD, decimals: 2, onInput: function (v) { st.gD = v; redraw(); } });
    ctl.gL = ui.slider({ label: 'Hệ số tải trọng hoạt tải γ_p', min: 1, max: 1.8, step: 0.05, value: st.gL, decimals: 2, onInput: function (v) { st.gL = v; redraw(); } });
    var COMBO = [['1', 'TH1: chỉ tĩnh tải'], ['2', 'TH2: tĩnh tải + hoạt tải trên nhịp AB'], ['3', 'TH3: tĩnh tải + hoạt tải trên đầu thừa BC'], ['4', 'TH4: tĩnh tải + hoạt tải toàn dầm']];
    var sS = ui.select({ label: 'Vẽ biểu đồ M của', value: String(st.show), options: COMBO, onChange: function (v) { st.show = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['g', 'p', 'a', 'gD', 'gL'].forEach(function (k) { ctl[k].set(st[k]); }); sS.value = String(st.show); redraw(); }, 'btn secondary');
    var tbl = document.createElement('div'); tbl.className = 'ctl'; tbl.style.overflowX = 'auto'; ui.side.appendChild(tbl);
    var out = ui.readout([['gov', 'Trường hợp bất lợi nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 4, 10.5, -4], axis: false, grid: false, ratio: 0.55, maxH: 400,
      hint: 'Tải đã nhân hệ số · Biểu đồ M vẽ về phía thớ căng (dương: căng dưới)', aria: 'Dầm có đầu thừa với các trường hợp chất tải' });
    function model(k) {
      var wg = st.gD * st.g, wp = st.gL * st.p, w1 = wg + ((k === 2 || k === 4) ? wp : 0), w2 = wg + ((k === 3 || k === 4) ? wp : 0);
      return { nodes: [[0, 0], [LS, 0], [LS + st.a, 0]], members: [{ i: 0, j: 1 }, { i: 1, j: 2 }], supports: [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }],
        loads: [{ t: 'wg', m: 0, w: w1, label: fmt(w1, 1) + ' kN/m' }, { t: 'wg', m: 1, w: w2, label: fmt(w2, 1) + ' kN/m' }], EI: 2e4 };
    }
    var res = [], cur = null;
    function calc() {
      res = [1, 2, 3, 4].map(function (k) {
        var m = model(k), r = GeoWidget.Frame.solve(m), mx = -1e9;
        for (var i = 0; i <= 240; i++) mx = Math.max(mx, r.mem[0].M(LS * i / 240));
        return { k: k, m: m, r: r, Mp: mx, MB: r.mem[0].M(LS), RA: r.R[0][1], RB: r.R[1][1] };
      });
    }
    function draw(board, C) {
      var c = res[st.show - 1];
      GeoWidget.drawFrame(board, C, c.m, c.r, { size: 0.3, diagram: 'M', scale: 1.8, showReactions: true, labels: ['A', 'B', 'C'], labelOff: [[-1.4, 1], [-1.4, 1], [1.3, 1]] });
    }
    function redraw() {
      calc();
      var best = { Mp: 0, MB: 0, RA: 0, RAmin: 0, RB: 0 };
      res.forEach(function (c, i) {
        if (c.Mp > res[best.Mp].Mp) best.Mp = i; if (c.MB < res[best.MB].MB) best.MB = i;
        if (c.RA > res[best.RA].RA) best.RA = i; if (c.RA < res[best.RAmin].RA) best.RAmin = i; if (c.RB > res[best.RB].RB) best.RB = i;
      });
      var h = '<table style="font-size:13px;border-collapse:collapse;width:100%"><tr><th style="text-align:left">TH</th><th>M nhịp max</th><th>M tại B</th><th>R_A</th><th>R_B</th></tr>';
      res.forEach(function (c, i) {
        function td(v, on) { return '<td style="text-align:right;padding:2px 4px' + (on ? ';font-weight:700;color:var(--accent, #c2410c)' : '') + '">' + fmt(v, 1) + '</td>'; }
        h += '<tr' + (i === st.show - 1 ? ' style="background:var(--surface-2)"' : '') + '><td>' + (i + 1) + '</td>' + td(c.Mp, i === best.Mp) + td(c.MB, i === best.MB) + td(c.RA, i === best.RA || i === best.RAmin) + td(c.RB, i === best.RB) + '</tr>';
      });
      h += '</table><div style="font-size:12px;color:var(--muted)">kN·m và kN; số đậm là giá trị bất lợi nhất của mỗi cột (R_A: lớn nhất và nhỏ nhất).</div>';
      tbl.innerHTML = h;
      out('gov', 'M nhịp: TH' + (best.Mp + 1) + ' · M gối B: TH' + (best.MB + 1) + ' · R_A nhỏ nhất: TH' + (best.RAmin + 1) + ' · R_B lớn nhất: TH' + (best.RB + 1));
      GeoWidget.ch01.view(ui, B, [-1.5, 3.6, LS + st.a + 1.5, -3.6], 0.55, 400, draw);
    }
    redraw();
    el.__debug = function () { return res.map(function (c) { return [c.Mp, c.MB, c.RA, c.RB]; }); };
  });
})();
