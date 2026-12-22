/* ch05_moi.js — Vì sao cần đoạn thẳng mồi: đoạn đầu của cung nghiêng so với phương đứng. */
GeoAnim.register('ch05_moi', {
  bbox: [-8, 5.4, 8, -5],
  build: function (S, K) {
    var R = 4, n = 6, d = Math.PI / (2 * n), w = 1.2, cx = 1.5, y0 = -3, h = S.value(0);
    function arc(r, i) { var a = Math.PI - Math.PI * i / n; return [cx + r * Math.cos(a), y0 + h.s.v + r * Math.sin(a)]; }
    function mid() { var o = [], i; o.push([cx - R, y0]); for (i = 0; i <= n; i++) o.push(arc(R, i)); o.push([cx + R, y0]); return o; }
    function outer() { var o = [], i; o.push([cx - R - w, y0]); var lead = h.s.v > 0.01; if (lead) o.push([cx - R - w, y0 + h.s.v + w * Math.tan(d / 2)]); for (i = 1; i < n; i++) o.push(arc(R + (lead ? w / Math.cos(d) : w), i)); if (lead) o.push([cx + R + w, y0 + h.s.v + w * Math.tan(d / 2)]); o.push([cx + R + w, y0]); return o; }
    var floor = S.segment([-7.5, y0], [7.8, y0], { color: K.muted, width: 2 });
    var path = S.polyline(mid, { color: K.blue, width: 4 });
    var out = S.polyline(outer, { color: K.green, width: 3 });
    var prof = S.segment([cx - R - w, y0], [cx - R, y0], { color: K.yellow, width: 8 });
    var plumb = S.segment([cx - R, y0], [cx - R, y0 + 3], { color: K.muted, width: 2, dash: 6 });
    var ang = S.angle([cx - R, y0 + 3], [cx - R, y0], arc(R, 1), { r: 1.4, color: K.orange });
    var at = S.tex([-7.6, 1.2], '\\delta = \\dfrac{90^\\circ}{n} = 15^\\circ', { anchor: 'left', color: K.orange, size: 1 });
    var sec = S.tex([-7.6, 4.6], function () { return '\\text{tiết diện} = ' + (h.s.v > 0.01 ? 'w' : 'w\\cos\\delta \\approx 0{,}97\\,w'); }, { anchor: 'left', color: K.green, size: 1 });
    S.step('Mặt cắt (vàng, rộng $w$) nằm ngang ở chân vòm. Đường dẫn là nửa đường tròn chia $n = 6$ đoạn.', [S.create(floor), S.create(path, { delay: 0.3 }), S.create(prof, { delay: 1 })]);
    S.step('Đoạn đầu của cung <b>nghiêng</b> một góc $\\delta$ so với phương đứng, nên không vuông góc với mặt cắt.', [S.create(plumb), S.create(ang, { delay: 0.5 }), S.write(at, { delay: 0.8 })]);
    S.step('Follow Me theo cung trần: chân vòm xiên, bề rộng thật chỉ còn $w\\cos\\delta$.', [S.create(out), S.write(sec, { delay: 1 })]);
    S.step('Nhấc cung lên một đoạn và nối hai đoạn đứng ngắn: đó là <b>đoạn mồi</b>.', [S.fadeOut([plumb, ang, at], { dur: 0.4 }), S.set(h, { v: 1 }, { dur: 2, delay: 0.3 })]);
    S.step('Đoạn đầu giờ thẳng đứng, vuông góc mặt cắt: tiết diện đúng bằng $w$, hai chân thẳng.', [S.indicate(out), S.indicate(prof)]);
    S.step('Quy tắc: <b>đoạn đầu của đường dẫn phải vuông góc với mặt phẳng mặt cắt</b>.', [S.write(S.tex([cx, -4.2], '\\text{đoạn đầu} \\perp \\text{mặt cắt}', { color: K.yellow, size: 1.1 }))]);
  }
});
