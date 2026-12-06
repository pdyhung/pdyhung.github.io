/* ch07_rebar_set.js — Bài 5: Layout Rule của Rebar Set: Fixed Number, Maximum Spacing, Number with Spacing, Minimum Clear Spacing. data-mode chọn kiểu ban đầu. */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function kgm(d) { return 0.00617 * d * d; }
  var NAMES = { fixed: 'Fixed Number', max: 'Maximum Spacing', nsp: 'Number with Spacing', clear: 'Minimum Clear Spacing' };
  GeoWidget.register('ch07_rebar_set', function (ui, el) {
    var m0 = el.getAttribute('data-mode'); if (!NAMES[m0]) m0 = 'max';
    var st = { mode: m0, L: 1560, n: 8, s: 200, d: 12, Lb: 1800 };
    var g = ui.group('Rebar Set');
    ui.select({ label: 'Layout Rule', value: st.mode, options: [['fixed', 'Fixed Number'], ['max', 'Maximum Spacing'], ['nsp', 'Number with Spacing'], ['clear', 'Minimum Clear Spacing']], onChange: function (v) { st.mode = v; draw(); } });
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('L — chiều dài vùng phân bố (mm)', 'L', 200, 9000, 10); num('n — số thanh (Fixed, Number with Spacing)', 'n', 2, 80, 1);
    num('s — bước hoặc khoảng hở (mm)', 's', 30, 600, 5); num('Ø — đường kính (mm)', 'd', 6, 32, 1); num('Lb — chiều dài một thanh (mm)', 'Lb', 300, 12000, 50);
    var out = ui.readout([['rule', 'Layout Rule'], ['n', 'Số thanh'], ['p', 'Bước tim thực'], ['cl', 'Khoảng hở giữa hai thanh'], ['used', 'Chiều dài phân bố thực dùng'], ['L', 'Tổng chiều dài thép'], ['kg', 'Khối lượng'], ['ck', 'Nhận xét']]);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function calc() {
      var n, p, used, ck = 'Hợp lệ';
      if (st.mode === 'fixed') { n = Math.max(2, Math.round(st.n)); p = st.L / (n - 1); used = st.L; }
      else if (st.mode === 'max') { n = Math.ceil(st.L / st.s - 1e-9) + 1; p = st.L / (n - 1); used = st.L; }
      else if (st.mode === 'nsp') { n = Math.max(2, Math.round(st.n)); p = st.s; used = (n - 1) * st.s; if (used > st.L + 1e-9) ck = 'Vượt vùng phân bố ' + fm(used - st.L, 0) + ' mm'; }
      else { var pitch = st.s + st.d; n = Math.floor(st.L / pitch + 1e-9) + 1; p = st.L / (n - 1); used = st.L; }
      var cl = p - st.d, tot = n * st.Lb / 1000;
      if (cl < st.d && ck === 'Hợp lệ') ck = 'Khoảng hở nhỏ hơn Ø: khó đổ bê tông';
      return { n: n, p: p, cl: cl, used: used, tot: tot, kg: tot * kgm(st.d), ck: ck };
    }
    function draw() {
      var q = calc(), W = 560, m = 30, w = W - 2 * m, k = w / Math.max(st.L, q.used), s = '';
      var lab = 'style="fill:var(--text);stroke:var(--surface);stroke-width:4px;paint-order:stroke" font-size="14" font-weight="700"';
      s += '<line x1="' + m + '" x2="' + (m + st.L * k) + '" y1="60" y2="60" style="stroke:var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>';
      s += '<rect x="' + m + '" y="30" width="' + (st.L * k) + '" height="60" fill="none" style="stroke:var(--text)" stroke-width="1.5"/>';
      var r = Math.max(3.5, st.d * k / 2);
      for (var i = 0; i < q.n; i++) s += '<circle cx="' + (m + i * q.p * k) + '" cy="60" r="' + r + '" fill="#e8590c"/>';
      s += '<text x="' + m + '" y="22" ' + lab + '>' + NAMES[st.mode] + ': ' + q.n + ' thanh, bước ' + fm(q.p, 1) + '</text>';
      s += '<text x="' + (m + st.L * k / 2) + '" y="116" text-anchor="middle" ' + lab + '>L = ' + fm(st.L, 0) + ' mm</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' 130" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Các thanh thép trong Rebar Set">' + s + '</svg>';
      out('rule', NAMES[st.mode]); out('n', q.n + ' thanh'); out('p', fm(q.p, 1) + ' mm'); out('cl', fm(q.cl, 1) + ' mm'); out('used', fm(q.used, 0) + ' mm');
      out('L', fm(q.tot, 2) + ' m'); out('kg', fm(q.kg, 2) + ' kg'); out('ck', q.ck);
    }
    draw();
    el.__debug = function () { var q = calc(); q.st = st; return q; };
  });
})();
