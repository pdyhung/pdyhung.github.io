/* Hoạt hình ch05 bài 5: chất tải, dỡ tải, ứng suất dư. */
GeoAnim.register('ch05_b5', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var r = 25, ty = 150, T = 4.6e6, J = XO.J(2 * r), ry = XO.ryTuT(r, T, ty);
    var load = function (x) { return CH05.tauDD(x, ry, ty); }, el = function (x) { return T * x / J; };
    var ox = -6.2, W = 8, oy = -0.2, H = 2.9, X = function (x) { return ox + x / r * W; }, Y = function (v) { return oy + v / 200 * H; };
    var lay = function (f) { var p = [], i; for (i = 0; i <= 60; i++) { var x = r * i / 60; p.push([X(x), Y(f(x))]); } return p; };
    var truc = [S.arrow([ox, oy], [X(r) + 0.6, oy], { color: K.grey, width: 2 }), S.arrow([ox, -3.5], [ox, 3.3], { color: K.grey, width: 2 }), S.segment([ox, Y(150)], [X(r), Y(150)], { color: K.grey, width: 1.3, dash: 8 }), S.segment([ox, Y(-150)], [X(r), Y(-150)], { color: K.grey, width: 1.3, dash: 8 })];
    var nhan = [S.tex([X(r) + 0.55, oy - 0.45], '\\rho', { color: K.grey }), S.tex([ox - 0.8, Y(150)], '+\\tau_{ch}', { color: K.grey }), S.tex([ox - 0.8, Y(-150)], '-\\tau_{ch}', { color: K.grey }), S.tex([ox + 0.35, 3.3], '\\tau', { color: K.grey })];
    var a = S.path(lay(load), { color: K.purple, width: 5 }), b = S.path(lay(function (x) { return -el(x); }), { color: K.orange, width: 5 }), c = S.path(lay(function (x) { return load(x) - el(x); }), { color: K.red, width: 6 });
    var t1 = S.tex([5, 2.3], '\\tau_{chất}\\ (T = 4{,}6)', { color: K.purple, size: 1.1 }), t2 = S.tex([5, -2.5], '-\\dfrac{T\\rho}{J}\\ \\text{(dỡ)}', { color: K.orange, size: 1.1 }), t3 = S.tex([5, 0.2], '\\tau_{dư}', { color: K.red, size: 1.3 });
    S.step('Chất mômen $T = 4{,}6$ kN·m: lõi còn đàn hồi, vành ngoài đã chảy ở $\\tau_{ch}$.', [S.create(truc), S.fadeIn(nhan), S.create(a, { delay: 0.6 }), S.write(t1, { delay: 1 })]);
    S.step('Thả tải cũng như <b>cộng mômen $-T$</b>, và lần này vật liệu ứng xử đàn hồi: một đường thẳng.', [S.create(b, { delay: 0.2 }), S.write(t2, { delay: 0.8 })], { wait: 0.8 });
    S.step('Cộng hai biểu đồ: được <b>ứng suất dư</b>. Lõi còn dương, vành ngoài thành âm.', [S.create(c), S.write(t3, { delay: 0.8 })], { wait: 1 });
    S.step('Ứng suất dư đổi dấu nên mômen của nó bằng không: không cần mômen ngoài nào giữ.', [S.set(a, { opacity: 0.2 }), S.set(b, { opacity: 0.2 }), S.indicate(c, { delay: 0.6 })], { wait: 1 });
    var so = S.tex([0, -4.4], '\\tau_{dư}(r) = ' + S.fmt(load(r) - el(r), 1) + ',\\quad \\tau_{dư}(\\rho_e) = ' + S.fmt(load(ry) - el(ry), 1) + '\\ \\text{MPa}', { color: K.red, size: 1.1 });
    S.step('Cả hai giá trị đều nhỏ hơn $\\tau_{ch}$, nên giả thiết dỡ đàn hồi đúng.', [S.write(so)], { wait: 1 });
    var f = ty / 80000 * 1500 / ry * 180 / Math.PI, fe = XO.phi(T, 1500, 80000, J) * 180 / Math.PI;
    var goc = S.tex([0, 4.3], '\\varphi_{dư} = ' + S.fmt(f, 2) + '^\\circ - ' + S.fmt(fe, 2) + '^\\circ = ' + S.fmt(f - fe, 2) + '^\\circ', { color: K.green, size: 1.25 });
    S.step('Góc xoắn cũng không về không: còn lại góc dư.', [S.write(goc)], { wait: 1 });
    S.step('Chất lại cùng chiều, trục đàn hồi tới đúng $4{,}6$ kN·m: đó là lợi ích của việc <b>cuốn trước</b>.', [S.set(a, { opacity: 1 }), S.indicate(a, { delay: 0.5 })], { wait: 1.5 });
  }
});
