/* ch05_family_types.js — Bài 1: hộp thoại Family Types. Tham số b, h (Type), L (Instance), công thức; nhân đôi Type. Widget HTML thuần. */
(function () {
  'use strict';
  var f = function (x, d) { x = +(+x).toFixed(d == null ? 2 : d); return String(x).replace('.', ','); };
  GeoWidget.register('ch05_family_types', function (ui, el) {
    var st = { types: [{ b: 220, h: 220 }, { b: 220, h: 300 }], cur: 0, L: 3.6, lock: false, ratio: 1.5 };
    st.types.forEach(function (t) { t.name = t.b + 'x' + t.h; });
    var g = ui.group('Tham số Type (Family Types)');
    var sel = RVT.selectIn(ui, { label: 'Type hiện hành', value: '0', options: [['0', '220x220'], ['1', '220x300']], onChange: function (v) { st.cur = +v; sync(); draw(); } }, g);
    var nb = ui.number({ label: 'b (mm)', value: 220, min: 100, max: 1000, step: 10, onChange: function (v) { cur().b = v; if (st.lock) cur().h = Math.round(v * st.ratio / 10) * 10; rename(); sync(); draw(); } }, g);
    var nh = ui.number({ label: 'h (mm)', value: 220, min: 100, max: 1500, step: 10, onChange: function (v) { if (!st.lock) { cur().h = v; rename(); draw(); } else { sync(); } } }, g);
    ui.checkbox('Dùng công thức h = 1,5 · b (ô h bị khóa)', false, function (v) { st.lock = v; if (v) { cur().h = Math.round(cur().b * st.ratio / 10) * 10; rename(); } sync(); draw(); }, g);
    var g2 = ui.group('Tham số Instance');
    ui.number({ label: 'L — chiều dài cấu kiện (m)', value: st.L, min: 0.5, max: 12, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g2);
    var row = ui.row(); ui.button(row, 'Duplicate Type (thêm kiểu mới)', function () {
      var c = cur(); st.types.push({ b: c.b, h: c.h, name: c.b + 'x' + c.h }); st.cur = st.types.length - 1; refreshSel(); sync(); draw();
    }, 'btn secondary');
    var out = ui.readout([['n', 'Số Type của family'], ['A', 'Diện tích tiết diện A = b·h'], ['P', 'Chu vi 2(b + h)'], ['V', 'Thể tích 1 Instance V = A·L'], ['fm', 'Công thức đang dùng']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow:auto'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function cur() { return st.types[st.cur]; }
    function rename() { cur().name = cur().b + 'x' + cur().h; }
    function refreshSel() { while (sel.firstChild) sel.removeChild(sel.firstChild); st.types.forEach(function (t, i) { var o = document.createElement('option'); o.value = i; o.textContent = t.name; sel.appendChild(o); }); sel.value = String(st.cur); }
    function sync() { nb.value = cur().b; nh.value = cur().h; nh.disabled = st.lock; }
    function draw() {
      refreshSel();
      var c = cur(), A = c.b * c.h;
      out('n', st.types.length); out('A', f(A / 1e6, 4) + ' m² (' + A + ' mm²)'); out('P', f(2 * (c.b + c.h), 0) + ' mm');
      out('V', f(A / 1e6 * st.L, 3) + ' m³'); out('fm', st.lock ? 'h = 1.5 * b' : 'không có (h nhập tay)');
      var k = 120 / Math.max(c.b, c.h, 1), w = c.b * k, h = c.h * k;
      var rows = st.types.map(function (t, i) {
        return '<tr' + (i === st.cur ? ' style="font-weight:700;background:rgba(31,111,235,.12)"' : '') + '><td>' + t.name + '</td><td>' + t.b + '</td><td>' + t.h + '</td><td>' + f(t.b * t.h / 1e6, 4) + '</td></tr>';
      }).join('');
      box.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center">' +
        '<svg width="170" height="170" role="img" aria-label="Tiết diện chữ nhật b nhân h"><rect x="' + (85 - w / 2) + '" y="' + (85 - h / 2) + '" width="' + w + '" height="' + h + '" fill="none" stroke="var(--text)" stroke-width="2"/>' +
        '<text x="85" y="' + (85 + h / 2 + 14) + '" text-anchor="middle" font-size="12" fill="var(--text)">b = ' + c.b + '</text>' +
        '<text x="' + (85 - w / 2 - 4) + '" y="85" text-anchor="end" font-size="12" fill="var(--text)">h = ' + c.h + '</text></svg>' +
        '<table style="border-collapse:collapse;font-size:13px"><thead><tr><th>Type name</th><th>b (mm)</th><th>h (mm)</th><th>A (m²)</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
