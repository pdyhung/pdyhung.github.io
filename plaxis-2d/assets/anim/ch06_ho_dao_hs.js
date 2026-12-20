/* Hố đào: ba vùng đất làm việc khác nhau (gia tải cắt, dỡ tải, nén sâu) → vì sao một E của MC không đủ. Hình ĐỊNH TÍNH, không có số liệu PLAXIS. */
GeoAnim.register('ch06_ho_dao_hs', {
  bbox: [-10.4, 4.6, 10.4, -8.8],
  build: function (S, K) {
    var soil = S.polygon([[-9.8, 0], [-3, 0], [-3, -3], [3, -3], [3, 0], [9.8, 0], [9.8, -7.8], [-9.8, -7.8]], { color: K.orange, fill: K.orange, fillOpacity: 0.16 });
    var wl = S.segment([-3, 0.3], [-3, -6.3], { color: K.grey, width: 7 }), wr = S.segment([3, 0.3], [3, -6.3], { color: K.grey, width: 7 }), tw = S.text([-3, 1.2], 'tường', { color: K.grey, size: 1.06 });
    var zA = S.polygon([[-8.8, -0.4], [-3.5, -0.4], [-3.5, -4.9], [-8.8, -4.9]], { color: K.blue, fill: K.blue, fillOpacity: 0.28 });
    var zB = S.polygon([[-2.5, -3.35], [2.5, -3.35], [2.5, -4.9], [-2.5, -4.9]], { color: K.green, fill: K.green, fillOpacity: 0.28 });
    var zC = S.polygon([[-8.8, -5.2], [8.8, -5.2], [8.8, -7.4], [-8.8, -7.4]], { color: K.purple, fill: K.purple, fillOpacity: 0.28 });
    var tA = S.text([-6.15, -2.0], 'A: sau tường', { color: K.blue, size: 1.12 }), eA = S.text([-6.15, -3.1], 'gia tải cắt, $E_{50}$', { color: K.blue, size: 1.12 });
    var tB = S.text([0, -3.95], 'B: đáy hố', { color: K.green, size: 1.12 }), eB = S.text([0, -4.55], 'dỡ tải, $E_{ur}$', { color: K.green, size: 1.12 });
    var tC = S.text([0, -6.0], 'C: sâu hơn, dỡ tải, $E_{ur}$', { color: K.purple, size: 1.12 }), eC = S.text([0, -6.75], 'ứng suất lớn nên $E$ lớn hơn', { color: K.purple, size: 1.12 });
    var mcT = S.text([0, 2.7], 'Mohr–Coulomb: một $E$ cho cả ba vùng', { color: K.yellow, size: 1.24 }), hsT = S.text([0, 2.7], 'Hardening Soil: $E$ theo kiểu chịu tải và theo ứng suất', { color: K.yellow, size: 1.24 });
    var aMC = S.arrow([-1.2, -3.1], [-1.2, -1.5], { color: K.orange, width: 5 }), aHS = S.arrow([1.2, -3.1], [1.2, -2.2], { color: K.blue, width: 5 });
    var lMC = S.text([-1.2, -0.9], 'MC, $E=E_{50}$', { color: K.orange, size: 1.06 }), lHS = S.text([1.2, -1.55], 'HS', { color: K.blue, size: 1.06 });
    var cap = S.text([0, -8.3], 'độ dài mũi tên chỉ là minh họa xu hướng, không phải số liệu', { color: K.muted, size: 1 });
    var fin = S.text([0, 3.4], 'Cùng $c\'$, $\\varphi\'$ → cùng tiêu chuẩn phá hoại; khác nhau chủ yếu ở chuyển vị', { color: K.yellow, size: 1.18 });
    S.step('Mặt cắt hố đào: tường chắn hai bên, đất bị đào ở giữa. Đất ở các vị trí khác nhau chịu các lịch sử ứng suất khác nhau.', [S.create(soil, { dur: 1.2 }), S.create([wl, wr], { delay: 0.6 }), S.write(tw, { delay: 1.2 })]);
    S.step('<b>Vùng A</b>, sau tường: đào xuống làm ứng suất ngang giảm, đất bị cắt và &quot;gia tải&quot;. Độ cứng phù hợp là $E_{50}$.', [S.create(zA), S.write([tA, eA], { delay: 0.6 })]);
    S.step('<b>Vùng B</b>, dưới đáy hố: đất bị bốc tải. Nó cứng hơn nhiều, độ cứng là $E_{ur}$.', [S.create(zB), S.write([tB, eB], { delay: 0.6 })]);
    S.step('<b>Vùng C</b>, sâu hơn: vẫn là dỡ tải nên vẫn dùng $E_{ur}$, nhưng ứng suất lớn hơn nên đất cứng hơn vùng B. $E_{oed}$ dành cho đất bị nén một chiều, ví dụ lún do hạ nước ngầm.', [S.create(zC), S.write([tC, eC], { delay: 0.6 })]);
    S.step('Mohr–Coulomb chỉ có một $E$ cho mọi vùng, hoặc phải chia lớp và gán tay. Chọn $E_{50}$ thì vùng B bị coi là quá mềm.', [S.write(mcT), S.set([zA, zB, zC], { color: K.grey, fill: K.grey })]);
    S.step('Hardening Soil cho mỗi vùng một độ cứng riêng, tự cập nhật theo ứng suất: phù hợp bản chất đất hơn.', [S.fadeOut(mcT), S.write(hsT, { delay: 0.5 }), S.set(zA, { color: K.blue, fill: K.blue }), S.set(zB, { color: K.green, fill: K.green }), S.set(zC, { color: K.purple, fill: K.purple })]);
    S.step('Hệ quả định tính ở đáy hố: với $E = E_{50}$, MC thường cho đáy trồi lên <b>nhiều hơn</b>; HS, nhờ $E_{ur}$, trồi ít hơn.', [S.fadeOut(hsT), S.create(aMC), S.write(lMC, { delay: 0.5 }), S.create(aHS, { delay: 0.8 }), S.write(lHS, { delay: 1.3 }), S.write(cap, { delay: 1.5 })]);
    S.step('Điều không đổi: cả hai dùng cùng $c\'$, $\\varphi\'$, nên tiêu chuẩn phá hoại như nhau. Khác biệt chủ yếu ở <b>chuyển vị</b>, và bạn phải tự chạy mô hình để biết con số.', [S.write(fin), S.indicate(fin, { delay: 0.6 })], { wait: 1 });
  }
});
