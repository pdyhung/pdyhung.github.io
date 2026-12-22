/* ch08_bo_canh.js — Cận cảnh một góc: Offset lùi từ cạnh, cung nhiều đoạn, vát cạnh. */
GeoAnim.register('ch08_bo_canh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var r = S.value(0.02), n = S.value(1);
    function prof() {
      var a = [[-6, 3]], R = r.s.v, m = Math.max(1, Math.round(n.s.v)), i;
      for (i = 0; i <= m; i++) { var t = Math.PI / 2 * (1 - i / m); a.push([3 - R + R * Math.cos(t), 3 - R + R * Math.sin(t)]); }
      a.push([3, -4]); a.push([-6, -4]); return a;
    }
    var body = S.polygon(prof, { color: K.white, fill: K.teal, fillOpacity: 0.4, width: 4 });
    var corner = S.point([3, 3], { color: K.red, r: 7 });
    var ct = S.text([4.6, 3.7], 'đỉnh góc nhọn', { color: K.red, size: 0.85 });
    var o1 = S.segment(function () { return [3 - r.s.v, 3.6]; }, [3, 3.6], { color: K.yellow, width: 5 });
    var o2 = S.segment([3.6, 3], function () { return [3.6, 3 - r.s.v]; }, { color: K.yellow, width: 5 });
    var rt = S.tex([-7.6, 4.4], function () { return '\\text{Offset} = ' + S.fmt(r.s.v, 1) + ';\\quad \\text{số đoạn} = ' + Math.max(1, Math.round(n.s.v)); }, { color: K.yellow, anchor: 'left' });
    var chord = S.tex([-1.2, -1], 'w_{v\\acute{a}t} = r\\sqrt{2} \\approx 1{,}41\\,r', { color: K.orange });
    var arc = S.tex([-1.2, -2.4], 'w_{tr\\grave{o}n} = \\dfrac{\\pi r}{2} \\approx 1{,}57\\,r', { color: K.blue });
    S.step('Một góc vuông của khối, nhìn theo mặt cắt. Cạnh sắc làm vật liệu trông "khô".', [S.create(body), S.create(corner, { delay: 0.8 }), S.write(ct, { delay: 1 })]);
    S.step('<b>Offset</b> là khoảng lùi từ cạnh vào tới chỗ bắt đầu bo.', [S.set(r, { v: 2 }, { dur: 2 }), S.create(o1), S.create(o2), S.write(rt, { delay: 0.5 })]);
    S.step('Một đoạn thẳng duy nhất: đó là <b>vát cạnh</b> (chamfer).', [S.write(chord), S.indicate(body, { color: K.orange })]);
    S.step('Tăng số đoạn của cung: góc càng tròn, nhưng số mặt cũng tăng.', [S.set(n, { v: 8 }, { dur: 2.5 }), S.write(arc, { delay: 1 })]);
    S.step('Đỉnh góc cũ biến mất: không còn điểm để bắt khi ghép hai cánh tủ.', [S.indicate(corner, { color: K.red }), S.fadeOut(ct, { delay: 0.5 })]);
    S.step('Đồ nội thất chỉ bo <b>rất nhẹ</b> (tủ bếp khoảng 1 mm) và bo <b>sau cùng</b>.', [S.set(r, { v: 0.3 }, { dur: 2 }), S.indicate(rt)]);
  }
});
