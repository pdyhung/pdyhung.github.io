(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch14_huu_ti', function (ui, el) {
    var st = { x: 8, p: 2, q: 3 };
    var g = ui.group('x^(p/q) với x > 0');
    var X = ui.number({ label: 'Cơ số x =', value: st.x, min: 0.01, max: 1000, step: 1, onChange: function (v) { st.x = v > 0 ? v : 8; refresh(); } }, g);
    var P = ui.number({ label: 'Tử p =', value: st.p, min: -8, max: 8, step: 1, onChange: function (v) { st.p = Math.round(v); refresh(); } }, g);
    var Q = ui.number({ label: 'Mẫu q =', value: st.q, min: 1, max: 6, step: 1, onChange: function (v) { st.q = Math.max(1, Math.round(v)); refresh(); } }, g);
    var out = ui.readout([['e', 'Lũy thừa'], ['r1', 'Dạng căn ⁿ√(xᵖ)'], ['r2', 'Lấy căn trước (ⁿ√x)ᵖ'], ['v', 'Giá trị'], ['rep', 'Số mũ']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums'; ui.stage.appendChild(box);
    function refresh() {
      var x = st.x, p = st.p, q = st.q, e = p / q;
      var v = Math.pow(x, e), a = Math.pow(Math.pow(x, p), 1 / q), b = Math.pow(Math.pow(x, 1 / q), p);
      out('e', f(x) + '^(' + p + '/' + q + ')');
      out('r1', (q === 2 ? '√' : q + '√') + '(' + f(x) + (p === 1 ? '' : '^' + p) + ') = ' + f(a, 4));
      out('r2', '(' + (q === 2 ? '√' : q + '√') + f(x) + ')' + (p === 1 ? '' : '^' + p) + ' = ' + f(b, 4));
      out('v', f(v, 4)); out('rep', f(e, 4) + (p < 0 ? ' (âm: lấy nghịch đảo)' : ''));
      var ints = Math.round(Math.pow(x, 1 / q));
      box.innerHTML = '<p style="margin:0">x<sup>p/q</sup> = <b>ⁿ√(xᵖ)</b> = <b>(ⁿ√x)ᵖ</b> với n = q = ' + q + '.</p>' +
        '<p style="margin:.5em 0 0">' + (Math.abs(Math.pow(ints, q) - x) < 1e-9 ? 'Vì ' + f(x) + ' = ' + ints + '<sup>' + q + '</sup> nên căn bậc ' + q + ' của ' + f(x) + ' là ' + ints + ' và kết quả = ' + ints + '<sup>' + p + '</sup> = ' + f(Math.pow(ints, p), 4) + '.' : 'x không phải lũy thừa bậc ' + q + ' của số nguyên, nên giá trị là số gần đúng.') + '</p>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
