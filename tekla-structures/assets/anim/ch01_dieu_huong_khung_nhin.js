/* Hoạt hình ch01 b3: điều hướng khung nhìn — work area, phóng/dời/xoay, Ctrl+P, chế độ hiển thị (khối hộp chiếu xiên) */
GeoAnim.register('ch01_dieu_huong_khung_nhin', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }

    var th = S.value(0.6), ph = S.value(0.5), sc = S.value(1), px = S.value(0), py = S.value(0), mode = S.value(2);
    // khối hộp 3 x 2 x 2 (x, y, z)
    var V = [[-1.5, -1, -1], [1.5, -1, -1], [1.5, 1, -1], [-1.5, 1, -1], [-1.5, -1, 1], [1.5, -1, 1], [1.5, 1, 1], [-1.5, 1, 1]];
    function proj(v) {
      var c = Math.cos(th.s.v), s = Math.sin(th.s.v), u = v[0] * c + v[1] * s, w = -v[0] * s + v[1] * c;
      return [px.s.v + sc.s.v * 1.1 * u, py.s.v + sc.s.v * 1.1 * (v[2] * Math.cos(ph.s.v) + w * Math.sin(ph.s.v))];
    }
    function depth(v) { var s = Math.sin(th.s.v), c = Math.cos(th.s.v); return (-v[0] * s + v[1] * c) * Math.cos(ph.s.v) - v[2] * Math.sin(ph.s.v); }
    function far() { var b = 0, i; for (i = 1; i < 8; i++) if (depth(V[i]) > depth(V[b])) b = i; return b; }
    var E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    var F = [[[0, 3, 2, 1], [0, 0, -1]], [[4, 5, 6, 7], [0, 0, 1]], [[0, 1, 5, 4], [0, -1, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[1, 2, 6, 5], [1, 0, 0]], [[0, 4, 7, 3], [-1, 0, 0]]];
    var cols = [K.blue, K.green, K.orange, K.orange, K.purple, K.purple];
    function faceVis(n) {
      var s = Math.sin(th.s.v), c = Math.cos(th.s.v), nw = -n[0] * s + n[1] * c;
      return nw * (-Math.cos(ph.s.v)) + n[2] * Math.sin(ph.s.v) > 1e-6;
    }
    var faces = F.map(function (f, i) {
      return S.polygon(function () { return f[0].map(function (k) { return proj(V[k]); }); },
        { color: cols[i], fill: cols[i], fillOpacity: 0.4, width: 0, visible: function () { return Math.round(mode.s.v) === 2 && faceVis(f[1]); } });
    });
    var edgesSolid = E.map(function (e) {
      return S.segment(function () { return proj(V[e[0]]); }, function () { return proj(V[e[1]]); },
        { color: K.white, width: 2.5, visible: function () { var m = Math.round(mode.s.v), b = far(); return m === 0 || (e[0] !== b && e[1] !== b && m >= 1); } });
    });
    var edgesHid = E.map(function (e) {
      return S.segment(function () { return proj(V[e[0]]); }, function () { return proj(V[e[1]]); },
        { color: K.muted, width: 1.8, dash: 6, visible: function () { var m = Math.round(mode.s.v), b = far(); return m === 1 && (e[0] === b || e[1] === b); } });
    });
    var body = faces.concat(edgesSolid, edgesHid);
    var frame = S.polygon(rect(0, 0.2, 9, 6.6), { color: K.yellow, width: 2.5, dash: 9 });
    var frameLab = S.text([0, 4.0], 'Work area (vùng làm việc)', { color: K.yellow });
    var notErr = S.text([0, -3.6], 'Không phải lỗi, không xóa được', { color: K.yellow, size: 0.9 });
    var lblZoom = S.text([0, -4.2], 'Lăn chuột: phóng to / thu nhỏ', { color: K.teal });
    var lblPan = S.text([0, -4.2], 'Giữ chuột giữa và kéo: dời hình (pan)', { color: K.green });
    var lblRot = S.text([0, -4.2], 'Ctrl + giữ chuột giữa, kéo: xoay mô hình', { color: K.orange });
    var lblP = S.text([0, -4.2], 'Ctrl+P: nhìn thẳng góc (mặt bằng) ↔ 3D', { color: K.purple });
    var panArrow = S.arrow([-3, -2.6], [3, -2.6], { color: K.green, width: 4 });
    var m0 = S.text([-5.6, 3.9], 'Ctrl+1  Wireframe: khung dây', { color: K.white, size: 0.8 });
    var m1 = S.text([-5.6, 2.9], 'Ctrl+3  Hidden lines: mặt khuất nét đứt', { color: K.white, size: 0.8 });
    var m2 = S.text([-5.6, 1.9], 'Ctrl+4  Rendered: tô đặc', { color: K.white, size: 0.8 });
    var cur = S.text([5.6, -3.4], 'Ctrl+2: tô bóng, nhìn xuyên', { color: K.teal, size: 0.8 });
    var how = [S.text([0, -4.2], 'Ctrl+1: khung dây — thấy mọi cạnh', { color: K.blue, visible: function () { return Math.round(mode.s.v) === 0 && how_on.s.v > 0.5; } }),
      S.text([0, -4.2], 'Ctrl+3: mặt khuất là nét đứt', { color: K.muted, visible: function () { return Math.round(mode.s.v) === 1 && how_on.s.v > 0.5; } }),
      S.text([0, -4.2], 'Ctrl+4: tô đặc để xem hình khối', { color: K.green, visible: function () { return Math.round(mode.s.v) === 2 && how_on.s.v > 0.5; } })];
    var how_on = S.value(0);
    var tip = S.text([0, -3.6], 'Bắt điểm: Ctrl+2 (nhìn xuyên)  ·  Xem, kiểm tra: Ctrl+4', { color: K.yellow, size: 0.9 });

    S.step('Mô hình hiện trong khung nhìn, bao quanh bởi một khung <b>đứt nét</b>: đó là <b>work area</b>, không phải lỗi.',
      [S.create(frame, { dur: 1.2 }), S.show(body), S.fadeIn(frameLab, { delay: 0.6 }), S.fadeIn(notErr, { delay: 1 })]);
    S.step('<b>Lăn chuột</b> để phóng to hoặc thu nhỏ — mô hình lớn dần rồi nhỏ lại.',
      [S.fadeOut([frame, frameLab, notErr], { dur: 0.4 }), S.fadeIn(lblZoom, { delay: 0.4 }), S.set(sc, { v: 1.35 }, { dur: 1.2, delay: 0.4 }), S.set(sc, { v: 0.9 }, { dur: 1.2, delay: 1.8 })]);
    S.step('Giữ <b>chuột giữa</b> và kéo để <b>dời hình</b> (pan) — mô hình trượt đi mà không xoay.',
      [S.fadeOut(lblZoom, { dur: 0.3 }), S.fadeIn(lblPan, { delay: 0.3 }), S.create(panArrow, { delay: 0.3 }), S.set(px, { v: 2 }, { dur: 1.3, delay: 0.5 }), S.set(px, { v: 0 }, { dur: 1.3, delay: 2 }), S.fadeOut(panArrow, { delay: 3 })]);
    S.step('Giữ <b>Ctrl + chuột giữa</b> rồi kéo để <b>xoay</b> mô hình, kiểm tra mọi phía. Mặt khuất đổi chỗ theo góc nhìn.',
      [S.fadeOut(lblPan, { dur: 0.3 }), S.fadeIn(lblRot, { delay: 0.3 }), S.set(th, { v: 2.2 }, { dur: 2, delay: 0.4 }), S.set(th, { v: 0.6 }, { dur: 1.5, delay: 2.6 })]);
    S.step('<b>Ctrl+P</b> đổi sang nhìn thẳng góc từ trên xuống (mặt bằng); bấm lần nữa để trở về 3D.',
      [S.fadeOut(lblRot, { dur: 0.3 }), S.fadeIn(lblP, { delay: 0.3 }), S.set(th, { v: 0 }, { dur: 1.2, delay: 0.4 }), S.set(ph, { v: Math.PI / 2 }, { dur: 1.4, delay: 0.4 }),
        S.set(ph, { v: 0.5 }, { dur: 1.4, delay: 3 }), S.set(th, { v: 0.6 }, { dur: 1.4, delay: 3 })]);
    S.step('Các <b>chế độ hiển thị</b>: khung dây, khuất nét đứt, tô đặc. Ctrl điều khiển part, Shift điều khiển component.',
      [S.fadeOut(lblP, { dur: 0.3 }), S.set(how_on, { v: 1 }, { dur: 0.01, delay: 0.3 }), S.set(mode, { v: 0 }, { dur: 0.01, delay: 0.3 }), S.set(mode, { v: 1 }, { dur: 0.01, delay: 2.2 }), S.set(mode, { v: 2 }, { dur: 0.01, delay: 4.1 }),
        S.set(th, { v: 1.0 }, { dur: 4, delay: 0.3 })], { wait: 0.8 });
    S.step('<b>Tổng kết:</b> lăn = phóng, chuột giữa = dời, Ctrl + chuột giữa = xoay, Ctrl+P = mặt bằng. Dùng Ctrl+2 khi bắt điểm, Ctrl+4 khi xem hình khối.',
      [S.set(how_on, { v: 0 }, { dur: 0.01 }), S.fadeIn(tip, { delay: 0.3 }), S.indicate(tip, { dur: 1.2, delay: 0.8 })], { wait: 1.5 });
  }
});
