(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 4); };
  var CV = [
    { n: 'km/h → m/s', a: 'km/h', b: 'm/s', v: 72, ch: [[1000, 'm', 1, 'km'], [1, 'h', 3600, 's']] },
    { n: 'm/s → km/h', a: 'm/s', b: 'km/h', v: 20, ch: [[1, 'km', 1000, 'm'], [3600, 's', 1, 'h']] },
    { n: 'lít/phút → m³/giờ', a: 'lít/phút', b: 'm³/giờ', v: 150, ch: [[1, 'm³', 1000, 'lít'], [60, 'phút', 1, 'giờ']] },
    { n: 'đồng/gam → nghìn đồng/kg', a: 'đồng/g', b: 'nghìn đồng/kg', v: 450, ch: [[1, 'nghìn đồng', 1000, 'đồng'], [1000, 'g', 1, 'kg']] },
    { n: 'mg/mL → g/L', a: 'mg/mL', b: 'g/L', v: 250, ch: [[1, 'g', 1000, 'mg'], [1000, 'mL', 1, 'L']] },
    { n: 'vòng/phút → độ/giây', a: 'vòng/phút', b: 'độ/giây', v: 30, ch: [[360, 'độ', 1, 'vòng'], [1, 'phút', 60, 'giây']] }
  ];
  GeoWidget.register('ch19_doi_don_vi', function (ui, el) {
    var st = { k: 0, v: 72 };
    ui.select({ label: 'Phép đổi', value: '0', options: CV.map(function (c, i) { return [String(i), c.n]; }), onChange: function (v) { st.k = +v; st.v = CV[st.k].v; sv.set(st.v); refresh(); } });
    var sv = ui.slider({ label: 'Giá trị ban đầu', min: 0, max: 1000, step: 1, value: st.v, decimals: 1, onInput: function (v) { st.v = v; refresh(); } });
    var out = ui.readout([['in', 'Đại lượng ban đầu'], ['res', 'Kết quả'], ['fac', 'Hệ số đổi tổng'], ['chk', 'Đơn vị sau khi triệt tiêu'], ['rev', 'Đổi ngược lại']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function refresh() {
      var c = CV[st.k], fac = 1;
      c.ch.forEach(function (q) { fac *= q[0] / q[2]; });
      var res = st.v * fac;
      out('in', f(st.v) + ' ' + c.a);
      out('res', f(res) + ' ' + c.b);
      out('fac', f(fac));
      out('chk', c.b);
      out('rev', f(res) + ' ' + c.b + ' × ' + f(1 / fac) + ' = ' + f(res / fac) + ' ' + c.a);
      var h = '<p style="margin:0 0 6px"><b>' + f(st.v) + ' ' + c.a + '</b>' + c.ch.map(function (q) { return ' × (' + q[0] + ' ' + q[1] + ' / ' + q[2] + ' ' + q[3] + ')'; }).join('') + ' = <b>' + f(res) + ' ' + c.b + '</b></p>';
      h += '<table class="tbl"><thead><tr><th>Nhân tử</th><th>Tử</th><th>Mẫu</th><th>Giá trị</th></tr></thead><tbody>' +
        c.ch.map(function (q) { return '<tr><td>' + q[0] + ' ' + q[1] + ' / ' + q[2] + ' ' + q[3] + '</td><td>' + q[1] + '</td><td>' + q[3] + '</td><td>' + f(q[0] / q[2]) + '</td></tr>'; }).join('') +
        '</tbody></table><p style="margin:6px 0 0">Mỗi nhân tử bằng 1 (vì tử và mẫu là hai cách nói cùng một lượng), nên giá trị đại lượng không đổi, chỉ đơn vị đổi.</p>';
      box.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
