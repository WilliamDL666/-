// 《贞观纪》独立演绎。存档只含选项编号与页码，国势与叙事均由路径重建。
const openTang = (() => {
  const slot = "tang.history.1",
    traits = ["言路", "民望", "朝局"],
    heirs = ["李治", "李泰", "李恪"];
  const choice = (name, intent, delta, after, lock = "") => ({
    name,
    intent,
    delta,
    after,
    lock,
  });
  const chapters = [
    {
      year: 626,
      era: "武德九年",
      where: "长安 · 东宫",
      title: "殿下还敢用我吗",
      tab: "旧臣",
      vol: 191,
      scene: () =>
        "玄武门事变后，你成了大唐太子。魏徵曾劝李建成及早除掉你。如今他站在阶下，承认若是故主肯听劝，今日俯首的人或许就是你。两旁的属官纷纷垂下眼睛。",
      line: () =>
        "魏徵　「殿下若问臣有无二心，臣只知，昨日的东宫也值得一句实话。」",
      fact: "李世民召见原太子李建成的属官魏徵，听他直言旧事后，礼遇并任用他为詹事主簿。此时李世民尚未登基。",
      options: () => [
        choice(
          "请他近前，留在东宫",
          "故主的忠臣，也能当我的谏臣。",
          [2, 0, -1],
          "你把一张坐席移到身边。有人悄悄退了出去，魏徵却坐了下来。当夜，东宫收到了第一封署名的谏书。",
        ),
        choice(
          "给盘缠，许他归乡",
          "旧怨到此为止，朝中先用旧部。",
          [-1, 1, 1],
          "魏徵一揖出门。你的旧部松了口气。几个月后你登基，殿上最靠近你的那张坐席，始终没有摆回来。",
        ),
      ],
    },
    {
      year: 628,
      era: "贞观二年",
      where: "长安 · 内廷",
      title: "雨声里的一封奏疏",
      tab: "兼听",
      vol: 192,
      scene: (a) =>
        a[0] === 0
          ? "雨下了一夜。县令报的是丰年，驿卒带来的家信却说米价翻了一倍。你问魏徵，天子坐在深宫，凭什么知道哪一张纸是真的？"
          : "十几份奏表都说丰年。一个驿卒却捎来了母亲借粮的家信。你想起曾经送走的魏徵。殿里坐着的几位，都说应先问县令。",
      line: (a) =>
        a[0] === 0
          ? "魏徵　「陛下若只许一个人说，天下便只剩一种收成。」"
          : "驿卒　「我娘不会写字，这是她按的手印。陛下看，指头上还有糠。」",
      fact: "唐太宗问魏徵，人主如何才能明察。魏徵劝他广听众议，避免偏信一人。粮价、家信和处置方式均为剧情创作。",
      options: (a) => [
        choice(
          a[0] === 0 ? "让魏徵主持对问" : "请驿卒带路，遣使访粮",
          "县令与粮户分开陈情，再核账。",
          [2, 1, -1],
          a[0] === 0
            ? "魏徵在奏表背面列了两栏。田里确有收成，仓里的粮却早已外运。你命今后附上不同意见，一同送进宫。"
            : "使者带回了三本价簿。官仓出粮的价钱，竟与百姓买到的价钱差了一倍。驿卒的家信被留在御案上。",
        ),
        choice(
          "先开仓，再听州县复奏",
          "眼前先让百姓买得起米。",
          [-1, 2, 1],
          "米价第三天便降了。等到州县结案，驿卒的那张纸已找不到了。新奏表仍然是整整齐齐的一摞。",
        ),
        choice(
          "设轮值谏席，许小吏列坐",
          "由魏徵领衔，轮番听取下情。",
          [3, 0, 0],
          "起初没人敢坐。魏徵把自己的笏板搁在空席上，走到最后一排。一个管漕粮的小吏终于开了口。",
          a[0] !== 0 ? "须在东宫留用魏徵" : "",
        ),
      ],
    },
    {
      year: 630,
      era: "贞观四年",
      where: "洛阳 · 宫城",
      title: "一根梁木的分量",
      tab: "营缮",
      vol: 193,
      scene: (a) =>
        "你想在洛阳接见各方使者，修宫的命令已经发出。" +
        (a[1] === 1
          ? "房玄龄单独呈上张玄素的谏书，特意把最刺耳的那一行折了进去。"
          : "张玄素当廷展卷，把运送一根大木所耗的人力一项一项念了出来。") +
        "张玄素问，当初你下令拆去隋朝的奢华宫室，今天为何又学起了隋朝？",
      line: () => "张玄素　「陛下，田里的麦子，可等不到柱子立起来再收。」",
      fact: "太宗为巡幸而征发人力修洛阳宫。张玄素上疏，陈说隋代大兴土木的代价。太宗听取意见，下令停役，赏赐张玄素。",
      options: (a, s) => [
        choice(
          "停役放归，赏张玄素",
          "朕若到了洛阳，住旧屋也无妨。",
          [1, 2, -1],
          "工头指着木头问，拆下来的梁搁在哪儿。你让他先去收麦。隔年，各州报工期的册子上多了一栏农时。",
        ),
        choice(
          "照期完工，由尚书省督办",
          "各地使团已有归期，不能再拖。",
          [-1, -2, 2],
          "秋末，新殿如期迎客。朝会散后，你发现供奉的果品几乎都从外州运来。附近几个村子已没人手摘果。",
        ),
        choice(
          "只缮旧驿，改征役为雇工",
          "借州县旧舍接待使团。",
          [0, 1, 1],
          "洛阳交来两份账簿，一份是驿舍的修费，一份是匠人的工钱。春天来了，几个工匠还留在城里开了铺。",
          s[0] < 5 ? "需言路达到 5，方能收到驿丞的替案" : "",
        ),
      ],
    },
    {
      year: 632,
      era: "贞观六年",
      where: "长安 · 亲录狱囚",
      title: "明秋再见",
      tab: "归期",
      vol: 194,
      scene: (a) =>
        (a[2] === 0
          ? "一个囚徒认出了你身旁的官吏。前年洛阳停役，正是此人送他父亲还乡。"
          : "你亲自翻阅狱卷。名册外面另夹着一封家书，已经磨得透薄。") +
        "案上这些人都被判了死罪。有人想回乡陪母亲过个年，愿意来秋自己走回京城。掌簿人握着笔，等你给一个日子。",
      line: () => "掌簿人　「陛下，若少了一个，簿上这个空格，算在谁头上？」",
      fact: "《通鉴》记载，太宗于贞观六年许死囚归家，约定来秋返京。次年书中记三百九十人全部如期归来，获赦。个别囚徒及吏员的经历为虚构。",
      options: (a, s) => [
        choice(
          "放归，约明秋自行赴京",
          "守约者，朕亲自再见。",
          [0, 2, -1],
          s[1] >= 5
            ? "次年秋，最后一个赶路的人在天黑前跨过门槛。你放下名簿，宣布赦免。人群里一位老妇把准备了一年的鞋塞回儿子怀中。"
            : "秋尽，名册上还空着两行。入冬才等到一封迟来的家书。你先赦了按期归来的人，下令给路远的人补发路费。",
        ),
        choice(
          "留京复核，准家人来见",
          "逐卷复审，给每案留下申诉的机会。",
          [1, 0, 1],
          "狱官连夜抄卷。几户人的证词终于对得上，有一份案卷被退回重审。母亲坐在廊下，把带来的饼一块块掰开。",
        ),
      ],
    },
    {
      year: 643,
      era: "贞观十七年",
      where: "长安 · 两仪殿",
      title: "谁坐东宫",
      tab: "立储",
      vol: 197,
      scene: (a, s) =>
        "太子李承乾被废。魏王李泰聪敏，曾得到你的许诺。晋王李治性情仁厚，长孙无忌力主立他。" +
        (s[0] >= 6
          ? "还有一封没有封口的奏疏，直问你是否想过吴王李恪。"
          : "众臣揣测你的心意，无人肯再提第三个名字。") +
        "案边摆着几把小木马，是孩子们幼时留下的。",
      line: () =>
        "长孙无忌　「今夜您是他们的父亲。明日诏书一出，他们就先是君臣了。」",
      fact: "李承乾被废后，太宗一度属意李泰，最后立李治。后来又与长孙无忌谈及改立李恪，未实行。此处将先后两次讨论合为一幕。",
      options: (a, s) => [
        choice(
          "立晋王李治",
          "让兄弟们都有退路。",
          [1, 0, 1],
          "你把玉册交给李治。他没有马上接，只问了一句，两位兄长今后住在哪里。",
        ),
        choice(
          "践诺，立魏王李泰",
          "许过的储位，今日就给他。",
          [-1, 0, -1],
          "李泰伏地良久，回东宫后的第一件事，是把跟随自己修书的旧人一一请回。长孙无忌的辞表随后便到。",
        ),
        choice(
          "另议吴王李恪",
          "让吴王入京，在群臣面前定储。",
          [0, 1, -2],
          "李恪从外地奉诏回来。无忌三次求见，你三次请他把反对的理由写进国史。第四日，储诏发往天下。",
          s[0] < 6 ? "需言路达到 6，才有人敢提第三人选" : "",
        ),
      ],
    },
    {
      year: 649,
      era: "贞观二十三年",
      where: "长安 · 太极殿",
      title: "余音",
      tab: "嗣位",
      vol: 199,
      fact: "贞观二十三年，唐太宗在翠微宫病逝，皇太子李治继位，是为唐高宗。本局新朝纪事及评语均为游戏推演。",
    },
  ];

  const end = chapters.length - 1;
  const bookLink = (c) =>
    "https://zh.wikisource.org/zh-hans/資治通鑑/卷" + c.vol;
  function trace(raw) {
    const a = [],
      s = [3, 3, 5],
      played = [];
    for (const n of Array.isArray(raw) ? raw.slice(0, end) : []) {
      if (!Number.isInteger(n)) break;
      const o = chapters[a.length].options(a, s)[n];
      if (!o || o.lock) break;
      a.push(n);
      o.delta = o.delta.map((d, i) => Math.max(-s[i], d));
      o.delta.forEach((d, i) => (s[i] += d));
      played.push(o);
    }
    return { a, s, played };
  }
  function ending({ a, s }) {
    const heir = heirs[a[4]],
      base = [
        "新帝起身去扶一位跪久了的老臣。那是你当年留下的规矩，议事时，年迈者可以坐。",
        "新帝把弘文馆的书册搬进了正殿。第一次朝议，学士和宰相隔着同一张地图，争的是洛阳到长安的粮价。",
        "王府旧属随新帝入朝。御案上那封反对他入主东宫的奏疏还在，落款是长孙无忌。",
      ][a[4]];
    const echo =
      s[0] >= 6
        ? a[0] === 0
          ? "魏徵已经不在了，他坐过的那张席上，今日坐着一个敢驳新君的县丞。"
          : "当年那封沾着糠的家信，如今夹在给新帝的第一本谏疏里。"
        : "朝会只开了一刻钟，所有奏表都写着「臣等无异议」。";
    const street =
      s[1] >= 5
        ? "城门外，有人拿新麦做饼，送给入京过夜的乡邻。"
        : "新诏送到洛阳时，空着的几户院落还在等人归来。";
    const court =
      s[2] >= 4
        ? "中书省当天便把新诏送出长安。"
        : "三省迟迟未能定下辅政的人选。到第五天，第一道诏书才送出长安。";
    return {
      heir,
      title: heir + "即位",
      tag:
        s[2] < 4
          ? "新君临疑"
          : s[0] < 6
            ? "满朝一声"
            : s[1] < 5
              ? "殿前有言"
              : "故席犹温",
      body: base + court + street,
      echo,
    };
  }
  let path = [],
    index = 0,
    loaded = false,
    saved = true;
  function save() {
    const data = { path, index };
    store.set(slot, data);
    saved = JSON.stringify(store.get(slot, null)) === JSON.stringify(data);
  }
  function restore() {
    if (loaded) return;
    loaded = true;
    const data = store.get(slot, null);
    path = trace(data?.path).a;
    index = Number.isInteger(data?.index)
      ? Math.min(path.length, Math.max(0, data.index))
      : path.length;
  }
  function download() {
    const run = trace(path),
      ep = ending(run);
    const parts = [
      "帝王养成记　贞观纪 · " + ep.tag,
      "扮演李世民。各幕情境、对白与本局结果为游戏创作。史实对照据《资治通鉴》。",
    ];
    chapters.forEach((c, i) => {
      let msg =
        i === end
          ? ep.title + "\n" + ep.body + ep.echo
          : run.played[i].name + "\n" + run.played[i].after;
      parts.push(
        c.year +
          "年　" +
          c.era +
          " · " +
          c.title +
          "\n【本局推演】" +
          msg +
          "\n【史实对照】" +
          c.fact +
          "\n《资治通鉴》卷" +
          c.vol +
          "　" +
          bookLink(c),
      );
    });
    const a = document.createElement("a");
    a.download = "贞观纪-" + ep.heir + "即位.txt";
    const url = (a.href = URL.createObjectURL(
      new Blob(["\uFEFF" + parts.join("\n\n")], {
        type: "text/plain;charset=utf-8",
      }),
    ));
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  function show(idx = index, rewrite = false) {
    const c = chapters[idx],
      last = idx === end;
    const answered = idx < path.length && !rewrite,
      diff = answered ? 1 : 0;
    const run = trace(path.slice(0, idx + diff)),
      { a, s, played } = run;
    const o = played[idx],
      ep = last ? ending(run) : null;
    const cite = `<div class="truth"><b>史实对照</b> <a href="${bookLink(c)}" rel="noopener noreferrer" target="_blank" title="联网查看史料原文">《资治通鉴》卷${c.vol} ↗</a><p>${c.fact}</p></div>`;
    const stat = traits
      .map(
        (name, i) =>
          `<span>${name} <b>${s[i]}</b>${o && o.delta[i] ? `<i class="${o.delta[i] > 0 ? "rise" : "loss"}">${o.delta[i] > 0 ? "+" : ""}${o.delta[i]}</i>` : ""}</span>`,
      )
      .join("");
    const timeline = chapters
      .map(
        (ch, n) =>
          `<button class="${n === idx ? "now" : ""}" ${n === idx ? 'aria-current="step"' : ""} data-year="${n}" ${n > index ? "disabled" : ""}><span>${ch.year}</span>${ch.tab}</button>`,
      )
      .join("");
    let body = "";
    if (last)
      body = `<div class="tangHead">卷终　·　${ep.tag}　/　本局推演</div><h4>${ep.title}</h4><p>${ep.body}</p><blockquote>${ep.echo}</blockquote>${cite}
 <div class="tangControls"><button class="quietBtn" data-rewrite="4">重选储君</button><button class="jadeBtn" data-txt>导出本纪</button></div>`;
    else if (answered)
      body = `<div class="tangHead">本局推演　·　第${"一二三四五"[idx]}幕</div><h4>${o.name}</h4><p>${o.after}</p>${cite}
 <div class="tangControls"><button class="quietBtn" data-rewrite="${idx}">改写这一年</button><button class="jadeBtn" data-turn="${idx + 1}">${idx + 1 === end ? "揭晓结局" : "前往 " + chapters[idx + 1].year + " 年"}　›</button></div>`;
    else
      body = `<div class="tangHead">第${"一二三四五"[idx]}幕　·　${idx === 0 ? "你是太子李世民" : "你是唐太宗李世民"}</div><h4>${c.title}</h4><p>${c.scene(a, s)}</p><blockquote>${c.line(a, s)}</blockquote>${rewrite ? `<div class="tangWarn">选定后将改写本年及其后续。<button data-year="${idx}">取消</button></div>` : ""}
 <div class="tangPick">${c
   .options(a, s)
   .map(
     (x, n) =>
       `<button data-answer="${n}" ${x.lock ? "disabled" : ""}><span>${"甲乙丙"[n]}</span><b>${x.name}</b><small>${x.lock || x.intent}</small></button>`,
   )
   .join("")}</div>`;
    openSheet(
      "贞观纪 · 唐太宗",
      `<section class="timeBook"><nav aria-label="回看已解锁的年份">${timeline}</nav>
 <div class="tangSpread"><div class="tangLeft"><div class="tangArt"><img alt="${c.tab}插画" src="${plates["tang" + idx]}"><div><b>${c.era}</b>${c.where}</div></div>
 <div class="tangStat">${stat}</div></div><article>${body}</article></div>
 <footer><span>据史改编，情境与对白为创作</span><span>${saved ? "本篇独立存档，选择后自动保存" : "当前浏览器无法保存，请勿刷新"}</span>${idx < index ? `<button data-year="${index}">回到进度 ›</button>` : "<span>点年份回看或改写</span>"}</footer></section>`,
    );
    const el = $(".timeBook");
    el.onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      const d = btn.dataset;
      if ("txt" in d) {
        download();
        return;
      }
      playSfx("page");
      if ("year" in d) {
        show(+d.year);
        return;
      }
      if ("rewrite" in d) {
        show(+d.rewrite, true);
        return;
      }
      if ("turn" in d) {
        index = Math.max(index, +d.turn);
        save();
        show(+d.turn);
        return;
      }
      if ("answer" in d) {
        path = [...path.slice(0, idx), +d.answer];
        index = idx;
        save();
        show();
      }
    };
  }
  return () => {
    restore();
    show();
  };
})();
