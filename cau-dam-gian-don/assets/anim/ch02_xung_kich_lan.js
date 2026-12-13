/* Hoạt hình ch02 bài 3: xung kích IM, hệ số làn m, tải trọng người đi bộ */
GeoAnim.register('ch02_xung_kich_lan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var Pt = 35 + 145 + 145, IM = 0.33, sc = 60;
    var w = 10.5, N = Math.floor(w / 3.5), mk = { 1: 1.2, 2: 1.0, 3: 0.85 };
    var L = 32.4, ped = 3.0 * 1.0 * L * L / 8;
    function rect(x0, y0, x1, y1, col, op) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: col, fill: col, fillOpacity: op || 0.45, width: 2 }); }

    var xS = -6 + Pt / sc, xD = xS + Pt * IM / sc;
    var bS = rect(-6, 1.6, xS, 2.6, K.blue), bD = rect(xS, 1.6, xD, 2.6, K.orange);
    var tS = S.tex([-6 + Pt / sc / 2, 3.1], '\\text{xe tải}: ' + Pt + '\\ \\text{kN}', { color: K.blue, size: 0.9 });
    var tD = S.tex([(xS + xD) / 2 + 0.4, 3.1], '+\\,' + f(Pt * IM, 1), { color: K.orange, size: 0.9 });
    var tIM = S.tex([0, 0.5], 'IM = 33\\%:\\quad ' + Pt + '\\cdot 1{,}33 = ' + f(Pt * (1 + IM), 1) + '\\ \\text{kN}', { color: K.yellow, size: 1.05 });
    var tLn = S.tex([0, -0.6], '\\text{Tải trọng làn và người đi bộ: không nhân IM}', { color: K.muted, size: 0.85 });

    var base = -3.2, hk = 1.5, cx = [-4.5, 0, 4.5], bars = [], vals = [], names = [];
    [1, 2, 3].forEach(function (k, i) {
      var v = k * mk[k];
      bars.push(rect(cx[i] - 1.1, base, cx[i] + 1.1, base + v * hk, k === N ? K.yellow : K.green, k === N ? 0.5 : 0.35));
      vals.push(S.tex([cx[i], base + v * hk + 0.4], k + '\\cdot ' + f(mk[k], 2) + ' = ' + f(v, 2), { color: k === N ? K.yellow : K.green, size: 0.9 }));
      names.push(S.tex([cx[i], base - 0.6], k + '\\ \\text{làn},\\ m = ' + f(mk[k], 2), { color: K.muted, size: 0.8 }));
    });
    var tN = S.tex([0, 4.2], 'w = ' + f(w, 1) + '\\ \\text{m}\\ \\Rightarrow\\ N = \\lfloor w/3{,}5\\rfloor = ' + N, { color: K.white, size: 1 });
    var tE = S.tex([0, 3.3], 'E = \\max_k\\ k\\,m_k\\,E_1', { color: K.yellow, size: 1.05 });
    var tP = S.tex([0, 1.3], 'q = 3{,}0\\,b_{l\\hat e}\\ \\text{kN/m}\\ \\Rightarrow\\ M = qL^2/8 = ' + f(ped, 1) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}\\ (b=1\\text{ m})', { color: K.pink, size: 0.85 });
    var tF = S.tex([0, -0.4], 'E_{LL+IM} = (1+IM)\\,E_{xe} + E_{\\text{làn}}', { color: K.yellow, size: 1.05 });

    S.step('Bánh xe nảy khi qua khe co giãn, nên tác dụng động lớn hơn tĩnh. Xe tải thiết kế nặng $' + Pt + '$ kN (thanh xanh dương).',
      [S.create(bS), S.write(tS, { delay: 0.6 })]);
    S.step('Tiêu chuẩn cộng thêm <b>lực xung kích</b> $IM = 33\\%$ (thanh cam): xe tải thành $' + f(Pt * (1 + IM), 1) + '$ kN. Chỉ xe mới nhân $IM$.',
      [S.create(bD), S.write(tD, { delay: 0.5 }), S.write(tIM, { delay: 1 }), S.write(tLn, { delay: 1.6 })]);
    S.step('Mặt khác, không phải làn nào cũng đầy xe nặng cùng lúc. Với bề rộng xe chạy $' + f(w, 1) + '$ m có $N = ' + N + '$ làn thiết kế.',
      [S.fadeOut([bS, bD, tS, tD, tIM, tLn], { dur: 0.5 }), S.write(tN, { delay: 0.6 })]);
    S.step('Nhiều làn cùng chất tải thì nhân <b>hệ số làn</b> $m$: $1{,}20$; $1{,}00$; $0{,}85$. Tổng nội lực của $k$ làn tỉ lệ với $k\\,m_k$.',
      [S.lag(S.create(bars), 0.3), S.lag(S.fadeIn(names), 0.3, 0.8), S.lag(S.write(vals), 0.3, 1.2)], { wait: 1 });
    S.step('Ta xét $k = 1,\\dots,N$ và lấy giá trị lớn nhất: ở đây $k = ' + N + '$ cho $' + f(N * mk[N], 2) + '$ lần nội lực một làn.',
      [S.indicate(bars[N - 1]), S.indicate(vals[N - 1], { delay: 0.3 }), S.write(tE, { delay: 0.6 })], { wait: 1 });
    S.step('Lề người đi rộng hơn $0{,}6$ m chịu $3{,}0$ kN/m² rải đều, cũng không nhân $IM$. Với lề $1$ m, nhịp $32{,}4$ m: $M = ' + f(ped, 1) + '$ kN·m.',
      [S.fadeOut([bars, vals, names, tN, tE].reduce(function (a, b) { return a.concat(b); }, []), { dur: 0.5 }), S.write(tP, { delay: 0.6 })]);
    S.step('<b>Tóm lại:</b> xe nhân $(1+IM)$, tải làn và người đi bộ giữ nguyên; nhiều làn nhân $m$ rồi lấy trường hợp bất lợi nhất.',
      [S.write(tF, { delay: 0.2 }), S.indicate(tF, { delay: 1.2 })], { wait: 1.5 });
  }
});
