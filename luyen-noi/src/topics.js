/* LuyenNoi — built-in question bank: used without a key (demo), when the AI can't write a script, and in practice mode. */
(function (root) {
  "use strict";
  var LN = root.LN || (root.LN = {});

  var PART1 = [
    { topic: "Work or studies", vi: "Công việc / học tập", questions: ["Do you work or are you a student?", "What do you do in your job?", "Why did you choose this kind of work?", "What do you find most challenging about your work?", "Would you like to change your job in the future?", "What are you studying at the moment?"] },
    { topic: "Hometown", vi: "Quê hương", questions: ["Where is your hometown?", "What do you like most about your hometown?", "Has your hometown changed much since you were a child?", "Would you like to live there in the future?"] },
    { topic: "Daily routine", vi: "Thói quen hằng ngày", questions: ["What is your daily routine like?", "Which part of the day do you like best?", "Do you usually do the same things every day?", "Would you like to change your routine?"] },
    { topic: "Technology", vi: "Công nghệ", questions: ["What piece of technology do you use most?", "Do you think you spend too much time on your phone?", "What app do you find most useful?", "Was technology important when you were a child?"] },
    { topic: "Weather", vi: "Thời tiết", questions: ["What's the weather like where you live?", "What kind of weather do you like most?", "Does the weather affect your mood?", "Do you check the weather forecast often?"] },
    { topic: "Music", vi: "Âm nhạc", questions: ["What kind of music do you like?", "Do you play any musical instrument?", "Have you ever sung in a choir or a group?", "Is music important in your country's culture?"] },
    { topic: "Reading", vi: "Đọc sách", questions: ["Do you like reading?", "What kind of books do you read?", "Do you prefer paper books or e-books?", "Did you read a lot when you were a child?"] },
    { topic: "Travel", vi: "Du lịch", questions: ["Do you like travelling?", "Where did you go on your last trip?", "Do you prefer travelling alone or with others?", "Where would you like to go in the future?"] },
    { topic: "Transport", vi: "Đi lại", questions: ["How do you usually get to work?", "Is public transport good in your city?", "Do you think traffic is a big problem where you live?", "Would you like to own an electric car?"] },
    { topic: "Bridges and buildings", vi: "Cầu và công trình", questions: ["Is there a famous bridge or building in your city?", "Do you like modern architecture?", "Would you prefer to live in a house or an apartment?", "Have new buildings changed the look of your city?"] },
    { topic: "Learning English", vi: "Học tiếng Anh", questions: ["How long have you been learning English?", "What is the most difficult part of English for you?", "How do you practise speaking?", "Do you use English at work?"] },
    { topic: "Free time", vi: "Thời gian rảnh", questions: ["What do you do in your free time?", "Do you prefer spending free time alone or with friends?", "Do you have more free time now than before?", "Is there a new hobby you'd like to try?"] },
    { topic: "Food", vi: "Ăn uống", questions: ["What's your favourite food?", "Do you cook at home?", "Do you prefer eating out or at home?", "Is there any food you didn't like as a child?"] },
    { topic: "Sleep", vi: "Giấc ngủ", questions: ["How many hours do you usually sleep?", "Do you ever take a nap during the day?", "What do you do if you can't sleep?", "Do you think people sleep less nowadays?"] }
  ];

  var CARDS = [
    {
      topic: "A project you are proud of", vi: "Dự án bạn tự hào",
      cue: "Describe a project at work or at school that you are proud of.",
      bullets: ["what the project was", "who you worked with", "what your role was", "and explain why you are proud of it."],
      roundOff: "Would you like to do a similar project again?",
      part3: ["What makes teamwork successful in a workplace?", "Should young employees be given big responsibilities early in their careers?", "How has technology changed the way large projects are managed?", "Do you think people value practical skills as much as academic qualifications?", "What will engineering jobs look like in twenty years' time?"]
    },
    {
      topic: "A useful skill", vi: "Một kỹ năng hữu ích",
      cue: "Describe a skill that took you a long time to learn.",
      bullets: ["what the skill is", "when you started learning it", "how you learned it", "and explain why it took so long."],
      roundOff: "Are you still improving this skill?",
      part3: ["Which skills are most important for young people today?", "Is it better to learn skills from a teacher or by yourself online?", "Why do some adults stop learning new things?", "Should schools teach more practical skills?", "Will artificial intelligence make some skills unnecessary?"]
    },
    {
      topic: "An impressive building or bridge", vi: "Công trình ấn tượng",
      cue: "Describe a building or a bridge that impressed you.",
      bullets: ["where it is", "what it looks like", "when you saw it", "and explain why it impressed you."],
      roundOff: "Do many tourists visit it?",
      part3: ["Why do cities build famous landmarks?", "Should governments spend money on beautiful designs or only on practical ones?", "How do new buildings affect the character of an old city?", "What problems do fast-growing cities face?", "Do you think buildings in the future will be very different?"]
    },
    {
      topic: "A journey", vi: "Một chuyến đi",
      cue: "Describe a long journey you went on.",
      bullets: ["where you went", "how you travelled", "who you went with", "and explain how you felt about the journey."],
      roundOff: "Would you make the same journey again?",
      part3: ["Why do people enjoy travelling to new places?", "How has travel changed in your country in recent years?", "What are the effects of tourism on local communities?", "Is it better to travel by plane or by train?", "Will people travel more or less in the future?"]
    },
    {
      topic: "A person who helped you", vi: "Người đã giúp bạn",
      cue: "Describe a person who helped you at an important moment.",
      bullets: ["who this person is", "how you know them", "how they helped you", "and explain why their help was important."],
      roundOff: "Do you still keep in touch with this person?",
      part3: ["Why do some people find it difficult to ask for help?", "Should companies have mentoring programmes for new staff?", "Are people less helpful to strangers than in the past?", "What qualities make a good mentor?", "Who should take care of elderly people: families or the government?"]
    },
    {
      topic: "A piece of technology", vi: "Một món đồ công nghệ",
      cue: "Describe a piece of technology you find useful in your work or studies.",
      bullets: ["what it is", "how often you use it", "what you use it for", "and explain why it is useful to you."],
      roundOff: "Did it take you long to learn how to use it?",
      part3: ["How has technology changed the way people work?", "Do you think people depend too much on computers?", "What are the risks of using artificial intelligence at work?", "Should older workers be trained to use new technology?", "Will technology create more jobs than it destroys?"]
    },
    {
      topic: "A difficult decision", vi: "Một quyết định khó",
      cue: "Describe a difficult decision you made.",
      bullets: ["what the decision was", "when you made it", "what options you had", "and explain how you felt after making it."],
      roundOff: "Do you usually make decisions quickly?",
      part3: ["Why do some people find it hard to make decisions?", "Should young people follow their parents' advice about careers?", "Are big decisions better made alone or with others?", "How do companies make important decisions?", "Do people today have too many choices?"]
    },
    {
      topic: "A song or a performance", vi: "Một bài hát / buổi biểu diễn",
      cue: "Describe a song or a musical performance that means a lot to you.",
      bullets: ["what it is", "when you first heard it", "where you heard it", "and explain why it is special to you."],
      roundOff: "Do you often listen to it now?",
      part3: ["Why is music important in people's lives?", "Do traditional songs still matter to young people?", "How has the internet changed the music industry?", "Should children learn to play an instrument at school?", "What role does music play in festivals and ceremonies?"]
    },
    {
      topic: "A goal you want to achieve", vi: "Mục tiêu muốn đạt",
      cue: "Describe a goal you hope to achieve in the next few years.",
      bullets: ["what the goal is", "why you chose it", "what you are doing to achieve it", "and explain how you will feel when you achieve it."],
      roundOff: "Have you told other people about this goal?",
      part3: ["Is it important to set goals in life?", "Why do some people give up on their goals?", "Should companies set goals for their employees?", "Are young people today more ambitious than in the past?", "Is success mainly about hard work or luck?"]
    },
    {
      topic: "A place near water", vi: "Một nơi gần sông, biển",
      cue: "Describe a place near water, such as a river, a lake or the sea, that you enjoy visiting.",
      bullets: ["where it is", "how often you go there", "what you do there", "and explain why you enjoy it."],
      roundOff: "Is it crowded at weekends?",
      part3: ["Why do people like living near water?", "How can cities protect their rivers from pollution?", "What are the risks of building near the coast?", "Should more money be spent on flood defences?", "How will climate change affect coastal cities?"]
    }
  ];

  var CHAT_TOPICS = [
    "My work as a structural engineer",
    "Offshore oil and gas: working on lifting operations",
    "A typical weekend",
    "Learning English as an adult",
    "Technology and AI at work",
    "Travel plans",
    "Music and singing",
    "Life in Ho Chi Minh City",
    "Job interview practice (engineering role)"
  ];

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** A full test script from the bank (same shape as the AI script). */
  function bankScript(length, topicHint) {
    var short = length === "short";
    var nTopics = short ? 2 : 3, nQ = short ? 3 : 4;
    var work = PART1[0];
    var others = shuffle(PART1.slice(1)).slice(0, nTopics - 1);
    var part1 = [{ topic: work.topic, questions: [work.questions[0]].concat(shuffle(work.questions.slice(1, 5)).slice(0, nQ - 1)) }].concat(
      others.map(function (t) { return { topic: t.topic, questions: t.questions.slice(0, nQ) }; })
    );
    var card = null;
    if (topicHint) {
      var h = String(topicHint).toLowerCase();
      card = CARDS.filter(function (c) { return (c.topic + " " + c.vi).toLowerCase().indexOf(h) >= 0; })[0] || null;
    }
    card = card || pick(CARDS);
    return {
      part1: part1,
      part2: { topic: card.topic, cue: card.cue, bullets: card.bullets.slice(), roundOff: card.roundOff },
      part3: { theme: card.topic, questions: card.part3.slice(0, short ? 3 : 5) },
      source: "bank"
    };
  }

  /** One practice question from the bank. part: 1|2|3, topicIndex: index in the part's list or -1 (random). */
  function bankQuestion(part, topicIndex, avoid) {
    var seen = avoid || [];
    if (part === 2) {
      var unseen = CARDS.filter(function (x) { return seen.indexOf(x.cue) < 0; });
      var c = topicIndex >= 0 && CARDS[topicIndex] ? CARDS[topicIndex] : pick(unseen.length ? unseen : CARDS);
      return { part: 2, question: c.cue, bullets: c.bullets.slice(), topic: c.topic };
    }
    var pool = [];
    if (part === 3) {
      (topicIndex >= 0 && CARDS[topicIndex] ? [CARDS[topicIndex]] : CARDS).forEach(function (c) { c.part3.forEach(function (q) { pool.push({ q: q, topic: c.topic }); }); });
    } else {
      (topicIndex >= 0 && PART1[topicIndex] ? [PART1[topicIndex]] : PART1).forEach(function (t) { t.questions.forEach(function (q) { pool.push({ q: q, topic: t.topic }); }); });
    }
    var fresh = pool.filter(function (p) { return seen.indexOf(p.q) < 0; });
    var p = pick(fresh.length ? fresh : pool);
    return { part: part, question: p.q, topic: p.topic };
  }


  // Shadowing sets: short spoken answers to listen to and repeat, sentence by sentence.
  var SHADOW = [
    { vi: "Giới thiệu công việc", title: "Talking about my job", sentences: [
      "I work as a structural engineer for a construction company in the south of Vietnam.",
      "Most of my time goes into checking how bridges behave at each stage of construction.",
      "It's quite a demanding job, but I find it really rewarding.",
      "What I enjoy most is seeing a design on my screen turn into a real structure.",
      "Down the road, I'd like to move into lifting engineering for offshore projects."
    ] },
    { vi: "Quê hương", title: "My hometown", sentences: [
      "I grew up in a small town about two hours from the city.",
      "It's a pretty laid-back place, surrounded by rice fields and rivers.",
      "What I miss most is the food, especially the street food my mum used to buy.",
      "These days it's changed a lot, with new roads and a couple of shopping malls.",
      "Even so, it still feels like home whenever I go back."
    ] },
    { vi: "Thời gian rảnh", title: "Free time", sentences: [
      "To be honest, I don't have much free time during the week.",
      "When I do, I usually go for a run or catch up with friends over coffee.",
      "At weekends I try to switch off completely and stay away from my laptop.",
      "Lately I've also been spending a lot of time studying English for my exam.",
      "It's tiring at times, but I can feel that I'm making progress."
    ] },
    { vi: "Công nghệ", title: "Technology at work", sentences: [
      "Technology has completely changed the way engineers work.",
      "Twenty years ago, most calculations were done by hand or in simple spreadsheets.",
      "Nowadays we rely on powerful software that can model a whole bridge in a few hours.",
      "The downside is that young engineers sometimes trust the computer a bit too much.",
      "In my view, you still need a good feel for how structures actually behave."
    ] },
    { vi: "Part 2: một tòa nhà/cây cầu ấn tượng", title: "An impressive bridge", sentences: [
      "I'd like to talk about a cable-stayed bridge I visited a few years ago.",
      "It spans a wide river and has two tall towers that you can see from miles away.",
      "What struck me first was how light and elegant it looked for such a huge structure.",
      "As an engineer, I was also fascinated by how the cables carry the weight of the deck.",
      "Standing on it at sunset was honestly one of the most memorable moments of my trip.",
      "I think that visit is part of the reason I chose to specialise in bridges."
    ] },
    { vi: "Part 3: môi trường và thành phố", title: "Cities and the environment", sentences: [
      "I think the biggest problem in big cities is traffic, and the pollution that comes with it.",
      "One obvious solution would be to invest more in public transport, like metro lines.",
      "That said, people won't leave their motorbikes unless the alternative is convenient and cheap.",
      "The government could also encourage companies to let staff work from home a few days a week.",
      "In the long run, I'm fairly optimistic that things will improve."
    ] },
    { vi: "Câu nối hay dùng khi nói", title: "Useful linking phrases", sentences: [
      "That's a good question, I've never really thought about it before.",
      "Well, it depends on the situation, but generally speaking, I'd say yes.",
      "On the one hand, it saves a lot of time, but on the other hand, it can be quite expensive.",
      "The main reason is that I simply don't have enough time.",
      "Let me give you an example from my own experience.",
      "So all in all, I'd say it's been a really positive change."
    ] }
  ];

  LN.bank = { SHADOW: SHADOW, PART1: PART1, CARDS: CARDS, CHAT_TOPICS: CHAT_TOPICS, bankScript: bankScript, bankQuestion: bankQuestion, shuffle: shuffle };
  if (typeof module !== "undefined" && module.exports) module.exports = LN;
})(typeof window !== "undefined" ? window : globalThis);
