/* ch03_tinh_tai.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }


  /* Dầm liên tục nhiều nhịp đều nhau (cứng EI không đổi), phương trình ba mô men. Mô men dương = căng thớ dưới. */
  function solveSupports(N, L, loads, Moh0, MohN) {
    /* loads: [{span:1..N, a: khoảng cách từ gối trái nhịp (m), P}] hoặc {span, w} (tải rải đều). Moh0, MohN: mô men tại gối đầu/cuối (âm = căng thớ trên) do phần hẫng. */
    var n = N - 1, A = [], b = [], i, j;
    for (i = 0; i < n; i++) { A.push(new Array(n).fill(0)); b.push(0); }
    var Rt = new Array(N + 2).fill(0), Lt = new Array(N + 2).fill(0);
    loads.forEach(function (q) {
      if (q.w !== undefined) { Rt[q.span] += q.w * L * L * L / 4; Lt[q.span] += q.w * L * L * L / 4; }
      else { var a = q.a, bb = L - a; Rt[q.span] += q.P * a * bb * (L + a) / L; Lt[q.span] += q.P * a * bb * (L + bb) / L; }
    });
    for (i = 1; i <= n; i++) {
      var r = i - 1;
      A[r][r] = 4 * L; if (r > 0) A[r][r - 1] = L; if (r < n - 1) A[r][r + 1] = L;
      b[r] = -(Rt[i] + Lt[i + 1]);
      if (i === 1) b[r] -= L * Moh0;
      if (i === n) b[r] -= L * MohN;
    }
    for (i = 0; i < n; i++) {
      var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      var t = A[i]; A[i] = A[p]; A[p] = t; var tb = b[i]; b[i] = b[p]; b[p] = tb;
      for (j = i + 1; j < n; j++) { var m = A[j][i] / A[i][i]; for (var k = i; k < n; k++) A[j][k] -= m * A[i][k]; b[j] -= m * b[i]; }
    }
    var M = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < n; j++) s -= A[i][j] * M[j]; M[i] = s / A[i][i]; }
    return [Moh0].concat(M, [MohN]);
  }
  /* Mô men tại điểm x trong nhịp s (0..L), Ms = mô men các gối */
  function momentAt(s, x, L, loads, Ms) {
    var m = Ms[s - 1] * (1 - x / L) + Ms[s] * x / L;
    loads.forEach(function (q) {
      if (q.span !== s) return;
      if (q.w !== undefined) m += q.w * x * (L - x) / 2;
      else m += q.a >= x ? q.P * (L - q.a) * x / L : q.P * q.a * (L - x) / L;
    });
    return m;
  }
  /* Đặt dãy bánh xe (vị trí tuyệt đối từ đầu dải, m) lên dải bản N nhịp; trả về mô men tại gối và giữa nhịp */
  function wheelLoads(positions, P, L, N) {
    var out = [];
    positions.forEach(function (x) {
      var s = Math.floor(x / L + 1e-9) + 1;
      if (s >= 1 && s <= N) out.push({ span: s, a: x - (s - 1) * L, P: P });
    });
    return out;
  }
  function sections(N, L, loads, Ms, step, sp) {
    var pos = 0, neg = 0, pos_x = 0, pos_span = 0, res = [];
    for (var s = 1; s <= N; s++) if (!sp || sp.indexOf(s) >= 0) for (var x = 0; x <= L + 1e-9; x += step) {
      var m = momentAt(s, Math.min(x, L), L, loads, Ms);
      res.push([(s - 1) * L + x, m]);
      if (m > pos) { pos = m; pos_x = (s - 1) * L + x; pos_span = s; }
    }
    var negv = 0; for (var k = 1; k < N; k++) if ((!sp || sp.indexOf(k) >= 0 || sp.indexOf(k + 1) >= 0) && -Ms[k] > neg) { neg = -Ms[k]; }
    return { pos: pos, neg: neg, posX: pos_x, res: res };
  }
  /* Bao mô men do bánh xe: quét vị trí tải. nW: 2 (một làn, m=1,2) hoặc 4 (hai làn, m=1,0). Trả về mô men trên 1 bánh xe, chưa chia bề rộng dải. */
  function envelope(L, N, P, nW, sp) {
    var offs = nW === 2 ? [0, 1.8] : [0, 1.8, 3.0, 4.8], best = { pos: 0, neg: 0, xp: 0, xn: 0 };
    var tot = N * L;
    for (var x0 = -offs[offs.length - 1]; x0 <= tot + 1e-9; x0 += 0.05) {
      var loads = wheelLoads(offs.map(function (o) { return x0 + o; }), P, L, N);
      if (!loads.length) continue;
      var Ms = solveSupports(N, L, loads, 0, 0), r = sections(N, L, loads, Ms, L / 20, sp);
      if (r.pos > best.pos) { best.pos = r.pos; best.xp = x0; }
      if (r.neg > best.neg) { best.neg = r.neg; best.xn = x0; }
    }
    return best;
  }


  GeoWidget.register('ch03_tinh_tai', function (ui, el) {
    var st = { S: 2.2, ts: 200, tp: 75, gp: 22.5, Pb: 7.5, de: 1.1, oh: 0 };
    var N = 4, gc = 24.5;
    var g = ui.group('Tĩnh tải bản');
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản ts (mm)', value: st.ts, min: 150, max: 350, step: 5, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: 'Lớp phủ dày (mm)', value: st.tp, min: 0, max: 150, step: 5, onChange: function (v) { st.tp = v; draw(); } }, g);
    ui.number({ label: 'Trọng lượng riêng lớp phủ (kN/m³)', value: st.gp, min: 18, max: 25, step: 0.5, onChange: function (v) { st.gp = v; draw(); } }, g);
    ui.number({ label: 'Lan can trên hẫng (kN/m)', value: st.Pb, min: 0, max: 20, step: 0.5, onChange: function (v) { st.Pb = v; draw(); } }, g);
    ui.select({ label: 'Mô hình', value: '0', options: [['0', 'Dải 4 nhịp, bỏ qua phần hẫng'], ['1', 'Kể đến phần hẫng và lan can']], onChange: function (v) { st.oh = +v; draw(); } });
    var out = ui.readout([['wdc', 'Tĩnh tải bản DC = ts·γc (kN/m²)'], ['wdw', 'Lớp phủ DW (kN/m²)'], ['mdc', 'M+ DC giữa nhịp 2 (kN·m/m)'], ['sdc', 'M− DC tại gối trong (kN·m/m)'], ['ap', 'Gần đúng wS²/10 của DC (kN·m/m)'], ['mdw', 'M+ DW giữa nhịp 2 / M− DW (kN·m/m)'], ['moh', 'Mô men tại gối biên do hẫng (kN·m/m)']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var S = st.S, wdc = st.ts / 1000 * gc, wdw = st.tp / 1000 * st.gp;
      var moh = st.oh ? -(wdc * st.de * st.de / 2 + st.Pb * (st.de - 0.25)) : 0;
      var ld1 = [1, 2, 3, 4].map(function (s) { return { span: s, w: wdc }; }), ld2 = [1, 2, 3, 4].map(function (s) { return { span: s, w: wdw }; });
      var M1 = solveSupports(N, S, ld1, moh, moh), M2 = solveSupports(N, S, ld2, 0, 0);
      var r1 = sections(N, S, ld1, M1, S / 20), r2 = sections(N, S, ld2, M2, S / 20);
      var mid1 = momentAt(2, S / 2, S, ld1, M1), mid2 = momentAt(2, S / 2, S, ld2, M2);
      var x0 = 60, sc = 700 / (N * S), y0 = 150, mx = 1e-6;
      r1.res.concat(r2.res).forEach(function (p) { mx = Math.max(mx, Math.abs(p[1])); }); mx = Math.max(mx, -moh);
      var sy = 100 / mx;
      K.text(x0, 26, 'Biểu đồ mô men tĩnh tải (đáy là phía căng): DC xanh, DW cam', { fill: C.text, 'font-size': 21 });
      K.line(x0, y0, x0 + N * S * sc, y0, { stroke: C.muted });
      for (var k = 0; k <= N; k++) {
        K.poly([[x0 + k * S * sc, y0 - 2], [x0 + k * S * sc - 10, y0 - 22], [x0 + k * S * sc + 10, y0 - 22]], { fill: C.muted });
        K.text(x0 + k * S * sc, y0 - 28, 'G' + (k + 1), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      }
      function curve(res, col) { K.el('polyline', { points: res.map(function (p) { return (x0 + p[0] * sc).toFixed(1) + ',' + (y0 + p[1] * sy).toFixed(1); }).join(' '), fill: 'none', stroke: col, 'stroke-width': 2.5 }); }
      curve(r1.res, C.blue); curve(r2.res, C.orange);
      K.text(x0 + 1.5 * S * sc, y0 + mid1 * sy + 26, f(mid1) + ' / ' + f(mid2), { fill: C.text, 'text-anchor': 'middle', 'font-size': 19 });
      K.text(x0 + S * sc, y0 + M1[1] * sy - 8, f(-M1[1]) + ' / ' + f(-M2[1]), { fill: C.text, 'text-anchor': 'middle', 'font-size': 19 });
      K.text(x0 + 2 * S * sc, y0 + M1[2] * sy - 8, f(-M1[2]) + ' / ' + f(-M2[2]), { fill: C.text, 'text-anchor': 'middle', 'font-size': 19 });
      K.text(x0, 310, 'Dấu gạch: mô men âm (căng thớ trên) vẽ phía trên trục, dương vẽ phía dưới. Đơn vị kN·m/m.', { fill: C.muted, 'font-size': 18 });
      out('wdc', f(wdc, 3)); out('wdw', f(wdw, 3)); out('mdc', f(mid1)); out('sdc', f(-M1[2])); out('ap', f(wdc * S * S / 10)); out('mdw', f(mid2) + ' / ' + f(-M2[2])); out('moh', f(-moh));
      st.wdc = wdc; st.wdw = wdw; st.mid1 = mid1; st.sup1 = -M1[2]; st.ap = wdc * S * S / 10; st.mid2 = mid2; st.sup2 = -M2[2]; st.moh = moh;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
