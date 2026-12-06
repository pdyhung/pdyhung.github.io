/* ch07_luoi_san.js — Bài 2, 3: lưới thép sàn (Area Reinforcement) 1 hoặc 2 lớp, Major/Minor. data-mode="area" (chỉ lớp dưới) hoặc "hai_lop" (Top + Bottom). */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function nFix(span, s) { return span < 0 ? 0 : Math.floor(span / s + 1e-9) + 1; }
  function kgm(d) { return 0.00617 * d * d; }
  GeoWidget.register('ch07_luoi_san', function (ui, el) {
    var two = el.getAttribute('data-mode') === 'hai_lop';
    var st = { Lx: 3980, Ly: 3380, c: 20, t: 120, maj: 'x', b: { d: 8, sa: 150, sb: 200 }, u: { d: 8, sa: 200, sb: 200 }, showB: true, showT: true };
    function num(label, obj, key, min, max, step, grp) { ui.number({ label: label, value: obj[key], min: min, max: max, step: step, onChange: function (v) { obj[key] = v; draw(); } }, grp); }
    var g = ui.group('Biên Area Reinforcement và sàn (mm)');
    num('Lx — cạnh theo trục X', st, 'Lx', 1000, 9000, 10, g); num('Ly — cạnh theo trục Y', st, 'Ly', 1000, 9000, 10, g);
    num('c — lớp bảo vệ sàn', st, 'c', 10, 50, 5, g); num('t — chiều dày sàn', st, 't', 80, 300, 10, g);
    ui.select({ label: 'Major Direction (phương chính)', value: 'x', options: [['x', 'Song song trục X'], ['y', 'Song song trục Y']], onChange: function (v) { st.maj = v; draw(); } });
    var g2 = ui.group(two ? 'Lớp dưới (Bottom)' : 'Thép lớp dưới (Bottom)');
    num('Ø (mm)', st.b, 'd', 6, 20, 1, g2); num('Bước Major (mm)', st.b, 'sa', 50, 400, 10, g2); num('Bước Minor (mm)', st.b, 'sb', 50, 400, 10, g2);
    var keys = [['b1', 'Bottom Major: số thanh × dài'], ['b2', 'Bottom Minor: số thanh × dài'], ['kb', 'Khối lượng lớp dưới']];
    if (two) {
      var g3 = ui.group('Lớp trên (Top)');
      num('Ø (mm)', st.u, 'd', 6, 20, 1, g3); num('Bước Major (mm)', st.u, 'sa', 50, 400, 10, g3); num('Bước Minor (mm)', st.u, 'sb', 50, 400, 10, g3);
      var g4 = ui.group('Hiển thị');
      ui.checkbox('Hiện lớp dưới', true, function (v) { st.showB = v; draw(); }, g4); ui.checkbox('Hiện lớp trên', true, function (v) { st.showT = v; draw(); }, g4);
      keys = [['b1', 'Bottom Major: số thanh × dài'], ['b2', 'Bottom Minor: số thanh × dài'], ['u1', 'Top Major: số thanh × dài'], ['u2', 'Top Minor: số thanh × dài'], ['kb', 'Khối lượng lớp dưới'], ['ku', 'Khối lượng lớp trên']];
    }
    keys.push(['kt', 'Tổng khối lượng thép'], ['ks', 'Thép trên 1 m² sàn'], ['gap', 'Khoảng hở giữa hai lớp ngoài cùng']);
    var out = ui.readout(keys);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function layer(Ly) {
      var X = st.maj === 'x', dMaj = X ? st.Lx : st.Ly, dMin = X ? st.Ly : st.Lx, c = st.c;
      var nMaj = nFix(dMin - 2 * c, Ly.sa), lMaj = dMaj - 2 * c, nMin = nFix(dMaj - 2 * c, Ly.sb), lMin = dMin - 2 * c;
      return { nMaj: nMaj, lMaj: lMaj, nMin: nMin, lMin: lMin, kg: (nMaj * lMaj + nMin * lMin) / 1000 * kgm(Ly.d) };
    }
    function calc() {
      var B = layer(st.b), U = two ? layer(st.u) : { kg: 0 };
      var kt = B.kg + U.kg, area = st.Lx * st.Ly / 1e6;
      var used = st.c + 2 * st.b.d + (two ? st.c + 2 * st.u.d : 0);
      return { B: B, U: U, kt: kt, ks: kt / area, gap: st.t - used };
    }
    function draw() {
      var q = calc(), k = Math.min(500 / st.Lx, 300 / st.Ly), m = 34, w = st.Lx * k, h = st.Ly * k, W = w + 2 * m, H = h + 2 * m, s = '';
      var X = st.maj === 'x';
      s += '<rect x="' + m + '" y="' + m + '" width="' + w + '" height="' + h + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
      function lines(Ly, col, dash) {
        var i, p, t = '', nA = nFix((X ? st.Ly : st.Lx) - 2 * st.c, Ly.sa), nB = nFix((X ? st.Lx : st.Ly) - 2 * st.c, Ly.sb);
        for (i = 0; i < nA; i++) { p = (st.c + i * Ly.sa) * k; t += X ? '<line x1="' + (m + st.c * k) + '" x2="' + (m + w - st.c * k) + '" y1="' + (m + p) + '" y2="' + (m + p) + '"/>' : '<line y1="' + (m + st.c * k) + '" y2="' + (m + h - st.c * k) + '" x1="' + (m + p) + '" x2="' + (m + p) + '"/>'; }
        var t2 = '';
        for (i = 0; i < nB; i++) { p = (st.c + i * Ly.sb) * k; t2 += X ? '<line y1="' + (m + st.c * k) + '" y2="' + (m + h - st.c * k) + '" x1="' + (m + p) + '" x2="' + (m + p) + '"/>' : '<line x1="' + (m + st.c * k) + '" x2="' + (m + w - st.c * k) + '" y1="' + (m + p) + '" y2="' + (m + p) + '"/>'; }
        return '<g stroke="' + col + '" stroke-width="' + (dash ? 1.1 : 1.5) + '">' + t + '</g><g stroke="' + col + '" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.8">' + t2 + '</g>';
      }
      if (st.showB || !two) s += lines(st.b, '#1f6feb');
      if (two && st.showT) s += lines(st.u, '#e8590c', true);
      var lab = 'style="fill:var(--text);stroke:var(--surface);stroke-width:4px;paint-order:stroke" font-size="14" font-weight="700"';
      s += '<text x="' + (m + w / 2) + '" y="' + (m - 10) + '" text-anchor="middle" ' + lab + '>Lx = ' + fm(st.Lx, 0) + '</text>';
      s += '<text x="' + (m - 8) + '" y="' + (m + h / 2) + '" text-anchor="middle" transform="rotate(-90 ' + (m - 8) + ' ' + (m + h / 2) + ')" ' + lab + '>Ly = ' + fm(st.Ly, 0) + '</text>';
      s += '<text x="' + (m + 8) + '" y="' + (m + h - 10) + '" ' + lab + '>nét liền = Major, nét đứt = Minor</text>';
      var svg1 = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt bằng lưới thép sàn">' + s + '</svg>';
      /* mặt cắt vuông góc phương chính: thép Major hiện thành chấm tròn */
      var ks = 0.9, sw = 500, sh = st.t * ks, SW = sw + 80, SH = sh + 80, s2 = '', y0 = 40;
      s2 += '<rect x="40" y="' + y0 + '" width="' + sw + '" height="' + sh + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
      function sect(Ly, top, col) {
        var yMaj = top ? y0 + (st.c + Ly.d / 2) * ks : y0 + sh - (st.c + Ly.d / 2) * ks, yMin = top ? y0 + (st.c + Ly.d * 1.5) * ks : y0 + sh - (st.c + Ly.d * 1.5) * ks, r = Math.max(3.2, Ly.d * ks / 2), t = '';
        for (var x = st.c * ks; x < sw - 8; x += Ly.sa * ks) t += '<circle cx="' + (40 + 8 + x) + '" cy="' + yMaj + '" r="' + r + '" fill="' + col + '"/>';
        t += '<line x1="48" x2="' + (sw + 32) + '" y1="' + yMin + '" y2="' + yMin + '" stroke="' + col + '" stroke-width="' + Math.max(2.4, Ly.d * ks) + '" stroke-dasharray="6 3"/>';
        return t;
      }
      s2 += sect(st.b, false, '#1f6feb'); if (two) s2 += sect(st.u, true, '#e8590c');
      s2 += '<text x="40" y="' + (y0 - 14) + '" ' + lab + '>Mặt cắt: sàn dày ' + fm(st.t, 0) + ', c = ' + fm(st.c, 0) + ' (chấm = Major, vạch = Minor)</text>';
      var svg2 = '<svg viewBox="0 0 ' + SW + ' ' + SH + '" style="width:100%;max-width:' + SW + 'px;height:auto;display:block;margin:6px auto 0" role="img" aria-label="Mặt cắt sàn hai lớp thép">' + s2 + '</svg>';
      root.innerHTML = svg1 + svg2;
      var B = q.B, U = q.U;
      out('b1', B.nMaj + ' × ' + fm(B.lMaj, 0) + ' mm'); out('b2', B.nMin + ' × ' + fm(B.lMin, 0) + ' mm'); out('kb', fm(B.kg, 1) + ' kg');
      if (two) { out('u1', U.nMaj + ' × ' + fm(U.lMaj, 0) + ' mm'); out('u2', U.nMin + ' × ' + fm(U.lMin, 0) + ' mm'); out('ku', fm(U.kg, 1) + ' kg'); }
      out('kt', fm(q.kt, 1) + ' kg'); out('ks', fm(q.ks, 2) + ' kg/m²');
      out('gap', fm(q.gap, 0) + ' mm' + (q.gap >= 25 ? ' (đủ chỗ)' : ' (chật: tăng chiều dày hoặc giảm Ø)'));
    }
    draw();
    el.__debug = function () { var q = calc(); q.st = st; return q; };
  });
})();
