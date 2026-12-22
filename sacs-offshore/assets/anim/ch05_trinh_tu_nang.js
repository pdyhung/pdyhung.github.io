/* Hoạt hình ch05 bài 1: trình tự một lần nâng offshore — module trên sà lan, móc rigging, kéo căng, nhấc khỏi sà lan, quay cần, hạ lên sàn jacket. */
GeoAnim.register('ch05_trinh_tu_nang', {
  bbox: [-10, 10, 10, -5],
  build: function (S, K) {
    var PV = [-8.5, -2.2], LB = 15, SEA = -3, W2 = 1.1, HM = 1.2, HS = 1.7;
    var mx = S.value(0.3), my = S.value(-2.6), bob = S.value(0), slack = S.value(1);
    function tip() { var dx = mx.s.v - PV[0], c = Math.max(-1, Math.min(1, dx / LB)); return [PV[0] + dx, PV[1] + LB * Math.sqrt(1 - c * c)]; }
    function hook() { return [mx.s.v, my.s.v + HM + HS + 0.6 * slack.s.v]; }
    var sea = S.path(function () { var p = []; for (var i = 0; i <= 80; i++) { var x = -10 + 20 * i / 80; p.push([x, SEA + 0.12 * Math.sin(1.3 * x + 6 * bob.s.v)]); } return p; }, { color: K.blue, width: 2 });
    var vessel = S.polygon([[-9.9, -2.2], [-6.1, -2.2], [-6.6, -3.5], [-9.6, -3.5]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.3 });
    var boom = S.path(function () { return [PV, tip()]; }, { color: K.yellow, width: 5 });
    var hoist = S.path(function () { return [tip(), hook()]; }, { color: K.white, width: 1.5 });
    var barge = S.polygon(function () { var b = bob.s.v; return [[-2.2, -2.6 + b], [2.8, -2.6 + b], [2.5, -3.4 + b], [-1.9, -3.4 + b]]; }, { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.3 });
    var jacket = S.path([[3.2, -5], [3.6, 0.5], [5.4, 0.5], [5.8, -5]], { color: K.grey, width: 3 });
    var brace = S.path([[3.33, -3.4], [5.53, -1.6], [3.47, -1.6], [5.67, -3.4]], { color: K.grey, width: 1.5 });
    var deck = S.segment([3.2, 0.5], [5.8, 0.5], { color: K.white, width: 4 });
    var module = S.polygon(function () { var x = mx.s.v, y = my.s.v; return [[x - W2, y], [x + W2, y], [x + W2, y + HM], [x - W2, y + HM]]; }, { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.35 });
    function pad(s) { return function () { return [mx.s.v + s * W2, my.s.v + HM]; }; }
    var slingL = S.path(function () { return [pad(-1)(), hook()]; }, { color: K.teal, width: 2.5 });
    var slingR = S.path(function () { return [pad(1)(), hook()]; }, { color: K.teal, width: 2.5 });
    var hk = S.point(hook, { color: K.white, r: 6 });
    var sf = S.path(function () { var b = bob.s.v; return [[mx.s.v - W2 - 0.3, -2.6 + b], [mx.s.v - W2, -2.0 + b]]; }, { color: K.red, width: 3 });
    var t1 = S.text([-8.1, -4.3], 'tàu cẩu', { color: K.grey, size: 0.7 });
    var t2 = S.text([0.3, -4.3], 'sà lan', { color: K.grey, size: 0.7 });
    var t3 = S.text([7.3, 0.5], 'sàn jacket', { color: K.grey, size: 0.7 });
    var tD = S.tex([-1, 6.5], '\\text{DAF} > 1', { color: K.red, size: 1 });
    S.step('Module được cố định trên sà lan bằng các thanh sea-fastening (đỏ). Tàu cẩu neo cạnh jacket, cần cẩu vươn tới sà lan.',
      [S.create([sea, vessel, barge, jacket, brace, deck]), S.create(module, { delay: 0.5 }), S.create(sf, { delay: 0.8 }), S.write([t1, t2, t3], { delay: 1 }), S.create(boom, { delay: 1.2 })]);
    S.step('Hạ móc xuống, nối bốn sling từ các padeye lên móc. Lúc này sling còn chùng.',
      [S.create(hoist), S.show(hk, { delay: 0.6 }), S.create([slingL, slingR], { delay: 0.8 })]);
    S.step('Cắt sea-fastening rồi kéo căng dần: cẩu nhận tải từ từ cho tới gần bằng trọng lượng module. Sling thẳng, góc sling hiện rõ.',
      [S.fadeOut(sf), S.set(slack, { v: 0 }, { dur: 1.5, delay: 0.4 })]);
    S.step('Nhấc khỏi sà lan là lúc nhạy cảm nhất: sà lan nhấp nhô theo sóng, module có thể va lại boong. Tải động trong sling lớn hơn trọng lượng tĩnh, nên ta nhân hệ số động DAF.',
      [S.set(my, { v: -1.0 }, { dur: 1.6 }), S.set(bob, { v: 0.45 }, { dur: 0.8 }), S.set(bob, { v: -0.3 }, { dur: 1, delay: 0.8 }), S.write(tD, { delay: 1.2 })]);
    S.step('Nâng cao vượt sàn jacket, rồi quay cần (ở đây thấy như cần hạ dần) để đưa module tới vị trí đặt. Người dẫn hướng dùng dây giằng (tagline) giữ module không xoay.',
      [S.fadeOut(tD), S.set(bob, { v: 0 }, { dur: 1 }), S.set(my, { v: 1.6 }, { dur: 1.5 }), S.set(mx, { v: 4.5 }, { dur: 2.5, delay: 1.3 })]);
    S.step('Hạ chậm xuống sàn, dùng bộ dẫn hướng và bumper để đặt đúng vị trí. Khi module đã nằm trên gối, nhả tải rồi tháo rigging.',
      [S.set(my, { v: 0.5 }, { dur: 2 }), S.set(slack, { v: 1 }, { dur: 1, delay: 2.2 })]);
    S.step('Mỗi giai đoạn có thể quyết định một trường hợp tải: nhấc khỏi sà lan cho DAF lớn nhất, đặt xuống cho lực va chạm. Bài 2 đến Bài 6 tính lực cho giai đoạn treo tự do.',
      [S.indicate([slingL, slingR])], { wait: 1 });
  }
});
