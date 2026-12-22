/* ch01_giao_dien.js — Sơ đồ giao diện SketchUp bấm được; khay ghim/tự ẩn/tắt; phần diện tích dành cho vùng vẽ. */
(function () {
  'use strict';
  var INFO = {
    menu: ['Menu Bar (thanh menu)', 'File, Edit, View, Camera, Draw, Tools, Window… Mọi lệnh đều tìm được ở đây, kể cả lệnh chưa có phím tắt.'],
    tool: ['Toolbars (thanh công cụ)', 'Biểu tượng lệnh. Bấm chuột phải lên vùng thanh công cụ để bật, tắt từng thanh. Chỉ giữ vài thanh cần dùng.'],
    draw: ['Drawing area (vùng vẽ)', 'Không gian 3D. Giữ nút lăn để Orbit, Shift + nút lăn để Pan, cuộn để zoom.'],
    axes: ['Drawing axes và Origin (hệ trục, gốc tọa độ)', 'Trục đỏ, xanh lá, xanh dương cắt nhau tại gốc tọa độ. Đường chân trời giúp định hướng.'],
    status: ['Status bar (thanh trạng thái)', 'Gợi ý bước tiếp theo của lệnh đang dùng. Đọc dòng này khi không biết phải bấm gì.'],
    vcb: ['Measurements, còn gọi VCB (ô nhập số)', 'Góc dưới phải. Cứ gõ số rồi Enter, không cần bấm vào ô.'],
    tray: ['Default Tray (khay bên phải)', 'Gom các bảng: Entity Info, Materials, Components, Styles, Layers, Shadows, Scenes, Instructor.'],
    entity: ['Entity Info', 'Thông tin đối tượng đang chọn: số mặt, diện tích, thể tích, số bản component.'],
    shadows: ['Shadows', 'Bật bóng đổ, chỉnh giờ và ngày.'],
    instr: ['Instructor', 'Hướng dẫn nhanh cho lệnh đang dùng.']
  };
  GeoWidget.register('ch01_giao_dien', function (ui, el) {
    var st = { sw: 1920, tw: 290, mode: 'pin', key: 'draw' };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box);
    ui.stage.style.minHeight = '0';
    function txt(x, y, s, size, anchor, col) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" text-anchor="' + (anchor || 'start') + '" fill="' + (col || 'var(--text)') + '" style="pointer-events:none">' + s + '</text>'; }
    function area(key, x, y, w, h, fill) {
      var on = st.key === key;
      return '<rect data-k="' + key + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (fill || 'var(--surface)') + '" stroke="' + (on ? '#e8590c' : 'var(--border)') + '" stroke-width="' + (on ? 3 : 1) + '" style="cursor:pointer"/>';
    }
    function draw() {
      var trayW = 150, showTray = st.mode === 'pin' || st.mode === 'auto';
      var right = st.mode === 'pin' ? 480 - trayW : (st.mode === 'auto' ? 480 - 22 : 480);
      var s = '<svg viewBox="0 0 480 420" width="100%" role="img" aria-label="Sơ đồ giao diện SketchUp" style="display:block">';
      s += area('menu', 0, 0, 480, 26) + txt(8, 18, 'File  Edit  View  Camera  Draw  Tools  Window  Help', 17);
      s += area('tool', 0, 28, 480, 30);
      for (var i = 0; i < 12; i++) s += '<rect x="' + (8 + i * 26) + '" y="34" width="18" height="18" rx="3" fill="var(--border)" style="pointer-events:none"/>';
      s += area('draw', 0, 60, right - 2, 328);
      var ox = Math.max(72, Math.min(130, right / 3)), oy = 300;
      s += '<g style="pointer-events:none"><line x1="0" y1="200" x2="' + (right - 2) + '" y2="200" stroke="var(--muted)" stroke-dasharray="4 4" opacity=".6"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 170) + '" y2="' + (oy + 56) + '" stroke="#d92d20" stroke-width="2"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 140) + '" y2="' + (oy - 80) + '" stroke="#2f9e44" stroke-width="2"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="90" stroke="#1f5fe0" stroke-width="2"/></g>';
      s += txt(right - 14, 194, 'đường chân trời', 16, 'end', 'var(--muted)');
      s += '<circle data-k="axes" cx="' + ox + '" cy="' + oy + '" r="12" fill="#ffd43b" fill-opacity=".45" stroke="' + (st.key === 'axes' ? '#e8590c' : '#f08c00') + '" stroke-width="' + (st.key === 'axes' ? 3 : 1) + '" style="cursor:pointer"/>' + txt(ox - 16, oy + 4, 'Origin', 16, 'end');
      s += area('status', 0, 390, 290, 28) + txt(8, 409, 'Select objects. Shift to…', 16, 'start', 'var(--muted)');
      s += area('vcb', 294, 390, 186, 28) + txt(302, 409, 'Measurements [     ]', 16);
      if (st.mode === 'pin') {
        var x = 480 - trayW;
        s += area('tray', x, 60, trayW, 328) + txt(x + 8, 78, 'Default Tray 📌', 16);
        [['entity', '▸ Entity Info'], [null, '▸ Materials'], [null, '▸ Components'], [null, '▸ Styles'], [null, '▸ Layers'], ['shadows', '▸ Shadows'], [null, '▸ Scenes'], ['instr', '▸ Instructor']].forEach(function (p, i) {
          var y = 88 + i * 30;
          s += area(p[0] || 'tray', x + 6, y, trayW - 12, 26) + txt(x + 12, y + 19, p[1], 16);
        });
      } else if (st.mode === 'auto') {
        s += area('tray', 458, 60, 22, 328) + '<text transform="translate(464 110) rotate(90)" font-size="16" fill="var(--text)" style="pointer-events:none">Default Tray (tự ẩn)</text>';
      }
      box.innerHTML = s + '</svg>';
      var trayPx = st.mode === 'pin' ? st.tw : (st.mode === 'auto' ? 20 : 0);
      var pct = (st.sw - trayPx) / st.sw * 100;
      var info = INFO[st.key];
      out('name', info[0]); out('use', info[1]);
      out('pct', GeoWidgetFmt(pct) + ' % (' + (st.sw - trayPx) + ' / ' + st.sw + ' px)');
    }
    function GeoWidgetFmt(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
    box.addEventListener('click', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) { st.key = k; sel.value = k; draw(); } });
    var sel = ui.select({ label: 'Vùng giao diện (hoặc bấm vào hình)', value: st.key, options: Object.keys(INFO).map(function (k) { return [k, INFO[k][0]]; }), onChange: function (v) { st.key = v; draw(); } });
    ui.select({ label: 'Khay Default Tray', value: st.mode, options: [['pin', 'Ghim (luôn hiện)'], ['auto', 'Bỏ ghim (tự ẩn)'], ['off', 'Tắt hẳn']], onChange: function (v) { st.mode = v; draw(); } });
    ui.number({ label: 'Bề rộng màn hình (px)', value: st.sw, min: 1000, max: 3840, step: 10, onChange: function (v) { st.sw = Math.round(v); draw(); } });
    ui.number({ label: 'Bề rộng khay (px)', value: st.tw, min: 200, max: 500, step: 10, onChange: function (v) { st.tw = Math.round(v); draw(); } });
    var out = ui.readout([['name', 'Đang xem'], ['use', 'Công dụng'], ['pct', 'Bề ngang còn cho vùng vẽ']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
