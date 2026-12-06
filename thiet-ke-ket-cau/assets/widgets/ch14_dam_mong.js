/* ch14_dam_mong.js - Mong lech tam: dam mong khu moment N.e; phan luc 4 coc, moment va thep tren dam mong */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  GeoWidget.register('ch14_dam_mong', function (ui, el) {
    var st = { N: 700, e: 0.75, s: 0.75, h: 0.8, Qa: 420, k: 100, bb: 400, hb: 700, ab: 50, d: 22 };
    var g1 = ui.group('Đài 4 cọc và cột lệch tâm');
    ui.number({ label: 'Lực dọc N (kN)', value: st.N, min: 0, max: 20000, step: 10, onChange: function (v) { st.N = v; calc(); } }, g1);
    ui.number({ label: 'Độ lệch tâm e: tâm cột đến tâm nhóm cọc (m)', value: st.e, min: 0, max: 2, step: 0.05, onChange: function (v) { st.e = v; calc(); } }, g1);
    ui.number({ label: 'Khoảng cách tim cọc s (m)', value: st.s, min: 0.6, max: 2, step: 0.05, onChange: function (v) { st.s = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dày đài h (m)', value: st.h, min: 0.5, max: 2, step: 0.05, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Sức chịu tải một cọc Qa (kN)', value: st.Qa, min: 50, max: 5000, step: 10, onChange: function (v) { st.Qa = v; calc(); } }, g1);
    var g2 = ui.group('Dầm móng');
    ui.slider({ label: 'Phần moment N·e do dầm móng nhận (%)', min: 0, max: 100, step: 5, value: st.k, decimals: 0, onInput: function (v) { st.k = v; calc(); } });
    ui.number({ label: 'Bề rộng dầm bb (mm)', value: st.bb, min: 200, max: 1000, step: 50, onChange: function (v) { st.bb = v; calc(); } }, g2);
    ui.number({ label: 'Chiều cao dầm hb (mm)', value: st.hb, min: 300, max: 1500, step: 50, onChange: function (v) { st.hb = v; calc(); } }, g2);
    ui.select({ label: 'Thép trên dầm Φ', value: '22', options: [16, 18, 20, 22, 25, 28].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.d = +v; calc(); } });
    var out = ui.readout([['M', 'M = N·e (kN·m)'], ['W', 'Trọng lượng đài W = 1,1·25·A·h (kN)'], ['P0', '(N + W)/4 (kN)'], ['dP', 'ΔP = (1 − k)·M/(2s) (kN)'], ['pmax', 'P max (kN)'], ['pmin', 'P min (kN)'], ['kq', 'Kiểm tra cọc'], ['Mb', 'Moment dầm móng Mb = k·N·e (kN·m)'], ['as', 'As lớp trên dầm (mm²)'], ['bo', 'Số thanh Φ ≥ As'], ['neo', 'Neo thép trên từ mép cột 50d (mm)']]);
    function calc() {
      var M = st.N * st.e, c = 0.25, A = (st.s + 2 * c) * (st.s + 2 * c), W = 1.1 * 25 * A * st.h, P0 = (st.N + W) / 4;
      var dP = (1 - st.k / 100) * M / (2 * st.s), pmax = P0 + dP, pmin = P0 - dP, Mb = st.k / 100 * M;
      var h0 = st.hb - st.ab, am = Mb * 1e6 / (11.5 * st.bb * h0 * h0), ok = am < 0.5, xi = ok ? 1 - Math.sqrt(1 - 2 * am) : 0, As = ok ? 11.5 * st.bb * h0 * xi / 260 : 0;
      var ab1 = Math.PI * st.d * st.d / 4, n = Math.ceil(As / ab1 - 1e-9);
      out('M', f(M, 1)); out('W', f(W, 1)); out('P0', f(P0, 1)); out('dP', f(dP, 1));
      out('pmax', f(pmax, 1) + (pmax <= st.Qa ? ' ≤ Qa ✔' : ' > Qa ✘'));
      out('pmin', f(pmin, 1) + (pmin >= 0 ? ' ≥ 0 ✔' : ' < 0: cọc bị nhổ ✘'));
      out('kq', pmax <= st.Qa && pmin >= 0 ? 'ĐẠT' : 'KHÔNG ĐẠT: tăng phần moment do dầm nhận hoặc tăng cọc');
      out('Mb', f(Mb, 1)); out('as', ok ? f(As, 0) + ' (B20, CB300-T, h0 = ' + h0 + ' mm)' : 'mặt cắt dầm quá nhỏ: tăng hb');
      out('bo', ok ? n + ' Φ' + st.d + ' = ' + f(n * ab1, 0) + ' mm²' : '-'); out('neo', f(50 * st.d, 0));
      draw(P0, dP, M);
      st.res = { M: M, W: W, P0: P0, dP: dP, pmax: pmax, pmin: pmin, Mb: Mb, As: As, n: n };
    }
    function draw(P0, dP, M) {
      var Wd = 460, H = 300, sc = 150, cx = 270, cy = 150, hs = st.s / 2 * sc, side = (st.s + 0.5) * sc, i, s;
      var colx = cx - st.e * sc, cw = 0.25 * sc;
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:12px sans-serif" role="img" aria-label="Đài 4 cọc, cột lệch tâm và dầm móng">';
      s += '<rect x="' + (cx - side / 2) + '" y="' + (cy - side / 2) + '" width="' + side + '" height="' + side + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      s += '<line x1="10" y1="' + cy + '" x2="' + (colx - cw / 2) + '" y2="' + cy + '" stroke="#e8872b" stroke-width="' + (4 + st.k / 12) + '" opacity="0.7"/>';
      s += '<text x="12" y="' + (cy - 8) + '" fill="#e8872b">dầm móng nhận ' + f(st.k, 0) + '% moment</text>';
      for (i = 0; i < 4; i++) {
        var px = cx + (i % 2 ? hs : -hs), py = cy + (i < 2 ? -hs : hs), P = P0 + (i % 2 ? 1 : -1) * dP, bad = P > st.Qa || P < 0;
        s += '<circle cx="' + px + '" cy="' + py + '" r="20" fill="' + (bad ? '#c0392b' : '#2e9b57') + '" opacity="0.85"/>';
        s += '<text x="' + px + '" y="' + (py + 4) + '" text-anchor="middle" fill="#fff" font-weight="bold">' + f(P, 0) + '</text>';
      }
      s += '<rect x="' + (colx - cw / 2) + '" y="' + (cy - cw / 2) + '" width="' + cw + '" height="' + cw + '" fill="#2f6fdb"/>';
      s += '<text x="' + colx + '" y="' + (cy - cw / 2 - 5) + '" text-anchor="middle" fill="#2f6fdb">cột</text>';
      s += '<line x1="' + colx + '" y1="' + (cy + cw / 2 + 14) + '" x2="' + cx + '" y2="' + (cy + cw / 2 + 14) + '" stroke="var(--muted)" marker-end="url(#a)"/>';
      s += '<text x="' + ((colx + cx) / 2) + '" y="' + (cy + cw / 2 + 28) + '" text-anchor="middle" fill="var(--muted)">e = ' + f(st.e, 2) + ' m</text>';
      s += '<text x="10" y="' + (H - 8) + '" fill="var(--muted)">Số trong cọc: phản lực (kN); đỏ = vượt Qa hoặc bị kéo</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
