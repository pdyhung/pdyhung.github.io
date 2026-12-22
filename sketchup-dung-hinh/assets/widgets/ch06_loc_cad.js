/* ch06_loc_cad.js — Lọc mặt bằng trong CAD: LAYISO (Lock and fade / Off), xóa phần thừa, bít lỗ cửa. */
(function () {
  'use strict';
  GeoWidget.register('ch06_loc_cad', function (ui, el) {
    var st = { iso: 'none', clean: false, patch: false, door: 900, t: 220 };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var W = 8000, H = 5000, k = 0.045, X0 = 30, Y0 = 30;
    function X(x) { return +(X0 + x * k).toFixed(1); }
    function Y(y) { return +(Y0 + (H - y) * k).toFixed(1); }
    function ln(x1, y1, x2, y2, c, w, op, dash) { return '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="' + c + '" stroke-width="' + (w || 2) + '" opacity="' + (op == null ? 1 : op) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
    function draw() {
      var t = st.t, d = st.door, walls = '', other = '', extra = '', dots = '';
      var holes = [[1500, 1500 + d], [5200, 5200 + d]];
      /* tường ngoài: hai nét, lỗ cửa ở cạnh dưới */
      var C = '#e3c21b';
      walls += ln(0, H, W, H, C) + ln(0, 0, 0, H, C) + ln(W, 0, W, H, C) + ln(t, t, t, H - t, C) + ln(W - t, t, W - t, H - t, C) + ln(t, H - t, W - t, H - t, C);
      var a = 0, ai = t;
      holes.forEach(function (h) {
        walls += ln(a, 0, h[0], 0, C) + ln(ai, t, h[0], t, C) + ln(h[0], 0, h[0], t, C) + ln(h[1], 0, h[1], t, C);
        a = h[1]; ai = h[1];
        if (st.patch) extra += ln(h[0], 0, h[1], 0, '#ff6b6b', 3) + ln(h[0], t, h[1], t, '#ff6b6b', 3);
        else dots += [[h[0], 0], [h[1], 0], [h[0], t], [h[1], t]].map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4" fill="none" stroke="#4dabf7" stroke-width="1.6"/>'; }).join('');
      });
      walls += ln(a, 0, W, 0, C) + ln(ai, t, W - t, t, C);
      /* nét thấy: bậc chênh cốt */
      var seen = '';
      for (var i = 0; i < 4; i++) seen += ln(W - t - 1800, 2600 + i * 300, W - t, 2600 + i * 300, '#ced4da', 1.6);
      /* đồ nội thất, kích thước, chữ, trục */
      var furn = '<rect x="' + X(600) + '" y="' + Y(4400) + '" width="' + 2000 * k + '" height="' + 900 * k + '" fill="none" stroke="#4c6ef5" stroke-width="1.6"/><circle cx="' + X(3900) + '" cy="' + Y(2200) + '" r="' + 650 * k + '" fill="none" stroke="#4c6ef5" stroke-width="1.6"/>';
      var dim = ln(0, -450, W, -450, '#51cf66', 1.2) + ln(0, -600, 0, -300, '#51cf66', 1.2) + ln(W, -600, W, -300, '#51cf66', 1.2) +
        '<text x="' + X(4000) + '" y="' + (Y(-450) - 4) + '" fill="#51cf66" font-size="13" text-anchor="middle">8000</text>';
      var txt = '<text x="' + X(2500) + '" y="' + Y(1200) + '" fill="#f783ac" font-size="14" text-anchor="middle">PHÒNG KHÁCH</text>';
      var axis = ln(2900, -350, 2900, H + 300, '#e8590c', 0.8, 1, '8 4') + ln(-350, 2000, W + 350, 2000, '#e8590c', 0.8, 1, '8 4');
      var rest = furn + dim + txt + axis, restOp = 1, restShow = true;
      if (st.iso === 'fade') restOp = 0.3; else if (st.iso === 'off') restShow = false;
      if (st.clean) { if (st.iso === 'off') restShow = false; else if (st.iso === 'none') restShow = false; }
      var lock = st.iso === 'fade' ? '<text x="' + X(1600) + '" y="' + Y(4000) + '" font-size="18">🔒</text><text x="210" y="22" font-size="13" fill="#ffa94d" text-anchor="middle">Lớp khác chỉ mờ và bị khóa, chưa biến mất</text>' : '';
      var s = '<svg viewBox="0 0 420 310" width="100%" role="img" aria-label="Mặt bằng CAD đang được lọc" style="display:block;background:#1f2730;border-radius:8px">' +
        (restShow ? '<g opacity="' + restOp + '">' + rest + '</g>' : '') + walls + seen + extra + dots + lock + '</svg>';
      box.innerHTML = s;
      var open = st.patch ? 0 : holes.length * 4;
      var left = [];
      if (restShow) left.push(st.iso === 'fade' ? 'đồ, dim, chữ, trục (mờ, khóa)' : 'đồ, dim, chữ, trục');
      out('left', 'tường, nét thấy' + (left.length ? ', ' + left.join(', ') : ''));
      out('open', String(open));
      out('len', st.patch ? (holes.length * 2 * d).toLocaleString('vi-VN') + ' mm (' + holes.length * 2 + ' đoạn)' : '0 mm');
      out('ok', restShow ? 'Chưa: còn phần thừa sẽ theo vào SketchUp' : open ? 'Chưa: tường hở ở lỗ cửa' : 'Được: chép sang file mới rồi lưu DWG');
    }
    ui.select({ label: 'Cô lập lớp (LAYISO)', value: st.iso, options: [['none', 'Chưa gõ LAYISO'], ['fade', 'LAYISO mặc định (Lock and fade)'], ['off', 'LAYISO ▸ Settings ▸ Off']], onChange: function (v) { st.iso = v; draw(); } });
    ui.checkbox('Xóa tay phần thừa', st.clean, function (v) { st.clean = v; draw(); });
    ui.checkbox('Bít lỗ cửa bằng LINE', st.patch, function (v) { st.patch = v; draw(); });
    var g = ui.group('Kích thước (mm, ví dụ)');
    ui.number({ label: 'Rộng mỗi lỗ cửa', value: st.door, min: 600, max: 2000, step: 100, onChange: function (v) { st.door = v; draw(); } }, g);
    ui.number({ label: 'Dày tường', value: st.t, min: 110, max: 450, step: 10, onChange: function (v) { st.t = v; draw(); } }, g);
    var out = ui.readout([['left', 'Còn trên bản vẽ'], ['open', 'Đầu nét hở ở lỗ cửa'], ['len', 'Nét bít đã vẽ'], ['ok', 'Sẵn sàng import?']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
