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

  GeoWidget.register('ch17_mo_hinh', function (ui, el) {
    var D = { mode: 'work', a: 4, b: 6, V: 20, p: 10, c: 50, T: 30 };
    var st = { mode: D.mode, a: D.a, b: D.b, V: D.V, p: D.p, c: D.c, T: D.T };
    ui.select({ label: 'Bài toán', value: st.mode, options: [['work', 'Hai người cùng làm một việc'], ['mix', 'Pha thêm dung dịch']], onChange: function (v) { st.mode = v; upd(); } });
    var mk = function (label, key, lo, hi, stp) { return ui.slider({ label: label, min: lo, max: hi, step: stp || 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; upd(); } }); };
    var sa = mk('Người A làm một mình xong sau (giờ)', 'a', 1, 12), sb = mk('Người B làm một mình xong sau (giờ)', 'b', 1, 12);
    var sV = mk('Dung dịch ban đầu (lít)', 'V', 5, 50), sp = mk('Nồng độ ban đầu (%)', 'p', 0, 100), sc = mk('Nồng độ dung dịch thêm vào (%)', 'c', 0, 100), sT = mk('Nồng độ mong muốn (%)', 'T', 0, 100);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var key in D) st[key] = D[key]; sa.set(D.a); sb.set(D.b); sV.set(D.V); sp.set(D.p); sc.set(D.c); sT.set(D.T); el.querySelector('select').value = 'work'; upd(); }, 'btn secondary');
    var out = ui.readout([['m', 'Mô hình'], ['pt', 'Phương trình'], ['kq', 'Nghiệm'], ['kt', 'Kiểm tra'], ['nx', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 1.4, 14, -0.25], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị mô hình hữu tỉ' });
    function refresh() {
      if (st.mode === 'work') {
        var t = st.a * st.b / (st.a + st.b);
        out('m', 'Mỗi giờ A làm 1/' + st.a + ' việc, B làm 1/' + st.b + ' việc');
        out('pt', 't·(1/' + st.a + ' + 1/' + st.b + ') = 1');
        out('kq', 't = ab/(a + b) = ' + st.a + '·' + st.b + '/' + (st.a + st.b) + ' = ' + f(t, 3) + ' giờ (≈ ' + f(t * 60, 1) + ' phút)');
        out('kt', 'A: ' + f(t / st.a, 3) + ' việc + B: ' + f(t / st.b, 3) + ' việc = ' + f(t / st.a + t / st.b, 3));
        out('nx', 'Cùng làm luôn nhanh hơn người nhanh nhất (' + f(Math.min(st.a, st.b)) + ' giờ).');
      } else {
        var den = st.T - st.c;
        out('m', 'Nồng độ sau khi thêm x lít: C(x) = (' + st.V + '·' + st.p + ' + x·' + st.c + ')/(' + st.V + ' + x)');
        out('pt', 'C(x) = ' + st.T + '%');
        if (den === 0) { out('kq', st.p === st.T ? 'x = 0 (đã đạt sẵn)' : 'không có nghiệm: nồng độ mong muốn bằng nồng độ chất thêm vào'); out('kt', '—'); out('nx', 'C(x) chỉ tiến gần ' + st.c + '% khi x rất lớn, không chạm.'); return; }
        var x = st.V * (st.p - st.T) / den;
        out('kq', x >= 0 ? 'x = V(p − T)/(T − c) = ' + f(x, 3) + ' lít' : 'x = ' + f(x, 3) + ' (âm: không thể đạt bằng cách thêm)');
        out('kt', x >= 0 ? 'C(' + f(x, 3) + ') = ' + f((st.V * st.p + x * st.c) / (st.V + x), 3) + '%' : '—');
        out('nx', 'Khi thêm rất nhiều, nồng độ tiến tới ' + st.c + '% (tiệm cận ngang).');
      }
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      if (st.mode === 'work') {
        board.setBoundingBox([-1, 1.4, 14, -0.25], false);
        var t = st.a * st.b / (st.a + st.b);
        board.create('functiongraph', [function (x) { return Math.min(x / st.a, 1.4); }, 0, 14], { strokeColor: C.blue, strokeWidth: 2, highlight: false });
        board.create('functiongraph', [function (x) { return Math.min(x / st.b, 1.4); }, 0, 14], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
        board.create('functiongraph', [function (x) { return Math.min(x * (1 / st.a + 1 / st.b), 1.4); }, 0, 14], { strokeColor: C.green, strokeWidth: 3, highlight: false });
        board.create('line', [[0, 1], [1, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [t, 1], { name: '', size: 5, color: C.green, fixed: true, highlight: false });
        board.create('text', [t + 0.3, 0.88, 't = ' + f(t, 2) + ' giờ'], { color: C.green, fixed: true });
        board.create('text', [8, 1.25, 'xanh lá: cùng làm; xanh dương: A; cam: B'], { color: C.muted, fixed: true });
      } else {
        board.setBoundingBox([-3, 108, 60, -8], false);
        board.create('functiongraph', [function (x) { return (st.V * st.p + x * st.c) / (st.V + x); }, 0, 60], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('line', [[0, st.c], [1, st.c]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('line', [[0, st.T], [1, st.T]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        var den = st.T - st.c;
        if (den !== 0) { var x = st.V * (st.p - st.T) / den; if (x >= 0 && x <= 60) { board.create('point', [x, st.T], { name: '', size: 5, color: C.green, fixed: true, highlight: false }); board.create('text', [x + 1, st.T + 4, 'x = ' + f(x, 2) + ' lít'], { color: C.green, fixed: true }); } }
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
