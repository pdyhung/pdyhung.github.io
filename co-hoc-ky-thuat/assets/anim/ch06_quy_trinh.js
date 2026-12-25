/* Hoạt hình ch06 bài 1: dựng sơ đồ vật thể tự do của một dầm theo năm bước. */
GeoAnim.register('ch06_quy_trinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = -5, B = 5, P = -2, G = 0, y = 0;
    var dam = S.polygon([[A, 0.2], [B, 0.2], [B, -0.2], [A, -0.2]], { color: K.white, fill: K.grey, fillOpacity: 0.35 });
    var goiA = CO.anim(S, CO.shape.pin([A, -0.2], 0.9), { color: K.grey }), goiB = CO.anim(S, CO.shape.roller([B, -0.2], 0.9), { color: K.grey });
    var nguoi = [S.circle([P, 1.75], 0.27, { color: K.teal }), S.polyline([[P, 1.48], [P, 0.85], [P - 0.3, 0.22]], { color: K.teal }), S.segment([P, 0.85], [P + 0.3, 0.22], { color: K.teal }), S.polyline([[P - 0.45, 0.95], [P, 1.3], [P + 0.45, 0.95]], { color: K.teal })];
    var nA = S.tex([A - 0.35, 0.6], 'A', {}), nB = S.tex([B + 0.35, 0.6], 'B', {});
    var khung = S.polygon([[A - 0.45, 0.55], [B + 0.45, 0.55], [B + 0.45, -0.55], [A - 0.45, -0.55]], { color: K.yellow, dash: 8, fillOpacity: 0 });
    var fP = S.arrow([P, 2.4], [P, 0.22], { color: K.blue, width: 6 }), lP = S.tex([P - 0.65, 2.1], '\\vec P', { color: K.blue });
    var fW = S.arrow([G, 0], [G, -1.8], { color: K.blue, width: 6 }), lW = S.tex([G + 0.55, -1.7], '\\vec W', { color: K.blue }), cG = S.point([G, 0], { color: K.white, r: 5 });
    var ax = S.arrow([A - 2, 0], [A - 0.05, 0], { color: K.orange, width: 6 }), ay = S.arrow([A, -2.1], [A, -0.22], { color: K.orange, width: 6 }), by = S.arrow([B, -2.1], [B, -0.22], { color: K.orange, width: 6 });
    var lax = S.tex([A - 2.05, 0.5], 'A_x', { color: K.orange }), lay = S.tex([A - 0.6, -1.9], 'A_y', { color: K.orange }), lby = S.tex([B + 0.6, -1.9], 'B_y', { color: K.orange });
    var dim = CO.anim(S, CO.shape.dim([A, 0], [P, 0], -2.9, 0.25).concat(CO.shape.dim([P, 0], [G, 0], -2.9, 0.25), CO.shape.dim([G, 0], [B, 0], -2.9, 0.25)), { color: K.muted, width: 1.8 });
    var ld = [S.tex([(A + P) / 2, -3.35], '2\\text{ m}', { color: K.muted, size: 0.85 }), S.tex([(P + G) / 2, -3.35], '1\\text{ m}', { color: K.muted, size: 0.85 }), S.tex([(G + B) / 2, -3.35], '3\\text{ m}', { color: K.muted, size: 0.85 })];
    var dem = S.tex([0, 3.7], '\\text{3 ẩn: } A_x,\\ A_y,\\ B_y', { color: K.yellow, size: 1.05 });
    S.step('Một người đứng trên tấm cầu AB. Ta muốn biết hai bờ đỡ tấm cầu bằng lực nào.', [S.create(dam), S.create(goiA, { delay: 0.5 }), S.create(goiB, { delay: 0.5 }), S.create(nguoi, { delay: 1 }), S.write(nA, { delay: 1 }), S.write(nB, { delay: 1 })]);
    S.step('<b>Bước 1.</b> Chọn vật cần xét: tấm cầu. Người và bờ đất ở bên ngoài.', [S.create(khung), S.indicate(dam, { delay: 0.8 })]);
    S.step('<b>Bước 2.</b> Tách tấm cầu khỏi mọi thứ. Mỗi chỗ vừa cắt rời sẽ phải trả lại bằng một lực.', [S.fadeOut(goiA, { shift: [0, -1] }), S.fadeOut(goiB, { shift: [0, -1] }), S.fadeOut(nguoi, { shift: [0, 1] }), S.fadeOut(khung, { delay: 0.8 })]);
    S.step('<b>Bước 3.</b> Đặt lực đã biết: người ép xuống một lực $\\vec P$, trọng lượng $\\vec W$ đặt tại trọng tâm.', [S.create(fP), S.write(lP, { delay: 0.5 }), S.fadeIn(cG, { delay: 0.8 }), S.create(fW, { delay: 1 }), S.write(lW, { delay: 1.5 })]);
    S.step('<b>Bước 4.</b> Gối cố định A cản dời ngang và dời đứng: hai phản lực $A_x$, $A_y$.', [S.create(ax), S.write(lax, { delay: 0.5 }), S.create(ay, { delay: 0.8 }), S.write(lay, { delay: 1.3 })]);
    S.step('Gối di động B chỉ cản dời theo phương đứng: một phản lực $B_y$.', [S.create(by), S.write(lby, { delay: 0.5 })]);
    S.step('<b>Bước 5.</b> Ghi kích thước để sau này tính được cánh tay đòn.', [S.create(dim), S.write(ld[0], { delay: 0.5 }), S.write(ld[1], { delay: 0.7 }), S.write(ld[2], { delay: 0.9 })]);
    S.step('Sơ đồ đã đủ: vật đứng một mình, mọi tác động bên ngoài đều có mặt. Còn $3$ ẩn chờ giải.', [S.write(dem), S.indicate(dem, { delay: 1.2 })], { wait: 1 });
  }
});
