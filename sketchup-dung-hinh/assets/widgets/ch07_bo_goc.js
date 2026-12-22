/* ch07_bo_goc.js — Bo góc: cung tiếp tuyến bán kính r; vị trí nhấp đúp quyết định có bo được không. */
(function () {
  'use strict';
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch07_bo_goc', function (ui, el) {
    var st = { w: 600, h: 400, r: 80, u: 15, v: 15 };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;max-width:560px;margin:0 auto'; ui.stage.appendChild(box);
    function where() {
      if (st.u === 0 && st.v === 0) return 'vertex';
      if (st.u === 0 || st.v === 0) return 'edge';
      if (st.u < st.r && st.v < st.r && Math.hypot(st.r - st.u, st.r - st.v) > st.r) return 'ok';
      return 'deep';
    }
    function draw() {
      var k = Math.min(420 / st.w, 220 / st.h), W = st.w * k, H = st.h * k, x = (560 - W) / 2, y = 30, r = st.r * k, w = where();
      /* góc dưới phải là góc được nhấp */
      var br = x + W, bb = y + H, ok = w === 'ok';
      var d = 'M' + (x + r) + ' ' + y + 'H' + br + (ok ? 'V' + (bb - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (br - r) + ' ' + bb : 'V' + bb) + 'H' + x + 'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z';
      var s = '<path d="' + d + '" fill="#bcd0ee" stroke="#1b1f24" stroke-width="2"/>';
      s += '<path d="M' + br + ' ' + (bb - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (br - r) + ' ' + bb + '" fill="none" stroke="#8a2be2" stroke-width="2.5" stroke-dasharray="6 5"/>';
      s += '<circle cx="' + (br - st.u * k) + '" cy="' + (bb - st.v * k) + '" r="7" fill="' + (ok ? '#2f9e44' : '#d92d20') + '" stroke="#fff" stroke-width="2"/>';
      s += '<text x="' + x + '" y="' + (bb + 30) + '" font-size="15" fill="#1b1f24">chấm tròn: chỗ nhấp đúp ở góc dưới phải</text>';
      box.innerHTML = '<svg viewBox="0 0 560 290" width="100%" role="img" aria-label="Chữ nhật bo góc"><rect width="560" height="290" fill="#f4f5f2" rx="8"/>' + s + '</svg>';
      var n = 1 + (ok ? 1 : 0);
      out('res', { ok: 'bo được, cắt luôn góc thừa', vertex: 'dính đỉnh góc: không bo, Ctrl+Z', edge: 'dính cạnh: không bo đúng, Ctrl+Z', deep: 'ngoài vùng góc sẽ cắt: không bo' }[w]);
      out('arc', fm(Math.PI * st.r / 2, 1) + ' mm');
      out('area', fm((st.w * st.h - n * (1 - Math.PI / 4) * st.r * st.r) / 1e6, 4) + ' m² (' + n + ' góc bo)');
    }
    var G = ui.group('Chữ nhật và bán kính (mm)');
    [['w', 'Rộng', 300, 1200], ['h', 'Cao', 200, 800], ['r', 'Bán kính bo', 30, 180]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: 10, onChange: function (v) { st[q[0]] = v; draw(); } }, G);
    });
    ui.slider({ label: 'Điểm nhấp cách cạnh phải (mm)', min: 0, max: 180, step: 5, value: st.u, onInput: function (v) { st.u = v; draw(); } });
    ui.slider({ label: 'Điểm nhấp cách cạnh dưới (mm)', min: 0, max: 180, step: 5, value: st.v, onInput: function (v) { st.v = v; draw(); } });
    var out = ui.readout([['res', 'Nhấp đúp'], ['arc', 'Dài một cung bo'], ['area', 'Diện tích']]);
    draw(); el.__debug = function () { return st; };
  });
})();
