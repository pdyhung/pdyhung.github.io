/* ch01_don_vi.js — Bài 4: Project Units chỉ đổi cách HIỂN THỊ; giá trị lưu bên trong không đổi (Revit lưu nội bộ bằng feet). */
(function () {
  'use strict';
  var U = { mm: [1, 'mm'], cm: [10, 'cm'], m: [1000, 'm'] };
  function show(x, dec, group) {
    var s = Math.abs(x).toFixed(dec).split('.'), ip = s[0];
    if (group) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (x < 0 ? '−' : '') + ip + (s[1] ? ',' + s[1] : '');
  }
  GeoWidget.register('ch01_don_vi', function (ui, el) {
    var st = { mm: +(el.getAttribute('data-mm') || 3600), unit: 'm', dec: 2, group: false, a: 4200, b: 3600, t: 120 };
    var g1 = ui.group('Giá trị nhập (mm)');
    ui.number({ label: 'Chiều dài (mm)', value: st.mm, min: -100000, max: 100000, step: 1, onChange: function (v) { st.mm = v; refresh(); } }, g1);
    ui.select({ label: 'Length: Units', value: st.unit, options: [['mm', 'Millimeters'], ['cm', 'Centimeters'], ['m', 'Meters']], onChange: function (v) { st.unit = v; refresh(); } });
    ui.select({ label: 'Rounding', value: String(st.dec), options: [['0', '0 chữ số thập phân'], ['1', '1 chữ số'], ['2', '2 chữ số'], ['3', '3 chữ số']], onChange: function (v) { st.dec = +v; refresh(); } });
    ui.checkbox('Digit grouping (nhóm hàng nghìn)', false, function (v) { st.group = v; refresh(); });
    var g2 = ui.group('Ô sàn a × b × t (mm)');
    ui.number({ label: 'a', value: st.a, min: 100, max: 20000, step: 10, onChange: function (v) { st.a = v; refresh(); } }, g2);
    ui.number({ label: 'b', value: st.b, min: 100, max: 20000, step: 10, onChange: function (v) { st.b = v; refresh(); } }, g2);
    ui.number({ label: 't', value: st.t, min: 50, max: 500, step: 5, onChange: function (v) { st.t = v; refresh(); } }, g2);
    var out = ui.readout([['d', 'Revit hiển thị'], ['ft', 'Giá trị lưu nội bộ'], ['A', 'Diện tích (m²)'], ['V', 'Thể tích (m³)']]);
    var big = document.createElement('div');
    big.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:280px;padding:16px;text-align:center;color:var(--text)';
    ui.stage.appendChild(big);
    function refresh() {
      var u = U[st.unit], val = st.mm / u[0], txt = show(val, st.dec, st.group) + ' ' + u[1];
      var A = st.a * st.b / 1e6, V = A * st.t / 1000;
      out('d', txt); out('ft', show(st.mm / 304.8, 4, false) + ' ft (không đổi khi đổi đơn vị)');
      out('A', show(A, 2, false)); out('V', show(V, 3, false));
      big.innerHTML = '<div style="font-size:14px;color:var(--muted)">Thuộc tính Length trên bảng Properties</div>' +
        '<div style="font-size:40px;font-weight:700;font-variant-numeric:tabular-nums">' + txt + '</div>' +
        '<div style="font-size:14px;color:var(--muted)">Manage ▸ Project Units (UN) ▸ Length: ' + u[1] + ', rounding ' + st.dec + '</div>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
