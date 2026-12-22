const drawings = {
  palace:
    "M2 11q7 0 10-8 3 7 10 8M4 11h16M12 2v3M6 12v7m4-7v7m4-7v7m4-7v7M4 19h16M2 22h20M8 8h8",
  scroll:
    "M6 4h13a2 2 0 0 1 0 4H16M16 19V6a2 2 0 0 1 2-2M5 17V6a2 2 0 0 1 2-2M2 17h12v2a2 2 0 0 0 4 0V9M2 17v2q0 2 2 2h12M8 8h5m-5 4h4",
  book: "M12 7Q8 4 2 5v14q6-1.5 10 1 4-2.5 10-1V5q-6-1-10 2v13M5 9h4m6 0h4M5 12h4m6 0h4",
  box: "M3 8l3-4h12l3 4v3H3zM4 11v9h16v-9M10 11v3h4v-3M3 8h18",
  archive:
    "M6 6a4 4 0 0 1 4-3h7v15a3 3 0 0 0-3 3H5q-2-1-2-3V8a2 2 0 0 1 2-2h9v15M6 6h8m-8 4h5m-5 4h5M17 5l4 1-2 15h-3",
  gear: "M10 2h4l.6 2.3 2 .9L19 4l2 3-1.3 2 .7 1.6 2 .6v3l-2.5.6-.8 1.7 1.1 2-2.7 2.5-1.9-1.4-1.8.7L13 22h-3l-.8-2.1-1.9-.9-2 .9L3 17.4l1-2-.7-1.7-1.8-.6V10L4 9l.8-1.7-1-2L6.5 3l2 1.4L10 4zM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0",
  sound:
    "M9 18V6l11-3v13M9 9l11-3M9 18a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M20 16a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0",
  mute: "M4 9h3l5-5v16l-5-5H4zM16 9l6 6m0-6-6 6",
  expand: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
  close: "M5 5l14 14M5 19 19 5",
  back: "M10 5l-7 7 7 7M4 12h17",
  forward: "M9 5l7 7-7 7",
  menu: "M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z",
  coin: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9 9h6v6H9z",
  grain:
    "M12 22V7m0 1q-4-3 0-7 4 4 0 7M12 14Q6 14 5 7q6 1 7 7M12 19q-7 1-8-6 7 1 8 6M12 14q6 0 7-7-6 1-7 7M12 19q7 1 8-6-7 1-8 6",
  flag: "M5 3v19m0-17q5-2 9 0t7 0l-3 5 3 5q-4 1-8-1t-8 0M8 6v7M4 2h2",
  folk: "M9 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10M2 21q0-6 7-6t7 6M16 6q6 4 0 8 5 1 6 6",
  shield:
    "M12 2C9 5 4 5 4 5v7q0 5 8 10 8-5 8-10V5s-5 0-8-3zM12 7l-3 4 3 5 3-5z",
  sun: "M6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  scholar: "M12 4L2 8l10 4 10-4zM6 10v6q6 5 12 0v-6M3 9v9m-1 2h2l-1-3z",
  flower:
    "M2 10q5 0 10 8 5-8 10-8 0 9-10 9T2 10M7 12Q8 7 12 3q4 4 5 9M12 11v6M3 21l5-2m13 2-5-2",
  lantern:
    "M12 1v3M8 4h8M7 6Q0 11 7 16h10q7-5 0-10zM10 6q-4 5 0 10M14 6q4 5 0 10M8 18h8m-4 0v4m-2 0v-2m4 0v2",
  mail: "M2 5h20v14H2zM2 6l10 8L22 6",
  eye: "M1 12q11-15 22 0-11 15-22 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  check: "M4 12l5 5L20 6",
};
function glyph(name) {
  return `<svg class="insignia" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[name] || drawings.sun}"/></svg>`;
}
function layGlyphs() {
  document
    .querySelectorAll("[data-glyph]")
    .forEach((el) => (el.innerHTML = glyph(el.dataset.glyph)));
}
function openSheet(title, content) {
  const el = $("#ledger");
  $("#ledgerTitle").textContent = title;
  $("#ledgerBody").innerHTML = content;
  if (!el.open) el.showModal();
  el.scrollTop = 0;
  $("#shutLedger").focus({ preventScroll: true });
}
function closeSheet() {
  if ($("#ledger").open) $("#ledger").close();
}
function updateTitle() {
  const data = recentSave();
  $("#resumeNote").textContent = data ? "续写此朝" : "读取存档";
  $("#lastPlay").textContent = data ? describeSave(data) : "";
  $("#continueBtn").title = data ? "读取最近进度" : "查看存档或导入进度";
}
function makeMotes() {
  const field = $("#cinder");
  for (let i = 0; i < 34; i++) {
    const dot = document.createElement("i");
    dot.style.cssText = `left:${(i * 73) % 100}%;bottom:${(i * 27) % 70}%;animation-duration:${8 + (i % 9)}s;animation-delay:-${i * 0.82}s`;
    field.appendChild(dot);
  }
}
let selectedOrigin = "heir";
function createOrigins() {
  $("#originCards").innerHTML = origins
    .map(
      (o) => `<button data-origin="${o.id}" aria-pressed="false">
 <img src="${plates[o.id]}" alt=""><div class="identity"><small>${o.risk}</small><b>${o.name}</b></div>
 <span class="pick">${glyph("check")}</span></button>`,
    )
    .join("");
  document
    .querySelectorAll("[data-origin]")
    .forEach((b) => (b.onclick = () => selectOrigin(b.dataset.origin)));
  selectOrigin(selectedOrigin);
}
function selectOrigin(key) {
  selectedOrigin = key;
  const o = origins.find((item) => item.id === key);
  document
    .querySelectorAll("[data-origin]")
    .forEach((b) => GameUI.setPressed(b, b.dataset.origin === key));
  $("#originStory").innerHTML =
    `<div class="birthStats"><span>国库 <b>${o.treasury}</b></span><span>民心 <b>${o.people}</b></span><span>军力 <b>${o.army}</b></span><span>威望 <b>${o.prestige}</b></span></div>
 <p>${o.story}</p><small>朝臣　${o.court.join("、")}　·　${o.palace}在宫</small><small>元年夙愿　${o.goal}</small>`;
}
function toggleOrigins(on) {
  $("#origins").hidden = !on;
  $("#startOverlay").inert = on;
  if (on) {
    unrollScreens();
    $("#origins").scrollTop = 0;
    $("#coronate").focus({ preventScroll: true });
  } else $("#newGameBtn").focus();
}
async function startReign() {
  if (royalEntryBusy) return;
  if (
    slotData("auto") &&
    !(await warning(
      "开启新朝？",
      "新朝会替换自动续玩进度，三个手动档不受影响。",
      "开启新朝",
    ))
  )
    return;
  royalEntryBusy = true;
  invest(selectedOrigin);
  $("#origins").hidden = true;
  $("#startOverlay").inert = true;
  const stage = $("#royalEntry"),
    o = sovereign();
  stage.style.setProperty("--royal-scene", `url("${plates.spring}")`);
  $("#royalEntryTitle").textContent = o.name;
  $("#royalEntrySubtitle").textContent = "景元元年 · " + o.aim;
  const stages = ["宫门缓启", "百官列班", "御玺落印", "新朝肇始"];
  const timers = [];
  function done() {
    if (!royalEntryBusy) return;
    timers.forEach(clearTimeout);
    royalEntryBusy = false;
    stage.classList.remove("show");
    stage.setAttribute("aria-hidden", "true");
    $("#skipRite").onclick = null;
    revealPalace();
    applySeasonTheme(true);
    update();
    loadModifierFields();
  }
  if (!options.motion || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return done();
  prepareDoors();
  stage.classList.add("show");
  stage.setAttribute("aria-hidden", "false");
  $("#skipRite").onclick = done;
  $("#skipRite").focus();
  playSfx("recruit");
  stages.forEach((text, i) =>
    timers.push(
      setTimeout(() => {
        $("#royalEnterStage").textContent = text;
        stage.dataset.bell = i + 1;
        tone([131, 196, 262, 392][i], 1.8, "sine", 0.12);
      }, i * 760),
    ),
  );
  timers.push(setTimeout(done, 3350));
}
function revealPalace() {
  playing = true;
  $("#startOverlay").classList.add("hidden");
  $("#palace").inert = false;
  document.body.classList.remove("atTitle");
  $("#rulerArt").src = plates[sovereign().id];
  $("#reignName").textContent = sovereign().name + "　·　萧景珩";
  window.scrollTo(0, 0);
}
function updatePageLayout(page) {
  document.body.dataset.page = page;
  const tab = $(".navTabs .active");
  if (tab && page !== "main")
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  renderImperialUi();
  renderGuidance();
  window.scrollTo(0, 0);
}
function directory() {
  const groups = [
    ["御前政务", ["main", "court", "advisors", "qilin", "power", "inbox"]],
    [
      "内廷与市井",
      ["harem", "incognito", "intelligence", "cases", "chronicle", "quests"],
    ],
    ["山河与典籍", ["city", "tech", "world", "war", "modifier", "guide"]],
  ];
  openSheet(
    "百司目录",
    groups
      .map(
        ([name, ids]) =>
          `<h3>${name}</h3><div class="officeLinks">${ids.map((id) => `<button class="quietBtn officeTile" data-go="${id}" style="--office:url('${officeImage(id)}')">${navName(id)}</button>`).join("")}</div>`,
      )
      .join(""),
  );
}
function navName(id) {
  return (
    {
      main: "御前",
      chronicle: "朝野世情",
      cases: "御前审案",
      incognito: "皇城地图",
      modifier: "辅助模式",
      war: "战争军队",
    }[id] ||
    uiPageMeta[id]?.title ||
    "朝堂"
  );
}
function mountNavigation() {
  const bar = $(".gameNavShell");
  const nav = bar.querySelector(".navTabs");
  [
    "main",
    "court",
    "city",
    "harem",
    "incognito",
    "intelligence",
    "cases",
    "world",
    "war",
    "advisors",
    "qilin",
    "chronicle",
    "quests",
    "power",
    "inbox",
    "tech",
    "modifier",
    "guide",
  ].forEach((id) => {
    const item = nav.querySelector(`[data-page="${id}"]`);
    if (!item) return;
    if (id !== "inbox") item.textContent = navName(id);
    nav.appendChild(item);
  });
  bar.insertAdjacentHTML(
    "beforeend",
    `<button id="allMinistries" class="plain">${glyph("menu")}<span>目录</span></button>`,
  );
  $("#allMinistries").onclick = directory;
  $("#allMinistries").setAttribute("aria-label", "百司目录");
  $("#allMinistries").title = "百司目录";
  bar.insertAdjacentHTML(
    "afterend",
    '<section id="hintStrip" hidden></section><section id="fieldClue" hidden></section>',
  );
  Object.assign(uiPageMeta, {
    cases: { title: "御前审案", sub: "审阅卷宗、补查证据，再作裁断。" },
    chronicle: { title: "朝野世情", sub: "查阅人物近况与王朝年鉴。" },
  });
}
function showJournal() {
  const o = sovereign(),
    b = reign(),
    r = b.result && conclusions[b.result],
    earned = store.get("collection", []);
  const next = investigations[b.step];
  const hints = `<div class="leads">${investigations.map((l, i) => `<span class="${b.clues.includes(i) ? "lit" : ""}">${b.clues.includes(i) ? "已取" : b.step > i ? "错过" : "待查"} · ${l[2]}</span>`).join("")}</div>`;
  const records = b.record
    .map(
      (entry) =>
        `<article class="entry"><small>${safe(entry.date)}　·　${safe(entry.title)}</small><b>${safe(entry.decision)}</b><p>${safe(entry.detail)}</p></article>`,
    )
    .join("");
  openSheet(
    "第十七艘船",
    `<div class="caseHero"><img src="${plates[r ? "trial" : chapterArt[b.step]]}" alt=""><b>${r ? r[0] : "第" + numerals[b.step] + "折　" + chapterNames[b.step]}</b></div>
 ${hints}${r ? `<p>${r[1]}</p><p>${o.echo}</p>` : "<p>御审时，账证、证人和赈济记录可以互相印证。要追查暗线，需先密查、再留下账房，并取得朱砂或牙契。</p>"}
 ${next && !b.clues.includes(b.step) ? `<button class="jadeBtn" data-go="${next[0]}">去${next[1]}查证</button>` : ""}
 <h3>元年夙愿　·　${o.aim}</h3><p>${b.yearBook ? safe(b.yearBook.title) + "　" + safe(b.yearBook.text) : o.goal + "。岁末结算，达成可获 800 金与 5 点威望。"}</p>
 <h3>历次批示</h3>${records}
 <h3>漕案结局　${Object.keys(conclusions).filter((k) => earned.includes("case:" + k)).length} / 5</h3>
 <div class="leads">${Object.entries(conclusions)
   .map(([key, [name]]) =>
     earned.includes("case:" + key)
       ? `<span class="lit">${name}</span>`
       : "<span>尚未揭晓</span>",
   )
   .join("")}</div>`,
  );
}
function chapterView() {
  const b = reign(),
    i = b.step,
    ending = b.result && conclusions[b.result],
    wait = b.due > storyTurn();
  const clue = investigations[i],
    available = clue && !b.clues.includes(i);
  const picture = plates[ending ? "trial" : chapterArt[i]];
  if ($("#chapterPicture").src !== picture) $("#chapterPicture").src = picture;
  $("#chapterCount").textContent =
    "第十七艘船　·　" + (ending ? "终章" : "第" + numerals[i] + "折");
  $("#chapterTitle").textContent = ending ? ending[0] : chapterNames[i];
  if ($("#chapterMarks").dataset.stage !== String(i)) {
    $("#chapterMarks").dataset.stage = i;
    $("#chapterMarks").innerHTML = chapterNames
      .map(
        (n, k) =>
          `<i class="${k < i ? "done" : k === i ? "now" : ""}" title="${n}"></i>`,
      )
      .join("");
  }
  $("#chapterClue").textContent = ending
    ? b.replied
      ? "南津来信已入卷。" + sovereign().aim + "，" + sovereign().goal + "。"
      : "结案三个月后，南津会再来一封信。"
    : wait
      ? "下折于" +
        storyDateLabel(b.due) +
        "送达。" +
        (available ? "其间可去" + clue[1] + "查证。" : "先处理本月政务。")
      : i === 4
        ? "百官候审。已得 " + b.clues.length + " 份旁证，裁断由你。"
        : available
          ? [
              "漕报称粮船已沉，昨夜却有人看见灯火。",
              "失踪的粮船在桥下现身。",
              "官米去了哪里？去城外粥棚一看。",
              "一枚手印，牵出转运使家的米铺。",
            ][i] +
            " 可先去" +
            clue[1] +
            "查证。"
          : "旁证已入卷，可以传见证人。";
  const btn = $("#readChapter");
  btn.textContent = ending
    ? "回看结局"
    : wait
      ? available
        ? "前往查证"
        : "查看案卷"
      : i === 4
        ? "御前裁断"
        : "展开奏折";
  btn.onclick = wait && available ? () => navigateUi(clue[0]) : readChapter;
  const field = $("#fieldClue");
  field.hidden = !(available && currentUiPage() === clue[0]);
  if (!field.hidden) {
    field.innerHTML = `<span>漕案旁证 · ${clue[2]}</span><button class="jadeBtn" id="takeLead">${clue[1]} · 1 行动</button>`;
    $("#takeLead").onclick = () => gatherClue(i);
  }
}
function payAction(type) {
  const cost =
    { inspect: 100, visitMinister: 180, visitConsort: 120, military: 320 }[
      type
    ] || 0;
  if (state.treasury < cost) {
    setToast("国库不足，可先上朝理政。");
    return false;
  }
  if (!useAction()) return false;
  (reign().lesson ??= {})[type] = true;
  return true;
}
function finishLesson() {
  const b = reign();
  b.lesson ??= {};
  b.lesson.ended = true;
  if (b.guide) {
    b.guide = false;
    addLog("新手指引 · 已完成结月。点右上方的书册可再次查看步骤。");
  }
}
function renderGuidance() {
  const b = reign(),
    el = $("#hintStrip");
  if (!b || !el) return;
  chapterView();
  yearSummary();
  renderWayfinder(b, el);
}
function renderHouse() {
  if (!playing) return;
  $("#calendar").textContent =
    storyDateLabel() +
    " · " +
    (dayNames[ensureDailyPulse().day] || "第" + ensureDailyPulse().day + "日");
  $("#courtCopy").textContent = state.courtHeldThisMonth
    ? "奏报已呈，可重读六部奏议。"
    : "百官已候朝，听政不耗行动。";
  $("#courtAct").textContent = state.courtHeldThisMonth
    ? "重阅奏报"
    : "上朝听政";
  $("#newLetters").textContent =
    state.npcInbox?.filter((x) => !x.read).length || "";
  arrangePalace();
  $("#nextMonth").title = "至少用过一次行动，余次不结转";
  renderGuidance();
}
const dayNames = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
];
function styleEdict(task) {
  const modal = $("#modal"),
    image = $("#eventImage");
  $("#choices")
    .querySelectorAll("button")
    .forEach((btn, i) => {
      const opt = task.choices?.[i];
      if (opt?.disabled) btn.disabled = true;
      const [name, hint] = btn.textContent.split("｜");
      if (hint) {
        btn.textContent = name;
        const small = document.createElement("small");
        small.textContent = hint;
        btn.appendChild(small);
      }
      btn.dataset.index = i + 1;
    });
  const portrait = isPortrait(task.imageSrc);
  modal.classList.toggle("portraitScene", portrait);
  openEdict(modal, task);
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "eventTitle");
  if (!task.imageSrc) image.style.display = "none";
  $("#palace").inert = true;
  $("#eventTitle").tabIndex = -1;
  $("#eventTitle").focus({ preventScroll: true });
  modal.scrollTop = 0;
  modal.querySelector(".dialog").scrollTop = 0;
}
function recordChanges(before) {
  const now = resourceSnapshot(),
    change = effects(
      Object.fromEntries(Object.keys(now).map((k) => [k, now[k] - before[k]])),
    );
  if (change) addLog(change);
}
function queueSettled() {
  $("#palace").inert = false;
  renderDailyEventDigest();
  renderHouse();
  writeCheckpoint();
  if (journalRequested) {
    journalRequested = false;
    showJournal();
  }
}
const updateCore = update;
update = function () {
  updateCore();
  renderHouse();
  if (canSave()) writeCheckpoint();
};
