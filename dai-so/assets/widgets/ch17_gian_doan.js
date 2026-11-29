(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var fin = function (v) { return (isFinite(v) && Math.abs(v) < 60) ? v : NaN; };
  function fx(r) { return r === 0 ? 'x' : r > 0 ? '(x − ' + r + ')' : '(x + ' + (-r) + ')'; }
  function prod(a) { return a.length ? a.map(fx).join('') : '1'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n).replace('-', '−') : String(n).replace('-', '−') + '/' + d; }
  function lin(m, n) { var s = ''; if (m !== 0) s += (m === 1 ? '' : m === -1 ? '−' : String(m).replace('-', '−')) + 'x'; if (n !== 0) s += s ? (n < 0 ? ' − ' + (-n) : ' + ' + n) : String(n).replace('-', '−'); return s || '0'; }
  function cancel(num, den) { var n = num.slice(), d = den.slice(), c = []; for (var i = n.length - 1; i >= 0; i--) { var j = d.indexOf(n[i]); if (j >= 0) { c.push(n[i]); d.splice(j, 1); n.splice(i, 1); } } return { n: n, d: d, c: c.reverse() }; }
  function evalProd(rs, x) { var p = 1; for (var i = 0; i < rs.length; i++) p *= (x - rs[i]); return p; }

  GeoWidget.register('ch17_gian_doan', function (ui, el) {
    var D = { dn: 2, dd: 2, n1: 1, n2: -2, n3: 3, d1: 1, d2: 3, k: 1, x: 20 };
    var st = { dn: D.dn, dd: D.dd, n1: D.n1, n2: D.n2, n3: D.n3, d1: D.d1, d2: D.d2, k: D.k, x: D.x };
    ui.select({ label: 'Bậc của tử số', value: String(st.dn), options: [['1', 'Bậc 1'], ['2', 'Bậc 2'], ['3', 'Bậc 3']], onChange: function (v) { st.dn = +v; upd(); } });
    ui.select({ label: 'Bậc của mẫu số', value: String(st.dd), options: [['1', 'Bậc 1'], ['2', 'Bậc 2']], onChange: function (v) { st.dd = +v; upd(); } });
    var mk = function (label, key, lo, hi, stp) { return ui.slider({ label: label, min: lo, max: hi, step: stp || 1, value: st[key], decimals: stp ? 1 : 0, onInput: function (v) { st[key] = stp ? v : Math.round(v); upd(); } }); };
    var s1 = mk('Nghiệm tử n₁', 'n1', -6, 6), s2 = mk('Nghiệm tử n₂', 'n2', -6, 6), s3 = mk('Nghiệm tử n₃', 'n3', -6, 6);
    var t1 = mk('Nghiệm mẫu d₁', 'd1', -6, 6), t2 = mk('Nghiệm mẫu d₂', 'd2', -6, 6);
    var sk = ui.slider({ label: 'Hệ số k', min: -3, max: 3, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v === 0 ? 0.5 : v; upd(); } });
    var sx = ui.slider({ label: 'Thử x lớn =', min: -100, max: 100, step: 1, value: st.x, decimals: 0, onInput: function (v) { st.x = Math.round(v); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var key in D) st[key] = D[key]; s1.set(D.n1); s2.set(D.n2); s3.set(D.n3); t1.set(D.d1); t2.set(D.d2); sk.set(D.k); sx.set(D.x); var ss = el.querySelectorAll('select'); ss[0].value = '2'; ss[1].value = '2'; upd(); }, 'btn secondary');
    var out = ui.readout([['bt', 'Hàm số f(x)'], ['rg', 'Sau khi rút gọn'], ['kd', 'Điểm gián đoạn khử được (lỗ hổng)'], ['tc', 'Tiệm cận đứng'], ['kh', 'Không điểm (cắt trục Ox)'], ['th', 'Hành vi tại vô cực'], ['vt', 'Giá trị f(x) tại x thử'], ['mn', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm hữu tỉ với tiệm cận và lỗ hổng' });
    function roots() { var n = [st.n1, st.n2, st.n3].slice(0, st.dn), d = [st.d1, st.d2].slice(0, st.dd); return { n: n, d: d, cc: cancel(n, d) }; }
    function F(x) { var R = roots(), d = evalProd(R.d, x); if (Math.abs(d) < 1e-9) return NaN; return st.k * evalProd(R.n, x) / d; }
    function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }
    function refresh() {
      var R = roots(), cc = R.cc, holes = uniq(cc.c);
      out('bt', f(st.k, 1) + ' · (' + prod(R.n) + ') / (' + prod(R.d) + ')');
      out('rg', f(st.k, 1) + ' · (' + prod(cc.n) + ') / (' + prod(cc.d) + ')');
      out('kd', holes.length ? holes.map(function (h) { return 'x = ' + h + ' (y = ' + f(st.k * evalProd(cc.n, h) / evalProd(cc.d, h)) + ')'; }).join('; ') : 'không có');
      var va = uniq(cc.d); out('tc', va.length ? va.map(function (v) { return 'x = ' + v; }).join('; ') : 'không có');
      var zs = uniq(cc.n); out('kh', zs.length ? zs.map(function (v) { return 'x = ' + v; }).join('; ') : 'không có');
      var dn = cc.n.length, dd = cc.d.length;
      out('th', dn < dd ? 'x → ±∞ thì f(x) → 0: tiệm cận ngang y = 0' : dn === dd ? 'f(x) → k = ' + f(st.k, 1) + ': tiệm cận ngang y = ' + f(st.k, 1) : dn === dd + 1 ? 'tử hơn mẫu 1 bậc: tiệm cận xiên, không có tiệm cận ngang' : 'tử hơn mẫu ' + (dn - dd) + ' bậc: |f| tăng vô hạn, không có tiệm cận ngang');
      var v = F(st.x); out('vt', isNaN(v) ? 'không xác định' : 'f(' + st.x + ') = ' + f(v, 4));
      out('mn', 'Bậc tử ' + dn + ', bậc mẫu ' + dd + ' sau rút gọn. ' + (holes.length ? 'Nhân tử bị triệt tiêu tạo lỗ hổng, không tạo tiệm cận đứng.' : 'Mọi nhân tử mẫu còn lại tạo tiệm cận đứng.'));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var R = roots(), cc = R.cc;
      board.create('functiongraph', [function (x) { var v = F(x); return Math.abs(v) > 40 ? NaN : v; }, -10, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      uniq(cc.d).forEach(function (v) { board.create('line', [[v, 0], [v, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false }); });
      if (cc.n.length === cc.d.length) board.create('line', [[0, st.k], [1, st.k]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      else if (cc.n.length < cc.d.length) board.create('line', [[0, 0], [1, 0]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      uniq(cc.c).forEach(function (h) { board.create('point', [h, st.k * evalProd(cc.n, h) / evalProd(cc.d, h)], { name: '', size: 5, face: 'o', strokeColor: C.orange, fillColor: C.orange, fillOpacity: 0, highlightFillOpacity: 0, fixed: true, highlight: false }); });
      uniq(cc.n).forEach(function (z) { board.create('point', [z, 0], { name: '', size: 4, color: C.green, fixed: true, highlight: false }); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
