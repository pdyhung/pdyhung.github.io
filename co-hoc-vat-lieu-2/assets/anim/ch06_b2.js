/* Hoạt hình ch06 bài 2: lõi chịu trước, khe hở khép, ống vào làm việc; đường T–φ gãy khúc. */
GeoAnim.register('ch06_b2', {
  bbox: [-7.6, 4.6, 7.6, -4.6],
  build: function (S, K) {
    var c = [-4, 0.2], Ro = 2.5, Ri = 1.9, Rc = 1.2, dl = 0.3;      /* góc hiển thị phóng đại */
    var p = S.value(0);                                              /* tiến trình góc xoắn 0..1 */
    var gocLoi = function () { return 90 * p.s.v; }, gocOng = function () { return Math.max(0, gocLoi() - 30); };
    var tron = function (r) { return S.circlePts(c, r, 0, 2 * Math.PI, 90); };
    var ong = S.polygon(tron(Ro), { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var lo = S.polygon(tron(Ri), { color: K.orange, fill: K.grey, fillOpacity: 0.02, width: 3 });
    var loi = S.polygon(tron(Rc), { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 3 });
    var pol = function (r, a) { a = (90 - a) * Math.PI / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
    var tay = S.segment(function () { return c; }, function () { return pol(Ri + 0.3, gocLoi()); }, { color: K.blue, width: 6 });
    var chot = S.circle(function () { return pol(Ri + 0.3, gocLoi()); }, 0.17, { color: K.yellow, fill: K.yellow, fillOpacity: 0.9 });
    var ranh = S.path(function () { var q = [], a0 = gocOng() - 4, a1 = gocOng() + 34, i; for (i = 0; i <= 20; i++) q.push(pol(Ri + 0.52, a0 + (a1 - a0) * i / 20)); for (i = 20; i >= 0; i--) q.push(pol(Ri + 0.08, a0 + (a1 - a0) * i / 20)); q.push(q[0]); return q; }, { color: K.white, width: 2 });
    var vach = S.segment(function () { return pol(Ro - 0.02, gocOng() - 4); }, function () { return pol(Ro + 0.4, gocOng() - 4); }, { color: K.orange, width: 5 });
    var tc = S.tex([c[0], c[1] - 0.55], '\\text{lõi}', { color: K.blue }), to = S.tex([c[0], c[1] - 2.9], '\\text{ống + rãnh khe hở } \\delta', { color: K.orange });
    var O = [1, -2.6], W = 5.6, Hh = 5.2;
    var truc = S.polyline([[O[0], O[1] + Hh + 0.4], O, [O[0] + W + 0.4, O[1]]], { color: K.white, width: 2 });
    var tT = S.tex([O[0] - 0.5, O[1] + Hh + 0.3], 'T', { color: K.purple, size: 1.3 }), tp = S.tex([O[0] + W + 0.5, O[1] - 0.45], '\\varphi', { color: K.green, size: 1.3 });
    var pt = function (u) { var s = 1 / 3, T = u <= s ? 0.6 * u : 0.6 * s + (u - s) * 1.2; return [O[0] + W * u, O[1] + Hh * T]; };
    var d1 = S.path(function () { var u = Math.min(p.s.v, 1 / 3); return [pt(0), pt(u)]; }, { color: K.blue, width: 6 });
    var d2 = S.path(function () { var u = Math.max(p.s.v, 1 / 3); return [pt(1 / 3), pt(u)]; }, { color: K.orange, width: 6, visible: function () { return p.s.v > 1 / 3 + 0.005; } });
    var dot = S.circle(function () { return pt(p.s.v); }, 0.16, { color: K.red, fill: K.red, fillOpacity: 1 });
    var dg = S.segment([pt(1 / 3)[0], O[1]], pt(1 / 3), { color: K.grey, width: 2, dash: 8 }), tdl = S.tex([pt(1 / 3)[0], O[1] - 0.45], '\\delta', { color: K.yellow, size: 1.2 });
    var t1 = S.tex([2.5, -0.4], 'k_1', { color: K.blue, size: 1.2 }), t2 = S.tex([3.6, 1.6], 'k_1+k_2', { color: K.orange, size: 1.2, anchor: 'right' });
    var eq = S.tex([0, -4], 'T = k_1\\varphi + k_2\\,(\\varphi - \\delta) \\quad (\\varphi > \\delta)', { color: K.yellow, size: 1.15 });
    S.step('Lõi (xanh) và ống (cam) đồng trục. Tấm đầu gắn cứng với lõi, còn chốt của nó nằm trong <b>rãnh</b> trên ống.', [S.create([ong, lo, loi]), S.create([tay, chot, ranh, vach], { delay: 0.6 }), S.write(tc, { delay: 0.8 }), S.write(to, { delay: 1 })]);
    S.step('Dựng trục đồ thị: mômen $T$ theo góc xoắn $\\varphi$ của tấm đầu.', [S.create(truc), S.write(tT), S.write(tp), S.show(d1), S.show(dot)]);
    S.step('Tăng $T$: chỉ có lõi xoắn, chốt trượt tự do trong rãnh. Độ dốc đồ thị là $k_1$.', [S.set(p, { v: 1 / 3 }, { dur: 3, ease: 'linear' }), S.write(t1, { delay: 2.4 })]);
    S.step('Chốt chạm cuối rãnh: <b>khe hở đã khép</b> tại $\\varphi = \\delta$.', [S.create(dg), S.write(tdl, { delay: 0.3 }), S.indicate(chot, { delay: 0.3 })]);
    S.step('Từ đây ống cùng quay. Đồ thị dốc hẳn lên: độ cứng $k_1 + k_2$.', [S.show(d2), S.set(p, { v: 1 }, { dur: 3.5, ease: 'linear' }), S.write(t2, { delay: 2.6 })]);
    S.step('Viết gọn: ống chỉ xoắn phần góc <b>vượt quá</b> khe hở.', [S.write(eq), S.indicate(d2, { delay: 1 })], { wait: 1.5 });
  }
});
