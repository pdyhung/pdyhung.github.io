/* ch01_goc_nhin.js — Phối cảnh (FOV, khoảng cách) và chiếu song song trên một ngôi nhà; góc nhìn chuẩn. Chiếu tính trực tiếp, vẽ SVG. */
(function () {
  'use strict';
  var L = 6, Wd = 4, H = 3, R = 1.6; // nhà dài 6 (đỏ), sâu 4 (xanh lá), tường cao 3, mái cao thêm 1,6 (m)
  function V(x, y, z) { return [x - L / 2, y - Wd / 2, z - (H + R) / 2]; }
  function faces() {
    var a = V(0, 0, 0), b = V(L, 0, 0), c = V(L, Wd, 0), d = V(0, Wd, 0), e = V(0, 0, H), f = V(L, 0, H), g = V(L, Wd, H), h = V(0, Wd, H), r0 = V(0, Wd / 2, H + R), r1 = V(L, Wd / 2, H + R);
    var F = [
      { p: [a, b, f, e], c: '#f4f1ea' }, { p: [b, c, g, r1, f], c: '#dcd8cc' }, { p: [c, d, h, g], c: '#cfcabc' }, { p: [d, a, e, r0, h], c: '#e6e2d6' },
      { p: [e, f, r1, r0], c: '#8a6a5a' }, { p: [g, h, r0, r1], c: '#76594b' }, { p: [a, d, c, b], c: '#999' }
    ];
    F[0].d = [{ p: [V(0.6, 0, 0.9), V(1.8, 0, 0.9), V(1.8, 0, 2.2), V(0.6, 0, 2.2)], c: '#8ecae6' }, { p: [V(2.5, 0, 0), V(3.5, 0, 0), V(3.5, 0, 2.2), V(2.5, 0, 2.2)], c: '#b0793f' }, { p: [V(4.2, 0, 0.9), V(5.4, 0, 0.9), V(5.4, 0, 2.2), V(4.2, 0, 2.2)], c: '#8ecae6' }];
    F[1].d = [{ p: [V(L, 1.3, 0.9), V(L, 2.7, 0.9), V(L, 2.7, 2.2), V(L, 1.3, 2.2)], c: '#8ecae6' }];
    return F;
  }
  var VIEWS = { iso: [-45, 35.264], front: [0, 0], back: [180, 0], left: [-90, 0], right: [90, 0], top: [0, 90], p34: [-35, 18] };
  GeoWidget.register('ch01_goc_nhin', function (ui, el) {
    var st = { mode: 'per', fov: 35, dist: 16, az: -35, el: 18 };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;touch-action:none;cursor:grab'; ui.stage.appendChild(box);
    ui.stage.style.minHeight = '0';
    var f = function (x, d) { return String(+x.toFixed(d == null ? 2 : d)).replace('.', ','); };
    var W = 640, HH = 440;
    function cam(p) {
      var a = st.az * Math.PI / 180, b = st.el * Math.PI / 180;
      var x = p[0] * Math.cos(a) + p[1] * Math.sin(a), y = -p[0] * Math.sin(a) + p[1] * Math.cos(a), z = p[2];
      // x: phải; y: sâu (xa người nhìn khi dương); z: lên — sau đó nghiêng theo góc nâng
      var depth = y * Math.cos(b) - z * Math.sin(b), up = y * Math.sin(b) + z * Math.cos(b);
      return [x, up, depth];
    }
    function proj(p) {
      var q = cam(p), t = Math.tan(st.fov * Math.PI / 360), s;
      if (st.mode === 'per') s = (HH / 2) / (t * (st.dist + q[2]));
      else s = (HH / 2) / (t * st.dist);
      return [W / 2 + q[0] * s, HH / 2 - q[1] * s];
    }
    function pts(a) { return a.map(function (p) { var q = proj(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
    function draw() {
      var F = faces();
      F.forEach(function (fc) { var c = [0, 0, 0]; fc.p.forEach(function (p) { c[0] += p[0] / fc.p.length; c[1] += p[1] / fc.p.length; c[2] += p[2] / fc.p.length; }); fc.z = cam(c)[2];
        var A = proj(fc.p[0]), B = proj(fc.p[1]), C = proj(fc.p[2]); fc.vis = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < -0.5; });
      var s = '<svg viewBox="0 0 ' + W + ' ' + HH + '" width="100%" role="img" aria-label="Ngôi nhà nhìn theo phối cảnh hoặc chiếu song song" style="display:block">';
      var G = [];
      for (var i = -6; i <= 6; i += 2) { G.push([[i, -5, -(H + R) / 2], [i, 5, -(H + R) / 2]]); }
      for (var j = -4; j <= 4; j += 2) { G.push([[-6, j, -(H + R) / 2], [6, j, -(H + R) / 2]]); }
      if (st.el > 1) G.forEach(function (l) { if (st.mode !== 'per' || (st.dist + cam(l[0])[2] > 1 && st.dist + cam(l[1])[2] > 1)) s += '<polyline points="' + pts(l) + '" fill="none" stroke="var(--border)"/>'; });
      F.filter(function (x) { return x.vis; }).sort(function (a, b) { return b.z - a.z; }).forEach(function (fc) {
        s += '<polygon points="' + pts(fc.p) + '" fill="' + fc.c + '" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>';
        (fc.d || []).forEach(function (d) { s += '<polygon points="' + pts(d.p) + '" fill="' + d.c + '" stroke="#222"/>'; });
      });
      box.innerHTML = s + '</svg>';
      var t = Math.tan(st.fov * Math.PI / 360);
      out('mode', st.mode === 'per' ? 'Phối cảnh (Perspective)' : 'Song song (Parallel Projection)');
      out('cover', f(2 * st.dist * t) + ' m (theo chiều cao khung, tại tâm nhà)');
      var half = Wd / 2;
      out('ratio', st.mode === 'per' ? f((st.dist + half) / (st.dist - half)) + ' lần (khi nhìn chính diện)' : '1 lần: xa gần bằng nhau');
      out('view', f(st.az, 0) + '° ngang, ' + f(st.el, 0) + '° nâng');
    }
    var mode = ui.select({ label: 'Kiểu chiếu', value: st.mode, options: [['per', 'Phối cảnh'], ['par', 'Song song (Shift+1, phím của khóa)']], onChange: function (v) { st.mode = v; draw(); } });
    var sf = ui.slider({ label: 'FOV (độ)', min: 5, max: 100, step: 1, value: st.fov, onInput: function (v) { st.fov = v; draw(); } });
    var sd = ui.slider({ label: 'Khoảng cách máy đến tâm nhà (m)', min: 6, max: 60, step: 0.5, value: st.dist, decimals: 1, onInput: function (v) { st.dist = v; draw(); } });
    var row = ui.row('Góc nhìn chuẩn');
    [['top', 'Top'], ['front', 'Front'], ['back', 'Back'], ['left', 'Left'], ['right', 'Right'], ['iso', 'Iso'], ['p34', '3/4']].forEach(function (v) {
      ui.button(row, v[1], function () { st.az = VIEWS[v[0]][0]; st.el = VIEWS[v[0]][1]; draw(); }, 'chip');
    });
    var row2 = ui.row('Giữ nguyên độ lớn hình');
    ui.button(row2, 'Đổi FOV, tự lùi máy', function () {
      var k = st.dist * Math.tan(st.fov * Math.PI / 360);
      st.fov = st.fov > 45 ? 25 : 70; st.dist = Math.max(6, Math.min(60, Math.round(2 * k / Math.tan(st.fov * Math.PI / 360)) / 2));
      sf.set(st.fov); sd.set(st.dist); draw();
    }, 'btn secondary');
    var out = ui.readout([['mode', 'Kiểu chiếu'], ['cover', 'Khung bao quát'], ['ratio', 'Cạnh gần / cạnh xa'], ['view', 'Hướng nhìn']]);
    var drag = null;
    box.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointerup', function () { drag = null; });
    box.addEventListener('pointermove', function (e) {
      if (!drag) return;
      st.az -= (e.clientX - drag[0]) * 0.5; st.az = ((st.az + 180) % 360 + 360) % 360 - 180;
      st.el = Math.max(0, Math.min(90, st.el + (e.clientY - drag[1]) * 0.4));
      drag = [e.clientX, e.clientY]; draw();
    });
    draw();
    el.__debug = function () { return st; };
  });
})();
