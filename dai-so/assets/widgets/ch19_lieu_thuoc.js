(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch19_lieu_thuoc', function (ui, el) {
    var D = { w: 18, d: 15, n: 3, c: 125 }, st = { w: 18, d: 15, n: 3, c: 125 };
    function mk(label, key, min, max, step, dec) { return ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; refresh(); } }); }
    var a = mk('Cân nặng (kg)', 'w', 3, 80, 1, 0), b = mk('Liều (mg/kg/ngày)', 'd', 5, 60, 1, 0), c = mk('Số lần uống mỗi ngày', 'n', 1, 4, 1, 0), d = mk('Nồng độ (mg trong 5 mL)', 'c', 50, 500, 25, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { w: D.w, d: D.d, n: D.n, c: D.c }; a.set(D.w); b.set(D.d); c.set(D.n); d.set(D.c); refresh(); }, 'btn secondary');
    var out = ui.readout([['day', 'Liều cả ngày'], ['one', 'Liều mỗi lần'], ['ml', 'Thể tích mỗi lần'], ['mlday', 'Thể tích cả ngày'], ['u', 'Chuỗi đơn vị']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto';
    ui.stage.appendChild(box);
    function refresh() {
      var day = st.w * st.d, one = day / st.n, ml = one / st.c * 5;
      out('day', f(day) + ' mg');
      out('one', f(one) + ' mg');
      out('ml', f(ml) + ' mL');
      out('mlday', f(ml * st.n) + ' mL');
      out('u', 'kg × (mg/kg) = mg;  mg ÷ (mg/mL) = mL');
      box.innerHTML = '<table class="tbl"><thead><tr><th>Bước</th><th>Phép tính</th><th>Kết quả</th></tr></thead><tbody>' +
        '<tr><td>Liều ngày</td><td>' + st.w + ' kg × ' + st.d + ' mg/kg</td><td>' + f(day) + ' mg</td></tr>' +
        '<tr><td>Mỗi lần</td><td>' + f(day) + ' mg ÷ ' + st.n + '</td><td>' + f(one) + ' mg</td></tr>' +
        '<tr><td>Thể tích</td><td>' + f(one) + ' mg × (5 mL / ' + st.c + ' mg)</td><td>' + f(ml) + ' mL</td></tr></tbody></table>' +
        '<p style="margin:6px 0 0"><i>Chỉ là bài toán học tập; liều thật do bác sĩ chỉ định.</i></p>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
