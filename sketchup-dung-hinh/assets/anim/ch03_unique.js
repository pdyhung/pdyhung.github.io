/* ch03_unique.js — Component liên kết, Group độc lập, Make Unique tạo họ mới. */
GeoAnim.register('ch03_unique', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var hA = S.value(1.2), hB = S.value(1.2), hC = S.value(1.2);
    var X = [-6, -3.6, -1.2, 1.2, 3.6, 6];
    function bar(i, v, col) { return S.polygon(function () { return [[X[i] - 0.6, -2], [X[i] + 0.6, -2], [X[i] + 0.6, -2 + v.s.v], [X[i] - 0.6, -2 + v.s.v]]; }, { color: K.white, fill: col, fillOpacity: 0.7, width: 2 }); }
    var b = [0, 1, 2, 3].map(function (i) { return bar(i, hA, K.blue); });
    var c = [4, 5].map(function (i) { return bar(i, hA, K.blue); });
    var links = [0, 1, 2, 3, 4].map(function (i) { return S.segment([X[i] + 0.6, -2.5], [X[i + 1] - 0.6, -2.5], { color: K.yellow, width: 4 }); });
    var nums = X.map(function (x, i) { return S.tex([x, -3], String(i + 1), { color: K.muted }); });
    var t = S.text([0, 3.8], 'Component: 6 bản, một định nghĩa', { color: K.blue });
    var u = S.text([0, 3.8], 'Make Unique bản 5 và 6', { color: K.orange });
    var cut = S.segment([2.4, -3], [2.4, -1.8], { color: K.red, width: 5 });
    S.step('Sáu trụ là sáu bản sao của <b>một</b> component. Vạch vàng là liên kết.', [S.create(b.concat(c)), S.fadeIn(nums), S.create(links, { delay: 0.8 }), S.write(t)]);
    S.step('Vào trong bản 1, Push/Pull cho cao lên. <b>Cả sáu bản</b> cùng cao lên: liên hệ hai chiều.', [S.set(hA, { v: 2.8 }, { dur: 2 })]);
    S.step('Đẩy thấp ở bản bất kỳ cũng vậy: sửa bản nào cũng được, kết quả như nhau.', [S.set(hA, { v: 1.8 }, { dur: 1.6 }), S.indicate(b[2])]);
    var r = [4, 5].map(function (i) { return bar(i, hC, K.orange); });
    S.step('Chọn bản 5 và 6, chuột phải ▸ <b>Make Unique</b>: hai bản tách thành một họ mới, liên kết với họ cũ đứt.', [S.hide(c), S.tween(function () { hC.s.v = hA.s.v; }, { dur: 0.1 }), S.fadeIn(r), S.fadeOut(links[3], { dur: 0.6 }), S.fadeIn(cut, { delay: 0.3 }), S.fadeOut(t, { dur: 0.3 }), S.write(u, { delay: 0.4 })]);
    S.step('Sửa bản 5: chỉ bản 5 và 6 đổi. Họ xanh đứng yên.', [S.set(hC, { v: 3.4 }, { dur: 2 })]);
    S.step('Sửa bản 1: chỉ bốn bản xanh đổi. Mỗi họ là một định nghĩa riêng.', [S.set(hA, { v: 1 }, { dur: 2 })]);
    S.step('<b>Group</b> thì khác: copy ra các group độc lập, sửa bản nào chỉ bản đó đổi.', [S.indicate(b.concat(r))]);
  }
});
