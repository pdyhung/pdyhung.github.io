/* ch05_ban_thep.js — Bản thép (Contour plate) và cắt bản thép. HTML/SVG thuần.
   data-mode="plate" (mặc định): chọn hình dạng, nhập t, W, H, vát góc, lỗ -> diện tích, khối lượng, kg/m của PLT.
   data-mode="cut": hình chữ nhật W x H x t, Line cut qua hai điểm P1-P2 + Polygon cut khấc góc -> phần còn lại. */
(function () {
  'use strict';
  var RHO = 7850e-9; /* kg/mm3 */
  var CSS = '.c5p{padding:8px;color:var(--text);font-size:13.5px}.c5p svg{width:100%;height:auto;display:block;max-height:430px}' +
    '.c5p .cap{color:var(--muted);font-size:12.5px;margin-top:2px}';
  function addCss() { if (document.getElementById('c5p-css')) return; var s = document.createElement('style'); s.id = 'c5p-css'; s.textContent = CSS; document.head.appendChild(s); }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function area(P) { var a = 0, n = P.length; for (var i = 0; i < n; i++) { var j = (i + 1) % n; a += P[i][0] * P[j][1] - P[j][0] * P[i][1]; } return Math.abs(a) / 2; }
  function perim(P) { var s = 0, n = P.length; for (var i = 0; i < n; i++) { var j = (i + 1) % n; s += Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]); } return s; }
  /* cắt đa giác bằng nửa mặt phẳng: giữ điểm có sign*cross(P2-P1, p-P1) >= 0 */
  function clip(P, p1, p2, sign) {
    var out = [];
    function cr(p) { return sign * ((p2[0] - p1[0]) * (p[1] - p1[1]) - (p2[1] - p1[1]) * (p[0] - p1[0])); }
    for (var i = 0; i < P.length; i++) {
      var A = P[i], B = P[(i + 1) % P.length], ca = cr(A), cb = cr(B);
      if (ca >= 0) out.push(A);
      if ((ca >= 0) !== (cb >= 0)) { var t = ca / (ca - cb); out.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]); }
    }
    var res = [];
    out.forEach(function (p) { var q = res[res.length - 1]; if (!q || Math.abs(q[0] - p[0]) > 1e-9 || Math.abs(q[1] - p[1]) > 1e-9) res.push(p); });
    if (res.length > 1) { var a = res[0], b = res[res.length - 1]; if (Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9) res.pop(); }
    return res.length >= 3 ? res : [];
  }
  /* Hình dạng bản thép (gốc ở góc dưới trái) */
  function shapePoly(st) {
    var W = st.W, H = st.H;
    if (st.shape === 'trap') { var o = (W - st.W2) / 2; return [[0, 0], [W, 0], [W - o, H], [o, H]]; }
    if (st.shape === 'ell') { var nx = Math.min(st.nx, W - 1), ny = Math.min(st.ny, H - 1); return [[0, 0], [W, 0], [W, H - ny], [W - nx, H - ny], [W - nx, H], [0, H]]; }
    var c = Math.max(0, Math.min(st.c, W / 2 - 0.01, H / 2 - 0.01));
    if (c <= 0) return [[0, 0], [W, 0], [W, H], [0, H]];
    return [[c, 0], [W - c, 0], [W, c], [W, H - c], [W - c, H], [c, H], [0, H - c], [0, c]];
  }
  function holesOf(st) {
    var h = [];
    if (st.shape !== 'rect' || st.nc < 1 || st.nr < 1 || st.d <= 0) return h;
    var sx = st.nc > 1 ? (st.W - 2 * st.ex) / (st.nc - 1) : 0, sy = st.nr > 1 ? (st.H - 2 * st.ey) / (st.nr - 1) : 0;
    for (var i = 0; i < st.nc; i++) for (var j = 0; j < st.nr; j++) h.push([st.nc > 1 ? st.ex + i * sx : st.W / 2, st.nr > 1 ? st.ey + j * sy : st.H / 2]);
    return h;
  }

  GeoWidget.register('ch05_ban_thep', function (ui, el) {
    addCss();
    var mode = el.getAttribute('data-mode') || 'plate';
    var st = mode === 'cut'
      ? { t: 10, W: 200, H: 300, x1: 150, y1: 300, x2: 200, y2: 250, side: 'L', nx: 0, ny: 0 }
      : { shape: 'rect', t: 10, W: 140, H: 260, c: 0, W2: 80, nx: 50, ny: 80, nc: 2, nr: 3, d: 22, ex: 40, ey: 70 };
    var inp = {};
    var g = ui.group(mode === 'cut' ? 'Bản thép nền (mm)' : 'Kích thước bản thép (mm)');
    function N(label, key, min, max, step, grp) {
      inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp || g);
    }
    var sel = null;
    if (mode === 'plate') {
      sel = ui.select({ label: 'Hình dạng', value: st.shape, options: [['rect', 'Chữ nhật (có thể vát góc)'], ['trap', 'Hình thang (bản mã giằng)'], ['ell', 'Chữ L (khoét góc)']], onChange: function (v) { st.shape = v; draw(); } });
    }
    N('Chiều dày t', 't', 2, 60, 1);
    N(mode === 'plate' ? 'Rộng W (đáy)' : 'Rộng W', 'W', 20, 600, 1);
    N('Cao / dài H', 'H', 20, 1200, 1);
    var g2 = ui.group(mode === 'cut' ? 'Line cut: hai điểm P1, P2 (mm)' : 'Vát góc, khoét, lỗ');
    if (mode === 'plate') {
      N('Vát góc c (chữ nhật)', 'c', 0, 100, 1, g2);
      N('Rộng đỉnh W2 (hình thang)', 'W2', 0, 600, 1, g2);
      N('Khoét nx (chữ L)', 'nx', 0, 400, 1, g2);
      N('Khoét ny (chữ L)', 'ny', 0, 400, 1, g2);
      N('Số cột lỗ', 'nc', 0, 6, 1, g2);
      N('Số hàng lỗ', 'nr', 0, 8, 1, g2);
      N('Đường kính lỗ Ø', 'd', 0, 40, 1, g2);
      N('Tim lỗ đến mép (phương W)', 'ex', 0, 300, 1, g2);
      N('Tim lỗ đến mép (phương H)', 'ey', 0, 300, 1, g2);
    } else {
      N('P1: x', 'x1', -100, 700, 1, g2); N('P1: y', 'y1', -100, 1300, 1, g2);
      N('P2: x', 'x2', -100, 700, 1, g2); N('P2: y', 'y2', -100, 1300, 1, g2);
      var g3 = ui.group('Polygon cut: khấc góc dưới trái (mm)');
      N('Khấc theo x', 'nx', 0, 300, 1, g3); N('Khấc theo y', 'ny', 0, 500, 1, g3);
      ui.select({ label: 'Phía BỊ CẮT (nhấp chuột) so với hướng P1→P2', value: st.side, options: [['L', 'Bên trái'], ['R', 'Bên phải']], onChange: function (v) { st.side = v; draw(); } });
    }
    var row = ui.row('Mẫu có sẵn');
    function setAll(o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; if (inp[k]) inp[k].value = o[k]; }); if (sel && o.shape) sel.value = o.shape; draw(); }
    if (mode === 'plate') {
      ui.button(row, 'End plate 140×260×10', function () { setAll({ shape: 'rect', t: 10, W: 140, H: 260, c: 0, nc: 2, nr: 3, d: 22, ex: 40, ey: 70 }); }, 'chip');
      ui.button(row, 'Bản đế H300', function () { setAll({ shape: 'rect', t: 16, W: 180, H: 360, c: 0, nc: 2, nr: 2, d: 26, ex: 40, ey: 100 }); }, 'chip');
      ui.button(row, 'PLT6X150 dài 1 m', function () { setAll({ shape: 'rect', t: 6, W: 150, H: 1000, c: 0, nc: 0, nr: 0, d: 0 }); }, 'chip');
      ui.button(row, 'Vát góc 20', function () { setAll({ shape: 'rect', t: 10, W: 200, H: 300, c: 20, nc: 0, nr: 0, d: 0 }); }, 'chip');
    } else {
      ui.button(row, 'Cắt vát góc trên-phải', function () { setAll({ t: 10, W: 200, H: 300, x1: 150, y1: 300, x2: 200, y2: 250, side: 'L', nx: 0, ny: 0 }); }, 'chip');
      ui.button(row, 'Khấc góc 60×80', function () { setAll({ t: 10, W: 200, H: 300, x1: 150, y1: 300, x2: 200, y2: 250, side: 'L', nx: 60, ny: 80 }); }, 'chip');
    }
    var out = ui.readout(mode === 'cut'
      ? [['v', 'Số đỉnh sau khi cắt'], ['a0', 'Diện tích nền'], ['ac', 'Diện tích bị cắt'], ['ar', 'Diện tích còn lại'], ['k0', 'Khối lượng nền'], ['kc', 'Khối lượng bị cắt'], ['kr', 'Khối lượng còn lại']]
      : [['name', 'Profile (tên bản)'], ['v', 'Số đỉnh đa giác'], ['a', 'Diện tích biên dạng'], ['ah', 'Diện tích lỗ'], ['an', 'Diện tích thực'], ['k', 'Khối lượng'], ['p', 'Chu vi'], ['kgm', 'Đơn trọng PLT (t × W)'], ['sp', 'Diện tích sơn 2 mặt + cạnh']]);
    var box = document.createElement('div'); box.className = 'c5p'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';

    function svgOf(base, kept, removed, holes, line, labels) {
      var xs = base.map(function (p) { return p[0]; }), ys = base.map(function (p) { return p[1]; });
      if (line) { xs.push(line[0][0], line[1][0]); ys.push(line[0][1], line[1][1]); }
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var VW = 420, VH = 330, pad = 46, k = Math.min((VW - 2 * pad) / Math.max(x1 - x0, 1), (VH - 2 * pad) / Math.max(y1 - y0, 1));
      function X(x) { return pad + (x - x0) * k; } function Y(y) { return VH - pad - (y - y0) * k; }
      function pts(P) { return P.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' '); }
      var s = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Hình bản thép">';
      if (removed && removed.length) s += '<polygon points="' + pts(removed) + '" fill="#e03131" fill-opacity="0.18" stroke="#e03131" stroke-width="1" stroke-dasharray="4 3"/>';
      s += '<polygon points="' + pts(kept) + '" fill="var(--accent-soft, #dbe7ff)" stroke="currentColor" stroke-width="1.6"/>';
      kept.forEach(function (p, i) { s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="7" fill="var(--surface, #fff)" stroke="currentColor" stroke-width="1"/><text x="' + X(p[0]).toFixed(1) + '" y="' + (Y(p[1]) + 3.5).toFixed(1) + '" font-size="9.5" text-anchor="middle" fill="currentColor">' + (i + 1) + '</text>'; });
      (holes || []).forEach(function (h) { s += '<circle cx="' + X(h[0]).toFixed(1) + '" cy="' + Y(h[1]).toFixed(1) + '" r="' + Math.max(2, h[2] / 2 * k).toFixed(1) + '" fill="var(--surface, #fff)" stroke="currentColor" stroke-width="1.2"/>'; });
      if (line) s += '<line x1="' + X(line[0][0]) + '" y1="' + Y(line[0][1]) + '" x2="' + X(line[1][0]) + '" y2="' + Y(line[1][1]) + '" stroke="#f08c00" stroke-width="2" stroke-dasharray="7 4"/>' +
        '<text x="' + (X(line[0][0]) + 6) + '" y="' + (Y(line[0][1]) - 6) + '" font-size="12" fill="#f08c00">P1</text><text x="' + (X(line[1][0]) + 6) + '" y="' + (Y(line[1][1]) - 6) + '" font-size="12" fill="#f08c00">P2</text>';
      s += '<text x="' + (X((x0 + x1) / 2)) + '" y="' + (VH - 14) + '" font-size="12.5" text-anchor="middle" fill="currentColor">' + labels[0] + '</text>';
      s += '<text transform="translate(14 ' + (VH / 2) + ') rotate(-90)" font-size="12.5" text-anchor="middle" fill="currentColor">' + labels[1] + '</text></svg>';
      return s;
    }

    function draw() {
      if (mode === 'cut') {
        var base = (st.nx > 0 && st.ny > 0) ? [[Math.min(st.nx, st.W - 1), 0], [st.W, 0], [st.W, st.H], [0, st.H], [0, Math.min(st.ny, st.H - 1)], [Math.min(st.nx, st.W - 1), Math.min(st.ny, st.H - 1)]] : [[0, 0], [st.W, 0], [st.W, st.H], [0, st.H]];
        var full = [[0, 0], [st.W, 0], [st.W, st.H], [0, st.H]];
        var p1 = [st.x1, st.y1], p2 = [st.x2, st.y2], degenerate = (p1[0] === p2[0] && p1[1] === p2[1]);
        var keepSign = st.side === 'L' ? -1 : 1; /* bên bị cắt = trái => giữ phía có cross < 0 */
        var kept = degenerate ? base : clip(base, p1, p2, keepSign), rem = degenerate ? [] : clip(base, p1, p2, -keepSign);
        var A0 = area(full), Ab = area(base), Ak = kept.length ? area(kept) : 0;
        out('v', kept.length ? kept.length + ' đỉnh' : 'không còn gì');
        out('a0', f(A0, 0) + ' mm²'); out('ac', f(A0 - Ak, 1) + ' mm² (Polygon cut: ' + f(A0 - Ab, 0) + ', Line cut: ' + f(Ab - Ak, 1) + ')'); out('ar', f(Ak, 1) + ' mm²');
        out('k0', f(A0 * st.t * RHO, 3) + ' kg'); out('kc', f((A0 - Ak) * st.t * RHO, 3) + ' kg'); out('kr', f(Ak * st.t * RHO, 3) + ' kg');
        box.innerHTML = svgOf(full, kept.length ? kept : base, rem, [], degenerate ? null : [p1, p2], ['W = ' + f(st.W, 0) + ' mm (đường nét đứt cam = construction line P1P2; vùng đỏ = bị cắt)', 'H = ' + f(st.H, 0) + ' mm']) +
          '<div class="cap">Bản dày ' + f(st.t, 0) + ' mm. Bên bị cắt: ' + (st.side === 'L' ? 'trái' : 'phải') + ' của hướng P1→P2.</div>';
        el.__dbg = { Ak: Ak, A0: A0 };
        return;
      }
      var P = shapePoly(st), holes = holesOf(st), Ah = holes.length * Math.PI * st.d * st.d / 4, A = area(P), An = A - Ah;
      var nm = 'PL' + f(st.t, 0) + '*' + f(st.shape === 'trap' ? Math.max(st.W, st.W2) : st.W, 0);
      out('name', nm + ' (PLT' + f(st.t, 0) + 'X' + f(st.W, 0) + ' khi vẽ bằng Beam)');
      out('v', P.length + ' đỉnh'); out('a', f(A, 1) + ' mm² = ' + f(A / 100, 2) + ' cm²');
      out('ah', holes.length ? holes.length + ' lỗ Ø' + f(st.d, 0) + ' = ' + f(Ah, 1) + ' mm²' : (st.shape === 'rect' ? 'không có lỗ' : 'lỗ chỉ tính với hình chữ nhật'));
      out('an', f(An, 1) + ' mm²'); out('k', f(An * st.t * RHO, 3) + ' kg');
      out('p', f(perim(P), 1) + ' mm'); out('kgm', f(st.t * st.W * 7850e-6, 3) + ' kg/m');
      out('sp', f((2 * An + perim(P) * st.t) / 1e6, 4) + ' m²');
      var hh = holes.map(function (h) { return [h[0], h[1], st.d]; });
      box.innerHTML = svgOf(P, P, null, hh, null, ['W = ' + f(st.W, 0) + (st.shape === 'trap' ? ' (đáy), W2 = ' + f(st.W2, 0) + ' (đỉnh)' : '') + ' mm · dày ' + f(st.t, 0) + ' mm', 'H = ' + f(st.H, 0) + ' mm']) +
        '<div class="cap">Số trong vòng tròn là thứ tự điểm khi bấm Contour plate (ngược hoặc thuận chiều kim đồng hồ đều được); bấm chuột giữa để kết thúc.</div>';
      el.__dbg = { A: A, An: An, kg: An * st.t * RHO };
    }
    el.__debug = function () { return st; };
    draw();
  });
})();
