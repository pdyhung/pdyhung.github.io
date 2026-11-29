(function () {
  'use strict';
  var f = function (x) { return Math.abs(x) >= 1e9 ? x.toExponential(3).replace('.', ',') : GeoWidget.fmt(x, 4); };
  GeoWidget.register('ch04_truy_hoi', function (ui, el) {
    var D = { type: 'ab', u1: 2, a: 3, b: -1, n: 5 };
    var st = { type: D.type, u1: D.u1, a: D.a, b: D.b, n: D.n };
    var typeSel = ui.select({ label: 'Dạng công thức truy hồi', value: st.type, options: [['ab', 'uₙ = a·uₙ₋₁ + b'], ['sq', 'uₙ = (uₙ₋₁)² + b'], ['fib', 'uₙ = uₙ₋₁ + uₙ₋₂ (u₂ = b)']], onChange: function (v) { st.type = v; refresh(); } });
    var g = ui.group('Tham số');
    ui.number({ label: 'u₁', value: st.u1, min: -20, max: 20, step: 1, onChange: function (v) { st.u1 = v; refresh(); } }, g);
    ui.number({ label: 'a', value: st.a, min: -5, max: 5, step: 0.5, onChange: function (v) { st.a = v; refresh(); } }, g);
    ui.number({ label: 'b', value: st.b, min: -20, max: 20, step: 1, onChange: function (v) { st.b = v; refresh(); } }, g);
    var sn = ui.slider({ label: 'n: tính đến số hạng thứ', min: 2, max: 10, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); refresh(); } });
    var out = ui.readout([['rule', 'Công thức'], ['un', 'Số hạng thứ n'], ['buoc', 'Bước tính cuối']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function seq() {
      var u = [null, st.u1], k, steps = ['u₁ = ' + f(st.u1) + ' (cho trước)'];
      for (k = 2; k <= st.n; k++) {
        var p = u[k - 1], v, s;
        if (st.type === 'ab') { v = st.a * p + st.b; s = 'u' + k + ' = ' + f(st.a) + '·(' + f(p) + ') + (' + f(st.b) + ') = ' + f(v); }
        else if (st.type === 'sq') { v = p * p + st.b; s = 'u' + k + ' = (' + f(p) + ')² + (' + f(st.b) + ') = ' + f(v); }
        else if (k === 2) { v = st.b; s = 'u₂ = ' + f(v) + ' (cho trước)'; }
        else { v = p + u[k - 2]; s = 'u' + k + ' = ' + f(p) + ' + ' + f(u[k - 2]) + ' = ' + f(v); }
        u[k] = v; steps.push(s);
      }
      return { u: u, steps: steps };
    }
    function refresh() {
      var S = seq();
      out('rule', st.type === 'ab' ? 'uₙ = ' + f(st.a) + '·uₙ₋₁ + (' + f(st.b) + ')' : st.type === 'sq' ? 'uₙ = (uₙ₋₁)² + (' + f(st.b) + ')' : 'uₙ = uₙ₋₁ + uₙ₋₂');
      out('un', 'u' + st.n + ' = ' + f(S.u[st.n]));
      out('buoc', S.steps[S.steps.length - 1]);
      var h = '<table class="tbl"><thead><tr><th>n</th><th>Phép tính</th></tr></thead><tbody>';
      S.steps.forEach(function (s, i) { h += '<tr><td><b>' + (i + 1) + '</b></td><td>' + s + '</td></tr>'; });
      box.innerHTML = h + '</tbody></table>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
