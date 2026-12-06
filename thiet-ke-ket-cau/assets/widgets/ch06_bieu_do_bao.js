/* ch06_bieu_do_bao.js — Biểu đồ bao moment/lực cắt của dầm 1 nhịp (ngàm đàn hồi) và dầm 2 nhịp liên tục, tổ hợp 1,1·TT + 1,2·HT */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  GeoWidget.register('ch06_bieu_do_bao', function (ui, el) {
    var st = { sch: '2', L: 4.5, g: 12, q: 8, cg: 1.1, cq: 1.2, k: 0.7, c: 300 };
    var g1 = ui.group('Sơ đồ và tải');
    ui.select({ label: 'Sơ đồ', value: st.sch, options: [['1', 'Dầm 1 nhịp, gối ngàm đàn hồi'], ['2', 'Dầm liên tục 2 nhịp bằng nhau']], onChange: function (v) { st.sch = v; draw(); } });
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 1, max: 12, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g1);
    ui.number({ label: 'Tĩnh tải g (kN/m)', value: st.g, min: 0, max: 100, step: 0.5, onChange: function (v) { st.g = v; draw(); } }, g1);
    ui.number({ label: 'Hoạt tải q (kN/m)', value: st.q, min: 0, max: 100, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g1);
    ui.number({ label: 'Hệ số tĩnh tải', value: st.cg, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.cg = v; draw(); } }, g1);
    ui.number({ label: 'Hệ số hoạt tải', value: st.cq, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.cq = v; draw(); } }, g1);
    ui.number({ label: 'Độ ngàm k (0 = gối kê, 1 = ngàm cứng; chỉ sơ đồ 1 nhịp)', value: st.k, min: 0, max: 1, step: 0.05, onChange: function (v) { st.k = v; draw(); } }, g1);
    ui.number({ label: 'Bề rộng cột c (mm)', value: st.c, min: 100, max: 800, step: 50, onChange: function (v) { st.c = v; draw(); } }, g1);
    var out = ui.readout([['w', 'Tải tính toán w = cg·g + cq·q'], ['mp', 'Mô-men dương lớn nhất (nhịp)'], ['ms', 'Mô-men âm lớn nhất (gối)'], ['mf', 'Mô-men âm tại mép cột'], ['vm', 'Lực cắt lớn nhất tại gối'], ['vq', 'Lực cắt tại gối biên']]);

    /* nhịp 1 của sơ đồ 2 nhịp: tải w1 trên nhịp 1, w2 trên nhịp 2 (gối biên kê tự do) */
    function span(w1, w2, L, n) {
      var ms = (w1 + w2) * L * L / 16, ra = w1 * L / 2 - ms / L, pts = [];
      for (var i = 0; i <= n; i++) { var x = L * i / n; pts.push({ x: x, m: ra * x - w1 * x * x / 2, v: ra - w1 * x }); }
      return pts;
    }
    function calc() {
      var L = st.L, wd = st.cg * st.g, wf = st.cg * st.g + st.cq * st.q, N = 40, env = [];
      if (st.sch === '1') {
        var ms1 = st.k * wf * L * L / 12;
        for (var i = 0; i <= N; i++) { var x = L * i / N, m = wf * L * x / 2 - wf * x * x / 2 - ms1; env.push({ x: x, hi: m, lo: m, v: wf * L / 2 - wf * x }); }
        /* thêm mô-men âm dọc nhịp là mô-men do ngàm: đã nằm trong m */
      } else {
        var cases = [[wf, wf], [wf, wd], [wd, wf], [wd, wd]];
        for (var i2 = 0; i2 <= 2 * N; i2++) env.push({ x: 2 * L * i2 / (2 * N), hi: -1e9, lo: 1e9, v: 0 });
        cases.forEach(function (cs) {
          var s1 = span(cs[0], cs[1], L, N), s2 = span(cs[1], cs[0], L, N);
          for (var j = 0; j <= N; j++) {
            var a = env[j], b = env[2 * N - j];
            a.hi = Math.max(a.hi, s1[j].m); a.lo = Math.min(a.lo, s1[j].m);
            b.hi = Math.max(b.hi, s2[j].m); b.lo = Math.min(b.lo, s2[j].m);
            a.v = Math.max(Math.abs(a.v), Math.abs(s1[j].v)); b.v = Math.max(Math.abs(b.v), Math.abs(s2[j].v));
          }
        });
      }
      var mp = -1e9, xp = 0, mn = 1e9, vm = 0;
      env.forEach(function (e) { if (e.hi > mp) { mp = e.hi; xp = e.x; } if (e.lo < mn) mn = e.lo; if (e.v > vm) vm = e.v; });
      var vs, msup;
      if (st.sch === '1') { msup = st.k * wf * L * L / 12; vs = wf * L / 2; }
      else { msup = wf * L * L / 8; vs = 5 * wf * L / 8; vm = Math.max(vm, vs); }
      var vf = Math.max(vm, vs), mface = Math.max(0, msup - vf * st.c / 2000) ;
      return { env: env, wf: wf, mp: mp, xp: xp, ms: msup, mf: mface, v: vf, vmid: st.sch === '1' ? 0 : null, L: L };
    }
    function draw() {
      var c = calc(), W = 560, H = 300, ox = 40, oy = 130, tot = st.sch === '1' ? st.L : 2 * st.L, sx = (W - 2 * ox) / tot;
      var mx = Math.max(c.mp, -Math.min.apply(null, c.env.map(function (e) { return e.lo; })), 1), sy = 90 / mx;
      var up = [], dn = [];
      c.env.forEach(function (e) { up.push((ox + e.x * sx) + ',' + (oy + e.hi * sy)); dn.push((ox + e.x * sx) + ',' + (oy + e.lo * sy)); });
      var s = '<line x1="' + ox + '" y1="' + oy + '" x2="' + (W - ox) + '" y2="' + oy + '" stroke="var(--text)" stroke-width="2"/>';
      var sup = st.sch === '1' ? [0, st.L] : [0, st.L, 2 * st.L];
      sup.forEach(function (x) { s += '<polygon points="' + (ox + x * sx) + ',' + oy + ' ' + (ox + x * sx - 7) + ',' + (oy - 14) + ' ' + (ox + x * sx + 7) + ',' + (oy - 14) + '" fill="var(--muted)"/>'; });
      s += '<polygon points="' + up.join(' ') + ' ' + dn.slice().reverse().join(' ') + '" fill="var(--accent,#2f6fdb)" fill-opacity="0.25" stroke="var(--accent,#2f6fdb)" stroke-width="1.5"/>';
      s += '<text x="' + (ox + c.xp * sx) + '" y="' + (oy + c.mp * sy + 14) + '" fill="var(--text)" text-anchor="middle">M+ = ' + f(c.mp, 1) + '</text>';
      var xs = st.sch === '1' ? 0 : st.L;
      s += '<text x="' + (ox + xs * sx + 6) + '" y="' + (oy - c.ms * 0 - 20) + '" fill="var(--text)">M− = ' + f(-c.ms, 1) + '</text>';
      s += '<text x="12" y="16" fill="var(--text)">Biểu đồ bao mô-men (kN·m), vẽ về phía thớ chịu kéo</text>';
      s += '<text x="12" y="' + (H - 10) + '" fill="var(--muted)">Vùng tô: giữa đường bao lớn nhất và nhỏ nhất của các tổ hợp (BAO)</text>';
      ui.stage.innerHTML = svg(W, H, s);
      out('w', f(c.wf, 2) + ' kN/m'); out('mp', f(c.mp, 1) + ' kN·m tại x = ' + f(c.xp, 2) + ' m'); out('ms', f(-c.ms, 1) + ' kN·m');
      out('mf', f(-c.mf, 1) + ' kN·m (= M − V·c/2)'); out('vm', f(c.v, 1) + ' kN');
      out('vq', f(c.env[0].v, 1) + ' kN');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
