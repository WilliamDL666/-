// 开局差异、长期目标和随身份而变的口供。经济沿用原版的金与粮。
const origins = [
  {
    id: "youth",
    name: "少年天子",
    risk: "权臣辅政",
    treasury: 4300,
    people: 69,
    army: 43,
    prestige: 29,
    grain: 1200,
    court: ["魏征", "狄仁杰"],
    palace: "长孙皇后",
    aim: "亲掌朝纲",
    goal: "威望达到 65，任命两名官员",
    check: () =>
      state.prestige >= 65 &&
      Object.values(state.officials).filter(Boolean).length >= 2,
    story: "先帝留给你一方玉玺，辅臣却要留下一把开匣的钥匙。",
    petition:
      "你刚坐稳，帘外便有人递来一摞盖好印的空白诏书。魏征压低声音：“陛下只须收下，往后便省事了。”他把“省事”二字咬得很重。",
    decree: [
      ["烧掉空诏，亲自署名", { prestige: 8, health: -2 }, "魏征"],
      ["留辅臣议政，诏书逐份核验", { talent: 4, people: 3 }, "狄仁杰"],
    ],
    trace: "旧封条上那方印，你在辅臣递来的空诏上见过。",
    echo: "第二天你没有让人代笔。第一道亲笔诏书上，墨滴还留在「赈」字旁。",
  },
  {
    id: "exile",
    name: "乱世登基",
    risk: "府库告急",
    treasury: 1850,
    people: 41,
    army: 56,
    prestige: 38,
    grain: 600,
    court: ["岳飞", "范仲淹"],
    palace: "马皇后",
    aim: "流民归乡",
    goal: "民心达到 70，农田达到三级",
    check: () => state.people >= 70 && cityDev.buildings.farm >= 3,
    story: "风雪封了北道。百官在驿舍拥你登基，檐下还有三百个等粥的人。",
    petition:
      "驿丞摘下最后一口铜锅，问要先给谁煮饭。门内是守了七夜的随行士卒，门外是一路扶老携幼跟来的人。范仲淹解下了自己的饭袋。",
    decree: [
      [
        "分两班开伙，朕最后吃",
        { grain: -160, people: 9, health: -3 },
        "范仲淹",
      ],
      ["先犒守卒，再拨银买米", { treasury: -160, army: 8 }, "岳飞"],
    ],
    trace: "岸上有人认出你。那晚驿舍的粥，锅底也有这样的碎米。",
    echo: "驿丞后来把那口铜锅送来京师。你让他带回去，挂在每年第一家粥棚里。",
  },
  {
    id: "heir",
    name: "盛世承统",
    risk: "国富民安",
    treasury: 7200,
    people: 74,
    army: 57,
    prestige: 60,
    grain: 2200,
    court: ["房玄龄", "王安石", "诸葛亮"],
    palace: "上官婉儿",
    aim: "藏富于民",
    goal: "国库达到一万金，民心达到 75",
    check: () => state.treasury >= 10000 && state.people >= 75,
    story: "你继承了满仓的粮食，也继承了父皇连续十年的丰收奏报。",
    petition:
      "贺表用金线缝成，摊在地上，几乎铺满了整座大殿。王安石拾起一页：“怪事。十年间连落在仓外的那一升米，也年年一模一样。”",
    decree: [
      ["撤去庆宴，逐仓核验", { treasury: 260, talent: 3 }, "王安石"],
      ["把庆宴移到城外，与百姓同席", { treasury: -220, people: 6 }, "房玄龄"],
    ],
    trace: "船簿上的尾数是整整一升。你想起那本用金线装订的贺表。",
    echo: "翌年再报丰收，数字有零有整。你把沾着稻壳的最后一页夹进了旧贺表。",
  },
  {
    id: "prince",
    name: "藩王夺位",
    risk: "众议未平",
    treasury: 3300,
    people: 49,
    army: 78,
    prestige: 27,
    grain: 1600,
    court: ["李靖", "于谦"],
    palace: "独孤伽罗",
    aim: "天下归心",
    goal: "威望达到 60，民心达到 65",
    check: () => state.prestige >= 60 && state.people >= 65,
    story: "你带着旧部进了宫。天光照上丹陛，朝班里还空着一半的位置。",
    petition:
      "你从封地带来的老马在宫门外打了个响鼻。于谦把空着的朝笏摆在案上：“这些人都在家中等死。陛下若想他们来，得先让他们看见明日。”",
    decree: [
      ["开宫门，旧臣留任", { people: 7, prestige: 6, army: -4 }, "于谦"],
      ["令旧部交回府库钥匙", { treasury: 370, prestige: 4 }, "李靖"],
    ],
    trace: "勘合背面有你藩邸的旧记。有人曾以你的名义向漕船索粮。",
    echo: "空了许久的朝班里，有一人捧着旧朝的笏板来了。你让他照旧站在第三位。",
  },
];
const chapterNames = [
  "十七号封条",
  "夜泊南津",
  "一碗陈米",
  "谁的手印",
  "御前问粮",
];
const chapterArt = ["oath", "boat", "bowl", "oath", "trial"];
const investigations = [
  [
    "incognito",
    "皇城地图",
    "问船户",
    "渡口绳结",
    "船户把两截麻绳拼到一起。“这是卸货绳，绳芯干的。沉了船，哪能连芯都没湿？”",
  ],
  [
    "intelligence",
    "玄镜司",
    "验印泥",
    "两色朱砂",
    "玄镜司将两枚朱印并在一起。报沉的朱砂掺了贝粉，是内库发给转运使的那一盒。",
  ],
  [
    "harem",
    "后宫宗室",
    "寻施粥簿",
    "粥棚底簿",
    "女官翻出后宫捐米的日录。锅一共开了七日，六百石的出入都有里正画押。",
  ],
  [
    "court",
    "朝堂官职",
    "勘旧契",
    "转卖牙契",
    "户部从税契里找出一笔收据。转运使的管家在船沉前一日，已经收了四百石米钱。",
  ],
];
const conclusions = {
  just: [
    "一纸两断",
    "刑部勾去船工的名字，只留下侵吞四百石的转运使。你又写了一张准赈的敕令，落款是今天。执笔的史官问为何不倒填。你说，迟了便是迟了，史书该记这一日。",
    { people: 9, prestige: 9, treasury: 400 },
    "漕册双签",
    { treasury: 110, people: 1 },
    "往后每艘船有了两本账。一本在户部，一本挂在渡头，识字的船工也看得见。",
  ],
  free: [
    "灯下有名",
    "你把免罪的文书交给船户，请她自己念出来。她不识字，一旁的孩子接过去，念了三次才念完。转运使仍在停职候审，那笔米钱却没有追回。",
    { people: 10, treasury: -260, prestige: -2 },
    "开仓补缺",
    { grain: -60, people: 2 },
    "渡口的灯挂到了春末。船户托人捎了句话：那孩子现在认得自己的姓了。",
  ],
  trust: [
    "一斗新规",
    "你命户部立起公斗，准各县遇灾先借粮、后呈文。旧案无人认罪。散朝时，有人将一只缺了角的木斗轻轻搁在阶上。",
    { prestige: 3, talent: 5, treasury: -180 },
    "常平公斗",
    { grain: 100, treasury: 55 },
    "三个县用上了新斗。第四个县把旧斗送来，问旧年被多收的粮，可也肯用新斗量回来。",
  ],
  iron: [
    "朱印如山",
    "你依擅开官仓之律判了船工。堂下无人再说话。第二年，南津又遇水，十六条满载的漕船整齐泊在城外，等候京城的公文。",
    { prestige: 7, people: -10, army: 4 },
    "仓禁森严",
    { grain: 130, people: -1 },
    "南津报来一份无可挑剔的账。末尾另附一张流民名录，比账长了三尺。",
  ],
  secret: [
    "第十八盏灯",
    "你给船户一张空白的官凭，准她替玄镜司押送下一批粮。又一夜，岸上人照例数到十七。江心的雾里，忽然又亮起了一盏小灯。",
    { talent: 6, prestige: 4, treasury: 180 },
    "暗访漕路",
    { treasury: 100, talent: 1 },
    "密札只写了九个字。有船无粮，有粮亦无船。第二张才是沿河十三处私仓的地址。",
  ],
};
function newReign(id, guide) {
  return {
    id,
    start: storyTurn(),
    guide,
    first: false,
    step: 0,
    due: storyTurn(),
    clues: [],
    flags: [],
    record: [],
    result: null,
    seen: [],
    yearBook: null,
    reply: 0,
    lesson: {},
  };
}
const reign = () => state.reign;
const sovereign = () => origins.find((o) => o.id === reign()?.id) || origins[2];
function invest(id) {
  const o = origins.find((v) => v.id === id);
  for (const key of ["people", "treasury", "army", "prestige"])
    state[key] = o[key];
  cityDev.grain = o.grain;
  state.ministers = o.court.map((name) =>
    structuredClone(ministerPool.find((m) => m.name === name)),
  );
  state.consorts = [
    structuredClone(consortPool.find((c) => c.name === o.palace)),
  ];
  if (id === "prince") war.infantry += 1400;
  if (id === "exile") war.infantry -= 600;
  state.reign = newReign(id, $("#useGuide").checked);
  addLog(`${storyDateLabel()}，${o.name}即位。${o.story}`);
}
const resourceNames = {
  treasury: "国库",
  grain: "粮食",
  people: "民心",
  army: "军力",
  prestige: "威望",
  talent: "才学",
  health: "健康",
  tech: "科技",
};
function resourceSnapshot() {
  return Object.fromEntries(
    Object.keys(resourceNames).map((k) => [
      k,
      k === "grain" ? cityDev.grain : k === "tech" ? tech.points : state[k],
    ]),
  );
}
function effects(d) {
  return Object.entries(d)
    .filter(([k, v]) => v && resourceNames[k])
    .map(([k, v]) => resourceNames[k] + (v > 0 ? " +" : " ") + v)
    .join("　");
}
function applyEdict(d) {
  applyBonus(d);
  state.treasury = Math.max(0, state.treasury);
  cityDev.grain = Math.max(0, cityDev.grain + (d.grain || 0));
  tech.points += d.tech || 0;
}
function sway(target, decision) {
  const ally = state.ministers.find((m) => m.name === target);
  if (!ally) return;
  changeNpcRelation(target, 6);
  ally.factionSupport = clamp((ally.factionSupport ?? 50) + 5);
  lwBookNpc(target, `陛下裁定「${decision}」，采纳了我的意见。`);
  for (const m of state.ministers) {
    if (m !== ally && detectMinisterFaction(m) !== detectMinisterFaction(ally))
      m.factionSupport = clamp((m.factionSupport ?? 50) - 2);
  }
}
function openingPetition() {
  const o = sovereign(),
    book = reign();
  show(
    "登基初诏 · " + o.name,
    o.story + "\n\n" + o.petition,
    o.decree.map(([decision, d, ally], i) => ({
      label: decision + "｜" + effects(d),
      run: () => {
        if (book.first) return;
        book.first = true;
        book.flags.push("first" + i);
        applyEdict(d);
        sway(ally, decision);
        addStoryHistory("登基初诏", decision, ally + " 更加支持你");
        addLog(`初诏 · ${decision}。${ally}领旨。`);
        book.record.push({
          date: storyDateLabel(),
          title: "登基初诏",
          decision,
          detail: ally + "更加支持你。",
        });
      },
    })),
    plates[o.id],
  );
}
function hasLead(key) {
  return reign().flags.includes(key);
}
function chapterText(step) {
  const o = sovereign(),
    ruled = hasLead("first0");
  return [
    `新朝第一封漕报说，十七艘粮船，十六艘入仓，一艘沉在南津。奏疏还滴着水，里面却夹着一粒干米。\n\n${o.trace} 宫门外，一个自称船户的女子求见。她说那艘船昨夜还点着灯。`,
    `${hasLead("protect") ? "你留下的船户提着灯，带人绕到桥后。" : "玄镜司的人在桥下捡到一盏罩了蓝布的灯。"}雾开了。第十七艘船就在那里，船身吃水很浅。\n\n船老大跪在湿甲板上：“粮是我卸的。明日辰时，去城外的栖云寺看看吧。”`,
    `${hasLead("witness") ? "船老大领你穿过人群，指了指锅边的女官。" : "寺门外，一名女官正挽起袖子刷锅。"}她掀开米袋，下面赫然是官仓的火印。\n\n“六百石，七天，一日也没断过。”你看了一眼漕报。那艘船上，原有一千石。`,
    `${hasLead("relief") ? "粥棚没有断火。女官从袖中取出后半页簿子。" : "有人在御案上悄悄放下半页残簿。"}另四百石写着“河损”。可背面还有一枚鲜红的手印。\n\n${ruled ? o.court[0] : o.court[1]}说：“转运使请您只查擅开官仓。可他家管事的米铺，这个月为何关了门？”`,
    `转运使把官印摆在阶前：“少了一千石，船老大自己认了。”船老大反问：“小民认的是六百石。那四百石，可也要算在喝粥的人头上？”\n\n${
      reign().clues.length
        ? "旁证在案：" +
          reign()
            .clues.map((i) => investigations[i][2])
            .join("、") +
          "。"
        : "案前只有两份相互抵牾的口供。"
    }这一次，你的朱笔会落在谁的名字旁？`,
  ][step];
}
const chapterMoves = [
  [
    [
      "留她在宫门内作证",
      "protect",
      { prestige: -2, people: 3 },
      "船户得到庇护，肯亲自带路。",
    ],
    [
      "封存漕册，秘密追查",
      "quiet",
      { talent: 3 },
      "转运司未被惊动，暗线留下了。",
    ],
  ],
  [
    [
      "允船老大戴罪作证",
      "witness",
      { people: 3 },
      "他愿意在大殿上重述当晚的事。",
    ],
    [
      "扣船查货，拍卖余料",
      "hold",
      { treasury: 240, prestige: 2 },
      "他不再开口，船舱的货签留在了案头。",
    ],
  ],
  [
    [
      "补给粥棚，让她继续煮",
      "relief",
      { grain: -180, people: 5 },
      "女官答应交出账本。",
    ],
    [
      "停发官米，准民间募捐",
      "public",
      { prestige: 3, talent: 1 },
      "几家行会捐来米粮，女官离开了。",
    ],
  ],
  [
    ["请御史当堂对质", "publicTrial", { prestige: 4 }, "转运使明日就要到京。"],
    [
      "不惊动米铺，先留账房",
      "lure",
      { treasury: -80, talent: 4 },
      "账房答应替玄镜司引路。",
    ],
  ],
];
function verdicts() {
  const b = reign(),
    has = (i) => b.clues.includes(i);
  const evidence =
    Number(has(0) || hasLead("witness")) +
    Number(has(1) || hasLead("hold")) +
    Number(has(2) || hasLead("relief")) +
    Number(has(3));
  const routes = [];
  if (evidence >= 3 && (has(3) || has(1)) && (has(2) || hasLead("relief")))
    routes.push(["罪归转运使，义赈另立一案", "just"]);
  if (hasLead("quiet") && hasLead("lure") && (has(1) || has(3)))
    routes.push(["暂缓宣判，循暗线查十三仓", "secret"]);
  if (hasLead("protect") || hasLead("witness") || has(2))
    routes.push(["赦船户，内库补足亏空", "free"]);
  routes.push(
    ["废旧斗，立先赈后报之制", "trust"],
    ["依仓律定罪，重申禁令", "iron"],
  );
  return routes;
}
function readChapter() {
  const b = reign(),
    i = b.step;
  if (b.result || storyTurn() < b.due) return showJournal();
  const options = i === 4 ? verdicts() : chapterMoves[i];
  const choices = options.map(([title, flag, delta, detail], index) => {
    const d = delta || conclusions[flag][2],
      short = !affordEdict(d);
    return {
      label: title + "｜" + effects(d) + (short ? "（不足）" : ""),
      disabled: short,
      run: () => {
        if (b.step !== i || short) return;
        b.flags.push(flag);
        applyEdict(d);
        const response = detail || conclusions[flag][0];
        bookEntry(chapterNames[i], title, response);
        const adviser = sovereign().court[index % 2];
        sway(adviser, title);
        if (i === 4) resolveCase(flag);
        else {
          b.due = storyTurn() + 1;
          b.step++;
          setToast(response);
        }
      },
    };
  });
  show(
    "第" + numerals[i] + "折 · " + chapterNames[i],
    chapterText(i),
    choices,
    plates[chapterArt[i]],
  );
}
function bookEntry(title, decision, detail) {
  reign().record.push({ date: storyDateLabel(), title, decision, detail });
  addStoryHistory(title, decision, detail, "第十七艘船");
  lwRecord(title, decision + "。" + detail, "漕案");
  addLog(`${title} · ${decision}。${detail}`);
}
function gatherClue(i) {
  const b = reign(),
    clue = investigations[i];
  if (b.step !== i || b.clues.includes(i) || currentUiPage() !== clue[0])
    return;
  if (!useAction()) return setToast("本月行动已尽，转月后仍可查证。");
  b.clues.push(i);
  bookEntry("旁证", clue[2], clue[3]);
  show(
    "旁证 · " + clue[2],
    clue[3],
    [
      { label: "收入案卷，回到御前", run: () => navigateUi("main") },
      { label: "继续在此逗留", run: () => {} },
    ],
    plates[chapterArt[i]],
  );
  update();
}
function resolveCase(flag) {
  const [name, prose, , effect, d] = conclusions[flag],
    b = reign();
  b.result = flag;
  b.step = 5;
  b.reply = storyTurn() + 3;
  addStoryEffect(
    effect,
    6,
    d,
    effects(d) + "，持续六个月。",
    flag === "iron" ? "bad" : "good",
    "南津漕案",
  );
  unlock("case:" + flag);
  const page = `${prose}\n\n${sovereign().echo}\n\n「${effect}」今后六个月，每月${effects(d)}。`;
  show(
    "漕案终章 · " + name,
    page,
    [{ label: "钤印结案，继续执政", run: () => playSfx("recruit") }],
    plates[flag === "iron" ? "trial" : flag === "free" ? "bowl" : "boat"],
  );
}
function prepareChapter() {
  const b = reign();
  if (!b) return;
  if (b.reply && b.reply <= storyTurn()) {
    b.reply = 0;
    const text = conclusions[b.result][5];
    bookEntry("三月后", "南津来信", text);
    b.replied = true;
    show("南津来信", text, [{ label: "珍藏此信", run: () => {} }], plates.boat);
  }
  const elapsed = storyTurn() - b.start;
  if (elapsed >= 12 && !b.yearBook) compileYear();
  if (elapsed > 0 && elapsed % 12 === 0 && elapsed > 12)
    secondYear(elapsed / 12);
}
let journalRequested = false;
function compileYear() {
  const b = reign(),
    o = sovereign(),
    success = o.check();
  const title = success
    ? o.aim
    : state.people >= 78
      ? "炊烟满城"
      : state.prestige >= 70
        ? "朝纲初定"
        : state.army >= 72
          ? "朔风入关"
          : "风雨未歇";
  const line = success
    ? "初登大宝时许下的诺言，今日总算兑现。"
    : `当年的「${o.aim}」仍未尽。史官蘸饱了墨，把余下的一页留给明年。`;
  const story = b.result
    ? "南津一案，史书题为「" + conclusions[b.result][0] + "」。"
    : "南津漕案尚未结，下一折仍在等你。";
  b.yearBook = {
    title,
    success,
    text: `起于${o.name}。${line}\n\n${story} 如今民心 ${state.people}，威望 ${state.prestige}，府库 ${state.treasury} 金。${state.ministers.length} 位臣子列于朝班，辖城 ${ownedCount()} 座。`,
  };
  unlock("year:" + title);
  if (success) applyEdict({ prestige: 5, treasury: 800 });
  lwRecord(title, b.yearBook.text, "本纪");
  show(
    "元年本纪 · " + title,
    b.yearBook.text + (success ? "\n\n达成夙愿，国库 +800，威望 +5。" : ""),
    [
      { label: "续写本纪", run: () => {} },
      {
        label: "阅览案卷",
        run: () => {
          journalRequested = true;
        },
      },
    ],
    plates.trial,
  );
}
function secondYear(year) {
  const mood =
    state.people >= 75
      ? "民间家给人足，百姓愿为官学出力。"
      : "市井仍有不少人典当冬衣，里正递来一封缓征的联名书。";
  show(
    "在位" + year + "年 · 岁首问策",
    mood + "新一年的第一道诏令，交给哪一司？",
    [
      {
        label: "太学修典｜科技 +4",
        run: () => {
          tech.points += 4;
        },
      },
      { label: "户部缓征｜民心 +6", run: () => applyEdict({ people: 6 }) },
      { label: "御史巡按｜威望 +4", run: () => applyEdict({ prestige: 4 }) },
    ],
    plates.trial,
  );
}
const numerals = ["一", "二", "三", "四", "五"];
const localTales = [
  [
    "廊下的靴子",
    "小吏把一双沾泥的靴子放在廊下。那是他徒步走遍九乡量田时穿破的。户部想留它作勤政的样板，他想拿回去补。",
    "春耕祭田",
    ["赏银买双新靴", { treasury: -60, people: 3 }],
    ["还靴，请他修订丈田法", { talent: 2 }],
  ],
  [
    "官窑里的裂纹",
    "官窑献了一盏冰裂纹瓷。窑工说，这是温度失了准。少府却请你赐个吉名，明年照样再烧五百盏。",
    "工匠献技",
    ["准他再试一窑", { tech: 1, treasury: -90 }],
    ["留下孤品，免去岁贡", { people: 2 }],
  ],
  [
    "梨园旧谱",
    "掌乐人把两份曲谱摆在灯下。旧谱末尾空了三拍，新谱填得满满当当。“那三拍，是留给殿外的钟声的。”",
    "宫宴献舞",
    ["留白，等宫钟", { health: 3 }],
    ["召乐工合修新谱", { prestige: 2 }],
  ],
  [
    "两岸书声",
    "渡河的船停了三天，教书先生便隔着水背书，另一岸的孩子大声接下句。县里打算收船税备修新桥。",
    "河道新桥",
    ["拨库银修桥", { people: 4, treasury: -140 }],
    ["借官渡给学童", { talent: 2, prestige: 1 }],
  ],
  [
    "灯油账",
    "深夜值房只剩一盏灯。新来的主事在替同僚誊写公文，原来其余灯油都被折成了年终的节用赏。",
    "御史弹劾",
    ["追回赏钱补贴值房", { treasury: 90, prestige: 1 }],
    ["改考绩，只记办成的事", { talent: 2, people: 1 }],
  ],
  [
    "一纸药方",
    "游医递上一张纸，写了三味常见的草药。方角有十几处手印，原来每治好一人，病家都要替他传抄一份。",
    "名医进京",
    ["请太医院核校抄送", { treasury: -80, health: 4 }],
    ["请游医留在京中授徒", { people: 2 }],
  ],
  [
    "空了半边的考棚",
    "放榜后，半数寒门学子没钱回乡。有人在考棚外支起木牌，替往来客商写家书。",
    "科举放榜",
    ["办驿站书铺", { talent: 3 }],
    ["赐盘缠送归", { treasury: -110, prestige: 3 }],
  ],
  [
    "旧衣上的补丁",
    "内廷送来换季的礼服，袖口特意绣了个补丁。制衣局说，天下都在学陛下俭省，近来绣补丁的金线竟已告罄。",
    "宫宴献舞",
    ["停购金线", { treasury: 160 }],
    ["换上旧衣，照常赴宴", { people: 3 }],
  ],
  [
    "夜归的驿马",
    "一匹无人的驿马回到京师，鞍上挂了半包糖。驿丞说，信使半路帮人接了生，托马先送喜讯。",
    "外邦来朝",
    ["记他一功", { people: 2 }],
    ["添置驿马轮休", { army: 3, treasury: -90 }],
  ],
  [
    "雪里一把伞",
    "檐下收着一百多把油纸伞。吏部说官员们都坐轿，这些伞是替前来递状的百姓备的。",
    "大臣举荐",
    ["扩成长廊", { people: 3, treasury: -100 }],
    ["召见首倡的门房", { prestige: 2 }],
  ],
];
// 民心与威望按结果增减。只有实际支付的国库和粮食需要预先核对。
function affordEdict(d) {
  return (
    (!(d.treasury < 0) || state.treasury >= -d.treasury) &&
    (!(d.grain < 0) || cityDev.grain >= -d.grain)
  );
}
function variedPetitions() {
  const b = reign();
  const extra = localTales.map(([title, text, image, ...opts]) => ({
    title,
    text,
    image,
    choices: opts.map(([v, d]) => ({
      label: v + "｜" + effects(d),
      get disabled() {
        return !affordEdict(d);
      },
      run: () => {
        applyEdict(d);
        addLog(title + " · " + v);
      },
    })),
  }));
  const pool = dayEventCandidates().concat(extra);
  return pool.filter((item) => !b.seen.includes(item.title));
}
function presentPetition(e) {
  const recent = reign().seen;
  recent.push(e.title);
  if (recent.length > 10) recent.shift();
  show(e.title, e.text, e.choices, eventImages[e.image] || eventArt.trade);
}
function dispatchReignDay(p) {
  if (!reign()) return;
  if (!reign().first) return openingPetition();
  if (
    p.day === 1 &&
    pendingImperialEvents.length + Number(!!activeImperialEvent) > 0
  )
    return;
  dailyDispatch(1);
}
