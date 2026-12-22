// 手册
// 页签、实时指引和跳转入口共享同一份玩法数据。
const primerTabs = [
  [
    "start",
    "从何开始",
    "palace",
    "初掌山河",
    "vistaCourt",
    "三种玩法各有进度。首次执政推荐「盛世承统」，库银充裕，适合熟悉朝政。",
    [
      [
        "开启新朝",
        "选择出身，批下登基初诏。每月安排行动、培养朝臣、处理漕案，也能亲自走访城镇。初次游玩建议勾选新手指引。",
        "start",
        "开启新朝",
      ],
      [
        "3D 漫游",
        "想先走走，可以直接逛六处风景。主菜单漫游独立保存。在王朝内漫游，决定才会改变本朝的民心、国库等数值。",
        "roam",
        "步入皇城",
      ],
      [
        "历史演绎",
        "在《贞观纪》扮演李世民，逐年抉择。可以对照史实，也可以改变储君人选。",
        "tang",
        "进入贞观纪",
      ],
    ],
  ],
  [
    "month",
    "上手一月",
    "sun",
    "从听政到结月",
    "spring",
    "点指引上的「前往」或「定位」会高亮目标按钮。确认花费后再点目标，就能完成这一步。",
    [
      [
        "一　先听政",
        "点宣政殿上的「上朝听政」，看看百官最担心什么。只读奏报不花行动，本月可重读。",
      ],
      [
        "二　再理政",
        "点下方「上朝理政」。消耗 1 次行动，获得 260 至 600 金，威望上升，健康减少 2。事件出现时先处理完。",
      ],
      [
        "三　建农田",
        "去城建，扩建农田。一级升二级花 420 金，立即得 350 粮，每月基础产量还会增添 120 粮。不花行动。",
      ],
      [
        "四　查漕案",
        "打开皇城的「问船户」，花 1 次行动查证。也能去江南渡口找米铺掌柜取同一份证物。",
      ],
      [
        "五　批奏",
        "返回御前点「展开奏折」。先看旁证再决定，不查证也可以批奏。",
      ],
      [
        "六　结月",
        "剩余行动可用来寻访名臣或休养。至少用过一次行动才能结束本月，剩余次数不会结转。来月领取税粮并处理新的奏报。",
      ],
    ],
  ],
  [
    "roads",
    "漫游操作",
    "lantern",
    "走进六处风景",
    "vistaMarket",
    "在漫游里按 G 或点「行旅图」切换地点。左上的「带路」会绕开障碍，走到本步目标附近。",
    [
      [
        "电脑怎样走",
        "WASD 移动，Shift 快走。拖动画面或用方向键转身，F 切换鼠标跟随。靠近后按 E 或点交互按钮。M 打开任务，Esc 逐层退出。",
      ],
      [
        "触屏怎样走",
        "左下摇杆移动，右侧空白处滑动转身。靠近后点下方交互提示。点左上任务，再选「回到起点」可复位。开启带路后，手动走动即可停下。",
      ],
      [
        "四处故事，四方印章",
        "东市校秤、书院辨字、田庄试水、山寺叩钟，各有三步和两种结局。金色菱形是任务目标。集齐市、学、禾、山四印，王朝威望加 4，只发一次。",
      ],
      [
        "皇城和江南",
        "向侍郎接过灯签，找典簿女官拓印。去江南找米铺、坐船过桥、查看旧灯桩，最后回京复命。开启「减少动态效果」时会直接靠岸。",
      ],
      [
        "找不到入口",
        "从主菜单直接点「3D 漫游」。执政中从御前的「3D 漫游」或城建的「御驾亲临」出发。需要浏览器启用 WebGL。",
        "roam",
        "步入皇城",
      ],
    ],
  ],
  [
    "city",
    "城镇与收支",
    "grain",
    "经营一座城",
    "vistaFarm",
    "城建只扣库银，升级价格随等级上涨。城建中的走访入口会带你到相应街市。",
    [
      [
        "缺钱时",
        "上朝理政能立刻补充库银。市集每升一级，繁荣度增加 5，每月基础收入增加 95 金。科技树中的商贸也会提高收益。",
        "city",
        "前往城建",
      ],
      [
        "粮食与人口",
        "农田提高产量，民居可立即增加 2500 人口。升级田庄后可以回到义仓旁看新粮垛。",
      ],
      [
        "书院与科技",
        "扩建书院增加 2 才学。书院每升到偶数级，每月就多得 1 点科技。点开科技树可查看成本和先决条件。",
        "tech",
        "查看科技树",
      ],
      [
        "怎么看国势",
        "点顶栏的国库、粮食、民心或行动等数字，可以查看说明和相关入口。军力与兵力分别代表能力和人数。",
      ],
    ],
  ],
  [
    "case",
    "漕案与结局",
    "scroll",
    "第十七艘船",
    "boat",
    "十七艘粮船，十六艘入仓。每月最多审一折，暂缓不会错过。",
    [
      [
        "先取证，还是先批奏",
        "在御前看案件提示。查证只对当前一折开放，会消耗 1 次行动。先批奏会推进剧情，可能错过本折旁证。",
      ],
      [
        "旁证去哪里找",
        "第一折在皇城问船户，第二折到玄镜司验印泥，第三折进后宫寻施粥簿，第四折去朝堂勘旧契。漫游对应的人物依次是米铺掌柜、驿使、典簿女官和户部侍郎。",
        "journal",
        "查看案卷",
      ],
      [
        "什么时候结局",
        "第五折御审决定漕案判词。满一年后会有元年本纪，可以继续经营，或从御前封笔。王朝终卷、漕案判词、历史篇各自独立。",
      ],
    ],
  ],
  [
    "people",
    "朝臣与内廷",
    "scholar",
    "朝堂内外",
    "vistaAcademy",
    "从「目录」能找到全部官署。进入后点天子头像即可回到御前。",
    [
      [
        "招揽与任命",
        "寻访名臣花费 180 金和 1 次行动。遇到贤才后可能还需要聘礼。到朝堂官职查看空位和适合的人选。",
        "court",
        "前往朝堂",
      ],
      [
        "问策与线索",
        "大臣问策可比较不同意见。皇城里听到的风闻可以送玄镜司查验。普通案件和漕案分别推进。",
        "intelligence",
        "前往玄镜司",
      ],
      [
        "宗室与皇嗣",
        "在后宫宗室中安排游园、交谈和册封。皇嗣出生后可以安排教育、查看成长和立储。",
        "harem",
        "前往后宫",
      ],
      [
        "天下与往来",
        "天下地图可以查看各地关系、派遣使者、管理军团。军团每月只能行动一次。",
        "world",
        "查看天下",
      ],
    ],
  ],
  [
    "tang",
    "历史演绎",
    "book",
    "改写贞观",
    "tang1",
    "从 626 年的东宫开始。五次抉择改变言路、民望与朝局，第六幕看继位结果。",
    [
      [
        "史实与选择",
        "每幕先选，再对照《资治通鉴》的记载。点击卷名可联网查阅。人物对白和改写结果均为游戏创作。",
      ],
      [
        "为什么选项锁住了",
        "留用魏徵才能开放部分谏议。若想有人提议吴王李恪，立储前须把言路提高到 6。",
      ],
      [
        "怎样重选",
        "点击时间轴上已解锁的年份回看。点「改写这一年」并确认新的选择，会重写后续进度。终卷可以先导出文字本纪。",
        "tang",
        "进入贞观纪",
      ],
    ],
  ],
  [
    "save",
    "保存与设置",
    "archive",
    "妥藏本纪",
    "vistaTemple",
    "保存依赖浏览器和文件位置。换设备、移动 HTML 或清理浏览器前，先导出王朝 JSON。",
    [
      [
        "存档与读档",
        "事件处理完毕后自动保存，另有三个手动档。开启新朝将更新自动档，分支前可手动备份。主菜单「继续游戏」读取最近的王朝进度。",
        "saves",
        "存档管理",
      ],
      [
        "换设备或导入旧档",
        "在「存读档」选中要保留的进度，点「导出」。用新浏览器打开游戏，点「存档管理」里的「导入存档」，选择之前导出的 JSON 文件。",
      ],
      [
        "三处记录互相独立",
        "王朝 JSON 包含这局的漫游进度。主菜单漫游、历史演绎和跨局图鉴仅保存在当前浏览器。导出的文字本纪只能阅读。",
      ],
      [
        "声音与动效",
        "设置中可以分别调节音乐、音效与转场。登基时点击画面或按空格可以跳过演出。数字键 1 至 9 可选事件。",
        "settings",
        "打开设置",
      ],
      [
        "重开引导",
        "执政时打开右上方的书册，选「上手一月」，可恢复或隐藏提示。按 F1 也能打开说明。",
      ],
    ],
  ],
];
function firstSteps() {
  const b = reign(),
    l = b.lesson || (b.lesson = {}),
    has = b.step > 0 || b.clues.includes(0),
    done = b.step > 0,
    money = buildingCost("farm"),
    act = state.maxActions - state.actions;
  return [
    [
      "听政",
      "main",
      "#openCourtFromMain",
      !!(state.courtHeldThisMonth || l.heard),
      "先看六部奏报，听政不花行动。",
    ],
    [
      "理政",
      "main",
      '[data-act="court"]',
      !!l.court,
      "消耗 1 次行动，补充库银。",
    ],
    [
      "扩建农田",
      "city",
      '[data-build="farm"]',
      cityDev.buildings.farm >= 2,
      "花 " + money + " 金扩建农田，不花行动。",
    ],
    [
      "问船户",
      "incognito",
      "#takeLead",
      has,
      "花 1 次行动取得旁证，再回御前批奏。",
    ],
    ["批奏", "main", "#readChapter", done, "打开第一折，决定如何追查粮船。"],
    [
      "结月",
      "main",
      "#nextMonth",
      !!l.ended,
      act
        ? "还剩 " + act + " 次行动，可先寻访名臣。"
        : "行动已尽，结月后恢复。",
    ],
  ];
}
function pointStep(row) {
  if (!row) return;
  const [, place, sel] = row;
  if (currentUiPage() !== place) navigateUi(place);
  const target = $(sel);
  if (!target || target.closest("[hidden]")) return;
  target.classList.add("cueGlow");
  target.scrollIntoView({
    block: "center",
    behavior: shouldAnimate() ? "smooth" : "instant",
  });
  target.focus({ preventScroll: true });
}
function guideVisibility(on) {
  const b = reign();
  b.guide = on;
  if (on) {
    b.lesson ??= {};
    b.lesson.ended = false;
  }
  renderGuidance();
  writeCheckpoint();
}
function renderWayfinder(b, el) {
  document
    .querySelectorAll(".cueGlow")
    .forEach((n) => n.classList.remove("cueGlow"));
  el.hidden = !b.guide;
  if ($("#countyGrid")) {
    for (const n of $("#countyGrid").children) {
      const k = n.dataset.walk,
        r = readDistrict(b.pilgrim || {}, k);
      n.querySelector("small").textContent =
        journeys[k].title + "　" + r.index + "/3";
      if (r.index === 3 && !n.querySelector("i"))
        n.insertAdjacentHTML("beforeend", "<i>" + journeys[k].seal + "印</i>");
      if (r.index !== 3) n.querySelector("i")?.remove();
    }
  }
  if (!b.guide) return;
  let rows = firstSteps(),
    n = rows.findIndex(
      (r, i) =>
        !r[3] &&
        (i !== 2 || state.treasury >= buildingCost("farm")) &&
        (i !== 3 || state.actions < state.maxActions),
    );
  if (n === -1) n = 5;
  if (state.actions >= state.maxActions)
    n = !b.step && b.clues.includes(0) ? 4 : 5;
  if (n === 5 && !state.actions) n = 1;
  const row = rows[n],
    same = currentUiPage() === row[1];
  if (same) $(row[2])?.classList.add("cueGlow");
  const desc =
    n === 1 && !state.actions && b.lesson.court
      ? "使用任一行动后即可结月。"
      : row[4];
  el.innerHTML = `<button id="stepIndex" aria-label="查看新手步骤" title="查看全部步骤">指引 ${n + 1}/6</button><span>${desc}</span><button id="showTip">${same ? "定位" : "前往"} · ${row[0]}</button><button class="plain" id="skipTip" title="可在玩法说明里恢复">收起</button>`;
  $("#showTip").onclick = () => pointStep(row);
  $("#stepIndex").onclick = () => openStandaloneManual("game");
  $("#skipTip").onclick = () => {
    guideVisibility(false);
    setToast("已收起指引，点书册可恢复。");
  };
}

function bookAction(id) {
  closeStandaloneManual();
  if (id === "start") return playing ? navigateUi("main") : toggleOrigins(true);
  if (id === "tang") return $("#historyGate").click();
  if (id === "roam") return $(playing ? "#courtRoam" : "#freeRoam").click();
  if (id === "settings") return openConfig();
  if (id === "saves") return openSaves();
  if (id === "journal") return showJournal();
  navigateUi(id);
}
function bookPage(id, query = "") {
  const tab = primerTabs.find((t) => t[0] === id) || primerTabs[0],
    field = $("#bookQuery"),
    article = $("#bookPaper");
  if (field.value !== query) field.value = query;
  const key = query.trim().toLowerCase();
  const aliases = {
    取证: "旁证",
    证据: "旁证",
    引路: "带路",
    行走: "移动",
    转视角: "环顾",
    自由视角: "环顾",
    地图: "行旅图",
    皇帝: "李世民",
    读档: "存档",
    进度: "保存",
    金币: "库银",
    赚钱: "缺钱",
    新手: "上手",
    盖章: "印章",
  };
  const matches = (t, h, p) =>
    [key, Object.hasOwn(aliases, key) ? aliases[key] : ""].some(
      (k) => k && (t[1] + t[3] + h + p).toLowerCase().includes(k),
    );
  $("#bookTabs").innerHTML = primerTabs
    .map(
      ([k, label, icon]) =>
        `<button data-chapter="${k}" aria-pressed="${!key && k === id}">${glyph(icon)}${label}${glyph("forward")}</button>`,
    )
    .join("");
  $("#bookTabs").onclick = (e) => {
    const b = e.target.closest("[data-chapter]");
    if (b) bookPage(b.dataset.chapter);
  };
  function action(act, name) {
    if (
      !act ||
      (playing && act === "tang") ||
      (!playing &&
        !["tang", "roam", "settings", "saves", "start"].includes(act))
    )
      return "";
    return `<button data-route="${act}">${act === "start" && playing ? "回到御前" : name}　›</button>`;
  }
  const steps = playing ? firstSteps() : [];
  const timeline =
    playing && id === "month" && !key
      ? `<section id="livePrimer"><div><b>上手进度</b><button id="toggleCoach">${reign().guide ? "隐藏游戏内指引" : "开启游戏内指引"}</button></div><div class="stepList">${steps.map(([label, place, sel, ok], i) => `<button data-step="${i}" class="${ok ? "ticked" : ""}" ${i === 3 && reign().step > 0 ? "disabled" : ""}><em>${ok ? "✓" : i + 1}</em>${label}</button>`).join("")}</div></section>`
      : "";
  const entries = key
    ? primerTabs.flatMap((t) =>
        [[t[3], t[5]], ...t[6]]
          .filter(([h, p]) => matches(t, h, p))
          .map(([h, p]) => [h, p, t[0], t[1]]),
      )
    : tab[6];
  article.innerHTML = `<div class="bookVista" style="--vista:url('${plates[tab[4]]}')"><small>${key ? "检索 · " + entries.length + " 条" : tab[1]}</small><h1>${key ? "查阅手册" : tab[3]}</h1><p>${key ? "点条目旁的章节名，可以查看完整说明。" : tab[5]}</p></div>${timeline}<div class="bookRows">${entries.map(([h, p, act, name]) => `<section><div><h3>${h}</h3><p>${p}</p></div>${key ? `<button data-find="${act}">${name} ›</button>` : action(act, name)}</section>`).join("") || "<p>没有找到对应条目。可以试试「行动」「带路」或「存档」。</p>"}</div>`;
  article.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.find) return bookPage(b.dataset.find);
    if (b.dataset.route) return bookAction(b.dataset.route);
    if (b.id === "toggleCoach") {
      guideVisibility(!reign().guide);
      return bookPage("month");
    }
    if (b.hasAttribute("data-step")) {
      closeStandaloneManual();
      pointStep(steps[Number(b.dataset.step)]);
    }
  };
  $("#manualOverlay").scrollTop = 0;
  article.scrollTop = 0;
  if (!key) {
    const toc = $("#bookTabs"),
      active = toc.querySelector('[aria-pressed="true"]');
    if (active) toc.scrollLeft = active.offsetLeft - toc.offsetLeft - 14;
  }
}
function setupPrimer() {
  $("#bookQuery").oninput = (e) => bookPage("start", e.target.value);
  document.addEventListener("keydown", (e) => {
    if (
      e.key !== "F1" ||
      $("#walk").open ||
      $("#ledger").open ||
      activeImperialEvent ||
      !$("#origins").hidden ||
      royalEntryBusy
    )
      return;
    e.preventDefault();
    if ($("#manualOverlay.show")) closeStandaloneManual();
    else openStandaloneManual(playing ? "game" : "menu");
  });
  const nav = document.querySelector(".gameNavShell");
  new ResizeObserver(() =>
    $("#palace").style.setProperty("--menuHeight", nav.offsetHeight + "px"),
  ).observe(nav);
  const region = ["market", "academy", "farm", "temple"];
  $("#countyGate").innerHTML =
    `<div class="countyHead"><h3>御驾亲临</h3><small>点图走访　·　不耗行动</small></div><div id="countyGrid">${region.map((k) => travelCard(k).replace("data-place=", "data-walk=")).join("")}</div>`;
  const builds = [
    ["民居", "placeCommon", "人口 +2500，每月增长加快。"],
    ["农田", "vistaFarm", "粮食 +350，民心 +1。"],
    ["市集", "vistaMarket", "繁荣度 +5，每月基础税收 +95 金。"],
    ["城墙", "placePalace", "威望 +1，巩固京师城防。"],
    ["书院", "vistaAcademy", "才学 +2，提升科技点产出。"],
    ["工坊", "placeWest", "军力 +1，支持军务建设。"],
  ];
  document.querySelectorAll("#page-city .devCard").forEach((n, i) => {
    const [label, art, desc] = builds[i];
    n.style.setProperty("--artwork", `url('${plates[art]}')`);
    n.querySelector("h4").textContent = label;
    n.querySelector("small").textContent = desc;
  });
  const gauges = [
    [
      "国库",
      "建造、招募、调查都需要库银。回御前上朝理政，或投资市集增加收入。",
      "city",
    ],
    ["粮食", "粮食可以赈济灾民。扩建农田能直接获得存粮并提升月产。", "city"],
    ["兵力", "这是当前兵员总数。军团和各地军务可在军务页查看。", "war"],
    [
      "民心",
      "民心影响每月税收。扩建农田、微服巡查和行旅选择都有机会提升民心。",
      "city",
    ],
    ["军力", "军力体现本朝的整体军事实力。工坊升级会提升此项。", "city"],
    [
      "威望",
      "威望影响部分政务和元年夙愿。上朝理政或集齐行旅四印都可以提高威望。",
      "main",
    ],
    ["科技", "书院每月产生科技点。选择科技时，先看前置要求与花费。", "tech"],
    [
      "行动",
      "理政、招揽和漕案取证需要行动。听政、城建、3D 走访和阅读手册不消耗行动。结月时剩余次数不会结转。",
      "main",
    ],
  ];
  document
    .querySelectorAll("#persistentHud .countLine>div")
    .forEach((el, i) => {
      const [label, detail, to] = gauges[i];
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.title = label + " · 点此查看说明";
      el.onclick = () =>
        openSheet(
          label + "　" + el.querySelector("b").textContent,
          `<p>${detail}</p><div class="endTools"><button class="jadeBtn" data-go="${to}">前往${navName(to)}</button><button data-dismiss class="quietBtn">知道了</button></div>`,
        );
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      };
    });
}

