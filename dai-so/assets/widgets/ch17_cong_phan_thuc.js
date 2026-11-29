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

  GeoWidget.register('ch17_cong_phan_thuc', function (ui, el) {
    var D = { a: 3, b: 2, p: 1, q: -2, op: 'add', x: 3 };
    var st = { a: D.a, b: D.b, p: D.p, q: D.q, op: D.op, x: D.x };
    ui.select({ label: 'Phép toán', value: st.op, options: [['add', 'Cộng'], ['sub', 'Trừ'], ['mul', 'Nhân'], ['div', 'Chia']], onChange: function (v) { st.op = v; refresh(); } });
    var mk = function (label, key, lo, hi) { return ui.slider({ label: label, min: lo, max: hi, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = Math.round(v); refresh(); } }); };
    var sa = mk('a (tử phân thức 1)', 'a', -6, 6), sp = mk('p (mẫu 1: x − p)', 'p', -6, 6), sb = mk('b (tử phân thức 2)', 'b', -6, 6), sq = mk('q (mẫu 2: x − q)', 'q', -6, 6);
    var sx = ui.slider({ label: 'Thử x =', min: -8, max: 8, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.p = D.p; st.q = D.q; st.op = D.op; st.x = D.x; sa.set(D.a); sb.set(D.b); sp.set(D.p); sq.set(D.q); sx.set(D.x); el.querySelector('select').value = D.op; refresh(); }, 'btn secondary');
    var out = ui.readout([['bt', 'Biểu thức'], ['mtc', 'Cách làm'], ['kq', 'Kết quả sau khi gộp'], ['dk', 'Điều kiện xác định'], ['t1', 'Giá trị tại x thử: đề bài'], ['t2', 'Giá trị tại x thử: kết quả gộp'], ['kt', 'Kiểm tra']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums'; ui.stage.appendChild(box);
    function calc(x) {
      var a = st.a, b = st.b, p = st.p, q = st.q, d1 = x - p, d2 = x - q;
      if (d1 === 0 || d2 === 0) return NaN;
      var A = a / d1, Bv = b / d2;
      if (st.op === 'add') return A + Bv; if (st.op === 'sub') return A - Bv; if (st.op === 'mul') return A * Bv;
      return Bv === 0 ? NaN : A / Bv;
    }
    function result() {
      var a = st.a, b = st.b, p = st.p, q = st.q;
      if (st.op === 'add' || st.op === 'sub') {
        var sg = st.op === 'add' ? 1 : -1, m = a + sg * b, n = -a * q - sg * b * p;
        return { num: lin(m, n), den: fx(p) + fx(q), f: function (x) { return (m * x + n) / ((x - p) * (x - q)); }, mtc: 'MTC = ' + fx(p) + fx(q) + '; tử = a(x − q) ' + (sg > 0 ? '+' : '−') + ' b(x − p)' };
      }
      if (st.op === 'mul') return { num: String(a * b).replace('-', '−'), den: fx(p) + fx(q), f: function (x) { return a * b / ((x - p) * (x - q)); }, mtc: 'tử nhân tử, mẫu nhân mẫu' };
      if (b === 0) return { num: '—', den: '—', f: function () { return NaN; }, mtc: 'b = 0: phân thức thứ hai bằng 0, không chia được' };
      return { num: String(a).replace('-', '−') + fx(q), den: String(b).replace('-', '−') + fx(p), f: function (x) { return a * (x - q) / (b * (x - p)); }, mtc: 'nhân với nghịch đảo của phân thức thứ hai' };
    }
    function refresh() {
      var a = st.a, b = st.b, p = st.p, q = st.q, Rr = result();
      var sym = { add: ' + ', sub: ' − ', mul: ' · ', div: ' : ' }[st.op];
      out('bt', a + '/' + fx(p) + sym + b + '/' + fx(q));
      out('mtc', Rr.mtc);
      out('kq', '(' + Rr.num + ') / (' + Rr.den + ')');
      var exs = [p]; if (q !== p) exs.push(q);
      out('dk', 'x ≠ ' + exs.join(', x ≠ ') + (st.op === 'div' ? ' (và b ≠ 0)' : ''));
      var c = calc(st.x), rv = Rr.f(st.x);
      out('t1', isNaN(c) ? 'không xác định' : f(c, 4)); out('t2', isNaN(rv) ? 'không xác định' : f(rv, 4));
      out('kt', isNaN(c) || isNaN(rv) ? 'x thử làm mẫu bằng 0 (hoặc phép chia cho 0).' : (Math.abs(c - rv) < 1e-9 ? 'Hai giá trị trùng nhau: phép gộp đúng.' : 'Lệch nhau: kiểm tra lại.'));
      var rows = '';
      [-3, -2, -1, 0, 1, 2, 3, 4].forEach(function (x) { var cl = calc(x), rr = Rr.f(x); rows += '<tr><td>' + x + '</td><td>' + (isNaN(cl) ? '—' : f(cl, 3)) + '</td><td>' + (isNaN(rr) ? '—' : f(rr, 3)) + '</td></tr>'; });
      box.innerHTML = '<p style="margin:0 0 .5em">Bảng giá trị: đề bài và kết quả gộp phải bằng nhau ở mọi x được phép.</p><table style="border-collapse:collapse;width:100%;max-width:520px"><tr><th>x</th><th>Đề bài</th><th>Kết quả gộp</th></tr>' + rows + '</table>';
      var cells = box.querySelectorAll('th,td'); for (var i = 0; i < cells.length; i++) cells[i].style.cssText = 'border:1px solid currentColor;padding:3px 8px;text-align:center';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
