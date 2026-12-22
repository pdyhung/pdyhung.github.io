/* ch07_ghep.js — Ghép công trình vào ảnh nền: Background/Overlay, Blend, tỉ lệ và hướng bóng. */
(function () {
  'use strict';
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch07_ghep', function (ui, el) {
    var st = { mode: 'bg', blend: 100, h: 3, px: 150, sun: -40 };
    var photoSun = 35, man = 1.7, manPx = 85, ground = 235;
    var box = document.createElement('div'); box.style.cssText = 'width:100%;max-width:560px;margin:0 auto'; ui.stage.appendChild(box);
    function draw() {
      var good = st.h * manPx / man, H = st.px, w = H * 1.25, x = 330;
      var photo = '<g opacity="' + st.blend / 100 + '"><rect width="560" height="300" fill="#bfdcf5"/><rect y="150" width="560" height="150" fill="#a8a59c"/>' +
        '<rect x="0" y="40" width="120" height="150" fill="#8d96a3"/><rect x="130" y="90" width="80" height="100" fill="#b7a58f"/><rect x="480" y="60" width="80" height="130" fill="#9aa3ad"/>' +
        '<path d="M70 ' + ground + 'l' + (photoSun * 1.6) + ' 14h12l' + (-photoSun * 1.6) + ' -14z" fill="#000" opacity=".35"/>' +
        '<g fill="#3b4a63"><rect x="66" y="' + (ground - manPx + 18) + '" width="18" height="' + (manPx - 18) + '"/><circle cx="75" cy="' + (ground - manPx + 9) + '" r="9"/></g></g>';
      var model = '<g stroke="#1b1f24" stroke-width="1.5"><path d="M' + x + ' ' + ground + 'l' + (st.sun * 1.6) + ' 16h' + w + 'l' + (-st.sun * 1.6) + ' -16z" fill="#000" opacity=".35" stroke="none"/>' +
        '<rect x="' + x + '" y="' + (ground - H) + '" width="' + w + '" height="' + H + '" fill="#f1efe9"/>' +
        '<path d="M' + (x - 10) + ' ' + (ground - H) + 'h' + (w + 20) + 'v-10h-' + (w + 20) + 'z" fill="#d9895b"/>' +
        '<rect x="' + (x + w * 0.12) + '" y="' + (ground - H * 0.62) + '" width="' + w * 0.24 + '" height="' + H * 0.62 + '" fill="#8ecae6"/>' +
        '<rect x="' + (x + w * 0.52) + '" y="' + (ground - H * 0.66) + '" width="' + w * 0.34 + '" height="' + H * 0.3 + '" fill="#8ecae6"/></g>';
      box.innerHTML = '<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="Công trình ghép vào ảnh đường phố"><rect width="560" height="300" fill="#fff" rx="8"/>' +
        (st.mode === 'bg' ? photo + model : model + photo) + '<text x="75" y="286" text-anchor="middle" font-size="14" fill="#1b1f24">người cao 1,7 m</text></svg>';
      var err = (H - good) / good * 100, dsun = Math.abs(st.sun - photoSun);
      out('good', fm(good, 0) + ' điểm ảnh');
      out('scale', Math.abs(err) <= 5 ? 'khớp (lệch ' + fm(Math.abs(err), 0) + '%)' : (err > 0 ? 'to quá ' : 'nhỏ quá ') + fm(Math.abs(err), 0) + '%');
      out('shadow', dsun <= 8 ? 'cùng hướng với bóng trong ảnh' : 'sai hướng nắng, ảnh ghép bị lộ');
      out('layer', st.mode === 'bg' ? 'ảnh nằm sau mô hình' : st.blend >= 100 ? 'lỗi: ảnh che kín mô hình' : 'ảnh đè lên, mô hình bị mờ');
    }
    ui.select({ label: 'Kiểu watermark', value: st.mode, options: [['bg', 'Background (sau mô hình)'], ['ov', 'Overlay (đè lên)']], onChange: function (v) { st.mode = v; draw(); } });
    ui.slider({ label: 'Blend (độ đậm ảnh, %)', min: 10, max: 100, step: 5, value: st.blend, onInput: function (v) { st.blend = v; draw(); } });
    ui.slider({ label: 'Cỡ công trình trên ảnh (điểm ảnh, sau khi zoom)', min: 60, max: 210, step: 2, value: st.px, onInput: function (v) { st.px = v; draw(); } });
    ui.slider({ label: 'Hướng nắng của mô hình (Shadows)', min: -50, max: 50, step: 5, value: st.sun, onInput: function (v) { st.sun = v; draw(); } });
    ui.number({ label: 'Chiều cao thật của công trình (m)', value: st.h, min: 2, max: 4.5, step: 0.1, onChange: function (v) { st.h = v; draw(); } });
    var out = ui.readout([['good', 'Chiều cao đúng tỉ lệ'], ['scale', 'Tỉ lệ'], ['shadow', 'Bóng đổ'], ['layer', 'Lớp ảnh']]);
    draw(); el.__debug = function () { return st; };
  });
})();
