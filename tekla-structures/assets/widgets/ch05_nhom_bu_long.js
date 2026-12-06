/* ch05_nhom_bu_long.js — Nhóm bu lông trên bản mã: số cột/hàng, khoảng cách, mép; kiểm tra 1,5d (mép) và 2,5d (giữa hai bu lông);
   lỗ tròn hoặc Slotted. HTML/SVG thuần. Dùng cho bài "Bu lông và đường hàn thủ công". */
(function () {
  'use strict';
  var CSS = '.c5b{padding:8px;color:var(--text);font-size:13.5px}.c5b svg{width:100%;height:auto;display:block;max-height:440px}.c5b .cap{color:var(--muted);font-size:12.5px;margin-top:2px}';
  function addCss() { if (document.getElementById('c5b-css')) return; var s = document.createElement('style'); s.id = 'c5b-css'; s.textContent = CSS; document.head.appendChild(s); }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }

  GeoWidget.register('ch05_nhom_bu_long', function (ui, el) {
    addCss();
    var st = { d: 20, tol: 2, hole: 'std', slot: 0, rot: 'par', nc: 2, nr: 3, a: 60, b: 60, ex: 40, eT: 65, eB: 75, t: 10 };
    var inp = {};
    var g1 = ui.group('Bu lông và lỗ');
    function N(label, key, min, max, step, grp) { inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp); }
    N('Đường kính bu lông d (mm)', 'd', 6, 48, 1, g1);
    N('Tolerance (lỗ = d + tol)', 'tol', 0, 6, 1, g1);
    var selHole = ui.select({ label: 'Hole type', value: st.hole, options: [['std', 'Standard (lỗ tròn)'], ['slot', 'Slotted (lỗ oval)']], onChange: function (v) { st.hole = v; draw(); } });
    N('Slotted: thêm chiều dài s (mm)', 'slot', 0, 30, 1, g1);
    var selRot = ui.select({ label: 'Rotate slots', value: st.rot, options: [['par', 'Parallel (oval nằm ngang, dọc theo W)'], ['perp', 'Vuông góc (oval đứng)']], onChange: function (v) { st.rot = v; draw(); } });
    var g2 = ui.group('Bố trí trên bản mã (mm)');
    N('Số cột bu lông (phương W)', 'nc', 1, 5, 1, g2);
    N('Số hàng bu lông (phương H)', 'nr', 1, 6, 1, g2);
    N('Khoảng cách giữa các cột a', 'a', 0, 300, 1, g2);
    N('Khoảng cách giữa các hàng b', 'b', 0, 300, 1, g2);
    N('Tim bu lông đến mép trái/phải', 'ex', 0, 200, 1, g2);
    N('Tim bu lông đến mép trên', 'eT', 0, 200, 1, g2);
    N('Tim bu lông đến mép dưới', 'eB', 0, 200, 1, g2);
    N('Bề dày bản mã t', 't', 4, 40, 1, g2);
    var row = ui.row('Mẫu có sẵn');
    function setAll(o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; if (inp[k]) inp[k].value = o[k]; }); selHole.value = st.hole; selRot.value = st.rot; draw(); }
    ui.button(row, 'Liên kết 144 (M20)', function () { setAll({ d: 20, tol: 2, hole: 'std', slot: 0, nc: 2, nr: 3, a: 60, b: 60, ex: 40, eT: 65, eB: 75, t: 10 }); }, 'chip');
    ui.button(row, 'Chân cột 1042-H300 (M24)', function () { setAll({ d: 24, tol: 2, hole: 'std', slot: 0, nc: 2, nr: 2, a: 100, b: 160, ex: 40, eT: 100, eB: 100, t: 16 }); }, 'chip');
    ui.button(row, 'Chân cột 1042-H350 (M24)', function () { setAll({ d: 24, tol: 2, hole: 'std', slot: 0, nc: 2, nr: 2, a: 155, b: 210, ex: 50, eT: 100, eB: 100, t: 16 }); }, 'chip');
    ui.button(row, 'Bolted gusset 11 (M16, Slotted)', function () { setAll({ d: 16, tol: 2, hole: 'slot', slot: 8, rot: 'par', nc: 1, nr: 2, a: 0, b: 60, ex: 40, eT: 40, eB: 40, t: 10 }); }, 'chip');
    var out = ui.readout([['n', 'Số bu lông'], ['hole', 'Lỗ'], ['plate', 'Kích thước bản mã (tính từ bu lông)'], ['dx', 'Dãy kích thước theo W'], ['dy', 'Dãy kích thước theo H'], ['emin', 'Mép tối thiểu 1,5d'], ['smin', 'Giữa hai bu lông tối thiểu 2,5d'], ['chk', 'Kết quả kiểm tra'], ['kg', 'Khối lượng bản mã (trừ lỗ)']]);
    var box = document.createElement('div'); box.className = 'c5b'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';

    function draw() {
      var d = st.d, hd = d + st.tol, s = st.hole === 'slot' ? st.slot : 0, nc = Math.max(1, Math.round(st.nc)), nr = Math.max(1, Math.round(st.nr));
      var W = 2 * st.ex + (nc - 1) * st.a, H = st.eT + st.eB + (nr - 1) * st.b;
      var sx = st.rot === 'par' ? s : 0, sy = st.rot === 'perp' ? s : 0; /* độ kéo dài của lỗ theo từng phương */
      var emin = 1.5 * d, smin = 2.5 * d;
      var needX = emin + sx / 2, needT = emin + sy / 2;
      var okE = st.ex >= needX - 1e-9 && st.eT >= needT - 1e-9 && st.eB >= needT - 1e-9;
      var okSx = nc < 2 || st.a >= smin + sx - 1e-9, okSy = nr < 2 || st.b >= smin + sy - 1e-9;
      /* diện tích lỗ oval = pi*hd^2/4 + hd*s */
      var Ahole = nc * nr * (Math.PI * hd * hd / 4 + hd * s);
      var kg = (W * H - Ahole) * st.t * 7850e-9;
      out('n', nc * nr + ' (' + nc + ' cột × ' + nr + ' hàng)');
      out('hole', st.hole === 'slot' ? 'Slotted ' + f(hd, 0) + ' × ' + f(hd + s, 0) + ' (' + (st.rot === 'par' ? 'Parallel' : 'vuông góc') + ')' : 'Ø' + f(hd, 0) + ' (= ' + f(d, 0) + ' + ' + f(st.tol, 0) + ')');
      out('plate', f(W, 0) + ' × ' + f(H, 0) + ' × ' + f(st.t, 0));
      out('dx', [st.ex].concat(new Array(nc - 1).fill(st.a)).concat([st.ex]).map(function (v) { return f(v, 0); }).join(' - ') + ' = ' + f(W, 0));
      out('dy', [st.eT].concat(new Array(nr - 1).fill(st.b)).concat([st.eB]).map(function (v) { return f(v, 0); }).join(' - ') + ' = ' + f(H, 0));
      out('emin', f(emin, 1) + ' mm' + (s ? ' (+ s/2 theo phương oval)' : '')); out('smin', f(smin, 1) + ' mm' + (s ? ' (+ s theo phương oval)' : ''));
      var msg = [];
      if (!okE) msg.push('Bolt edge distance is too small (mép < ' + f(Math.max(needX, needT), 1) + ')');
      if (!okSx) msg.push('khoảng cách theo W nhỏ hơn ' + f(smin + sx, 1));
      if (!okSy) msg.push('khoảng cách theo H nhỏ hơn ' + f(smin + sy, 1));
      out('chk', msg.length ? '⚠ ' + msg.join('; ') : '✔ đạt: mép ≥ 1,5d, khoảng cách ≥ 2,5d');
      out('kg', f(kg, 3) + ' kg');
      /* SVG */
      var VW = 420, VH = 360, pad = 52, k = Math.min((VW - 2 * pad) / W, (VH - 2 * pad) / H);
      var ox = (VW - W * k) / 2, oy = (VH - H * k) / 2;
      function X(x) { return ox + x * k; } function Y(y) { return oy + y * k; } /* y hướng xuống */
      var sv = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Nhóm bu lông trên bản mã">';
      sv += '<rect x="' + X(0) + '" y="' + Y(0) + '" width="' + (W * k) + '" height="' + (H * k) + '" fill="var(--accent-soft, #dbe7ff)" stroke="currentColor" stroke-width="1.6"/>';
      var bad = !okE || !okSx || !okSy;
      for (var i = 0; i < nc; i++) for (var j = 0; j < nr; j++) {
        var cx = X(st.ex + i * st.a), cy = Y(st.eT + j * st.b), rx = (hd + sx) / 2 * k, ry = (hd + sy) / 2 * k;
        sv += '<rect x="' + (cx - rx) + '" y="' + (cy - ry) + '" width="' + (2 * rx) + '" height="' + (2 * ry) + '" rx="' + Math.min(rx, ry) + '" fill="var(--surface, #fff)" stroke="' + (bad ? '#e03131' : 'currentColor') + '" stroke-width="1.3"/>';
        sv += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(1.6, d / 2 * k * 0.55) + '" fill="none" stroke="var(--muted)" stroke-width="0.9"/>';
        sv += '<line x1="' + (cx - 5) + '" y1="' + cy + '" x2="' + (cx + 5) + '" y2="' + cy + '" stroke="currentColor" stroke-width="0.7"/><line x1="' + cx + '" y1="' + (cy - 5) + '" x2="' + cx + '" y2="' + (cy + 5) + '" stroke="currentColor" stroke-width="0.7"/>';
      }
      /* kích thước ngang dưới, dọc phải */
      var xs = [0]; for (var q = 0; q < nc; q++) xs.push(st.ex + q * st.a); xs.push(W);
      for (var u = 0; u < xs.length - 1; u++) sv += '<text x="' + ((X(xs[u]) + X(xs[u + 1])) / 2) + '" y="' + (Y(H) + 18) + '" font-size="11" text-anchor="middle" fill="currentColor">' + f(xs[u + 1] - xs[u], 1) + '</text>';
      var ys = [0]; for (var r = 0; r < nr; r++) ys.push(st.eT + r * st.b); ys.push(H);
      for (var v = 0; v < ys.length - 1; v++) sv += '<text x="' + (X(W) + 8) + '" y="' + ((Y(ys[v]) + Y(ys[v + 1])) / 2 + 4) + '" font-size="11" fill="currentColor">' + f(ys[v + 1] - ys[v], 1) + '</text>';
      sv += '</svg>';
      box.innerHTML = sv + '<div class="cap">Nét đỏ = vi phạm khoảng cách. Dấu + là tim bu lông. Kích thước theo thứ tự: mép – giữa các bu lông – mép (giống ô Bolt distances trong Tekla).</div>';
      el.__dbg = { W: W, H: H, okE: okE, okSx: okSx, okSy: okSy, kg: kg };
    }
    el.__debug = function () { return st; };
    draw();
  });
})();
