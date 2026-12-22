// 宫阙绘卷。画面只呈现已结算的状态。所有转场都可以中断，不会延后存档或排队的选项。
const officesArt = {
  main: "spring",
  court: "trial",
  city: "placeEast",
  harem: "placeInner",
  incognito: "placeNight",
  world: "dawn",
  war: "art53",
  advisors: "placeAcademy",
  qilin: "placeForum",
  intelligence: "placeIntel",
  power: "placePalace",
  quests: "placeCourier",
  cases: "placeMinistry",
  chronicle: "placeTea",
  inbox: "placeGarden",
  tech: "art82",
  modifier: "oath",
  guide: "oath",
};
const defaultViews = {
  city: "art70",
  harem: "art75",
  incognito: "lights",
  advisors: "art73",
  qilin: "art67",
  intelligence: "art64",
  power: "trial",
  quests: "art87",
  cases: "art68",
  chronicle: "boat",
  inbox: "legacy",
  tech: "art82",
  modifier: "oath",
};
function officeImage(page) {
  return (
    plates[officesArt[page]] || plates[defaultViews[page]] || plates.spring
  );
}
function shouldAnimate() {
  return (
    options.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
function decorateOffice(page) {
  const mast = $("#pageMasthead");
  if (!mast || mast.dataset.picture === page) return;
  mast.dataset.picture = page;
  mast.style.setProperty("--scene", `url("${officeImage(page)}")`);
}
const castImages = new Set([
  ...Object.values(ministerPortraits),
  ...Object.values(consortPortraits),
  ...origins.map((o) => plates[o.id]),
]);
function isPortrait(src) {
  return castImages.has(src);
}
const localArt = {
  廊下的靴子: "dayBoot",
  官窑里的裂纹: "dayVase",
  梨园旧谱: "daySong",
  两岸书声: "daySchool",
  灯油账: "dayLamp",
  一纸药方: "dayHerb",
  空了半边的考棚: "dayTest",
  旧衣上的补丁: "dayCoat",
  夜归的驿马: "dayHorse",
  雪里一把伞: "snow",
};
function illustrate(task) {
  const { title, imageSrc } = task;
  if (plates[localArt[title]]) return plates[localArt[title]];
  if (isPortrait(imageSrc)) return imageSrc;
  if (/朝会|六部奏|朝堂风向/.test(title)) return plates.trial;
  if (/朝廷大案|玄镜司|密探|来源不明/.test(title))
    return plates.placeIntel || plates.art64;
  if (/后宫与朝堂|宫廷暗流/.test(title))
    return plates.placeInner || plates.art75;
  if (/朝野世情|麒麟阁/.test(title)) return plates.placeForum || plates.art67;
  return (
    imageSrc ||
    (/粮|农|收成/.test(title)
      ? plates.art77
      : /军|边|疆|兵/.test(title)
        ? plates.art53
        : /审|案|状/.test(title)
          ? plates.trial
          : /来信|家书/.test(title)
            ? plates.oath
            : officeImage(currentUiPage()))
  );
}
function setupJade() {
  const glyphs = {
    main: "palace",
    city: "grain",
    incognito: "lantern",
    harem: "flower",
    intelligence: "eye",
    court: "scroll",
    world: "sun",
    war: "flag",
    advisors: "scholar",
    power: "shield",
    inbox: "mail",
    cases: "archive",
    qilin: "box",
    quests: "check",
    tech: "gear",
    modifier: "gear",
    chronicle: "book",
    guide: "book",
  };
  const shortNames = {
    main: "御前",
    city: "城建",
    incognito: "皇城",
    harem: "后宫",
    intelligence: "玄镜",
    court: "朝堂",
    world: "天下",
    war: "军务",
  };
  document.querySelectorAll(".navTabs [data-page]").forEach((b) => {
    const page = b.dataset.page;
    if (!shortNames[page]) return;
    const title = b.textContent;
    b.setAttribute("aria-label", title);
    b.innerHTML = `${glyph(glyphs[page])}<span class="wideName">${title}</span><span class="shortName">${shortNames[page]}</span>`;
  });
  document
    .querySelectorAll("[data-plate]")
    .forEach((img) => (img.src = plates[img.dataset.plate]));
  document
    .querySelector(".gameNavShell")
    .setAttribute("aria-label", "宫城各司");
  $("#rulerNotes").onclick = () => {
    const d = document.querySelector("#page-main details.fold");
    d.open = true;
    d.scrollIntoView({
      behavior: shouldAnimate() ? "smooth" : "instant",
      block: "start",
    });
    d.querySelector("summary").focus({ preventScroll: true });
  };
  $("#hallPainting").src = plates.spring;
  // 清除结束的演出。重开动效、回到页面时不会重放上一次换月。
  for (const [id, cls] of [
    ["#silkTransition", "travelling"],
    ["#turnLeaf", "turning"],
    ["#inkSeal", "pressed"],
  ]) {
    const overlay = $(id);
    overlay.addEventListener("animationend", (e) => {
      if (e.target === overlay) overlay.classList.remove(cls);
    });
  }
  $("#royalEntry").addEventListener("pointerup", (e) => {
    if (
      e.target.id !== "skipRite" &&
      !e.target.closest("button") &&
      royalEntryBusy
    )
      $("#skipRite").click();
  });
  const up = document.createElement("button");
  up.className = "upCourt";
  up.textContent = "回到殿前";
  up.onclick = () =>
    window.scrollTo({
      top: 0,
      behavior: shouldAnimate() ? "smooth" : "instant",
    });
  $(".belowLeads").append(up);
  installAir();
}
function arrangePalace() {
  const pips = $("#jadePips"),
    max = state.maxActions,
    rem = max - state.actions;
  if (pips.dataset.index !== max + "/" + rem) {
    pips.dataset.index = max + "/" + rem;
    pips.innerHTML = Array.from(
      { length: Math.min(6, max) },
      (_, i) => `<i class="${i < rem ? "filled" : ""}"></i>`,
    ).join("");
    pips.hidden = max > 6;
  }
  $("#nextMonth").classList.toggle("ready", rem === 0);
  $("#lastNote").textContent =
    $("#log").firstElementChild?.textContent || "今朝新始，百官候朝。";
  const season = seasonName(),
    src = rem === 0 ? plates.night : plates[season] || plates.spring;
  if ($("#hallPainting").src !== src) $("#hallPainting").src = src;
  $(".mountains").classList.toggle("moonrise", rem === 0);
}
function restart(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
function unrollScreens() {
  if (!shouldAnimate()) return;
  document.querySelectorAll("#originCards button").forEach((card, i) => {
    card.style.setProperty("--order", i);
    restart(card, "screenIn");
  });
}
function sceneMove(page) {
  if (!shouldAnimate() || activeImperialEvent || page === "guide") return;
  const move = $("#silkTransition");
  move.querySelector("strong").textContent =
    page === "main" ? "宣政殿" : navName(page);
  move.style.setProperty("--scene", `url("${officeImage(page)}")`);
  restart(move, "travelling");
}
function turnCalendar() {
  if (!shouldAnimate()) return;
  const leaf = $("#turnLeaf");
  leaf.onclick = () => leaf.classList.remove("turning");
  leaf.querySelector(".leafDisc span").textContent = seasonLabel();
  leaf.querySelector("strong").textContent = storyDateLabel();
  leaf.querySelector("small").textContent = [
    "新岁开朝",
    "杏雨沾衣",
    "桃花照水",
    "庭荫渐长",
    "荷风初起",
    "蝉鸣深院",
    "金风入户",
    "桂香满殿",
    "雁过南楼",
    "霜染宫墙",
    "雪落玉阶",
    "岁暮灯明",
  ][state.month - 1];
  leaf.style.setProperty(
    "--scene",
    `url("${plates[seasonName()] || plates.spring}")`,
  );
  restart(leaf, "turning");
  tone(392, 0.9, "sine", 0.05);
  tone(587.33, 0.95, "sine", 0.04, 0.15);
}
function openEdict(modal, task) {
  const dialog = modal.querySelector(".dialog");
  dialog.style.setProperty("--painting", `url("${task.imageSrc}")`);
  if (shouldAnimate()) restart(dialog, "unrolling");
}
function approveEdict(btn) {
  if (!shouldAnimate()) return;
  const seal = $("#inkSeal"),
    r = btn.getBoundingClientRect();
  seal.style.left =
    Math.min(innerWidth - 48, Math.max(42, r.left + r.width * 0.82)) + "px";
  seal.style.top =
    Math.min(innerHeight - 42, Math.max(42, r.top + r.height / 2)) + "px";
  restart(seal, "pressed");
}
function prepareDoors() {
  const studRows = Array.from(
    { length: 9 },
    (_, i) =>
      `<div class="doorRow">${Array.from({ length: 7 }, (_, j) => `<i></i>`).join("")}</div>`,
  ).join("");
  document.querySelectorAll(".entrance").forEach((wing) => {
    wing.innerHTML = `<div class="doorLacquer">${studRows}<div class="lionBoss"><i></i></div></div>`;
  });
}
// 前景花瓣、雨丝、金叶与飘雪使用同一时钟。切离御前、隐藏窗口或开启静态模式时停画。
function installAir() {
  const c = $("#palaceAir"),
    ctx = c.getContext("2d");
  if (!ctx) return;
  let w,
    h,
    now = 0,
    time = 0,
    frame = 0,
    visible = false;
  const field = Array.from({ length: 44 }, (_, i) => ({
    x: (i * 0.618034) % 1,
    y: (i * 0.371) % 1,
    v: 0.013 + (i % 9) * 0.0027,
    phase: i * 3.8,
    r: 1.2 + (i % 5),
    d: ((i % 7) + 1) / 8,
  }));
  function size() {
    const r = c.getBoundingClientRect();
    w = r.width;
    h = r.height;
    const ratio = Math.min(1.35, devicePixelRatio);
    c.width = w * ratio;
    c.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  function check() {
    const active =
      visible &&
      !document.hidden &&
      options.hd &&
      shouldAnimate() &&
      !$("#modal").classList.contains("show") &&
      !$("#ledger").open;
    if (!active) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      now = 0;
      ctx.clearRect(0, 0, w || 1, h || 1);
      return;
    }
    if (!frame) {
      size();
      frame = requestAnimationFrame(paint);
    }
  }
  function paint(clock) {
    frame = requestAnimationFrame(paint);
    if (clock - now < 31 || !w) return;
    time += Math.min((clock - now) / 1000, 0.077);
    now = clock;
    const s = seasonName(),
      rain = state.weatherType === "rain" && s !== "winter";
    ctx.clearRect(0, 0, w, h);
    for (const p of field) {
      const wave = Math.sin(p.phase + time * 0.94),
        drift = p.x + time * p.v * 0.51;
      let x = ((drift + 0.03 * wave + 1) % 1) * w,
        y = ((p.y + time * p.v * (rain ? 7.5 : 1)) % 1) * h;
      const r = p.r * (w < 690 ? 0.7 : 1);
      if (s === "summer" && !rain) {
        y = h - y;
        ctx.fillStyle = "rgba(255,222,122," + (0.5 + wave * 0.47) + ")";
        ctx.beginPath();
        ctx.arc(x, y, r * 0.47, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      if (rain) {
        ctx.strokeStyle = "rgba(222,245,255," + p.d * 0.47 + ")";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3, y + 10 + r * 1.7);
        ctx.stroke();
        continue;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.phase + time * 0.8 + wave * 0.9);
      ctx.globalAlpha = 0.42 + p.d * 0.56;
      ctx.fillStyle =
        s === "spring"
          ? p.d > 0.4
            ? "#ffd8db"
            : "#f69995"
          : s === "autumn"
            ? p.d > 0.5
              ? "#ec8937"
              : "#ffc94a"
            : "#ffffff";
      ctx.beginPath();
      if (s === "winter") ctx.arc(0, 0, r * 0.53, 0, Math.PI * 2);
      else {
        ctx.scale(0.41 + Math.abs(wave) * 0.61, 1);
        ctx.moveTo(-r, 0);
        ctx.bezierCurveTo(-r * 0.45, -r, r * 0.62, -r, r, 0);
        ctx.quadraticCurveTo(0, r * 0.86, -r, 0);
      }
      ctx.fill();
      ctx.restore();
    }
  }
  new ResizeObserver(size).observe(c);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    check();
  }).observe(c);
  const watch = new MutationObserver(check);
  for (const el of [$("#modal"), $("#ledger"), document.documentElement])
    watch.observe(el, { attributes: true, attributeFilter: ["class", "open"] });
  document.addEventListener("visibilitychange", check);
  motion.addEventListener("change", check);
}

// 可在主菜单赏画，独立于本纪解锁进度。
function galleryTabs() {
  return [
    ["名臣", Object.entries(ministerPortraits)],
    ["后妃", Object.entries(consortPortraits)],
    [
      "皇城",
      Object.entries(capitalDistrictDefs).map(([key, value]) => [
        value.name,
        districtHeroImage(key),
      ]),
    ],
    [
      "四时",
      ["春日临朝", "夏山初晴", "枫映宫阙", "瑞雪初霁", "夜色如洗"].map(
        (name, i) => [
          name,
          plates[["spring", "summer", "autumn", "winter", "night"][i]],
        ],
      ),
    ],
    ["世情", Object.entries(eventImages)],
  ];
}
function showArtIndex(which = 0, position = 0) {
  const tabs = galleryTabs(),
    items = tabs[which][1];
  openSheet(
    "宫阙绘卷",
    `<div class="folioTop"><button class="plain" id="toCollection">‹ 本纪</button>${tabs.map(([name], i) => `<button class="folioSwitch" aria-pressed="${which === i}" data-folio="${i}">${name}</button>`).join("")}</div>
 <div class="folioGrid ${which < 2 ? "portraitFiles" : "landFiles"}">${items.map(([name, url], i) => `<button data-plate-index="${i}"><img alt="" src="${url}"><span>${safe(name)}</span></button>`).join("")}</div>`,
  );
  $("#toCollection").onclick = showCollection;
  document
    .querySelectorAll("[data-folio]")
    .forEach((el) => (el.onclick = () => showArtIndex(+el.dataset.folio)));
  document
    .querySelectorAll("[data-plate-index]")
    .forEach(
      (el) =>
        (el.onclick = () =>
          showPlate(which, +el.dataset.plateIndex, $("#ledger").scrollTop)),
    );
  $("#ledger").scrollTop = position;
}
function showPlate(tab, i, scroll) {
  const items = galleryTabs()[tab][1],
    [name, url] = items[i];
  const person = (tab === 0 ? ministerPool : consortPool).find(
    (p) => p.name === name,
  );
  const note =
    tab < 2 && person
      ? `<p>${safe(person.dynasty)}　·　${safe(person.trait)}</p>`
      : "";
  openSheet(
    name,
    `<div class="folioView"><img src="${url}" alt="${safe(name)}">${note}</div>
 <div class="endTools folioReturn"><button class="quietBtn" id="prevLeaf">‹ 上一幅</button><button id="retLeaf" class="jadeBtn">返回画册</button><button class="quietBtn" id="nextLeaf">下一幅 ›</button></div>`,
  );
  $("#retLeaf").onclick = () => showArtIndex(tab, scroll);
  $("#prevLeaf").onclick = () =>
    showPlate(tab, (i + items.length - 1) % items.length, scroll);
  $("#nextLeaf").onclick = () => showPlate(tab, (i + 1) % items.length, scroll);
}
