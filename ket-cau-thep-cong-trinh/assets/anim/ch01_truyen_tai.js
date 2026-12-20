/* Hoạt hình chương 1 (bài 1): đường truyền tải trong khung ngang nhà công nghiệp một tầng có cầu trục:
   mái → xà gồ → dàn → đỉnh cột; vật nâng → bánh xe → dầm cầu trục → vai cột; lực hãm T; gió → tường → cột; tất cả → chân cột → móng. */
GeoAnim.register('ch01_truyen_tai', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var yF = -3.4, yS = 0.3, yT = 2.0, xL = -6, xR = 6;
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var ground = S.segment([-8, yF], [8, yF], { color: K.grey, width: 2 });
    var foot = [rect(xL - 0.9, yF - 0.7, xL + 0.9, yF, { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.25 }), rect(xR - 0.9, yF - 0.7, xR + 0.9, yF, { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.25 })];
    var colL = [rect(xL - 0.35, yF, xL + 0.45, yS, { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.2 }), rect(xL - 0.35, yS, xL + 0.05, yT, { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.2 })];
    var colR = [rect(xR - 0.45, yF, xR + 0.35, yS, { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.2 }), rect(xR - 0.05, yS, xR + 0.35, yT, { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.2 })];
    var top = function (x) { return yT + 0.7 + 0.08 * (6 - Math.abs(x)); };
    var truss = [S.segment([xL, yT], [xR, yT], { color: K.white, width: 2.5 }), S.path([[xL, yT], [xL, top(xL)], [0, top(0)], [xR, top(xR)], [xR, yT]], { color: K.white, width: 2.5 })];
    var web = [];
    for (var i = 0; i < 6; i++) { var a = xL + 2 * i, b = a + 1, c = a + 2; web.push(S.path([[a, i === 0 ? top(a) : yT], [b, top(b)], [c, yT]], { color: K.white, width: 1.5 })); }
    var purl = [];
    for (var j = 0; j <= 12; j++) { var xp = xL + j; purl.push(S.dot([xp, top(xp) + 0.08], { color: K.teal, r: 4 })); }
    var dct = [rect(xL + 0.15, yS, xL + 0.75, yS + 0.45, { color: K.white, width: 2, fill: K.orange, fillOpacity: 0.3 }), rect(xR - 0.75, yS, xR - 0.15, yS + 0.45, { color: K.white, width: 2, fill: K.orange, fillOpacity: 0.3 })];
    var bridge = rect(xL + 0.25, yS + 0.55, xR - 0.25, yS + 0.95, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.18 });
    var trolley = rect(-3.6, yS + 0.95, -2.4, yS + 1.3, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.35 });
    var rope = S.segment([-3, yS + 0.55], [-3, -1.6], { color: K.yellow, width: 1.5 });
    var load = rect(-3.7, -2.4, -2.3, -1.6, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.5 });
    var lQ = S.tex([-1.9, -2.0], 'Q', { color: K.yellow, size: 0.85 });
    // mũi tên tải
    var roofArr = [];
    for (var k = -5; k <= 5; k += 2) roofArr.push(S.arrow([k, top(k) + 0.95], [k, top(k) + 0.2], { color: K.red, width: 2.5 }));
    var lg = S.tex([-6.9, 3.9], 'g,\\ p\\ \\text{(mái)}', { color: K.red, size: 0.8 });
    var Rtop = [S.arrow([xL - 0.15, yT + 1.5], [xL - 0.15, yT + 0.05], { color: K.red, width: 4 }), S.arrow([xR + 0.15, yT + 1.5], [xR + 0.15, yT + 0.05], { color: K.red, width: 4 })];
    var Dl = S.arrow([xL + 0.45, yS + 2.2], [xL + 0.45, yS + 0.5], { color: K.orange, width: 4 });
    var Dr = S.arrow([xR - 0.45, yS + 1.6], [xR - 0.45, yS + 0.5], { color: K.orange, width: 2.5 });
    var lD = [S.tex([xL + 1.55, yS + 1.95], 'D_{max}', { color: K.orange, size: 0.85 }), S.tex([xR - 1.45, yS + 1.5], 'D_{min}', { color: K.orange, size: 0.85 })];
    var ecc = S.tex([xL + 1.4, yS - 0.8], 'M = D\\,e', { color: K.orange, size: 0.8 });
    var T = S.arrow([xL + 2.2, yS + 0.3], [xL + 0.8, yS + 0.3], { color: K.pink, width: 3 });
    var lT = S.tex([xL + 2.6, yS + 0.3], 'T', { color: K.pink, size: 0.85 });
    var wind = [], suck = [];
    for (var y = yF + 0.5; y < yT; y += 0.9) { wind.push(S.arrow([xL - 2.0, y], [xL - 0.45, y], { color: K.green, width: 2.5 })); suck.push(S.arrow([xR + 0.45, y], [xR + 1.6, y], { color: K.green, width: 2 })); }
    var lW = [S.tex([xL - 1.3, yT + 0.75], 'q_{\\text{đ}}', { color: K.green, size: 0.8 }), S.tex([xR + 1.1, yT + 0.75], 'q_h', { color: K.green, size: 0.8 })];
    var Wtop = S.arrow([xL - 2.2, yT + 0.4], [xL - 0.5, yT + 0.4], { color: K.green, width: 4 });
    var react = [S.arrow([xL, yF - 1.6], [xL, yF - 0.75], { color: K.teal, width: 3.5 }), S.arrow([xR, yF - 1.6], [xR, yF - 0.75], { color: K.teal, width: 3.5 })];
    var lab = S.text([0, -4.25], 'khung ngang = cột + dàn, đặt cách nhau một bước cột B', { color: K.teal, size: 0.75 });
    S.step('Mặt cắt ngang một nhà xưởng một tầng: hai cột thép bậc ngàm vào móng, dàn mái gác lên đỉnh cột, cầu trục chạy trên ray đặt trên dầm cầu trục ở vai cột.',
      [S.create([ground].concat(foot)), S.create(colL.concat(colR), { delay: 0.3 }), S.create(truss.concat(web), { delay: 0.8 }), S.create(dct, { delay: 1.3 }), S.create([bridge, trolley], { delay: 1.6 }), S.create([rope, load], { delay: 1.9 }), S.write(lQ, { delay: 2.1 })]);
    S.step('Tải trọng mái gồm trọng lượng tôn, xà gồ, lớp cách nhiệt và hoạt tải sửa chữa. Tôn đặt lên xà gồ, xà gồ gác lên thanh cánh trên của dàn và truyền lực vào các nút dàn.',
      [S.create(roofArr), S.write(lg, { delay: 0.4 }), S.fadeIn(purl, { delay: 0.8 }), S.indicate(purl, { delay: 1.4 })]);
    S.step('Dàn mái làm việc như một dầm lớn và truyền phản lực xuống đỉnh hai cột. Lực này đặt lệch tâm so với trục cột dưới.',
      [S.indicate(truss.concat(web)), S.create(Rtop, { delay: 0.6 })]);
    S.step('Vật nâng và trọng lượng cầu trục đè lên các bánh xe, qua ray xuống dầm cầu trục rồi vào vai cột. Khi xe con chạy sát cột trái, cột trái nhận áp lực lớn nhất D max, cột phải nhận D min. Hai lực này đặt lệch tâm nên còn gây ngẫu lực M bằng D nhân e.',
      [S.fadeOut(roofArr.concat([lg]).concat(Rtop)), S.fadeOut(purl), S.shift([trolley, rope, load, lQ], [-1.9, 0], { dur: 1.2 }), S.create([Dl, Dr], { delay: 1.2 }), S.write(lD, { delay: 1.5 }), S.write(ecc, { delay: 1.9 })]);
    S.step('Khi xe con hãm hoặc khởi động, lực quán tính ngang T truyền qua bánh xe và dầm hãm vào cột, ở cao trình mặt dầm cầu trục, theo cả hai chiều.',
      [S.create(T), S.write(lT, { delay: 0.4 }), S.indicate(T, { delay: 0.9 })]);
    S.step('Gió đẩy vào tường đón gió và hút tường khuất gió. Dầm tường truyền áp lực gió vào cột thành tải phân bố; phần tường và mái nằm trên đỉnh cột quy về một lực tập trung ở đỉnh cột.',
      [S.fadeOut([Dl, Dr, T, lT, ecc].concat(lD)), S.create(wind), S.create(suck, { delay: 0.4 }), S.write(lW, { delay: 0.8 }), S.create(Wtop, { delay: 1.1 })]);
    S.step('Mọi tải trọng cuối cùng đi xuống chân cột và vào móng. Cột cùng dàn tạo thành khung ngang, bộ phận chịu lực chính của nhà; các khung đặt cách nhau một bước cột và được nối với nhau bằng dầm cầu trục, xà gồ, hệ giằng.',
      [S.create(react), S.write(lab, { delay: 0.6 }), S.indicate(colL.concat(colR), { delay: 1 })], { wait: 1 });
  }
});
