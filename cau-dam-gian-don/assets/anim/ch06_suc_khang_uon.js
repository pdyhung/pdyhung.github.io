/* Hoạt hình ch06 b3: sức kháng uốn — biến dạng, khối ứng suất, cặp lực C-T và mô men Mn */
GeoAnim.register('ch06_suc_khang_uon', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function rect(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
    var f2=function(x){return S.fmt(x,2);}, f1=function(x){return S.fmt(x,1);}, f0=function(x){return S.fmt(Math.round(x),0);};

    var Aps = 48 * 98.7, fpu = 1860, fc = 30, b = 2200, hf = 200, dp = 1675, H = 1850, kk = 0.28, Mu = 10124.801;
    var b1 = Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7));
    var c = Aps * fpu / (0.85 * fc * b1 * b + kk * Aps * fpu / dp), a = b1 * c, fps = fpu * (1 - kk * c / dp);
    var T = Aps * fps / 1000, Mn = T * (dp - a / 2) / 1000, et = 0.003 * (dp - c) / c;
    var ytop = 4.3, ky = 0.0041, yy = function (mm) { return ytop - mm * ky; };
    var cx = -5.3, kx = 0.0016;
    var sec = S.polygon([[cx - 1100 * kx, yy(0)], [cx + 1100 * kx, yy(0)], [cx + 1100 * kx, yy(hf)], [cx + 100 * kx, yy(hf)], [cx + 100 * kx, yy(H)], [cx - 100 * kx, yy(H)], [cx - 100 * kx, yy(hf)], [cx - 1100 * kx, yy(hf)]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var strand = S.point([cx, yy(dp)], { color: K.orange, r: 7 });
    var dpD = S.segment([cx - 1.95, yy(0)], [cx - 1.95, yy(dp)], { color: K.orange, width: 2 }), dpL = S.tex([cx - 2.3, yy(dp / 2)], 'd_p', { color: K.orange });
    var ax = 0.9, ec = 0.36, ke = 120, et2 = ke * et;
    var strT = S.polygon([[ax, yy(0)], [ax + ec, yy(0)], [ax, yy(c)]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 });
    var strB = S.polygon([[ax, yy(c)], [ax, yy(dp)], [ax - et2, yy(dp)]], { color: K.green, fill: K.green, fillOpacity: 0.4, width: 2 });
    var strL = S.segment([ax + ec, yy(0)], [ax - et2, yy(dp)], { color: K.white, width: 1.5 });
    var axL = S.segment([ax, yy(0) + 0.15], [ax, yy(dp) - 0.15], { color: K.grey, width: 1.5 });
    var na = S.segment([ax - 1.1, yy(c)], [ax + 1.0, yy(c)], { color: K.yellow, dash: 6, width: 2 });
    var cD = S.segment([ax + 0.75, yy(0)], [ax + 0.75, yy(c)], { color: K.yellow, width: 2 }), cL = S.tex([ax + 1.05, yy(c / 2)], 'c', { color: K.yellow, anchor: 'left' });
    var ecL = S.tex([ax - 0.25, yy(0) + 0.35], '\\varepsilon_{cu}=0{,}003', { color: K.blue, size: 0.8, anchor: 'right' });
    var etL = S.tex([ax - 1.3, yy(dp) + 0.4], '\\varepsilon_t = ' + S.fmt(et, 4), { color: K.green, size: 0.85 });
    var blk = S.polygon(rect(3.1, 4.1, yy(0), yy(a)), { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2.5 });
    var blkL = S.tex([3.6, yy(0) + 0.38], '0{,}85f\'_c', { color: K.blue, size: 0.85 });
    var aD = S.segment([2.8, yy(0)], [2.8, yy(a)], { color: K.yellow, width: 2 }), aL = S.tex([2.5, yy(a / 2) + 0.05], 'a', { color: K.yellow });
    var aC = S.arrow([5.9, yy(a / 2)], [4.55, yy(a / 2)], { color: K.blue, width: 4 }); aC = S.arrow([6.0, yy(a / 2) - 0.0], [4.6, yy(a / 2)], { color: K.blue, width: 4 });
    var aT = S.arrow([3.3, yy(dp)], [4.7, yy(dp)], { color: K.orange, width: 4 });
    var cT = S.tex([6.3, yy(a / 2)], 'C', { color: K.blue }), tT = S.tex([5.0, yy(dp)], 'T', { color: K.orange, anchor: 'left' });
    var zD = S.segment([7.3, yy(a / 2)], [7.3, yy(dp)], { color: K.yellow, width: 2 }), zL = S.tex([7.65, yy((a / 2 + dp) / 2)], 'z', { color: K.yellow });
    var zT1 = S.segment([6.6, yy(a / 2)], [7.3, yy(a / 2)], { color: K.yellow, dash: 4, width: 1 }), zT2 = S.segment([5.4, yy(dp)], [7.3, yy(dp)], { color: K.yellow, dash: 4, width: 1 });
    var E = [0, 1, 2, 3].map(function () { return null; });
    E[0] = S.tex([0.4, -4.2], 'c = ' + f1(c) + '\\ \\text{mm},\\quad a = \\beta_1 c = ' + S.fmt(b1, 3) + '\\cdot ' + f1(c) + ' = ' + f1(a) + '\\ \\text{mm} \\lt h_f', { color: K.yellow, size: 0.9 });
    E[1] = S.tex([0.4, -4.2], '\\varepsilon_t = \\dfrac{0{,}003(d_p - c)}{c} = ' + S.fmt(et, 4) + ' \\ge 0{,}005 \\Rightarrow \\varphi = 1{,}0', { color: K.green, size: 0.9 });
    E[2] = S.tex([0.4, -4.2], 'f_{ps} = ' + f1(fps) + '\\ \\text{MPa},\\quad T = A_{ps}f_{ps} = ' + f0(T) + '\\ \\text{kN} = C', { color: K.orange, size: 0.9 });
    E[3] = S.tex([0.4, -4.2], 'M_n = T\\,(d_p - a/2) = ' + f0(T) + '\\cdot ' + f0(dp - a / 2) + ' = ' + f0(Mn * 1) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.yellow, size: 0.9 });
    var E4 = S.tex([0.4, -4.2], '\\varphi M_n = ' + f0(Mn) + ' \\ge M_u = ' + f0(Mu) + '\\ \\text{kN}\\cdot\\text{m}\\ \\ \\checkmark', { color: K.green, size: 0.95 });

    S.step('Xét mặt cắt giữa nhịp: bản rộng $b = 2200$ mm, dày $h_f = 200$ mm, cáp ($A_{ps} = ' + f0(Aps) + '$ mm²) ở độ sâu $d_p = 1675$ mm kể từ thớ trên.',
      [S.create(sec, { dur: 1.2 }), S.create(strand, { delay: 0.8 }), S.create(dpD, { delay: 1 }), S.write(dpL, { delay: 1.2 })]);
    S.step('Khi dầm sắp phá hoại, thớ bê tông trên cùng đạt biến dạng cực hạn $\\varepsilon_{cu} = 0{,}003$. Biến dạng thay đổi <b>tuyến tính</b>, trục trung hòa ở độ sâu $c$.',
      [S.create(axL), S.create(strL, { delay: 0.3 }), S.create([strT, strB], { delay: 0.6 }), S.create(na, { delay: 1 }), S.create(cD, { delay: 1.2 }), S.write([cL, ecL], { delay: 1.4 })]);
    S.step('Bê tông nén được thay bằng <b>khối ứng suất chữ nhật</b> cao $a = \\beta_1 c$, ứng suất $0{,}85f\'_c$. Vì $a \\lt h_f$ nên khối nằm gọn trong bản: tính như mặt cắt chữ nhật.',
      [S.create(blk), S.write(blkL, { delay: 0.4 }), S.create(aD, { delay: 0.6 }), S.write(aL, { delay: 0.8 }), S.write(E[0], { delay: 1 })]);
    S.step('Biến dạng cáp rất lớn: $\\varepsilon_t = ' + S.fmt(et, 4) + ' \\ge 0{,}005$. Vùng kéo kiểm soát nên hệ số sức kháng $\\varphi = 1{,}0$.',
      [S.fadeOut(E[0]), S.write(etL, { delay: 0.3 }), S.write(E[1], { delay: 0.5 })]);
    S.step('Cáp chảy gần tới giới hạn: $f_{ps} = f_{pu}(1 - kc/d_p) = ' + f1(fps) + '$ MPa. Lực kéo của cáp $T$ phải bằng lực nén $C$ của bê tông.',
      [S.fadeOut(E[1]), S.create([aC, aT], { delay: 0.3 }), S.write([cT, tT], { delay: 0.6 }), S.write(E[2], { delay: 0.8 })]);
    S.step('Cặp lực $C$, $T$ tạo mô men với cánh tay đòn $z = d_p - a/2 = ' + f0(dp - a / 2) + '$ mm: $M_n = T\\,z$.',
      [S.fadeOut(E[2]), S.create([zD, zT1, zT2], { delay: 0.3 }), S.write(zL, { delay: 0.6 }), S.write(E[3], { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> $M_r = \\varphi M_n = ' + f0(Mn) + '$ kN·m lớn hơn $M_u = ' + f0(Mu) + '$ kN·m (dư ' + f0((Mn / Mu - 1) * 100) + '%): mặt cắt đủ sức kháng uốn.',
      [S.fadeOut(E[3]), S.write(E4, { delay: 0.4 }), S.indicate(E4, { delay: 1.2 })], { wait: 1.5 });
  }
});
