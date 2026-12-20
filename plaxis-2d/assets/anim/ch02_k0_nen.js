/* K0: σ′h = K0·σ′v; dỡ tải làm σ′v giảm nhiều hơn σ′h nên K0 tăng (φ′ = 30°) */
GeoAnim.register('ch02_k0_nen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sv = S.value(100), sm = 100, kk = 0.5, s = 0.03;
    function sh() { var v = sv.s.v; return kk * v * Math.pow(sm / v, 0.5); }
    var box = S.polygon([[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var up = S.arrow(function () { return [0, 1.6 + sv.s.v * s]; }, [0, 1.6], { color: K.red, width: 5 }), dn = S.arrow(function () { return [0, -1.6 - sv.s.v * s]; }, [0, -1.6], { color: K.red, width: 5 });
    var rt = S.arrow(function () { return [1.6 + sh() * s, 0]; }, [1.6, 0], { color: K.green, width: 5 }), lf = S.arrow(function () { return [-1.6 - sh() * s, 0]; }, [-1.6, 0], { color: K.green, width: 5 });
    var tv = S.tex([2.2, 3.9], function () { return "\\sigma'_v = " + S.fmt(sv.s.v, 0); }, { color: K.red, size: 1.1 });
    var th = S.tex([5.6, 0.7], function () { return "\\sigma'_h = " + S.fmt(sh(), 0); }, { color: K.green, size: 1.1 });
    var tk = S.tex([5.6, -1.2], function () { return 'K_0 = ' + S.fmt(sh() / sv.s.v, 2); }, { color: K.yellow, size: 1.3 });
    var jk = S.tex([0, -4.2], "K_0 = 1 - \\sin\\varphi' = 0{,}5\\quad(\\varphi' = 30^\\circ)", { color: K.yellow, size: 1.1 });
    var oc = S.tex([0, -4.2], "K_0 = (1 - \\sin\\varphi')\\,\\mathrm{OCR}^{\\sin\\varphi'}", { color: K.yellow, size: 1.1 });
    S.step('Một phân tố đất ở độ sâu nào đó, nền nằm ngang, không biến dạng ngang.', [S.create(box)]);
    S.step('Trọng lượng đất phía trên tạo ứng suất hữu hiệu đứng $\\sigma\'_v$.', [S.create([up, dn]), S.write(tv, { delay: 0.4 })]);
    S.step('Đất bị ngăn nở ngang nên sinh ứng suất ngang $\\sigma\'_h = K_0\\sigma\'_v$.', [S.create([rt, lf]), S.write(th, { delay: 0.4 }), S.write(tk, { delay: 0.8 })]);
    S.step('Đất lắng đọng tự nhiên (cố kết thường): $K_0$ theo công thức Jaky.', [S.write(jk), S.indicate(tk, { delay: 0.8 })]);
    S.step('Bây giờ đào bỏ lớp đất phía trên: $\\sigma\'_v$ giảm xuống còn một phần tư.', [S.set(sv, { v: 25 }, { dur: 3 })]);
    S.step('Ứng suất ngang bị "khóa" lại, chỉ giảm một nửa. $K_0$ tăng gấp đôi, từ 0,5 lên 1: đất quá cố kết.', [S.fadeOut(jk), S.write(oc, { delay: 0.6 }), S.indicate(tk, { delay: 1 })], { wait: 1.5 });
  }
});
