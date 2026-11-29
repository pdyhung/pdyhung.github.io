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

  var OPS = { gt: ['>', function (v, k) { return v > k + 1e-12; }, false], ge: ['≥', function (v, k) { return v >= k - 1e-12; }, true], lt: ['<', function (v, k) { return v < k - 1e-12; }, false], le: ['≤', function (v, k) { return v <= k + 1e-12; }, true] };
  GeoWidget.register('ch17_bpt_huu_ti', function (ui, el) {
    var D = { a: 1, b: -2, k: 0, op: 'ge', x: 0 };
    var st = { a: D.a, b: D.b, k: D.k, op: D.op, x: D.x };
    ui.select({ label: 'Dấu bất phương trình', value: st.op, options: [['gt', '>'], ['ge', '≥'], ['lt', '<'], ['le', '≤']], onChange: function (v) { st.op = v; upd(); } });
    var sa = ui.slider({ label: 'a (tử: x − a)', min: -6, max: 6, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = Math.round(v); upd(); } });
    var sb = ui.slider({ label: 'b (mẫu: x − b)', min: -6, max: 6, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = Math.round(v); upd(); } });
    var sk = ui.slider({ label: 'k (vế phải)', min: -4, max: 4, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); upd(); } });
    var sx = ui.slider({ label: 'Thử x =', min: -9, max: 9, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var key in D) st[key] = D[key]; sa.set(D.a); sb.set(D.b); sk.set(D.k); sx.set(D.x); el.querySelector('select').value = D.op; upd(); }, 'btn secondary');
    var out = ui.readout([['bt', 'Bất phương trình'], ['bd', 'Chuyển vế, quy đồng'], ['dd', 'Điểm tới hạn'], ['tn', 'Tập nghiệm'], ['tx', 'x thử có thỏa không?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 8, 10, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị phân thức, đường y = k và tập nghiệm trên trục x' });
    function F(x) { var d = x - st.b; if (Math.abs(d) < 1e-9) return NaN; return (x - st.a) / d; }
    function crit() {
      var c = [st.b];
      if (st.k !== 1) { var x0 = (st.a - st.k * st.b) / (1 - st.k); if (x0 !== st.b) c.push(x0); }
      return c.sort(function (u, v) { return u - v; });
    }
    function sol() {
      var c = crit(), op = OPS[st.op], seq = [], i;
      var mids = [c[0] - 1]; for (i = 0; i + 1 < c.length; i++) mids.push((c[i] + c[i + 1]) / 2); mids.push(c[c.length - 1] + 1);
      for (i = 0; i < mids.length; i++) { seq.push({ t: 'seg', ok: op[1](F(mids[i]), st.k) }); if (i < c.length) seq.push({ t: 'pt', v: c[i], ok: c[i] !== st.b && op[2] }); }
      var runs = [], cur = null;
      for (i = 0; i < seq.length; i++) {
        if (seq[i].ok) { if (!cur) cur = { s: i, e: i }; else cur.e = i; } else if (cur) { runs.push(cur); cur = null; }
      }
      if (cur) runs.push(cur);
      var parts = runs.map(function (r) {
        var L, R, ls = seq[r.s], re = seq[r.e];
        if (ls.t === 'pt') L = '[' + f(ls.v) + ''; else L = r.s === 0 ? '(−∞' : '(' + f(seq[r.s - 1].v);
        if (re.t === 'pt') R = f(re.v) + ']'; else R = r.e === seq.length - 1 ? '+∞)' : f(seq[r.e + 1].v) + ')';
        return { txt: L + '; ' + R, lo: ls.t === 'pt' ? ls.v : (r.s === 0 ? -Infinity : seq[r.s - 1].v), hi: re.t === 'pt' ? re.v : (r.e === seq.length - 1 ? Infinity : seq[r.e + 1].v) };
      });
      return parts;
    }
    function holds(x) { var v = F(x); if (isNaN(v)) return false; return OPS[st.op][1](v, st.k); }
    function refresh() {
      var a = st.a, b = st.b, k = st.k, o = OPS[st.op][0], m = 1 - k, n = -a + k * b;
      out('bt', '(' + lin(1, -a) + ')/(' + lin(1, -b) + ') ' + o + ' ' + k);
      out('bd', '(' + lin(m, n) + ')/(' + lin(1, -b) + ') ' + o + ' 0');
      var c = crit(); out('dd', c.map(function (v) { return f(v) + (v === b ? ' (mẫu = 0, luôn loại)' : ' (tử = 0)'); }).join('; '));
      var p = sol(); out('tn', p.length ? 'S = ' + p.map(function (q) { return q.txt; }).join(' ∪ ') : 'S = ∅ (rỗng)');
      out('tx', st.x === b ? 'x = ' + f(st.x) + ' làm mẫu bằng 0: không xác định.' : 'f(' + f(st.x) + ') = ' + f(F(st.x), 3) + (holds(st.x) ? ': thỏa' : ': không thỏa'));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { var v = F(x); return Math.abs(v) > 30 ? NaN : v; }, -10, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.k], [1, st.k]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('line', [[st.b, 0], [st.b, 1]], { strokeColor: C.red, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      sol().forEach(function (q) { board.create('segment', [[Math.max(q.lo, -9.8), 0], [Math.min(q.hi, 9.8), 0]], { strokeColor: C.green, strokeWidth: 7, fixed: true, highlight: false, straightFirst: false, straightLast: false }); });
      crit().forEach(function (v) { if (Math.abs(v) < 10) board.create('point', [v, 0], { name: '', size: 4, face: v === st.b ? 'o' : (OPS[st.op][2] ? 'o' : 'o'), strokeColor: C.text, fillColor: (v !== st.b && OPS[st.op][2]) ? C.text : C.fillBlue, fixed: true, highlight: false }); });
      var y = F(st.x);
      if (!isNaN(y) && Math.abs(y) < 8) { board.create('point', [st.x, y], { name: '', size: 4, color: holds(st.x) ? C.green : C.red, fixed: true, highlight: false }); }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
