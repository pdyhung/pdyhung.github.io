/* ch01_phim_tat.js — Bàn phím: bấm phím để tra lệnh mặc định và phím của khóa; ước tính thời gian tiết kiệm nhờ phím tắt. */
(function () {
  'use strict';
  var DEF = { '': { Space: 'Select', L: 'Line', R: 'Rectangle', C: 'Circle', A: '2 Point Arc', P: 'Push/Pull', M: 'Move', Q: 'Rotate', S: 'Scale', F: 'Offset', T: 'Tape Measure', E: 'Eraser', B: 'Paint Bucket', G: 'Make Component', O: 'Orbit', H: 'Pan', Z: 'Zoom', K: 'Back Edges' },
    'Shift': { Z: 'Zoom Extents' }, 'Ctrl': { A: 'Chọn tất cả', T: 'Bỏ chọn tất cả', Z: 'Undo', Y: 'Redo', C: 'Copy', X: 'Cut', V: 'Paste', S: 'Save' }, 'Ctrl+Shift': { W: 'Zoom Window', E: 'Zoom Extents' }, 'Alt': {} };
  var CO = { '': { K: 'Hide', Z: 'Unhide All', D: 'Dimension', T: 'Text', W: 'Tape Measure (khi T là Text)', X: 'Zoom Window', O: 'Offset (bộ phím buổi 9)', F: 'Follow Me (bộ phím buổi 9)', F8: 'Model Info' },
    'Shift': { H: 'Hidden Geometry', V: 'Paste In Place', Q: 'Make Unique', A: 'Align (plugin)', X: 'Zoom Selection', '1': 'Chiếu song song / phối cảnh', T: 'Top', F: 'Front', B: 'Back', L: 'Left', R: 'Right', I: 'Iso' },
    'Ctrl': { R: 'Hide Rest of Model', G: 'Make Group', D: 'Bật/tắt khay', F: 'Phủ mặt (plugin)', M: 'Mirror (plugin)' },
    'Ctrl+Shift': { X: 'Dò điểm hở (plugin)' }, 'Alt': { I: 'Isolate (plugin)', S: 'Intersect With Selection', M: 'Intersect With Model', R: 'Reverse Faces', Z: 'Wireframe', X: 'X-ray', C: 'Monochrome', V: 'Shaded With Textures', B: 'Back Edges' } };
  var ROWS = [['F8', '1', '2', '3'], ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'], ['Z', 'X', 'C', 'V', 'B', 'N', 'M'], ['Space']];
  GeoWidget.register('ch01_phim_tat', function (ui, el) {
    var st = { mod: '', key: 'M', n: 120, sec: 2, days: 22 };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;padding:8px;box-sizing:border-box'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function f(x, d) { return String(+x.toFixed(d == null ? 2 : d)).replace('.', ','); }
    function draw() {
      var d = DEF[st.mod] || {}, c = CO[st.mod] || {};
      box.innerHTML = ROWS.map(function (row) {
        return '<div style="display:flex;gap:3px;margin-bottom:4px;justify-content:center">' + row.map(function (k) {
          var col = d[k] && c[k] ? '#8a63d2' : d[k] ? '#1c7ed6' : c[k] ? '#e8590c' : 'var(--border)', on = st.key === k;
          return '<button type="button" data-k="' + k + '" aria-pressed="' + on + '" style="flex:1 1 0;min-width:0;max-width:' + (k === 'Space' ? 260 : 52) + 'px;height:44px;padding:0;border-radius:6px;border:' + (on ? '3px solid var(--text)' : '1px solid var(--border)') + ';border-bottom:5px solid ' + col + ';background:var(--surface);color:var(--text);font:600 ' + (k.length > 2 ? 12 : 15) + 'px system-ui,sans-serif;cursor:pointer">' + k + '</button>';
        }).join('') + '</div>';
      }).join('') + '<div style="text-align:center;font-size:12px;color:var(--muted)"><span style="color:#1c7ed6">▂</span> mặc định &nbsp; <span style="color:#e8590c">▂</span> phím của khóa &nbsp; <span style="color:#8a63d2">▂</span> cả hai</div>';
      var name = (st.mod ? st.mod + ' + ' : '') + st.key;
      out('combo', name);
      out('def', d[st.key] || 'không có trong bảng mặc định');
      out('course', c[st.key] || 'khóa giữ nguyên hoặc không gán');
      var sec = st.n * st.sec * st.days;
      out('day', f(st.n * st.sec / 60) + ' phút');
      out('month', f(sec / 3600) + ' giờ (' + st.days + ' ngày)');
    }
    box.addEventListener('click', function (e) { var k = e.target.getAttribute('data-k'); if (k) { st.key = k; draw(); } });
    ui.select({ label: 'Giữ kèm phím', value: st.mod, options: [['', '(không)'], ['Shift', 'Shift'], ['Ctrl', 'Ctrl'], ['Ctrl+Shift', 'Ctrl + Shift'], ['Alt', 'Alt']], onChange: function (v) { st.mod = v; draw(); } });
    var g = ui.group('Ước tính tiết kiệm (số liệu ví dụ)');
    ui.number({ label: 'Số lần gọi lệnh mỗi ngày', value: st.n, min: 0, max: 5000, step: 10, onChange: function (v) { st.n = v; draw(); } }, g);
    ui.number({ label: 'Giây tiết kiệm mỗi lần', value: st.sec, min: 0, max: 10, step: 0.5, onChange: function (v) { st.sec = v; draw(); } }, g);
    ui.number({ label: 'Ngày làm mỗi tháng', value: st.days, min: 1, max: 31, step: 1, onChange: function (v) { st.days = Math.round(v); draw(); } }, g);
    var out = ui.readout([['combo', 'Tổ hợp'], ['def', 'Mặc định SketchUp'], ['course', 'Phím của khóa'], ['day', 'Tiết kiệm mỗi ngày'], ['month', 'Mỗi tháng']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
