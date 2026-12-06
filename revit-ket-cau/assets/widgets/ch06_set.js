/* ch06_set.js — Bài 3: Layout Rule của Rebar Set: Fixed Number / Maximum Spacing / Number with Spacing / Minimum Clear Spacing. */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 1 : d)).toString().replace('-', '−').replace('.', ','); }
  function calc(st) {
    var o = { A: st.A }, iv;
    if (st.rule === 'fixed') { o.n = Math.max(2, Math.round(st.n)); o.used = st.A; o.sp = st.A / (o.n - 1); }
    else if (st.rule === 'max') { iv = Math.max(1, Math.ceil(st.A / st.s - 1e-9)); o.n = iv + 1; o.used = st.A; o.sp = st.A / iv; }
    else if (st.rule === 'nsp') { o.n = Math.max(2, Math.round(st.n)); o.sp = st.s; o.used = (o.n - 1) * st.s; }
    else { iv = Math.max(1, Math.floor(st.A / (st.s + st.d) + 1e-9)); o.n = iv + 1; o.used = st.A; o.sp = st.A / iv; }
    o.clear = o.sp - st.d; o.left = st.A - o.used; o.over = o.left < -1e-9;
    return o;
  }
  var NAME = { fixed: 'Fixed Number', max: 'Maximum Spacing', nsp: 'Number with Spacing', min: 'Minimum Clear Spacing' };
  GeoWidget.register('ch06_set', function (ui, el) {
    var st = { rule: el.getAttribute('data-rule') || 'max', A: 3880, n: 12, s: 150, d: 8 };
    ui.select({ label: 'Layout Rule', value: st.rule, options: [['fixed', 'Fixed Number (số thanh cố định)'], ['max', 'Maximum Spacing (bước tối đa)'], ['nsp', 'Number with Spacing (số thanh và bước)'], ['min', 'Minimum Clear Spacing (hở tối thiểu)']], onChange: function (v) { st.rule = v; draw(); } });
    var g = ui.group('Thông số (nhập số)');
    var upd = function (k) { return function (v) { st[k] = v; draw(); }; };
    ui.number({ label: 'Array Length: chiều dài mảng (mm)', value: st.A, min: 300, max: 12000, step: 10, onChange: upd('A') }, g);
    ui.number({ label: 'Số thanh n (Fixed / Number with Spacing)', value: st.n, min: 2, max: 80, step: 1, onChange: upd('n') }, g);
    ui.number({ label: 'Bước / hở s (mm)', value: st.s, min: 20, max: 500, step: 5, onChange: upd('s') }, g);
    ui.number({ label: 'Đường kính thanh Ø (mm)', value: st.d, min: 6, max: 32, step: 1, onChange: upd('d') }, g);
    var out = ui.readout([['r', 'Quy tắc đang dùng'], ['n', 'Số thanh trong Rebar Set'], ['sp', 'Bước thực giữa tim hai thanh'], ['cl', 'Hở thông thủy thực'], ['u', 'Chiều dài mảng thực dùng'], ['ck', 'Kết luận']]);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function draw() {
      var o = calc(st), W = 540, m = 30, k = (W - 2 * m) / Math.max(st.A, o.used), s = '', i, x;
      var y = 70, tick = Math.max(1, Math.min(6, o.sp * k * 0.6));
      s += '<rect x="' + m + '" y="' + (y - 40) + '" width="' + (st.A * k) + '" height="80" rx="3" style="fill:var(--surface);stroke:var(--muted)" stroke-dasharray="5 4"/>';
      for (i = 0; i < o.n; i++) { x = m + i * o.sp * k; s += '<line x1="' + x + '" y1="' + (y - 34) + '" x2="' + x + '" y2="' + (y + 34) + '" stroke="#2f9e44" stroke-width="' + tick + '"/>'; }
      s += '<line x1="' + m + '" y1="' + (y + 56) + '" x2="' + (m + st.A * k) + '" y2="' + (y + 56) + '" style="stroke:var(--text)"/><text x="' + (m + st.A * k / 2) + '" y="' + (y + 74) + '" text-anchor="middle" font-size="13" style="fill:var(--text)">Array Length = ' + st.A + '</text>';
      if (o.n <= 40) s += '<text x="' + (m + o.sp * k / 2) + '" y="' + (y - 46) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1c7ed6">' + fm(o.sp, 1) + '</text>';
      else s += '<text x="' + m + '" y="' + (y - 46) + '" font-size="12" font-weight="700" fill="#1c7ed6">bước thực ' + fm(o.sp, 1) + '</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' 160" style="width:100%;max-width:600px;height:auto;display:block;margin:auto" role="img" aria-label="Rebar Set với các thanh đặt cách đều">' + s + '</svg>';
      out('r', NAME[st.rule]); out('n', o.n + ' thanh'); out('sp', fm(o.sp, 1) + ' mm'); out('cl', fm(o.clear, 1) + ' mm'); out('u', fm(o.used, 0) + ' mm' + (Math.abs(o.left) > 1e-6 ? ' (' + (o.over ? 'vượt ' : 'còn dư ') + fm(Math.abs(o.left), 0) + ')' : ''));
      var msg = o.clear <= 0 ? 'Các thanh chạm nhau: bước nhỏ hơn Ø' : (o.over ? 'Vượt chiều dài mảng' : 'Hợp lệ');
      if (st.rule === 'max' && o.sp > st.s + 1e-9) msg = 'Sai'; out('ck', msg);
    }
    draw();
    el.__debug = function () { return { st: st, o: calc(st) }; };
  });
})();
