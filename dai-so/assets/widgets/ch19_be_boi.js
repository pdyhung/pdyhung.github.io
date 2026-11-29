(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch19_be_boi', function (ui, el) {
    var st = { L: 25, W: 10, D: 1.5, Q: 5000, t: 20 };
    function mk(label, key, min, max, step, dec) { return ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; refresh(); } }); }
    var sL = mk('Chiều dài (m)', 'L', 2, 50, 1, 0), sW = mk('Chiều rộng (m)', 'W', 2, 25, 1, 0), sD = mk('Độ sâu (m)', 'D', 0.5, 4, 0.1, 1);
    var sQ = mk('Lưu lượng bơm (lít/phút)', 'Q', 100, 10000, 100, 0), sT = mk('Thời gian bơm (giờ)', 't', 0, 100, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { L: 25, W: 10, D: 1.5, Q: 5000, t: 20 }; sL.set(25); sW.set(10); sD.set(1.5); sQ.set(5000); sT.set(20); refresh(); }, 'btn secondary');
    var out = ui.readout([['V', 'Thể tích V = dài × rộng × sâu'], ['VL', 'Đổi sang lít'], ['T', 'Thời gian đầy bể'], ['lv', 'Mực nước sau thời gian bơm'], ['u', 'Kiểm tra đơn vị']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;text-align:center';
    ui.stage.appendChild(box);
    function refresh() {
      var V = st.L * st.W * st.D, VL = V * 1000, tm = VL / st.Q, hr = tm / 60;
      var pumped = st.Q * 60 * st.t / 1000, lvl = Math.min(st.D, pumped / (st.L * st.W));
      out('V', f(V) + ' m³');
      out('VL', f(VL) + ' lít (1 m³ = 1000 lít)');
      out('T', f(tm) + ' phút = ' + f(hr) + ' giờ (' + Math.floor(hr) + ' giờ ' + Math.round((hr - Math.floor(hr)) * 60) + ' phút)');
      out('lv', f(lvl * 100) + ' cm' + (pumped >= V ? ' (bể đã đầy)' : ''));
      out('u', 'lít ÷ (lít/phút) = phút');
      var sc = 240 / 50, w = 30 + st.L * sc * 0.9, h = 20 + st.D * 30, wh = h * (lvl / st.D);
      box.innerHTML = '<svg viewBox="0 0 300 150" style="max-width:100%;height:auto" role="img" aria-label="Mặt cắt bể bơi">' +
        '<rect x="' + (150 - w / 2) + '" y="' + (130 - h) + '" width="' + w + '" height="' + h + '" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="' + (150 - w / 2 + 1) + '" y="' + (130 - wh) + '" width="' + (w - 2) + '" height="' + wh + '" fill="#4f8fe0" opacity="0.55"/>' +
        '<text x="150" y="146" text-anchor="middle" font-size="11" fill="currentColor">dài ' + f(st.L) + ' m, sâu ' + f(st.D) + ' m, rộng ' + f(st.W) + ' m</text></svg>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
