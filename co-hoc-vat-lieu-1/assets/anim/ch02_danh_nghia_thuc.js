/* Chương 2 bài 3: mẫu kéo co lại, ứng suất danh nghĩa và ứng suất thực. */
GeoAnim.register('ch02_danh_nghia_thuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var e = S.value(0), cx = -5;
    var L = function () { return 4.6 * (1 + e.s.v); }, wd = function () { return 1 / Math.sqrt(1 + Math.min(e.s.v, 0.2)); };
    var wn = function () { var x = e.s.v; if (x <= 0.2) return wd(); var u = (x - 0.2) / 0.06; return Math.sqrt(1 / 1.2 - (1 / 1.2 - 0.55) * Math.pow(u, 1.4)); };
    var than = function () {
      var y0 = -3.2, l = L(), a = [], b = [], i; for (i = 0; i <= 40; i++) { var u = i / 40, y = y0 + l * u, w = wd() - (wd() - wn()) * Math.exp(-Math.pow((u - 0.5) / 0.11, 2)); a.push([cx - w, y]); b.push([cx + w, y]); }
      return a.concat(b.reverse());
    };
    var mau = S.polygon(than, { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var dau = S.polygon(function () { var y = -3.2 + L(); return [[cx - 1.5, y], [cx + 1.5, y], [cx + 1.5, y + 0.6], [cx - 1.5, y + 0.6]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.5 });
    var chan = S.polygon([[cx - 1.5, -3.8], [cx + 1.5, -3.8], [cx + 1.5, -3.2], [cx - 1.5, -3.2]], { color: K.white, fill: K.grey, fillOpacity: 0.5 });
    var F = S.arrow(function () { return [cx, -3.2 + L() + 0.6]; }, function () { return [cx, -3.2 + L() + 1.7]; }, { color: K.blue, width: 6 });
    var tF = S.tex(function () { return [cx + 0.5, -3.2 + L() + 1.3]; }, 'F', { color: K.blue });
    var mc = S.segment(function () { return [cx - wn(), -3.2 + L() / 2]; }, function () { return [cx + wn(), -3.2 + L() / 2]; }, { color: K.red, width: 4 });
    var tA = S.tex(function () { return [cx + 2.4, -3.2 + L() / 2]; }, function () { var x = e.s.v, a = x <= 0.2 ? 1 / (1 + x) : wn() * wn(); return 'A = ' + S.fmt(a, 2) + '\\,A_0'; }, { color: K.red });
    var te = S.tex([cx, -4.5], function () { return '\\varepsilon = ' + S.fmt(100 * e.s.v, 1) + '\\%'; }, { color: K.yellow });
    var O = [0.6, -3], X = function (x) { return O[0] + x * 24; }, Y = function (s) { return O[1] + s / 90; };
    var sn = function (x) { return VL.cong.thep(x); }, st = function (x) { if (x <= 0.2) return sn(x) * (1 + x); var u = (x - 0.2) / 0.06; return sn(x) / (1 / 1.2 - (1 / 1.2 - 0.55) * Math.pow(u, 1.4)); };
    var ve = function (f, k) { return function () { var m = Math.min(e.s.v, k || 1), p = [], i; for (i = 0; i <= 120; i++) { var x = m * Math.pow(i / 120, 2); p.push([X(x), Y(f(x))]); } return p; }; };
    var tx = S.arrow(O, [7.6, -3], { color: K.grey, width: 2 }), ty = S.arrow(O, [0.6, 4.6], { color: K.grey, width: 2 });
    var lx = S.tex([7.6, -3.5], '\\varepsilon', { color: K.grey }), ly = S.tex([1.2, 4.6], '\\sigma', { color: K.grey });
    var c1 = S.path(ve(sn), { color: K.blue, width: 5 }), c2 = S.path(ve(st), { color: K.green, width: 5 });
    var n1 = S.tex([5.2, -0.6], '\\sigma = F/A_0', { color: K.blue }), n2 = S.tex([3.2, 4.1], '\\sigma_{th} = F/A', { color: K.green });
    S.step('Một mẫu thép tròn được kéo. Ban đầu tiết diện là $A_0$, chiều dài đo là $L_0$.', [S.create([mau, dau, chan]), S.create([F, mc], { delay: 0.8 }), S.write([tF, tA, te], { delay: 1.2 })]);
    S.step('Trục đứng là ứng suất, trục ngang là biến dạng $\\varepsilon = \\Delta L / L_0$.', [S.create([tx, ty]), S.write([lx, ly], { delay: 0.6 }), S.show(c1, { delay: 1 })]);
    S.step('Kéo tới $10\\%$: mẫu dài ra và <b>thon đều</b>. Đường xanh dương chia lực cho $A_0$ ban đầu.', [S.set(e, { v: 0.1 }, { dur: 3 }), S.write(n1, { delay: 2 })]);
    S.step('Chia lực cho tiết diện <b>lúc đó</b> thì được ứng suất thực: luôn cao hơn khi kéo.', [S.show(c2), S.write(n2), S.indicate(mc, { delay: 1 })]);
    var ct = S.tex([3.9, -2], '\\sigma_{th} = \\sigma(1+\\varepsilon)', { color: K.yellow, size: 1.15 });
    S.step('Khi chảy dẻo, thể tích gần như không đổi: $A L = A_0 L_0$. Suy ra $\\sigma_{th} = \\sigma(1+\\varepsilon)$.', [S.write(ct)]);
    S.step('Tại $20\\%$, lực đạt lớn nhất.', [S.set(e, { v: 0.2 }, { dur: 2.5 })]);
    S.step('Sau đó mẫu <b>thắt</b> lại một chỗ. Lực giảm, đường danh nghĩa đi xuống.', [S.set(e, { v: 0.26 }, { dur: 3 })]);
    S.step('Tiết diện chỗ thắt nhỏ đi rất nhanh, nên ứng suất thực <b>vẫn tăng</b> đến khi đứt.', [S.indicate(c2), S.indicate(mc, { delay: 0.6 })], { wait: 1.5 });
  }
});
