/* Hoạt hình chương 3: mômen ở đầu dầm → ứng suất pháp tuyến tính → cặp lực ở hai cánh F = M/(h − t_f)
   → bulông chịu kéo ở cánh kéo, cánh nén tì vào cột, sườn ngang trong cột. */
GeoAnim.register('ch03_cap_luc', {
  bbox: [-8.6, 4.7, 8.6, -4.7],
  build: function (S, K) {
    var xc = -4.2, hw = 2.4, tf = 0.28, xb = xc + 0.75, xe = 6.5;                 // mặt cột ở x = xc + 0.5, bản bích dày 0,25
    var colF1 = S.polygon([[xc - 1.6, -4.3], [xc - 1.3, -4.3], [xc - 1.3, 4.3], [xc - 1.6, 4.3]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.35 });
    var colF2 = S.polygon([[xc + 0.2, -4.3], [xc + 0.5, -4.3], [xc + 0.5, 4.3], [xc + 0.2, 4.3]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.35 });
    var colW = S.segment([xc - 0.55, -4.3], [xc - 0.55, 4.3], { color: K.grey, width: 3 });
    var plate = S.polygon([[xc + 0.5, -hw - 0.4], [xb, -hw - 0.4], [xb, hw + 1.0], [xc + 0.5, hw + 1.0]], { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.3 });
    var fT = S.polygon([[xb, hw - tf], [xe, hw - tf], [xe, hw], [xb, hw]], { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.4 });
    var fB = S.polygon([[xb, -hw], [xe, -hw], [xe, -hw + tf], [xb, -hw + tf]], { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.4 });
    var web = S.segment([xb, 0], [xe, 0], { color: K.blue, width: 0 });
    var webL = [S.segment([xb, hw - tf], [xb, -hw + tf], { color: K.blue, width: 2 }), S.segment([xe, hw - tf], [xe, -hw + tf], { color: K.blue, width: 2 })];
    var mArc = S.arc([xe - 0.2, 0], 1.3, 110, -110, { color: K.red, width: 3.5, arrow: true });
    var mL = S.tex([xe - 1.9, 0.0], 'M', { color: K.red, size: 1.1 });
    // ứng suất pháp tuyến tính ở mặt cắt x = 2
    var xs = 2.0, sig = [];
    for (var i = 0; i <= 12; i++) { var yy = -hw + 2 * hw * i / 12, L = 1.3 * yy / hw; sig.push(S.arrow([xs, yy], [xs + L, yy], { color: yy > 0 ? K.red : K.blue, width: 2 })); }
    var sigLine = S.segment([xs - 1.3, -hw], [xs + 1.3, hw], { color: K.white, width: 1.5, dash: 5 });
    var sL = S.text([xs, hw + 0.9], 'ứng suất pháp σ', { color: K.white, size: 0.8 });
    // cặp lực ở cánh
    var Ft = S.arrow([xb + 0.6, hw - tf / 2], [xb + 3.2, hw - tf / 2], { color: K.red, width: 5 });
    var Fb = S.arrow([xb + 3.2, -hw + tf / 2], [xb + 0.6, -hw + tf / 2], { color: K.blue, width: 5 });
    var FtL = S.tex([xb + 1.9, hw + 0.55], 'F', { color: K.red }), FbL = S.tex([xb + 1.9, -hw - 0.6], 'F', { color: K.blue });
    var arm = S.segment([xe + 0.7, -hw + tf / 2], [xe + 0.7, hw - tf / 2], { color: K.white, width: 2 });
    var armL = S.tex([xe + 1.35, 0], 'h - t_f', { color: K.white, size: 0.85 });
    var form = S.tex([1.5, -3.95], 'F = \\dfrac{M}{h - t_f}', { color: K.yellow, size: 1.05 });
    // bulông và sườn ngang
    var bolts = [hw + 0.55, hw - tf - 0.5, hw - tf - 1.15].map(function (y) { return S.segment([xc - 0.05, y], [xb + 0.35, y], { color: K.red, width: 5 }); });
    var boltC = S.segment([xc - 0.05, -hw + tf + 0.5], [xb + 0.35, -hw + tf + 0.5], { color: K.white, width: 5 });
    var stT = S.segment([xc - 1.3, hw - tf / 2], [xc + 0.2, hw - tf / 2], { color: K.green, width: 5 });
    var stB = S.segment([xc - 1.3, -hw + tf / 2], [xc + 0.2, -hw + tf / 2], { color: K.green, width: 5 });
    var tB = S.text([-8.4, hw + 0.6], 'bulông chịu kéo', { color: K.red, size: 0.7, anchor: 'left' });
    var tC = S.text([-3.2, -hw - 0.75], 'cánh nén tì vào cột', { color: K.white, size: 0.7, anchor: 'left' });
    var tS = S.text([-8.4, 0.2], 'sườn ngang', { color: K.green, size: 0.7, anchor: 'left' });
    S.step('Đầu dầm nối với cánh cột bằng bản bích hàn sẵn ở xưởng và bulông cường độ cao. Dưới tải ngang, đầu dầm chịu mômen $M$.',
      [S.create([colF1, colF2, colW]), S.create([plate, fT, fB].concat(webL), { delay: 0.4 }), S.create(mArc, { delay: 1 }), S.write(mL, { delay: 1.3 })]);
    S.step('Trên mặt cắt dầm, mômen gây ứng suất pháp phân bố tuyến tính: thớ trên kéo, thớ dưới nén. Phần lớn ứng suất nằm ở hai cánh, xa trục trung hòa nhất.',
      [S.create(sigLine), S.lag(S.create(sig, { dur: 0.5 }), 0.06), S.write(sL, { delay: 0.6 })], { wait: 0.3 });
    S.step('Vì vậy có thể thay mômen bằng một cặp lực ở trọng tâm hai cánh: cánh trên kéo $F$, cánh dưới nén $F$. Cánh tay đòn là khoảng cách giữa trọng tâm hai cánh, $h - t_f$.',
      [S.fadeOut(sig.concat([sigLine, sL])), S.create([Ft, Fb], { delay: 0.4 }), S.write([FtL, FbL], { delay: 0.8 }), S.create(arm, { delay: 1 }), S.write(armL, { delay: 1.2 }), S.write(form, { delay: 1.6 })]);
    S.step('Lực kéo ở cánh trên do các bulông quanh cánh kéo gánh, kể cả hàng bulông ở phần bản bích kéo dài lên trên. Số bulông bằng $F$ chia khả năng chịu kéo của một bulông, làm tròn lên số chẵn.',
      [S.create(bolts), S.write(tB, { delay: 0.5 }), S.indicate(Ft, { delay: 1 })]);
    S.step('Lực nén ở cánh dưới truyền qua bản bích tì trực tiếp vào cánh cột; một hàng bulông ở đây chủ yếu để chịu lực cắt. Trong cột đặt sườn ngang ngang cao trình hai cánh dầm để đưa cặp lực vào bụng cột.',
      [S.create(boltC), S.write(tC, { delay: 0.4 }), S.create([stT, stB], { delay: 0.9 }), S.write(tS, { delay: 1.2 })], { wait: 1 });
    void web;
  }
});
