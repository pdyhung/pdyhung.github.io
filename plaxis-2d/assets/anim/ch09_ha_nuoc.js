/* Áp lực nước hai bên tường khi hạ nước trong hố: thủy tĩnh và tuyến tính quanh chân tường (đồ án 1: L = 30, mực nước ngoài −3, đáy hố −13) */
GeoAnim.register('ch09_ha_nuoc', {
  bbox: [-8.5, 2, 8.5, -9.4],
  build: function (S, K) {
    var s = 0.2, L = 30, g = 3, H = 13, gw = 10, hb = L - g, hf = L - H, ut = 2 * gw * hb * hf / (hb + hf), px = 0.0125;
    function y(d) { return -d * s; }
    var wall = S.segment([0, y(0)], [0, y(L)], { color: K.white, width: 9 }), tw = S.text([0, 1.3], 'tường vây', { color: K.white, size: 0.85 });
    var gl = S.segment([-8, y(g)], [-0.4, y(g)], { color: K.blue, dash: 8, width: 3 }), tg = S.text([-7.8, y(g) + 0.4], 'mực nước ngoài −3 m', { color: K.blue, size: 0.8, anchor: 'left' });
    var pit = S.polygon([[0.3, y(0)], [8, y(0)], [8, y(H)], [0.3, y(H)]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 0 }), tp = S.text([4.2, y(H / 2)], 'hố đào −13 m', { color: K.grey, size: 0.9 });
    var hl = [[-0.4, y(g)], [-0.4 - gw * (L - g) * px, y(L)], [-0.4, y(L)]], hr = [[0.4, y(H)], [0.4 + gw * (L - H) * px, y(L)], [0.4, y(L)]];
    var sl = [[-0.4, y(g)], [-0.4 - ut * px, y(L)], [-0.4, y(L)]], sr = [[0.4, y(H)], [0.4 + ut * px, y(L)], [0.4, y(L)]];
    var Pl = S.polygon(hl, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 }), Pr = S.polygon(hr, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var tl = S.tex([-4.4, y(L) - 0.6], 'u = ' + S.fmt(gw * hb, 0), { color: K.blue, size: 0.95 }), tr = S.tex([2.8, y(L) - 0.6], 'u = ' + S.fmt(gw * hf, 0), { color: K.blue, size: 0.95 });
    var th = S.text([-4.4, 0.8], 'thủy tĩnh: hai phía độc lập', { color: K.blue, size: 0.85 });
    var tl2 = S.tex([-4.4, y(L) - 0.6], 'u_{toe} = ' + S.fmt(ut, 0), { color: K.yellow, size: 0.95 }), tr2 = S.tex([2.8, y(L) - 0.6], 'u_{toe} = ' + S.fmt(ut, 0), { color: K.yellow, size: 0.95 });
    var f = S.tex([0, -7.6], 'u_{toe} = \\dfrac{2\\gamma_w h_b h_f}{h_b + h_f} = ' + S.fmt(ut, 1) + '\\ \\text{kN/m}^2', { color: K.yellow, size: 0.95 });
    var h1 = S.tex([-5.2, y(18)], 'h_b = ' + S.fmt(hb, 0), { color: K.teal, size: 0.9 }), h2 = S.tex([3.6, y(21)], 'h_f = ' + S.fmt(hf, 0), { color: K.teal, size: 0.9 });
    var net = S.tex([0, -8.7], 'F_{nước} = \\tfrac12 u_{toe}(h_b - h_f) = ' + S.fmt(0.5 * ut * (hb - hf), 0) + '\\ \\text{kN/m}', { color: K.green, size: 0.95 });
    S.step('Tường vây dài 30 m, mực nước ngầm ban đầu ở −3 m, hố sắp đào tới −13 m.', [S.create(wall), S.fadeIn(tw, { delay: 0.4 }), S.create(gl, { delay: 0.6 }), S.fadeIn(tg, { delay: 0.8 }), S.fadeIn([pit, tp], { delay: 1 })]);
    S.step('Cách đơn giản nhất: coi nước đứng yên hai bên (thủy tĩnh). Mỗi phía có một tam giác áp lực riêng, tới 270 và 170 kN/m² ở chân tường.', [S.create([Pl, Pr]), S.fadeIn(th, { delay: 0.5 }), S.write([tl, tr], { delay: 0.8 })]);
    S.step('Nhưng ở chân tường hai phía thông nhau, không thể có hai áp lực khác nhau tại cùng một điểm.', [S.indicate([tl, tr])]);
    S.step('Có dòng thấm thì áp lực ở chân tường chỉ có một giá trị chung, nằm giữa hai số trên. Ta cho hai tam giác co lại tới giá trị đó.', [S.fadeOut([tl, tr, th]), S.transform(Pl, sl), S.transform(Pr, sr), S.write([tl2, tr2], { delay: 1 })]);
    S.step('Công thức tuyến tính dùng cột nước hai phía tính tới chân tường: $h_b = 27$ m, $h_f = 17$ m.', [S.fadeIn([h1, h2]), S.write(f, { delay: 0.5 })]);
    S.step('Hợp lực nước tác dụng lên tường giảm gần một nửa so với thủy tĩnh (1043 so với 2200 kN/m). Nhưng áp lực nước trong hố ở chân tường tăng, đất trước tường hữu hiệu kém hơn.', [S.write(net), S.indicate(net, { delay: 0.8 })], { wait: 1.2 });
    S.step('Trong PLAXIS bạn thể hiện điều này bằng <b>Cluster dry</b> cho phần đất đã đào, mực nước riêng cho từng cụm đất, hoặc cho bộ giải dòng thấm tính ra áp lực.', [S.indicate([Pl, Pr])], { wait: 1.5 });
  }
});
