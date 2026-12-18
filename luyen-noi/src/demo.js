/* LuyenNoi — demo mode: runs the whole flow without keys, microphone or network (sample answers, sample scores).
 * Used when no key is entered yet, so the screens can be tried before getting keys. Nothing here is a real assessment. */
(function (root) {
  "use strict";
  var LN = root.LN;

  var ANSWERS = {
    1: [
      "Um, yes, I work as a structural engineer. I mainly, uh, design bridges and steel structures, and recently I also do some lifting calculation for heavy equipment.",
      "Well, I think the most challenging part is the deadline. Sometimes the site need the drawings very fast, so I have to, um, work overtime.",
      "Yes, I like my hometown very much because it is peaceful and the food is very delicious, but it doesn't have many job for engineer."
    ],
    2: [
      "OK, I'd like to talk about a bridge project that I'm really proud of. It was, um, a construction stage analysis for a bridge in the Mekong Delta last year. I worked with a small team, uh, three engineers and my manager. My role was to build the model in midas Civil and check the stresses in each stage of construction. The most difficult thing was the temporary supports, because, you know, if we calculate wrong, the structure can be unsafe. We spend many nights to check the results. Finally, the bridge was built safely and on time, and the client was very satisfied. I'm proud of it because it was the first time I was responsible for such an important part, and I learned a lot about how real structures behave."
    ],
    3: [
      "In my opinion, teamwork is successful when everyone understand their role clearly. For example, in my company, um, each engineer is responsible for one part, and we have a short meeting every morning, so the problems are solved quickly.",
      "I think yes, but with support. Young people are, uh, very creative and they learn fast, but if they don't have a mentor, they can make serious mistakes, especially in engineering."
    ]
  };

  function sampleAnswer(part, i) {
    var list = ANSWERS[part] || ANSWERS[1];
    return list[(i || 0) % list.length];
  }

  /** Fake transcription result with word timings (so the fluency numbers can be shown). */
  function transcribe(part, i, durationMs) {
    var text = sampleAnswer(part, i);
    var words = text.split(/\s+/);
    var dur = Math.max(4, (durationMs || 0) / 1000, words.length / 2.2);
    var step = dur / words.length;
    var t = 0.3;
    var timed = words.map(function (w, k) {
      var gap = /[,.]$/.test(words[k - 1] || "") && k % 5 === 0 ? 1.2 : 0.05;
      t += gap;
      var o = { word: w, start: Math.round(t * 100) / 100, end: Math.round((t + step * 0.8) * 100) / 100 };
      t += step * 0.8;
      return o;
    });
    return { text: text, words: timed, segments: [], unclear: [], provider: "demo" };
  }

  var FEEDBACK = {
    band: { fc: 6, lr: 6, gra: 5.5, p: 6 },
    summaryVi: "(Minh hoạ) Bạn trả lời đúng ý, có ví dụ thật từ công việc. Lỗi lớn nhất là chia động từ (the site need, everyone understand) và dùng từ còn đơn giản.",
    strengths: ["Trả lời thẳng vào câu hỏi, có ví dụ cụ thể từ công việc", "Dùng được từ chuyên ngành đúng chỗ (construction stage, temporary supports)"],
    grammar: [
      { wrong: "the site need the drawings", right: "the site needs the drawings", whyVi: "Chủ ngữ số ít → động từ thêm -s." },
      { wrong: "doesn't have many job for engineer", right: "doesn't have many jobs for engineers", whyVi: "many + danh từ số nhiều." },
      { wrong: "We spend many nights to check", right: "We spent many nights checking", whyVi: "Kể chuyện quá khứ dùng quá khứ; spend time + V-ing." }
    ],
    vocabulary: [
      { used: "very fast", better: "on a tight deadline", whyVi: "Collocation tự nhiên khi nói về áp lực thời gian." },
      { used: "very satisfied", better: "really pleased with the outcome", whyVi: "Đa dạng hơn, nghe tự nhiên khi nói." }
    ],
    pronunciation: [
      { word: "structures", tipVi: "Đọc rõ âm cuối /ʃəz/: /ˈstrʌk.tʃəz/, đừng nuốt -s." },
      { word: "analysis", tipVi: "Trọng âm âm 2: /əˈnæl.ə.sɪs/." }
    ],
    fluencyVi: "(Minh hoạ) Tốc độ ổn, có vài chỗ ngừng dài trước từ khó và dùng 'um/uh' khá nhiều. Thử dùng cụm câu giờ như 'Let me think…' thay cho 'um'.",
    improved: "Sure. I'm a structural engineer, so most of my work involves designing bridges and steel structures. Recently I've also been doing lifting calculations for heavy equipment, which I find really interesting because every lift is a bit different.",
    phrases: [{ en: "most of my work involves…", vi: "phần lớn công việc của tôi là…" }, { en: "on a tight deadline", vi: "gấp rút về thời hạn" }, { en: "I find it really interesting because…", vi: "tôi thấy nó rất thú vị vì…" }],
    nextVi: "Lần sau, kiểm tra động từ sau chủ ngữ số ít (he/she/it/the site) khi nói.",
    nextBandVi: "(Minh hoạ) Câu này ở khoảng band 6 vì ý rõ nhưng ngữ pháp còn sai cơ bản và từ còn đơn giản. Hãy nói đúng thì quá khứ khi kể chuyện và thay 'very + tính từ' bằng 1–2 collocation."
  };

  function report(count) {
    var per = [];
    for (var i = 1; i <= count; i++) per.push({ i: i, noteVi: "(Minh hoạ) Ý rõ, cần mở rộng thêm 1–2 câu và sửa chia động từ." });
    return {
      fc: { band: 6, commentVi: "(Minh hoạ) Nói được đoạn dài, nối ý bằng because/so khá đều, nhưng còn nhiều 'um' và ngừng trước từ khó." },
      lr: { band: 6, commentVi: "(Minh hoạ) Từ chuyên ngành tốt; từ thông dụng còn lặp (very, many). Cần thêm collocation." },
      gra: { band: 5.5, commentVi: "(Minh hoạ) Có câu phức nhưng sai chia động từ và thì quá khứ khá thường xuyên." },
      p: { band: 6, commentVi: "(Minh hoạ) Dễ hiểu; hay mất âm cuối (-s, -ed) và trọng âm từ nhiều âm tiết." },
      summaryVi: "(Minh hoạ — đây không phải điểm thật) Trình độ khoảng 6.0. Để lên 7.0 cần giảm lỗi ngữ pháp cơ bản, dùng nhiều collocation hơn và giữ nhịp nói đều.",
      strengths: ["Ý tưởng rõ, có ví dụ thật", "Dám nói dài ở Part 2"],
      priorities: [
        { titleVi: "Chia động từ và thì quá khứ", howVi: "Mỗi ngày kể lại 1 việc hôm qua trong 1 phút, ghi âm rồi nghe lại tìm lỗi -s/-ed.", example: "We spend many nights → We spent many nights" },
        { titleVi: "Thay 'um/uh' bằng cụm câu giờ", howVi: "Học 5 cụm: Let me think…, That's an interesting question…, Well, to be honest…", example: "Um, I think → Well, to be honest, I think" },
        { titleVi: "Collocation thay cho 'very'", howVi: "Mỗi tuần học 10 collocation theo chủ đề công việc.", example: "very fast → on a tight deadline" }
      ],
      perAnswer: per,
      vocab: [
        { en: "meet a tight deadline", vi: "kịp thời hạn gấp", example: "We had to meet a tight deadline for the drawings." },
        { en: "be responsible for", vi: "chịu trách nhiệm", example: "I was responsible for the construction stage analysis." },
        { en: "hands-on experience", vi: "kinh nghiệm thực tế", example: "The project gave me a lot of hands-on experience." }
      ],
      nextBandVi: "(Minh hoạ) Ngữ pháp 5.5 đang kéo điểm chung xuống. Hãy sửa lỗi chia động từ và thì quá khứ cho đến khi gần như không còn, và nói Part 2 đủ 2 phút mà không ngừng dài."
    };
  }

  var CHAT = [
    { reply: "Hi! Nice to meet you. So, what kind of projects are you working on at the moment?", fix: null, tipVi: "" },
    { reply: "That sounds really interesting. What's the hardest part of checking a structure at each stage of construction?", fix: { wrong: "I am work on a bridge", right: "I'm working on a bridge", noteVi: "Việc đang làm → thì hiện tại tiếp diễn." }, tipVi: "Có thể nói: 'I'm in charge of…'" },
    { reply: "I can imagine! Do you think you'd like to work offshore one day, maybe in oil and gas?", fix: { wrong: "it make me tired", right: "it makes me tired", noteVi: "Chủ ngữ 'it' → động từ thêm -s." }, tipVi: "" }
  ];

  /** Demo shadowing: the model sentence with one word dropped and one changed, as a learner might say it. */
  function shadowTranscribe(ref, attempt) {
    var words = String(ref).split(/\s+/);
    if (attempt > 1) return ref.replace(/[.!?]$/, "");
    var swap = { "I'd": "I", "It's": "It", "it's": "it", "was": "is", "been": "be", "has": "have", "the": "a", "works": "work", "really": "very" };
    var changed = false;
    words = words.map(function (w) { if (!changed && swap[w]) { changed = true; return swap[w]; } return w; });
    if (words.length > 6) words.splice(Math.floor(words.length * 0.6), 1);
    return words.join(" ");
  }

  /** Demo feedback for one shadowed sentence, built from the word match so it points at real words. */
  function shadowFeedback(ref, align) {
    var off = (align && align.items || []).filter(function (x) { return x.op !== "ok" && x.ref; }).map(function (x) { return x.ref; });
    var w = off[0] || String(ref).split(/\s+/).filter(function (x) { return x.length > 5; })[0] || "structures";
    w = w.replace(/[^A-Za-z'-]/g, "");
    return {
      summaryVi: off.length ? "(Minh hoạ) Nhịp câu khá ổn, nhưng chỗ \"" + w + "\" chưa rõ nên máy nghe khác mẫu." : "(Minh hoạ) Câu này khớp tốt; chú ý giữ ngữ điệu xuống ở cuối câu.",
      sounds: [
        { word: w, ipa: "", issueVi: "(Minh hoạ) Âm cuối bị nuốt hoặc đọc lướt nên nghe thành từ khác.", fixVi: "Đọc chậm riêng từ này 3 lần, bật rõ âm cuối, rồi ghép lại vào cả câu." },
        { word: "the", ipa: "/ðə/", issueVi: "(Minh hoạ) Âm /ð/ dễ thành /d/ hoặc /z/.", fixVi: "Đặt đầu lưỡi giữa hai hàm răng, thổi nhẹ và rung dây thanh." }
      ],
      stressVi: "(Minh hoạ) Nhấn vào các từ mang nghĩa (danh từ, động từ chính), đọc nhẹ the/a/of/to.",
      linkingVi: "(Minh hoạ) Nối phụ âm cuối với nguyên âm đầu từ sau, ví dụ: work_on_it → /wɜː.kɒ.nɪt/.",
      intonationVi: "(Minh hoạ) Ngắt hơi sau cụm chủ ngữ: … / …, xuống giọng ở cuối câu kể.",
      tipVi: "(Minh hoạ) Nghe chậm một lần, nói theo từng cụm, rồi nói cả câu cùng lúc với mẫu.",
      band: off.length ? { p: 5.5, fc: 6 } : { p: 6.5, fc: 6.5 }
    };
  }

  function shadowReport() {
    return {
      p: { band: 6, commentVi: "(Minh hoạ) Dễ hiểu; hay mất âm cuối (-s, -ed, -t) và đọc đều các âm tiết nên trọng âm chưa rõ." },
      fc: { band: 6.5, commentVi: "(Minh hoạ) Theo kịp nhịp mẫu ở câu ngắn; câu dài bị ngắt giữa cụm và chậm hơn mẫu." },
      summaryVi: "(Minh hoạ — đây không phải điểm thật) Ước lượng từ bài nói theo, thường cao hơn khi tự nói khoảng 0.5 band.",
      priorities: [
        { titleVi: "Âm cuối", howVi: "Mỗi câu, gạch chân từ có âm cuối -s/-t/-d và đọc rõ trước khi nói cả câu.", example: "structures, worked, project" },
        { titleVi: "Ngắt theo cụm nghĩa", howVi: "Đánh dấu / ở chỗ mẫu ngắt hơi, nói từng cụm rồi mới nói liền.", example: "In my opinion, / teamwork is successful / when everyone understands their role." }
      ],
      nextBandVi: "(Minh hoạ) Bật rõ âm cuối ở mọi câu và nhấn đúng trọng âm từ nhiều âm tiết (structural, analysis)."
    };
  }

  /** Demo IPA for the words in the sample sentences (made offline from a pronouncing dictionary; the real app asks the AI). */
  var IPA = {"a":"ə","about":"əˈbaʊt","actually":"ˈæktʃuːəli","ago":"əˈɡəʊ","all":"ɔːl","also":"ˈɔːlsəʊ","alternative":"ɔːlˈtɜːnətɪv","an":"æn","analysis":"əˈnæləsəs","and":"ənd","are":"ɑː","as":"æz","at":"æt","away":"əˈweɪ","back":"bæk","be":"biː","because":"bɪˈkɔːz","been":"bɪn","before":"bɪˈfɔː","behave":"bɪˈheɪv","big":"bɪɡ","biggest":"ˈbɪɡəst","bit":"bɪt","bridge":"brɪdʒ","bridges":"ˈbrɪdʒəz","build":"bɪld","built":"bɪlt","but":"bʌt","buy":"baɪ","by":"baɪ","cables":"ˈkeɪbəlz","calculate":"ˈkælkjəleɪt","calculation":"kælkjəˈleɪʃən","calculations":"kælkjəˈleɪʃənz","can":"kæn","carry":"ˈkæri","catch":"kætʃ","challenging":"ˈtʃæləndʒɪŋ","change":"tʃeɪndʒ","changed":"tʃeɪndʒd","cheap":"tʃiːp","check":"tʃek","checking":"ˈtʃekɪŋ","chose":"tʃəʊz","cities":"ˈsɪtiz","city":"ˈsɪti","civil":"ˈsɪvəl","clearly":"ˈklɪəli","client":"ˈklaɪənt","coffee":"ˈkɑːfi","comes":"kʌmz","companies":"ˈkʌmpəniːz","company":"ˈkʌmpəni","completely":"kəmˈpliːtli","computer":"kəmˈpjuːtə","construction":"kənˈstrʌkʃən","convenient":"kənˈviːnjənt","could":"kʊd","couple":"ˈkʌpəl","creative":"kriˈeɪtɪv","days":"deɪz","deadline":"ˈdedlaɪn","deck":"dek","delicious":"dɪˈlɪʃəs","delta":"ˈdeltə","demanding":"dɪˈmændɪŋ","depends":"dɪˈpendz","design":"dɪˈzaɪn","difficult":"ˈdɪfəkəlt","do":"duː","doesn't":"ˈdʌzənt","don't":"dəʊnt","done":"dʌn","down":"daʊn","downside":"ˈdaʊnsaɪd","drawings":"ˈdrɔːɪŋz","during":"ˈdʊrɪŋ","each":"iːtʃ","elegant":"ˈeləɡənt","encourage":"enˈkɜːrɪdʒ","engineer":"endʒəˈnɪə","engineering":"endʒəˈnɪrɪŋ","engineers":"endʒəˈnɪəz","english":"ˈɪŋɡlɪʃ","enjoy":"enˈdʒɔɪ","enough":"ɪˈnʌf","equipment":"ɪˈkwɪpmənt","especially":"əˈspeʃli","even":"ˈiːvɪn","every":"ˈevəri","everyone":"ˈevriwʌn","exam":"ɪɡˈzæm","example":"ɪɡˈzæmpəl","expensive":"ɪkˈspensɪv","experience":"ɪkˈspɪriəns","fairly":"ˈfeəli","fascinated":"ˈfæsəneɪtəd","fast":"fæst","feel":"fiːl","feels":"fiːlz","few":"fjuː","fields":"fiːldz","finally":"ˈfaɪnəli","find":"faɪnd","first":"fɜːst","food":"fuːd","for":"fɔː","free":"friː","friends":"frendz","from":"frʌm","generally":"ˈdʒenərəli","give":"ɡɪv","go":"ɡəʊ","goes":"ɡəʊz","good":"ɡʊd","government":"ˈɡʌvəmənt","grew":"ɡruː","hand":"hænd","has":"hæz","have":"hæv","heavy":"ˈhevi","home":"həʊm","hometown":"ˈhəʊmtaʊn","honest":"ˈɑːnəst","honestly":"ˈɑːnəstli","hours":"ˈaʊəz","how":"haʊ","huge":"hjuːdʒ","i":"aɪ","i'd":"aɪd","i'm":"aɪm","i've":"aɪv","if":"ɪf","important":"ɪmˈpɔːtənt","improve":"ɪmˈpruːv","in":"ɪn","into":"ˈɪntu","invest":"ɪnˈvest","is":"ɪz","it":"ɪt","it's":"ɪts","job":"dʒɑːb","know":"nəʊ","laptop":"ˈlæptɑːp","last":"læst","lately":"ˈleɪtli","learn":"lɜːn","learned":"lɜːnd","leave":"liːv","let":"let","lifting":"ˈlɪftɪŋ","light":"laɪt","like":"laɪk","lines":"laɪnz","long":"lɔːŋ","looked":"lʊkt","lot":"lɑːt","main":"meɪn","mainly":"ˈmeɪnli","make":"meɪk","making":"ˈmeɪkɪŋ","malls":"mɔːlz","manager":"ˈmænədʒə","many":"ˈmeni","me":"miː","meeting":"ˈmiːtɪŋ","mekong":"ˈmeɪkɑːŋ","memorable":"ˈmemərəbəl","mentor":"ˈmentɔː","metro":"ˈmetrəʊ","midas":"ˈmaɪdəs","miles":"maɪlz","miss":"mɪs","mistakes":"mɪˈsteɪks","model":"ˈmɑːdəl","moments":"ˈməʊmənts","more":"mɔː","morning":"ˈmɔːnɪŋ","most":"məʊst","motorbikes":"ˈməʊtəbaɪks","move":"muːv","much":"mʌtʃ","mum":"mʌm","my":"maɪ","need":"niːd","never":"ˈnevə","new":"nuː","nights":"naɪts","nowadays":"ˈnaʊədeɪz","obvious":"ˈɑːbviəs","of":"ʌv","off":"ɔːf","offshore":"ɔːfˈʃɔː","ok":"əʊˈkeɪ","on":"ɑːn","one":"wʌn","opinion":"əˈpɪnjən","optimistic":"ɑːptəˈmɪstɪk","or":"ɔː","other":"ˈʌðə","over":"ˈəʊvə","overtime":"ˈəʊvətaɪm","own":"əʊn","part":"pɑːt","peaceful":"ˈpiːsfəl","people":"ˈpiːpəl","place":"pleɪs","pollution":"pəˈluːʃən","positive":"ˈpɑːzətɪv","powerful":"ˈpaʊəfəl","pretty":"ˈprɪti","problem":"ˈprɑːbləm","problems":"ˈprɑːbləmz","progress":"ˈprɑːɡres","project":"ˈprɑːdʒekt","projects":"ˈprɑːdʒekts","proud":"praʊd","public":"ˈpʌblɪk","question":"ˈkwestʃən","quickly":"ˈkwɪkli","quite":"kwaɪt","real":"riːl","really":"ˈrɪli","reason":"ˈriːzən","recently":"ˈriːsəntli","rely":"rɪˈlaɪ","responsible":"riˈspɑːnsəbəl","results":"rɪˈzʌlts","rewarding":"rɪˈwɔːdɪŋ","rice":"raɪs","river":"ˈrɪvə","rivers":"ˈrɪvəz","road":"rəʊd","roads":"rəʊdz","role":"rəʊl","run":"rʌn","safely":"ˈseɪfli","said":"sed","satisfied":"ˈsætəsfaɪd","saves":"seɪvz","say":"seɪ","screen":"skriːn","see":"siː","seeing":"ˈsiːɪŋ","serious":"ˈsɪriəs","shopping":"ˈʃɑːpɪŋ","short":"ʃɔːt","simple":"ˈsɪmpəl","simply":"ˈsɪmpli","site":"saɪt","situation":"sɪtʃuˈeɪʃən","small":"smɔːl","so":"səʊ","software":"ˈsɔːftweə","solution":"səˈluːʃən","solved":"sɑːlvd","some":"sʌm","sometimes":"səmˈtaɪmz","south":"saʊθ","spans":"spænz","speaking":"ˈspiːkɪŋ","spend":"spend","spending":"ˈspendɪŋ","spreadsheets":"ˈspredʃiːts","staff":"stæf","stage":"steɪdʒ","standing":"ˈstændɪŋ","stay":"steɪ","steel":"stiːl","still":"stɪl","street":"striːt","stresses":"ˈstresəz","struck":"strʌk","structural":"ˈstrʌktʃərəl","structure":"ˈstrʌktʃə","structures":"ˈstrʌktʃəz","studying":"ˈstʌdiɪŋ","successful":"səkˈsesfəl","such":"sʌtʃ","sunset":"ˈsʌnset","support":"səˈpɔːt","supports":"səˈpɔːts","surrounded":"səˈraʊndɪd","switch":"swɪtʃ","talk":"tɔːk","tall":"tɔːl","team":"tiːm","teamwork":"ˈtiːmwɜːk","technology":"tekˈnɑːlədʒi","temporary":"ˈtempəreri","that":"ðæt","that's":"ðæts","the":"ðə","their":"ðeə","these":"ðiːz","they":"ðeɪ","thing":"θɪŋ","things":"θɪŋz","think":"θɪŋk","thought":"θɔːt","three":"θriː","time":"taɪm","times":"taɪmz","tiring":"ˈtaɪrɪŋ","to":"tuː","too":"tuː","towers":"ˈtaʊəz","town":"taʊn","traffic":"ˈtræfɪk","transport":"trænˈspɔːt","trip":"trɪp","trust":"trʌst","try":"traɪ","turn":"tɜːn","twenty":"ˈtwenti","two":"tuː","uh":"ʌ","um":"ʌm","understand":"ʌndəˈstænd","unless":"ənˈles","unsafe":"ənˈseɪf","up":"ʌp","used":"juːzd","usually":"ˈjuːʒəwəli","very":"ˈveri","vietnam":"vietˈnɑːm","view":"vjuː","visit":"ˈvɪzɪt","visited":"ˈvɪzɪtɪd","was":"wɑːz","way":"weɪ","we":"wiː","week":"wiːk","weekends":"ˈwiːkendz","weight":"weɪt","well":"wel","were":"wɜː","what":"wʌt","when":"wen","whenever":"weˈnevə","whole":"həʊl","wide":"waɪd","will":"wɪl","with":"wɪð","won't":"wəʊnt","work":"wɜːk","worked":"wɜːkt","would":"wʊd","wrong":"rɔːŋ","year":"jɪə","years":"jɪəz","yes":"jes","you":"juː","young":"jʌŋ","cable-stayed":"ˈkeɪbl ˈsteɪd","laid-back":"ˌleɪdˈbæk","specialise":"ˈspeʃəlaɪz"};

  LN.demo = {
    ipa: function (words) { var o = {}; words.forEach(function (w) { if (IPA[w]) o[w] = IPA[w]; }); return o; },
    shadowTranscribe: shadowTranscribe,
    shadowFeedback: shadowFeedback,
    shadowReport: shadowReport,
    sampleAnswer: sampleAnswer,
    transcribe: transcribe,
    feedback: function () { return JSON.parse(JSON.stringify(FEEDBACK)); },
    report: report,
    chat: function (i) { return JSON.parse(JSON.stringify(CHAT[Math.min(i, CHAT.length - 1)])); }
  };
})(window);
