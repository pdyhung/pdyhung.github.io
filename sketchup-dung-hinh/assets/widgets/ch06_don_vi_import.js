/* ch06_don_vi_import.js — Chọn sai Units khi import DWG thì mô hình to/nhỏ bao nhiêu lần. */
(function () {
  'use strict';
  GeoWidget.register('ch06_don_vi_import', function (ui, el) {
    var st = { len: 8000, unit: 'mm' };
    var U = { mm: ['Millimeters', 1], cm: ['Centimeters', 10], m: ['Meters', 1000], inch: ['Inches', 25.4] };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function f(x) { return (+x.toFixed(2)).toLocaleString('vi-VN'); }
    function draw() {
      var k = U[st.unit][1], real = st.len * k / 1000, ok = k === 1;
      /* thang logarit: người 1,75 m luôn là mốc */
      function w(m) { return 20 + 330 * Math.max(0, Math.log(m / 0.5) / Math.log(50000 / 0.5)); }
      var rows = [['Người', 1.75, '#5b7db1'], ['Đúng ý bản CAD', st.len / 1000, '#2f9e44'], ['Sau import', real, ok ? '#2f9e44' : '#e8590c']];
      var s = '<svg viewBox="0 0 420 200" width="100%" role="img" aria-label="So sánh kích thước sau import" style="display:block">';
      rows.forEach(function (r, i) {
        var y = 14 + i * 58;
        s += '<text x="8" y="' + (y + 10) + '" font-size="15" fill="var(--text)">' + r[0] + ': ' + f(r[1]) + ' m</text><rect x="8" y="' + (y + 18) + '" width="' + w(r[1]).toFixed(1) + '" height="20" rx="3" fill="' + r[2] + '"/>';
      });
      box.innerHTML = s + '<text x="412" y="196" font-size="12" fill="var(--muted)" text-anchor="end">thang chiều dài logarit</text></svg>';
      out('real', f(real) + ' m');
      out('ratio', ok ? 'đúng (×1)' : 'sai: phóng ×' + f(k));
      out('wall', f(220 * k) + ' mm');
    }
    ui.number({ label: 'Cạnh nhà trong CAD (đơn vị vẽ mm)', value: st.len, min: 1000, max: 40000, step: 500, onChange: function (v) { st.len = v; draw(); } });
    ui.select({ label: 'Options ▸ Units khi import', value: st.unit, options: Object.keys(U).map(function (k) { return [k, U[k][0]]; }), onChange: function (v) { st.unit = v; draw(); } });
    var out = ui.readout([['real', 'Cạnh nhà trong SketchUp'], ['ratio', 'Kết quả'], ['wall', 'Tường 220 thành']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
