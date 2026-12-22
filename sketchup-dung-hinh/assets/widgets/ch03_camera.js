/* ch03_camera.js — Người 2D Always face camera: nhìn từ trên, gốc trục ở giữa hay mép ảnh (SVG). */
(function () {
  'use strict';
  GeoWidget.register('ch03_camera', function (ui, el) {
    var st = { cam: 40, off: 0, face: true, stand: true };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function draw() {
      var cx = 300, cy = 190, W = 140;
      var a = st.cam * Math.PI / 180, dir = [Math.sin(a), Math.cos(a)];
      var eye = [cx + dir[0] * 160, cy + dir[1] * 160];
      var yaw = st.face ? -a : 0;
      var ux = Math.cos(yaw), uy = Math.sin(yaw);
      var from = -W / 2 + st.off / 100 * W / 2, to = W / 2 + st.off / 100 * W / 2;
      var p0 = [cx + (from - st.off / 100 * W / 2) * ux, cy + (from - st.off / 100 * W / 2) * uy], p1 = [cx + (to - st.off / 100 * W / 2) * ux, cy + (to - st.off / 100 * W / 2) * uy];
      /* gốc trục luôn ở (cx, cy); ảnh lệch so với gốc theo off */
      var shift = st.off / 100 * W / 2;
      p0 = [cx + (-W / 2 + shift) * ux, cy + (-W / 2 + shift) * uy]; p1 = [cx + (W / 2 + shift) * ux, cy + (W / 2 + shift) * uy];
      var mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      var nx = Math.sin(st.face ? a : 0), ny = Math.cos(st.face ? a : 0);
      var seen = Math.abs(dir[0] * nx + dir[1] * ny);
      var s = '<svg viewBox="0 0 600 390" width="100%" role="img" aria-label="Nhìn từ trên: máy ảnh, ảnh người 2D và gốc trục" style="display:block">';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="160" fill="none" stroke="var(--border)" stroke-dasharray="5 6"/>';
      if (st.off) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.abs(shift) + '" fill="none" stroke="#f08c00" stroke-dasharray="3 4"/>';
      s += '<line x1="' + eye[0] + '" y1="' + eye[1] + '" x2="' + cx + '" y2="' + cy + '" stroke="var(--muted)" stroke-dasharray="6 5"/>';
      s += '<line x1="' + p0[0] + '" y1="' + p0[1] + '" x2="' + p1[0] + '" y2="' + p1[1] + '" stroke="#1f5fe0" stroke-width="9" stroke-linecap="round"/>';
      s += '<circle cx="' + mid[0] + '" cy="' + mid[1] + '" r="14" fill="#e0b08c" stroke="var(--text)"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#d92d20"/><text x="' + (cx - 100) + '" y="' + (cy + 40) + '" font-size="18" fill="var(--text)">gốc trục</text>';
      s += '<g transform="translate(' + eye[0] + ' ' + eye[1] + ')"><rect x="-18" y="-13" width="36" height="26" rx="4" fill="var(--text)"/><circle r="7" fill="var(--surface)"/></g>';
      s += '<text x="' + eye[0] + '" y="' + (eye[1] + (dir[1] > 0 ? 32 : -22)) + '" font-size="18" text-anchor="middle" fill="var(--text)">máy ảnh</text></svg>';
      box.innerHTML = s;
      out('view', Math.round(seen * 100) + ' % bề rộng ảnh' + (seen < 0.25 ? ' — chỉ còn là vạch mỏng' : ''));
      out('mid', st.off ? Math.round(Math.abs(shift) * 100 / W) + ' % bề rộng ảnh (vẽ vòng tròn quanh gốc khi xoay)' : 'người đứng yên tại gốc');
      out('mode', st.face ? 'Ảnh tự xoay mặt về máy ảnh' : 'Ảnh đứng yên, máy ảnh xoay quanh');
    }
    ui.slider({ label: 'Góc máy ảnh quanh vật (°)', min: -180, max: 180, step: 5, value: st.cam, onInput: function (v) { st.cam = v; draw(); } });
    ui.checkbox('Always face camera', st.face, function (v) { st.face = v; draw(); });
    ui.number({ label: 'Gốc trục lệch khỏi giữa chân (% nửa bề rộng)', value: 0, min: -100, max: 100, step: 10, onChange: function (v) { st.off = v; draw(); } });
    var out = ui.readout([['mode', 'Chế độ'], ['view', 'Thấy được'], ['mid', 'Tâm người cách gốc trục']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
