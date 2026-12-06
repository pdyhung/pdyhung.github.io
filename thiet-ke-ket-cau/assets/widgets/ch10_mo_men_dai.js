/* ch10_mo_men_dai.js — Dải sàn hầm: moment hai tổ hợp, biểu đồ bao, lực nhổ cột */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var SCH = { fix: [1 / 12, 1 / 24, 'Ngàm hai đầu (nhịp giữa, xấp xỉ): gối qL²/12, nhịp qL²/24'], cont: [0.1, 0.025, 'Nhịp giữa của dầm 3 nhịp đều: gối 0,1qL², nhịp 0,025qL²'], sim: [0, 1 / 8, 'Hai đầu khớp: nhịp qL²/8'] };
  GeoWidget.register('ch10_mo_men_dai', function (ui, el) {
    var st = { L: 4.2, h: 150, sdl: 2, ll: 5, hw: 2.5, kdl: 0.9, kw: 1.2, N: 400, sch: 'fix' };
    var g1 = ui.group('Dải 1 m');
    [['L', 'Nhịp L (m)', 2, 9, 0.1], ['h', 'Dày sàn h (mm)', 100, 400, 10], ['hw', 'Cột nước hw (m)', 0, 8, 0.1], ['sdl', 'SDL (kN/m²)', 0, 6, 0.1], ['ll', 'LL xe (kN/m²)', 0, 10, 0.5], ['N', 'Tải đứng cột khi thi công/nguy hiểm (kN)', 0, 3000, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    ui.select({ label: 'Sơ đồ gần đúng', value: st.sch, options: Object.keys(SCH).map(function (k) { return [k, SCH[k][2]]; }), onChange: function (v) { st.sch = v; draw(); } });
    var out = ui.readout([['q1', 'q tổ hợp 1 (xuống)'], ['q2', 'q tổ hợp 2 (lên)'], ['t1', 'Tổ hợp 1: M gối (thớ trên) / M nhịp (thớ dưới)'], ['t2', 'Tổ hợp 2: M gối (thớ dưới) / M nhịp (thớ trên)'], ['top', 'Bao: thớ trên lớn nhất'], ['bot', 'Bao: thớ dưới lớn nhất'], ['pull', 'Lực nhổ cột = q2·L² − N']]);
    function calc() {
      var sw = 25 * st.h / 1000, q1 = 1.2 * (sw + st.sdl) + 1.2 * st.ll, q2 = st.kw * 10 * st.hw - st.kdl * sw;
      var k = SCH[st.sch], a = k[0], b = k[1];
      var s1 = a * q1 * st.L * st.L, m1 = b * q1 * st.L * st.L, s2 = a * q2 * st.L * st.L, m2 = b * q2 * st.L * st.L;
      return { q1: q1, q2: q2, s1: s1, m1: m1, s2: s2, m2: m2, top: Math.max(s1, m2), bot: Math.max(m1, s2), pull: q2 * st.L * st.L - st.N };
    }
    function pts(q, a, b, L, sx, sy, ox, oy) {
      var p = [];
      for (var i = 0; i <= 40; i++) { var x = L * i / 40; var m = -a * q * L * L + q * L * x / 2 - q * x * x / 2; p.push((ox + x * sx) + ',' + (oy - m * sy)); }
      return p.join(' ');
    }
    function draw() {
      var c = calc(), a = SCH[st.sch][0], L = st.L, mx = Math.max(c.top, c.bot, 1), sx = 500 / L, sy = 110 / mx, ox = 50, oy = 140, s = '';
      s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 500) + '" y2="' + oy + '" stroke="var(--muted)"/>';
      s += '<polyline fill="none" stroke="#2f6fdb" stroke-width="2.5" points="' + pts(c.q1, a, 0, L, sx, sy, ox, oy) + '"/>';
      s += '<polyline fill="none" stroke="#e07b00" stroke-width="2.5" points="' + pts(-c.q2, a, 0, L, sx, sy, ox, oy) + '"/>';
      s += '<text x="' + ox + '" y="16" fill="#2f6fdb">Tổ hợp 1 (xuống)</text><text x="' + (ox + 160) + '" y="16" fill="#e07b00">Tổ hợp 2 (nước đẩy lên)</text>';
      s += '<text x="' + (ox + 330) + '" y="16" fill="var(--muted)">phía trên trục = căng thớ dưới</text>';
      s += '<text x="' + ox + '" y="282" fill="var(--muted)">hai cột</text>';
      ui.stage.innerHTML = '<svg viewBox="0 0 600 290" style="width:100%;height:auto;max-height:340px;font:12px sans-serif" role="img" aria-label="Biểu đồ moment dải sàn hầm hai tổ hợp">' + s + '</svg>';
      out('q1', f(c.q1, 2) + ' kN/m²'); out('q2', f(c.q2, 2) + ' kN/m²');
      out('t1', f(c.s1, 1) + ' / ' + f(c.m1, 1) + ' kN·m/m'); out('t2', f(c.s2, 1) + ' / ' + f(c.m2, 1) + ' kN·m/m');
      out('top', f(c.top, 1) + ' kN·m/m'); out('bot', f(c.bot, 1) + ' kN·m/m');
      out('pull', f(c.pull, 0) + ' kN' + (c.pull > 0 ? ' (nhổ, cần cọc chịu nhổ/neo)' : ' (cột vẫn bị ép)'));
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
