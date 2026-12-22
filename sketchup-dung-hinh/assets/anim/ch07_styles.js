/* ch07_styles.js — Mỗi hiệu ứng nét thêm việc vẽ; khi dựng chỉ để Edges. */
GeoAnim.register('ch07_styles', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = { A: [-5, -2], B: [-1.4, -3.4], C: [2.4, -1.6], D: [-1.2, -0.2], E: [-5, 0.8], F: [-1.4, -0.6], G: [2.4, 1.2], H: [-1.2, 2.6] };
    var pl = function (s) { return s.split('').map(function (k) { return P[k]; }); };
    var faces = [S.polygon(pl('ABFE'), { width: 0, fill: K.white, fillOpacity: 0.14 }), S.polygon(pl('BCGF'), { width: 0, fill: K.white, fillOpacity: 0.08 }), S.polygon(pl('EFGH'), { width: 0, fill: K.white, fillOpacity: 0.24 })];
    var edges = ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map(function (e) { return S.segment(P[e[0]], P[e[1]], { color: K.white, width: 2 }); });
    var prof = S.polyline(pl('ABCGHEA'), { color: K.blue, width: 8 });
    var ext = ['AB', 'BC', 'GH', 'HE', 'EF'].map(function (e) {
      var a = P[e[0]], b = P[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), u = [dx / l * 0.6, dy / l * 0.6];
      return [S.segment(b, [b[0] + u[0], b[1] + u[1]], { color: K.green, width: 3 }), S.segment(a, [a[0] - u[0], a[1] - u[1]], { color: K.green, width: 3 })];
    }).reduce(function (x, y) { return x.concat(y); }, []);
    var ends = 'ABCEFGH'.split('').map(function (k) { return S.point(P[k], { color: K.yellow, r: 8 }); });
    var t = S.text([5.4, 2.4], 'Edges', { color: K.white }), t2 = S.text([5.4, 1.4], 'Profiles', { color: K.blue }), t3 = S.text([5.4, 0.4], 'Extension', { color: K.green }), t4 = S.text([5.4, -0.6], 'Endpoints', { color: K.yellow });
    var warn = S.text([0, -4.4], 'Đang dựng hình: chỉ tích Edges', { color: K.yellow });
    S.step('Một khối chỉ có <b>Edges</b>: mỗi cạnh được vẽ đúng một lần.', [S.fadeIn(faces), S.lag(edges.map(function (e) { return S.create(e); }), 0.12), S.write(t, { delay: 0.6 })]);
    S.step('<b>Profiles</b> tìm đường bao rồi tô đậm thêm: phải tính lại mỗi khi bạn xoay.', [S.create(prof, { dur: 1.6 }), S.write(t2)]);
    S.step('<b>Extension</b> kéo nét quá góc: thêm đoạn nét cho từng cạnh.', [S.lag(ext.map(function (e) { return S.create(e, { dur: 0.4 }); }), 0.1), S.write(t3)]);
    S.step('<b>Endpoints</b> đậm đầu mút. Depth Cue và Jitter cũng tương tự: đẹp nhưng nặng.', [S.create(ends), S.write(t4)]);
    S.step('Vài khối thì không sao, hàng vạn cạnh thì máy giật. Khi dựng hình, tắt hết, chỉ để Edges.', [S.fadeOut([prof, t2, t3, t4].concat(ext, ends)), S.write(warn, { delay: 0.8 })]);
    S.step('Muốn xuất ảnh diễn họa thì bật lại, xuất xong thì tắt.', [S.fadeIn(prof), S.indicate(warn, { color: K.green })]);
  }
});
