/* Hoạt hình ch08_tai_trong_mo: phản lực gối và tải trọng lên mố (chương 8, số liệu cầu ví dụ) */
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

function box(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }

GeoAnim.register('ch08_tai_trong_mo', {
  bbox: [-3, 9, 15, -2.4],
  build: function (S, K) {
    var sx = 11 / L, x0 = 0.5, yb = 3;
    var Rtr = Rt, Rta = R2, Rln = Rl, Rtot = R1;
    var Ndc = P.Ndc, Ndw = P.Ndw, Nll = P.Nll, Hbr = P.Hbr;
    var beam = S.polygon(box(x0, yb, x0 + L * sx, yb + 0.5), { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var supA = S.polygon([[x0, yb], [x0 - 0.35, yb - 0.6], [x0 + 0.35, yb - 0.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.4 });
    var supB = S.polygon([[x0 + L * sx, yb], [x0 + L * sx - 0.35, yb - 0.6], [x0 + L * sx + 0.35, yb - 0.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.4 });
    var lL = S.tex([x0 + L * sx / 2, yb - 1.1], 'L = ' + S.fmt(L, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    var ax = [[0, 145], [4.3, 145], [8.6, 35]];
    var axs = ax.map(function (a) { return S.arrow([x0 + a[0] * sx, yb + 0.5 + 0.6 + a[1] / 145 * 1.2], [x0 + a[0] * sx, yb + 0.5], { color: K.green, width: 4 }); });
    var axl = ax.map(function (a) { return S.tex([x0 + a[0] * sx, yb + 0.5 + 0.6 + a[1] / 145 * 1.2 + 0.5], a[1] + '', { color: K.green, size: 0.8 }); });
    var lTruck = S.text([x0 + 5.2, yb + 2.6], 'xe tải thiết kế (kN)', { color: K.green, size: 0.9, anchor: 'left' });
    var rA = S.arrow([x0, yb - 0.6 - 1.6], [x0, yb - 0.6], { color: K.red, width: 5 });
    var lRt = S.tex([x0 + 0.4, yb - 2.1], 'R_{xe} = ' + S.fmt(Rtr, 1) + '\\ \\text{kN}', { color: K.red, size: 0.85, anchor: 'left' });
    var cmp = S.tex([6.2, 7.3], 'R_{xe} = ' + S.fmt(Rtr, 1) + ' > R_{2\\ trục} = ' + S.fmt(Rta, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.85 });
    var lane = S.polygon(box(x0, yb + 0.5, x0 + L * sx, yb + 1.0), { color: K.purple, fill: K.purple, fillOpacity: 0.35, width: 1.5 });
    var lLane = S.tex([x0 + 8, yb + 1.45], 'q = 9{,}3\\ \\text{kN/m}\\ \\Rightarrow\\ R_{làn} = ' + S.fmt(Rln, 1) + '\\ \\text{kN}', { color: K.purple, size: 0.8 });
    var tR1 = S.tex([6.2, 7.6], 'R_1 = ' + S.fmt(Rtr, 1) + '\\cdot 1{,}33 + ' + S.fmt(Rln, 1) + ' = ' + S.fmt(Rtot, 1) + '\\ \\text{kN}', { color: K.red, size: 0.95 });
    var tD = S.tex([12.2, 1.4], 'DC:\\ ' + S.fmt(Ndc, 1) + '\\ \\text{kN/m}', { color: K.blue, size: 0.85, anchor: 'right' });
    var tW = S.tex([12.2, 0.4], 'DW:\\ ' + S.fmt(Ndw, 1) + '\\ \\text{kN/m}', { color: K.teal, size: 0.85, anchor: 'right' });
    var tL = S.tex([12.2, -0.6], 'LL+IM+PL:\\ ' + S.fmt(Nll, 1) + '\\ \\text{kN/m}', { color: K.red, size: 0.85, anchor: 'right' });
    var tB = S.tex([12.2, -1.6], 'BR:\\ ' + S.fmt(Hbr, 1) + '\\ \\text{kN/m}', { color: K.orange, size: 0.85, anchor: 'right' });
    var tDiv = S.tex([4.0, 0.6], '\\text{chia cho } B_w = ' + Bw + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    S.step('Nhịp giản đơn dài $L = ' + S.fmt(L, 1) + '$ m tựa lên hai mố. Mố đầu cầu nhận <b>phản lực gối</b> từ nhịp.',
      [S.create([beam, supA, supB]), S.write(lL, { delay: 0.8 })]);
    S.step('Phản lực gối lớn nhất khi xe <b>đặt sát gối</b>: trục nặng 145 kN trên gối, trục thứ hai cách 4,3 m, trục 35 kN cách 8,6 m.',
      [S.lag(S.create(axs), 0.3), S.lag(S.write(axl), 0.3, 0.4), S.write(lTruck, { delay: 1 })]);
    S.step('Cân bằng mô men quanh gối kia: $R = 145 + 145\\,\\tfrac{L-4{,}3}{L} + 35\\,\\tfrac{L-8{,}6}{L} = ' + S.fmt(Rtr, 1) + '$ kN.',
      [S.create(rA), S.write(lRt, { delay: 0.6 })]);
    S.step('Xe hai trục cho $R = ' + S.fmt(Rta, 1) + '$ kN, nhỏ hơn, nên <b>xe tải</b> quyết định.',
      [S.write(cmp)]);
    S.step('Cộng tải làn $9{,}3$ kN/m trên cả nhịp, $R_{làn} = 9{,}3L/2 = ' + S.fmt(Rln, 1) + '$ kN. Xe nhân thêm hệ số xung kích $1 + IM = 1{,}33$.',
      [S.fadeOut(cmp), S.fadeIn(lane), S.write(lLane, { delay: 0.6 }), S.write(tR1, { delay: 1.4 })]);
    S.step('Tĩnh tải: $DC = ' + S.fmt(Ndc, 1) + '$, $DW = ' + S.fmt(Ndw, 1) + '$ kN/m; hoạt tải $LL+IM+PL = ' + S.fmt(Nll, 1) + '$ kN/m; lực hãm $BR = ' + S.fmt(Hbr, 1) + '$ kN/m. Đó là tải trên <b>1 m bề rộng mố</b>.',
      [S.fadeOut([axs, axl, lTruck, lane, lLane, lRt, rA, tR1, lL]), S.write([tD, tW, tL, tB], { delay: 0.5 }), S.write(tDiv, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> phản lực gối = (xe tải đặt sát gối $\\times 1{,}33$) + tải làn + tĩnh tải, rồi chia cho bề rộng mố $B_w$ để có tải trên 1 m.',
      [S.indicate([tD, tW, tL], { dur: 1.2 })], { wait: 1.5 });
  }
});
})();
