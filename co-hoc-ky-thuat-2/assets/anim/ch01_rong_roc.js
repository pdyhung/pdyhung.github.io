/* Hoạt hình ch01 bài 4: dời hai lực căng từ tiếp điểm về trục ròng rọc, hai ngẫu lực Tr triệt tiêu. */
GeoAnim.register('ch01_rong_roc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var r = S.value(1.7), s = S.value(0), O = [0, 0.6], l = 2.6;
    var top = function () { return [O[0], O[1] + r.s.v * (1 - s.s.v)]; }, ph = function () { return [O[0] + r.s.v * (1 - s.s.v), O[1]]; }, top0 = function () { return [O[0], O[1] + r.s.v]; }, ph0 = function () { return [O[0] + r.s.v, O[1]]; };
    var cg = function (p, dx, dy) { return function () { var q = p(); return [q[0] + dx, q[1] + dy]; }; };
    var vanh = S.circle(O, function () { return r.s.v; }, { color: K.white, width: 4, fill: K.grey, fillOpacity: 0.2 }), truc = S.point(O, { color: K.yellow, r: 8 }), xa = S.segment([-7, 0.6], [2.4, 0.6], { color: K.grey, width: 9 });
    var day1 = S.segment(cg(top0, -7, 0), top0, { color: K.teal, width: 4 }), day2 = S.segment(ph0, cg(ph0, 0, -3.4), { color: K.teal, width: 4 }), cung = S.arc(O, function () { return r.s.v; }, 0, 90, { color: K.teal, width: 4 });
    var vat = S.polygon(function () { var q = ph0(); return [[q[0] - 0.6, q[1] - 3.4], [q[0] + 0.6, q[1] - 3.4], [q[0] + 0.6, q[1] - 4.4], [q[0] - 0.6, q[1] - 4.4]]; }, { color: K.white, width: 3, fill: K.blue, fillOpacity: 0.4 });
    var F1 = S.arrow(top, cg(top, -l, 0), { color: K.blue, width: 7 }), F2 = S.arrow(ph, cg(ph, 0, -l), { color: K.blue, width: 7 }), n1 = S.tex(cg(top, -l + 0.3, 0.6), 'T', { color: K.blue }), n2 = S.tex(cg(ph, 0.75, -l + 0.4), 'T', { color: K.blue });
    var r1 = S.segment(O, top0, { color: K.yellow, width: 3, dash: 7 }), r2 = S.segment(O, ph0, { color: K.yellow, width: 3, dash: 7 }), nr = [S.tex(cg(top0, 0.35, -0.75), 'r', { color: K.yellow }), S.tex(cg(ph0, -0.75, 0.4), 'r', { color: K.yellow })];
    var e1 = S.tex([-4.6, -2], '+T\\,r\\ \\circlearrowleft', { color: K.purple }), e2 = S.tex([-4.6, -3], '-T\\,r\\ \\circlearrowright', { color: K.pink }), e3 = S.tex([-4.6, -4], '\\text{tổng mômen} = 0', { color: K.green });
    var kq = S.tex([0, 4.2], '\\text{Ròng rọc trơn} \\;\\equiv\\; \\text{hai lực } T \\text{ tại trục}', { color: K.yellow });
    S.step('Một sợi cáp vắt qua ròng rọc gắn trên xà, treo một vật nặng.', [S.create(xa), S.create(vanh, { delay: 0.4 }), S.create(truc, { delay: 0.9 }), S.create([day1, cung, day2], { delay: 1 }), S.create(vat, { delay: 1.8 })]);
    S.step('Cắt cáp ở hai bên. Mỗi nhánh kéo ròng rọc một lực căng $T$, đặt tại <b>tiếp điểm</b>.', [S.fadeOut([day1, day2, vat, cung]), S.create([F1, F2], { delay: 0.5 }), S.write([n1, n2], { delay: 1.1 })]);
    S.step('Cả hai lực đều tiếp xúc với vành, nên cách trục đúng một khoảng $r$.', [S.create([r1, r2]), S.write(nr, { delay: 0.7 })]);
    S.step('Lực trên quay ròng rọc ngược kim, lực bên phải quay thuận kim. Hai mômen <b>triệt tiêu</b>.', [S.write(e1), S.write(e2, { delay: 0.8 }), S.write(e3, { delay: 1.8 })]);
    S.step('Vậy có thể dời song song cả hai lực về trục mà không phải thêm mômen nào.', [S.fadeOut([r1, r2].concat(nr)), S.set(s, { v: 1 }, { dur: 2, delay: 0.5 })]);
    S.step('Đổi bán kính lớn hay nhỏ, hai lực tại trục vẫn y nguyên. Bán kính <b>không ảnh hưởng</b> tới xà.', [S.set(r, { v: 2.5 }, { dur: 1.4 }), S.set(r, { v: 1 }, { dur: 1.8, delay: 1.7 }), S.set(r, { v: 1.7 }, { dur: 1, delay: 3.8 })]);
    S.step('Khi vẽ sơ đồ vật thể tự do của khung: xóa ròng rọc, đặt <b>hai</b> lực $T$ vào trục.', [S.fadeOut(vanh), S.write(kq, { delay: 0.5 }), S.indicate([F1, F2], { delay: 1.4 })], { wait: 1.5 });
  }
});
