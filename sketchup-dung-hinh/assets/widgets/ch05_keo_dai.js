/* ch05_keo_dai.js — Kéo dài khung phào bằng quét chọn + Move: cạnh đã làm mượt (ẩn) bị bỏ lại nếu không bật Hidden Geometry. */
(function () {
  'use strict';
  function mk(ui){ var b=document.createElement('div'); b.style.cssText='width:100%'; ui.stage.appendChild(b); ui.stage.style.minHeight='0'; return b; }
  function f(x,d){ return String(+(+x).toFixed(d==null?0:d)).replace('.',','); }
  function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||23)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||'var(--text)')+'">'+s+'</text>'; }
  function P(a){ return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '); }
  GeoWidget.register('ch05_keo_dai', function (ui, el) {
    var st = { dx: 900, soft: true, hidden: false };
    var box = mk(ui);
    function draw() {
      var bad = st.soft && !st.hidden && st.dx !== 0, sc = 0.16, x0 = 40, L = 2000, y = [60, 105, 150, 195, 240, 285];
      var off = [0, 18, 40, 66, 96, 130], softIdx = [2, 3]; /* 6 đường chạy dọc; 2,3 thuộc mặt cong */
      var s = '<svg viewBox="0 0 640 360" width="100%" role="img" aria-label="Đầu một đoạn phào sau khi kéo dài" style="display:block">';
      var end = off.map(function (o, i) { var keep = bad && softIdx.indexOf(i) >= 0; return [x0 + (L + (keep ? 0 : st.dx)) * sc - o * 0.9, y[i]]; });
      for (var i = 0; i < 5; i++) s += '<polygon points="' + P([[x0 + 60, y[i]], end[i], end[i + 1], [x0 + 60, y[i + 1]]]) + '" fill="' + (i % 2 ? '#b9cbe0' : '#d3deeb') + '" stroke="none"/>';
      for (i = 0; i < 6; i++) {
        var soft = st.soft && softIdx.indexOf(i) >= 0;
        if (!soft || st.hidden) s += '<line x1="' + (x0 + 60) + '" y1="' + y[i] + '" x2="' + end[i][0] + '" y2="' + y[i] + '" stroke="' + (soft ? '#1f5fe0' : '#1b1f24') + '" stroke-width="2"' + (soft ? ' stroke-dasharray="4 5"' : '') + '/>';
      }
      s += '<polyline points="' + P(end) + '" fill="none" stroke="#1f5fe0" stroke-width="3"/>';
      var sx = x0 + (L + st.dx) * sc - 170;
      s += '<rect x="' + sx + '" y="40" width="200" height="265" fill="#2f9e44" fill-opacity="0.08" stroke="#2f9e44" stroke-dasharray="7 5"/>' + T(sx + 100, 30, 'vùng quét chọn', { c: '#2f9e44' });
      s += T(320, 340, bad ? 'Méo: hai đường của mặt cong bị bỏ lại' : (st.dx === 0 ? 'Chưa kéo' : 'Đầu phào giữ nguyên hình dạng'), { s: 24, c: bad ? '#e03131' : '#2f9e44' });
      box.innerHTML = s + '</svg>';
      out('len', (2000 + st.dx) + ' mm'); out('sel', bad ? 'thiếu cạnh đã ẩn' : 'đủ cạnh'); out('res', bad ? 'méo' : 'đúng');
    }
    ui.slider({ label: 'Kéo thêm (mm)', min: 0, max: 1500, step: 50, value: st.dx, onInput: function (v) { st.dx = v; draw(); } });
    ui.checkbox('Đã làm mượt (Soften Edges)', st.soft, function (v) { st.soft = v; draw(); });
    ui.checkbox('Bật Hidden Geometry trước khi quét', st.hidden, function (v) { st.hidden = v; draw(); });
    var out = ui.readout([['len', 'Chiều dài mới'], ['sel', 'Vùng quét lấy'], ['res', 'Hình dạng']]);
    draw(); el.__debug = function () { return st; };
  });
})();
