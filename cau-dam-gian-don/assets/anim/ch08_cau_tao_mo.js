/* Hoạt hình ch08_cau_tao_mo (chương 8, cầu dầm giản đơn) */
(function () {
function heq(H) { return H <= 1.5 ? 1.2 : H <= 3 ? 1.2 - 0.3 * (H - 1.5) / 1.5 : H <= 6 ? 0.9 - 0.3 * (H - 3) / 3 : 0.6; }
  function kcoef(phi, mode) { var r = phi * Math.PI / 180; return mode === 'ko' ? 1 - Math.sin(r) : Math.pow(Math.tan(Math.PI / 4 - r / 2), 2); }
  function model(p) {
    var k = kcoef(p.phi, p.mode), H = p.hb + p.Hth + p.Hd, xr = p.toe + 0.55, heel = p.Bb - p.toe - p.tw;
    var W = { foot: p.Bb * p.hb * p.gc, thanx: p.tw * p.Hth * p.gc, du: p.tdu * p.Hd * p.gc };
    var xThan = p.toe + p.tw / 2, xDu = p.toe + p.tw - p.tdu / 2;
    var zBR = p.hb + p.Hth + p.Hd + 1.8;
    var S = {};
    function earth(He, y0) {
      var q = heq(He), eh = 0.5 * k * p.gs * He * He, ls = k * p.gs * q * He;
      return [{ id: 'EH', name: 'Áp lực đất ngang EH', t: 'H', v: eh, z: He / 3 }, { id: 'LS', name: 'Hoạt tải chất thêm LS', t: 'H', v: ls, z: He / 2 }];
    }
    S.C = { name: 'C-C: chân tường đỉnh', xc: xDu, y0: p.hb + p.Hth, loads: [{ id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu }].concat(earth(p.Hd)) };
    S.B = { name: 'B-B: chân tường thân', xc: xThan, y0: p.hb, loads: [
      { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr }].concat(earth(p.Hth + p.Hd), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR - p.hb }]) };
    S.A = { name: 'A-A: đáy bệ', xc: p.Bb / 2, y0: 0, loads: [
      { id: 'DC', name: 'Bệ mố', t: 'V', v: W.foot, x: p.Bb / 2 }, { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr },
      { id: 'EV', name: 'Đất đắp trên gót bệ EV', t: 'V', v: heel * (H - p.hb) * p.gs, x: p.toe + p.tw + heel / 2 },
      { id: 'VS', name: 'Tải chất thêm đứng VS', t: 'V', v: heel * heq(H) * p.gs, x: p.toe + p.tw + heel / 2 }].concat(earth(H), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR }]) };
    return { k: k, H: H, S: S, W: W, heel: heel, xr: xr };
  }
  var GAM = {
    CD1min: { DC: 0.9, DW: 0.65, EH: 1.5, EV: 1, LL: 0, LS: 1.75, VS: 0, BR: 1.75 },
    CD1: { DC: 1.25, DW: 1.5, EH: 1.5, EV: 1.35, LL: 1.75, LS: 1.75, VS: 1.75, BR: 1.75 },
    SD1: { DC: 1, DW: 1, EH: 1, EV: 1, LL: 1, LS: 1, VS: 1, BR: 1 }
  };
  function combine(sec, g) {
    var N = 0, Hh = 0, M = 0, rows = [];
    sec.loads.forEach(function (l) {
      var f = g[l.id], fv = f * l.v;
      if (l.t === 'V') { N += fv; M += fv * (sec.xc - l.x); rows.push([l.name, l.id, l.v, f, fv, l.x, fv * (sec.xc - l.x)]); }
      else { Hh += fv; M += fv * l.z; rows.push([l.name, l.id, l.v, f, fv, l.z, fv * l.z]); }
    });
    return { N: N, H: Hh, M: M, rows: rows };
  }

  /* Bệ mố: phản lực hai hàng cọc (xf, xb tính từ mép trước bệ) và nội lực tại D-D (mép trước tường thân), E-E (mép sau tường thân), trên 1 m bề rộng. M > 0: thớ dưới chịu kéo */
  function be(p, g) {
    var m = model(p), c = combine(m.S.A, g), xc = p.Bb / 2, df = xc - p.xf, db = xc - p.xb;
    var Rb = (c.N * df - c.M) / (df - db), Rf = c.N - Rb;
    var xE = p.toe + p.tw, heel = p.Bb - xE, Hh = m.H - p.hb;
    var Wt = p.toe * p.hb * p.gc, Wh = heel * p.hb * p.gc, We = heel * Hh * p.gs, Vs = heel * heq(m.H) * p.gs;
    var MD = 0, VD = -g.DC * Wt, ME = 0, VE = 0, R = [[p.xf, Rf], [p.xb, Rb]];
    MD = -g.DC * Wt * p.toe / 2;
    R.forEach(function (r) { if (r[0] < p.toe) { MD += r[1] * (p.toe - r[0]); VD += r[1]; } });
    ME = -(g.DC * Wh + g.EV * We + g.VS * Vs) * heel / 2; VE = -(g.DC * Wh + g.EV * We + g.VS * Vs);
    R.forEach(function (r) { if (r[0] > xE) { ME += r[1] * (r[0] - xE); VE += r[1]; } });
    return { N: c.N, H: c.H, M: c.M, Rf: Rf, Rb: Rb, MD: MD, VD: VD, ME: ME, VE: VE, Wt: Wt, Wh: Wh, We: We, Vs: Vs };
  }

/* ---------- Số liệu cầu ví dụ và mố ---------- */
const L = 32.4, Bw = 11, NL = 2, IM = 0.33;
const Rt = 145 + 145 * (L - 4.3) / L + 35 * (L - 8.6) / L, R2 = 110 + 110 * (L - 1.2) / L, Rl = 9.3 * L / 2;
const R1 = Math.max(Rt, R2) * (1 + IM) + Rl, Rpl = 3 * 1 * 2 * L / 2;
const qdc = 13.84 * 5 + 0.2 * 11 * 24.5 + 4 + 12, qdw = 0.075 * 10 * 22.5;
const BR1 = Math.max(0.25 * 325, 0.25 * 220, 0.05 * (325 + 9.3 * L), 0.05 * (220 + 9.3 * L));
const P = { Bb: 5.5, hb: 1.5, toe: 1.5, tw: 1.6, Hth: 4, tdu: 0.5, Hd: 2, gs: 18, phi: 30, gc: 24.5, mode: 'ka', xf: 1, xb: 4.5,
  Ndc: qdc * L / 2 / Bw, Ndw: qdw * L / 2 / Bw, Nll: (NL * R1 + Rpl) / Bw, Hbr: NL * BR1 / Bw };
const MD0 = model(P), SA = MD0.S.A, SB = MD0.S.B, SCc = MD0.S.C;
const cmb = function (s, g) { return combine(MD0.S[s], GAM[g]); };
const BA = be(P, GAM.CD1), BAm = be(P, GAM.CD1min), BAs = be(P, GAM.SD1);
/* uốn - cắt dải 1 m (mm, kN, MPa) */
function flex(Mu, h, cov, dia, s, fc, fy, Vu) {
  const b = 1000, d = h - cov - dia / 2, As = Math.PI * dia * dia / 4 * b / s, a = As * fy / (0.85 * fc * b);
  const b1 = Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)), c = a / b1, et = 0.003 * (d / c - 1);
  const phi = Math.max(0.75, Math.min(0.9, 0.75 + 0.15 * (et - 0.002) / 0.003)), Mn = As * fy * (d - a / 2) / 1e6, Mr = phi * Mn;
  const fr = 0.63 * Math.sqrt(fc), Mcr = fr * b * h * h / 6 / 1e6, Mneed = Math.min(1.2 * Mcr, 1.33 * Mu);
  const dv = Math.max(0.9 * d, 0.72 * h, d - a / 2), Vc = 0.083 * 2 * Math.sqrt(fc) * b * dv / 1000, Vr = 0.9 * Vc;
  return { d: d, As: As, a: a, c: c, b1: b1, et: et, phi: phi, Mn: Mn, Mr: Mr, fr: fr, Mcr: Mcr, Mneed: Mneed, dv: dv, Vr: Vr, Mu: Mu, Vu: Vu };
}
const wl = 3.0, zw = P.Hth + P.Hd, pEH = MD0.k * P.gs * zw, pLS = MD0.k * P.gs * heq(zw);
const MuW = (1.5 * pEH + 1.75 * pLS) * wl * wl / 2, VuW = (1.5 * pEH + 1.75 * pLS) * wl;
const FB = flex(cmb('B', 'CD1').M, 1600, 75, 22, 200, 30, 400, cmb('B', 'CD1').H);
const FW = flex(MuW, 500, 60, 20, 150, 30, 400, VuW);
const FD = flex(BA.MD, 1500, 100, 25, 300, 30, 400, BA.VD);
const FE = flex(-BAm.ME, 1500, 75, 16, 200, 30, 400, -BAm.VE);

function vn(x, d) { return x.toFixed(d).replace('.', ','); }
function box(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }

GeoAnim.register('ch08_cau_tao_mo', {
  bbox: [-5, 9, 11, -1],
  build: function (S, K) {
    var Hd = 0.1 + 1.65 + 0.2 + 0.075, top = 5.5 + Hd, H = P.hb + P.Hth + P.Hd;
    var W1 = P.Bb * P.hb * P.gc, W2 = P.tw * P.Hth * P.gc, W3 = P.tdu * P.Hd * P.gc, W = W1 + W2 + W3;
    var xG = (W1 * P.Bb / 2 + W2 * (P.toe + P.tw / 2) + W3 * (P.toe + P.tw - P.tdu / 2)) / W;
    var yG = (W1 * 0.75 + W2 * (1.5 + 2) + W3 * (5.5 + 1)) / W;
    var foot = S.polygon(box(0, 0, P.Bb, P.hb), { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var pile1 = S.polygon(box(0.5, -1, 1.5, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.2, dash: 6 });
    var pile2 = S.polygon(box(4, -1, 5, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.2, dash: 6 });
    var stem = S.polygon(box(1.5, 1.5, 3.1, 5.5), { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var bw = S.polygon(box(2.6, 5.5, 3.1, top), { color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var ped = S.polygon(box(1.7, 5.5, 2.4, 5.6), { color: K.yellow, fill: K.yellow, fillOpacity: 0.6 });
    var girder = S.polygon(box(-4.5, 5.6, 2.5, 7.25), { color: K.white, fill: K.white, fillOpacity: 0.12 });
    var slab = S.polygon(box(-4.5, 7.25, 2.5, top), { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var soil = S.polygon([[3.1, 1.5], [10.8, 1.5], [10.8, top], [3.1, top]], { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 1.5, dash: 6 });
    var road = S.polyline([[3.1, top], [10.8, top]], { color: K.grey, width: 3 });
    var lFoot = S.text([-0.3, 0.75], 'bệ mố', { color: K.blue, anchor: 'right', size: 0.95 });
    var lPile = S.text([1.8, -0.5], 'cọc', { color: K.muted, anchor: 'left', size: 0.95 });
    var lStem = S.text([1.25, 3.5], 'tường thân', { color: K.green, anchor: 'right', size: 0.95 });
    var lBw = S.text([3.4, 6.5], 'tường đỉnh', { color: K.orange, anchor: 'left', size: 0.95 });
    var lPed = S.text([1.25, 5.05], 'đá kê gối', { color: K.yellow, anchor: 'right', size: 0.95 });
    var lGir = S.text([-1.5, 6.4], 'dầm I', { color: K.white, size: 0.95 });
    var lSoil = S.text([7, 3.5], 'đất đắp', { color: K.orange, size: 1 });
    var push = [3, 4.5, 6].map(function (y) { return S.arrow([5, y], [3.2, y], { color: K.red, width: 3 }); });
    var lPush = S.text([5.2, 4.9], 'đất đẩy', { color: K.red, anchor: 'left', size: 0.9 });
    var down = S.arrow([2.05, 8.7], [2.05, 7.7], { color: K.blue, width: 4 });
    var lDown = S.text([2.35, 8.5], 'phản lực của nhịp', { color: K.blue, anchor: 'left', size: 0.9 });
    var dimH = S.arrow([9.7, 0], [9.7, H], { color: K.yellow, width: 2 });
    var dimH2 = S.arrow([9.7, H], [9.7, 0], { color: K.yellow, width: 2 });
    var tH = S.tex([9.4, 0.9], 'H = ' + S.fmt(H, 1) + '\\text{ m}', { color: K.yellow, size: 0.85, anchor: 'right' });
    var dimB = S.arrow([0, -0.65], [P.Bb, -0.65], { color: K.yellow, width: 2 });
    var dimB2 = S.arrow([P.Bb, -0.65], [0, -0.65], { color: K.yellow, width: 2 });
    var tB = S.tex([2.75, -0.3], 'B_b = ' + S.fmt(P.Bb, 1) + ' \\approx ' + S.fmt(P.Bb / H, 2) + 'H', { color: K.yellow, size: 0.8 });
    var dimD = S.arrow([3.6, 5.5], [3.6, top], { color: K.yellow, width: 2 });
    var dimD2 = S.arrow([3.6, top], [3.6, 5.5], { color: K.yellow, width: 2 });
    var tD = S.tex([3.9, 6.55], 'H_d \\approx ' + S.fmt(Hd, 2), { color: K.yellow, size: 0.8, anchor: 'left' });
    var w1 = S.tex([2.75, 0.75], S.fmt(W1, 1), { color: K.white, size: 0.85 });
    var w2 = S.tex([2.3, 3.5], S.fmt(W2, 1), { color: K.white, size: 0.85 });
    var w3 = S.tex([3.4, 5.9], S.fmt(W3, 1), { color: K.white, size: 0.85, anchor: 'left' });
    var G = S.point(function () { return [xG, yG]; }, { color: K.red, r: 6, label: 'G', labelDir: [0.4, 0.4] });
    var tW = S.tex([-4.7, 3.6], 'W = \\sum W_i = ' + S.fmt(W, 1) + '\\ \\text{kN/m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tG = S.tex([-4.7, 2.6], 'x_G = ' + S.fmt(xG, 2) + '\\ \\text{m}', { color: K.red, size: 0.85, anchor: 'left' });
    // mố vùi
    var cap = S.polygon(box(0.8, 4.3, 3.1, 5.5), { color: K.green, fill: K.green, fillOpacity: 0.35 });
    var col = S.polygon(box(1.4, -1, 2.5, 4.3), { color: K.blue, fill: K.blue, fillOpacity: 0.25, dash: 6 });
    var soil2 = S.polygon([[0.8, 5.3], [-4.8, 1.57], [-4.8, -1], [10.8, -1], [10.8, top], [3.1, top], [3.1, 5.3]], { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 1.5, dash: 6 });
    var slope = S.polyline([[0.8, 5.3], [-4.8, 1.57]], { color: K.orange, width: 3 });
    var lSlope = S.tex([-2.6, 2.1], '\\text{taluy } 1:1{,}5', { color: K.orange, size: 0.85 });
    var lCap = S.text([4.2, 4.9], 'xà mũ', { color: K.green, anchor: 'left', size: 0.95 });
    var lCol = S.text([4.2, 2.0], 'hàng cọc / cột', { color: K.blue, anchor: 'left', size: 0.95 });
    var dyn = [foot, pile1, pile2, stem, bw, soil, road, lFoot, lPile, lStem, lBw, lSoil, push, lPush, dimH, dimH2, tH, dimB, dimB2, tB, dimD, dimD2, tD, w1, w2, w3, G, tW, tG, lPed];

    S.step('Mố là "chân" ở đầu cầu. Nó đứng trên <b>cọc</b>; trên đầu cọc là <b>bệ mố</b>, tấm bê tông dày liên kết các đầu cọc.',
      [S.create([pile1, pile2]), S.create(foot, { delay: 0.5 }), S.write([lFoot, lPile], { delay: 1 })]);
    S.step('Từ bệ dựng lên <b>tường thân</b>, đỡ dầm qua <b>đá kê gối</b>. Đầu dầm tựa lên gối, không dính vào tường.',
      [S.create(stem), S.create(ped, { delay: 0.8 }), S.create([girder, slab], { delay: 1.2 }), S.write([lStem, lPed, lGir], { delay: 1.5 })]);
    S.step('Phía sau đầu dầm là <b>tường đỉnh</b>, cao bằng gối + dầm + bản + lớp phủ: $H_d = 0{,}1 + 1{,}65 + 0{,}2 + 0{,}075 \\approx ' + S.fmt(Hd, 2) + '$ m.',
      [S.create(bw), S.write(lBw, { delay: 0.8 }), S.write(tD, { delay: 1.4 }), S.create([dimD, dimD2], { delay: 1.2 })]);
    S.step('Mố phải làm <b>hai việc</b>: đỡ nhịp (phản lực từ trên đè xuống) và chắn đất đường đầu cầu (đất đẩy ngang vào tường).',
      [S.fadeIn(soil), S.create(road), S.write(lSoil, { delay: 0.5 }), S.lag(S.create(push, { dur: 0.7 }), 0.25, 0.8), S.write(lPush, { delay: 1.6 }), S.create(down, { delay: 2 }), S.write(lDown, { delay: 2.4 })], { wait: 1.2 });
    S.step('Kích thước sơ bộ theo kinh nghiệm: bề rộng bệ $B_b$ khoảng $0{,}5$–$0{,}8$ lần tổng chiều cao $H = ' + S.fmt(H, 1) + '$ m. Ở đây $B_b / H = ' + S.fmt(P.Bb / H, 2) + '$, đạt.',
      [S.fadeOut([push, lPush, down, lDown, dimD, dimD2, tD].reduce(function (a, b) { return a.concat(b); }, [])), S.create([dimB, dimB2, dimH, dimH2]), S.write([tB, tH], { delay: 0.8 })]);
    S.step('Trọng lượng bản thân trên 1 m bề rộng ($\\gamma_c = 24{,}5$ kN/m³): bệ ' + vn(W1, 1) + ', tường thân ' + vn(W2, 1) + ', tường đỉnh ' + vn(W3, 1) + ' kN/m.',
      [S.fadeOut([dimB, dimB2, dimH, dimH2, tB, tH, lSoil]), S.write([w1, w2, w3], { delay: 0.5 }), S.write(tW, { delay: 1.5 })]);
    S.step('Hợp lực $W = ' + S.fmt(W, 1) + '$ kN/m đặt tại <b>trọng tâm G</b>, cách mép trước bệ $x_G = ' + S.fmt(xG, 2) + '$ m. Điểm này dùng cho kiểm toán ổn định về sau.',
      [S.create(G), S.write(tG, { delay: 0.6 }), S.indicate(G, { delay: 1 })]);
    S.step('Kiểu thứ hai là <b>mố vùi</b>: xà mũ kê trên hàng cọc, chôn trong nón đất taluy 1:1,5, không có tường thân cao. Hợp cho nền đắp thấp, nhịp nhỏ.',
      [S.fadeOut([foot, pile1, pile2, stem, bw, soil, road, lFoot, lPile, lStem, lBw, lPed, w1, w2, w3, G, tW, tG]), S.fadeIn(soil2, { delay: 0.6 }), S.create([cap, col, slope], { delay: 0.8 }), S.write([lCap, lCol, lSlope], { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> mố chữ U (bệ, tường thân, tường đỉnh, tường cánh) dùng khi đường đắp cao; mố vùi dùng khi đắp thấp. Cả hai đều đỡ dầm và chắn đất.',
      [S.indicate([cap, col], { dur: 1.2 })], { wait: 1.5 });
  }
});

})();
