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

  GeoWidget.register('ch17_rut_gon', function (ui, el) {
    var D = { a: 2, b: -3, c: 1, x: 3 };
    var st = { a: D.a, b: D.b, c: D.c, x: D.x };
    var sa = ui.slider({ label: 'a (nhân tử chung x − a)', min: -6, max: 6, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = Math.round(v); upd(); } });
    var sb = ui.slider({ label: 'b (tử còn lại x − b)', min: -6, max: 6, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = Math.round(v); upd(); } });
    var sc = ui.slider({ label: 'c (mẫu còn lại x − c)', min: -6, max: 6, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = Math.round(v); upd(); } });
    var sx = ui.slider({ label: 'Thử x =', min: -8, max: 8, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; st.x = D.x; sa.set(D.a); sb.set(D.b); sc.set(D.c); sx.set(D.x); upd(); }, 'btn secondary');
    var out = ui.readout([['bt', 'Phân thức ban đầu'], ['dk', 'Điều kiện xác định'], ['rg', 'Sau khi rút gọn'], ['tr', 'Giá trị bị loại (lỗ hổng)'], ['f1', 'Giá trị phân thức gốc tại x thử'], ['f2', 'Giá trị phân thức rút gọn tại x thử'], ['kl', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị phân thức và dạng rút gọn' });
    function info() { var num = [st.a, st.b], den = [st.a, st.c]; return { num: num, den: den, cc: cancel(num, den) }; }
    function origV(x) { var d = (x - st.a) * (x - st.c); if (Math.abs(d) < 1e-9) return NaN; return fin((x - st.a) * (x - st.b) / d); }
    function redV(x) { var I = info(), d = evalProd(I.cc.d, x); if (Math.abs(d) < 1e-9) return NaN; return evalProd(I.cc.n, x) / d; }
    function refresh() {
      var I = info(), cc = I.cc, ex = [st.a]; if (st.c !== st.a) ex.push(st.c);
      out('bt', '(' + prod(I.num) + ') / (' + prod(I.den) + ')');
      out('dk', 'x ≠ ' + ex.join(' và x ≠ '));
      out('rg', '(' + prod(cc.n) + ') / (' + prod(cc.d) + ')' + (cc.c.length ? '   [đã bỏ nhân tử ' + prod(cc.c) + ']' : '   [không có nhân tử chung]'));
      var holes = ex.filter(function (r) { return cc.d.indexOf(r) < 0; });
      out('tr', holes.length ? holes.map(function (r) { return 'x = ' + r + ' (y = ' + f(evalProd(cc.n, r) / evalProd(cc.d, r)) + ')'; }).join('; ') : 'không có');
      var v1 = origV(st.x), v2 = redV(st.x);
      out('f1', isNaN(v1) ? 'không xác định' : f(v1, 3)); out('f2', isNaN(v2) ? 'không xác định' : f(v2, 3));
      out('kl', isNaN(v1) && !isNaN(v2) ? 'x thử bị loại: phân thức gốc vô nghĩa dù dạng rút gọn có giá trị.' : (isNaN(v1) ? 'x thử làm mẫu bằng 0.' : 'Hai giá trị bằng nhau khi x thuộc điều kiện xác định.'));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var I = info(), cc = I.cc;
      board.create('functiongraph', [function (x) { return redV(x); }, -9, 9], { strokeColor: C.orange, strokeWidth: 5, dash: 2, highlight: false });
      board.create('functiongraph', [origV, -9, 9], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false });
      var ex = [st.a]; if (st.c !== st.a) ex.push(st.c);
      ex.forEach(function (r) {
        if (cc.d.indexOf(r) >= 0) board.create('line', [[r, 0], [r, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        else board.create('point', [r, evalProd(cc.n, r) / evalProd(cc.d, r)], { name: '', size: 5, face: 'o', strokeColor: C.red, fillColor: C.red, fillOpacity: 0, highlightFillOpacity: 0, fixed: true, highlight: false });
      });
      var v = origV(st.x);
      if (!isNaN(v)) { board.create('point', [st.x, v], { name: '', size: 4, color: C.green, fixed: true, highlight: false }); board.create('text', [st.x + 0.3, v + 0.8, '(' + f(st.x) + '; ' + f(v) + ')'], { color: C.green, fixed: true }); }
      else board.create('text', [st.x + 0.3, 1, 'x = ' + f(st.x) + ': không xác định'], { color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
