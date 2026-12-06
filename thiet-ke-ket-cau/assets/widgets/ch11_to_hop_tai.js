/* ch11_to_hop_tai.js — Tổ hợp tải xuống chân cột / cổ cột: SLS (tiêu chuẩn) và ULS (tính toán), kiểm tra áp lực đáy móng đơn.
   data-hcc, data-mt, data-hw đặt trạng thái đầu (bài 1: chân cột; bài 5: cổ cột cao hcc, khớp ở đỉnh). */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function combos(s) {
    var Mb = s.mt + s.hw * s.hcc, ps = s.psi, c = [];
    c.push({ k: 'SLS1', t: 'SLS', lab: 'DL + LL', N: s.DL + s.LL, M: 0 });
    c.push({ k: 'SLS2a', t: 'SLS', lab: 'DL + W', N: s.DL + s.Nw, M: Mb });
    c.push({ k: 'SLS2b', t: 'SLS', lab: 'DL − W', N: s.DL - s.Nw, M: Mb });
    c.push({ k: 'SLS3a', t: 'SLS', lab: 'DL + 0,9LL + 0,9W', N: s.DL + ps * s.LL + ps * s.Nw, M: ps * Mb });
    c.push({ k: 'SLS3b', t: 'SLS', lab: 'DL + 0,9LL − 0,9W', N: s.DL + ps * s.LL - ps * s.Nw, M: ps * Mb });
    c.push({ k: 'ULS1', t: 'ULS', lab: 'γD·DL + γL·LL', N: s.gD * s.DL + s.gL * s.LL, M: 0 });
    c.push({ k: 'ULS2a', t: 'ULS', lab: 'γD·DL + γW·W', N: s.gD * s.DL + s.gW * s.Nw, M: s.gW * Mb });
    c.push({ k: 'ULS2b', t: 'ULS', lab: 'γD·DL − γW·W', N: s.gD * s.DL - s.gW * s.Nw, M: s.gW * Mb });
    c.push({ k: 'ULS3a', t: 'ULS', lab: 'γD·DL + 0,9γL·LL + 0,9γW·W', N: s.gD * s.DL + ps * s.gL * s.LL + ps * s.gW * s.Nw, M: ps * s.gW * Mb });
    c.push({ k: 'ULS3b', t: 'ULS', lab: 'γD·DL + 0,9γL·LL − 0,9γW·W', N: s.gD * s.DL + ps * s.gL * s.LL - ps * s.gW * s.Nw, M: ps * s.gW * Mb });
    return c;
  }
  function footing(s, list) {
    var A = s.B * s.L, Wf = 20 * A * s.Df, r = { pmax: -1e9, pmin: 1e9, ptb: -1e9, Wf: Wf }, i, p, q, tb;
    for (i = 0; i < list.length; i++) {
      if (list[i].t !== 'SLS') continue;
      tb = (list[i].N + Wf) / A; q = 6 * list[i].M / (s.B * s.B * s.L);
      p = tb + q; if (p > r.pmax) r.pmax = p;
      p = tb - q; if (p < r.pmin) r.pmin = p;
      if (tb > r.ptb) r.ptb = tb;
    }
    return r;
  }
  GeoWidget.register('ch11_to_hop_tai', function (ui, el) {
    var ga = function (n, d) { var v = el.getAttribute(n); return v == null ? d : +v; };
    var st = { DL: 600, LL: 150, Nw: 40, hw: ga('data-hw', 0), mt: ga('data-mt', 60), hcc: ga('data-hcc', 0), gD: 1.1, gL: 1.2, gW: 1.2, psi: 0.9, B: 2, L: 2, Df: 1.5, R: 250 };
    var g1 = ui.group('Nội lực ETABS tại chân cột (giá trị tiêu chuẩn)');
    [['DL', 'Tĩnh tải DL gồm SDL (kN)', 0, 5000, 10], ['LL', 'Hoạt tải LL (kN)', 0, 3000, 10], ['Nw', 'Lực dọc do gió ±Nw (kN)', 0, 1000, 5], ['hw', 'Lực ngang do gió Hw ở đỉnh cổ cột (kN)', 0, 500, 5], ['mt', 'Mô men do gió ở đỉnh cổ cột (kN·m; 0 nếu chân cột khớp)', 0, 1000, 5], ['hcc', 'Chiều cao cổ cột hcc (m)', 0, 4, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g1);
    });
    var g2 = ui.group('Hệ số tổ hợp ULS');
    [['gD', 'γD tĩnh tải (1,05–1,1)', 1, 1.3, 0.05], ['gL', 'γL hoạt tải (1,2)', 1, 1.5, 0.05], ['gW', 'γW gió (1,2 nhà thường; 1,37 nhà cao tầng 100 năm)', 1, 1.6, 0.01]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g2);
    });
    var g3 = ui.group('Móng đơn đặt dưới cột (kiểm tra theo tổ hợp SLS)');
    [['B', 'B theo phương mô men (m)', 0.8, 6, 0.1], ['L', 'L (m)', 0.8, 6, 0.1], ['Df', 'Độ sâu đáy móng Df (m)', 0.5, 4, 0.1], ['R', 'Cường độ nền R (kPa)', 50, 800, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g3);
    });
    var out = ui.readout([['mb', 'Mô men gió tại đáy cổ cột Mb = Mt + Hw·hcc'], ['nsls', 'N lớn nhất SLS / nhỏ nhất SLS (kN)'], ['nuls', 'N lớn nhất ULS / nhỏ nhất ULS (kN)'], ['muls', 'M lớn nhất ULS (kN·m)'], ['conv', 'N tiêu chuẩn gần đúng = N ULS / 1,15 (kN)'], ['pm', 'p tb / p max / p min dưới móng (kPa); W = 20·B·L·Df'], ['chk', 'Kiểm tra p tb ≤ R, p max ≤ 1,2R, p min ≥ 0']]);
    function calc() {
      var list = combos(st), i, nS = [], nU = [], mU = 0, Mb = st.mt + st.hw * st.hcc;
      for (i = 0; i < list.length; i++) { if (list[i].t === 'SLS') nS.push(list[i].N); else { nU.push(list[i].N); mU = Math.max(mU, list[i].M); } }
      var ft = footing(st, list), mxS = Math.max.apply(null, nS), mnS = Math.min.apply(null, nS), mxU = Math.max.apply(null, nU), mnU = Math.min.apply(null, nU);
      out('mb', f(Mb, 1) + ' kN·m');
      out('nsls', f(mxS, 1) + ' / ' + f(mnS, 1));
      out('nuls', f(mxU, 1) + ' / ' + f(mnU, 1));
      out('muls', f(mU, 1));
      out('conv', f(mxU / 1.15, 1));
      out('pm', f(ft.ptb, 1) + ' / ' + f(ft.pmax, 1) + ' / ' + f(ft.pmin, 1));
      var ok1 = ft.ptb <= st.R, ok2 = ft.pmax <= 1.2 * st.R, ok3 = ft.pmin >= 0;
      out('chk', (ok1 && ok2 && ok3) ? 'ĐẠT' : 'KHÔNG ĐẠT: ' + (ok1 ? '' : 'p tb > R; ') + (ok2 ? '' : 'p max > 1,2R; ') + (ok3 ? '' : 'p min < 0'));
      draw(list);
      st.res = { list: list, ft: ft, Mb: Mb };
    }
    function draw(list) {
      var W = 560, rowH = 24, H = 40 + rowH * list.length, x0 = 250, pw = 290, mx = 1, i, s;
      for (i = 0; i < list.length; i++) mx = Math.max(mx, Math.abs(list[i].N));
      mx *= 1.12;
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:420px;font:11px sans-serif" role="img" aria-label="Lực dọc theo từng tổ hợp">';
      s += '<line x1="' + x0 + '" x2="' + x0 + '" y1="22" y2="' + (H - 8) + '" stroke="var(--border)"/>';
      for (i = 0; i < list.length; i++) {
        var c = list[i], y = 30 + i * rowH, w = Math.max(0, c.N) / mx * pw, col = c.t === 'SLS' ? '#2f6fdb' : '#e8872b';
        s += '<text x="' + (x0 - 6) + '" y="' + (y + 12) + '" text-anchor="end" fill="var(--text)">' + c.k.replace('a', '+').replace('b', '−') + ' ' + c.lab + '</text>';
        s += '<rect x="' + x0 + '" y="' + (y + 1) + '" width="' + w + '" height="' + (rowH - 8) + '" fill="' + col + '" fill-opacity="0.75"/>';
        s += '<text x="' + (x0 + w + 4) + '" y="' + (y + 12) + '" fill="var(--text)">N = ' + f(c.N, 0) + (c.M > 0 ? ', M = ' + f(c.M, 0) : '') + '</text>';
      }
      s += '<text x="' + x0 + '" y="14" fill="var(--muted)">Xanh: SLS (hệ số 1) · Cam: ULS (có hệ số). N (kN), M (kN·m)</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = { combos: combos, footing: footing };
})();
