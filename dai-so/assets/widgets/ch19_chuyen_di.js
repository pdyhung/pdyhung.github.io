(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch19_chuyen_di', function (ui, el) {
    var st = { S: 240, v: 80, c: 7, p: 24000 };
    function mk(label, key, min, max, step, dec) { return ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; refresh(); } }); }
    var a = mk('Quãng đường S (km)', 'S', 20, 800, 10, 0), b = mk('Tốc độ v (km/h)', 'v', 20, 120, 5, 0), c = mk('Mức tiêu thụ (lít/100 km)', 'c', 3, 15, 0.5, 1), d = mk('Giá xăng (đồng/lít)', 'p', 15000, 35000, 500, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { S: 240, v: 80, c: 7, p: 24000 }; a.set(240); b.set(80); c.set(7); d.set(24000); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời gian = S ÷ v'], ['l', 'Xăng = S × (lít/100 km) ÷ 100'], ['m', 'Tiền xăng = lít × đồng/lít'], ['k', 'Chi phí mỗi km'], ['u', 'Chuỗi đơn vị']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto';
    ui.stage.appendChild(box);
    function refresh() {
      var t = st.S / st.v, l = st.S * st.c / 100, m = l * st.p;
      out('t', f(t) + ' giờ = ' + Math.floor(t) + ' giờ ' + Math.round((t - Math.floor(t)) * 60) + ' phút');
      out('l', f(l) + ' lít');
      out('m', f(m) + ' đồng');
      out('k', f(m / st.S) + ' đồng/km');
      out('u', 'km ÷ (km/h) = giờ;  km × (lít/km) = lít;  lít × (đồng/lít) = đồng');
      box.innerHTML = '<table class="tbl"><thead><tr><th>Bước</th><th>Phép tính</th><th>Kết quả</th></tr></thead><tbody>' +
        '<tr><td>Thời gian</td><td>' + st.S + ' km ÷ ' + st.v + ' km/h</td><td>' + f(t) + ' giờ</td></tr>' +
        '<tr><td>Xăng</td><td>' + st.S + ' km × ' + f(st.c / 100) + ' lít/km</td><td>' + f(l) + ' lít</td></tr>' +
        '<tr><td>Tiền</td><td>' + f(l) + ' lít × ' + st.p + ' đồng/lít</td><td>' + f(m) + ' đồng</td></tr></tbody></table>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
