// 只保存数据。序列化时将运行时图片地址换成短标识。
const plateKeys = new Map(
  Object.entries(plates).map(([name, path]) => [path, "@art:" + name]),
);
const store = GameUI.store,
  safe = GameUI.esc;
const saveSlots = ["auto", "save1", "save2", "save3"];
let playing = false,
  writingFailed = false,
  sessionBusy = false,
  loadPending = false;
function unlock(key) {
  const all = store.get("collection", []);
  if (!all.includes(key)) store.set("collection", all.concat(key));
}
function collectSave() {
  const game = serializeGame();
  game.version = "shanhe-1";
  game.log = Array.from($("#log").children, (e) => e.textContent).slice(0, 40);
  return JSON.parse(JSON.stringify(game, (_, v) => plateKeys.get(v) || v));
}
function saveSnapshot(slot) {
  const game = collectSave();
  store.set(slot, game);
  const read = store.get(slot, null),
    ok = read?.savedAt === game.savedAt && read?.version === game.version;
  if (!ok && !writingFailed) setToast("浏览器未能存档。请在存读档中导出文件。");
  writingFailed = !ok;
  return ok;
}
function canSave() {
  return (
    playing &&
    !sessionBusy &&
    !loadPending &&
    !activeImperialEvent &&
    !queueAdvanceTimer &&
    !pendingImperialEvents.length &&
    !battleState?.started &&
    !currentCityEpisode
  );
}
function writeCheckpoint() {
  if (!canSave()) return;
  saveSnapshot("auto");
}
function slotData(slot) {
  const saved = store.get(slot, null);
  if (saved?.version === "shanhe-1" && saved.state?.reign) return saved;
  return null;
}
function recentSave() {
  return saveSlots
    .map(slotData)
    .filter(Boolean)
    .sort((a, b) => b.savedAt - a.savedAt)[0];
}
function describeSave(game) {
  if (!game) return "未曾落笔";
  const s = game.state,
    o = origins.find((o) => o.id === s.reign.id);
  return `${o?.name || "旧档"}　景元${s.year === 1 ? "元" : s.year}年${months[s.month - 1]}　余 ${s.maxActions - s.actions} 次行动`;
}
function restoreImage(k, v) {
  if (["__proto__", "constructor", "prototype"].includes(k))
    throw Error("存档字段无效");
  if (typeof v !== "string") return v;
  if (v.startsWith("@art:")) {
    const key = v.slice(5);
    if (!Object.hasOwn(plates, key)) throw Error("图片无效");
    return plates[key];
  }
  if (/^(data:|https?:|blob:|javascript:|file:)/i.test(v) || /[<]/.test(k))
    throw Error("存档格式不受支持");
  return v
    .replaceAll("<", "＜")
    .replaceAll(">", "＞")
    .replaceAll('"', "＂")
    .replaceAll("'", "＇");
}
function checkedSave(input) {
  const obj = JSON.parse(JSON.stringify(input), restoreImage),
    s = obj.state,
    b = s?.reign;
  const numbers = s && [
    s.month,
    s.year,
    s.maxActions,
    s.actions,
    s.treasury,
    s.health,
    s.army,
    s.talent,
    s.people,
    s.prestige,
    obj.cityDev?.grain,
    obj.war?.infantry,
    obj.tech?.points,
    b?.step,
    b?.due,
  ];
  if (
    !b ||
    obj.version !== "shanhe-1" ||
    !numbers.every((x) => Number.isFinite(x)) ||
    s.month < 1 ||
    s.month > 12 ||
    !Number.isInteger(s.month) ||
    !Number.isInteger(s.year) ||
    s.year < 1 ||
    s.maxActions < 1 ||
    s.maxActions > 20 ||
    s.actions < 0 ||
    s.actions > s.maxActions ||
    !obj.war?.weapons ||
    !obj.cityDev?.buildings ||
    !obj.tech?.unlocked ||
    !origins.some((o) => o.id === b.id) ||
    ![
      b.record,
      b.flags,
      b.seen,
      b.clues,
      s.ministers,
      s.consorts,
      s.children,
      obj.war?.cities,
      obj.log,
    ].every(Array.isArray) ||
    b.clues.some((i) => !Number.isInteger(i) || !investigations[i]) ||
    b.step < 0 ||
    b.step > 5 ||
    !Number.isInteger(b.step) ||
    (b.step === 5) !== !!b.result ||
    (b.result && !Object.hasOwn(conclusions, b.result))
  )
    throw Error("请使用《山河照夜》导出的存档。");
  for (const person of [...s.ministers, ...s.consorts]) {
    if (
      typeof person.name !== "string" ||
      (person.portrait && !plateKeys.has(person.portrait))
    )
      throw Error("人物资料无效");
    // 旧档里部分将领共用头像，读入后按姓名采用新版画册的独立立绘。
    for (const portraits of [ministerPortraits, consortPortraits]) {
      if (Object.hasOwn(portraits, person.name))
        person.portrait = portraits[person.name];
    }
  }
  return obj;
}
function exportSave(game) {
  if (!game) return;
  const link = document.createElement("a");
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(game)], { type: "application/json" }),
  );
  link.href = url;
  link.download = `帝王养成记-景元${game.state.year}年${game.state.month}月-${game.savedAt}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  setToast("已导出进度文件");
}
function resetBook(data) {
  for (const [target, source] of [
    [state, data.state],
    [war, data.war],
    [cityDev, data.cityDev],
    [tech, data.tech],
  ]) {
    Object.keys(target).forEach((k) => delete target[k]);
    Object.assign(target, source);
  }
  $("#log").replaceChildren();
  data.log.slice().reverse().forEach(addLog);
  activeCapitalDistrict = "tea";
  selectedWorldCountry = "dasheng";
  selectedLegionId = null;
  activeLegionActionId = null;
  lastSeasonMonth = null;
  lastHudMoney = null;
}
function loadBook(input) {
  let data;
  try {
    data = checkedSave(input);
  } catch (err) {
    setToast(err.message);
    return false;
  }
  const prior = playing ? checkedSave(collectSave()) : null;
  loadPending = true;
  try {
    closeSheet();
    resetBook(data);
    revealPalace();
    navigateUi("main");
    ensureConsortStats();
    update();
    loadModifierFields();
    const b = reign();
    if (b.result) unlock("case:" + b.result);
    if (b.final && Object.hasOwn(endings, b.final.id))
      unlock("end:" + b.final.id);
    setToast("已续写旧档");
  } catch (err) {
    console.error(err);
    if (prior) {
      resetBook(prior);
      update();
    } else {
      playing = false;
      document.body.classList.add("atTitle");
      $("#startOverlay").classList.remove("hidden");
      $("#palace").inert = true;
    }
    setToast("存档内容不完整，未能读取。");
    return false;
  } finally {
    loadPending = false;
  }
  writeCheckpoint();
  return true;
}
function warning(title, text, ok) {
  const sheet = $("#ledger");
  if (sheet.open) sheet.close();
  return GameUI.confirm({ title, text, ok, cancel: "取消" });
}
async function requestLoad(data) {
  if (!data) return;
  try {
    checkedSave(data);
  } catch (err) {
    setToast(err.message);
    return;
  }
  if (
    playing ||
    (data.savedAt !== slotData("auto")?.savedAt && slotData("auto"))
  ) {
    if (
      !(await warning(
        "要读取这份存档吗？",
        "读取后，自动档会改为这份进度。手动档会保留。",
        "读取存档",
      ))
    )
      return openSaves();
  }
  loadBook(data);
}
async function slotCommand(cmd, key) {
  const data = slotData(key);
  if (cmd === "read") return requestLoad(data);
  if (cmd === "out") return exportSave(data);
  if (cmd === "write" && key !== "auto" && canSave()) {
    if (
      data &&
      !(await warning(
        "覆盖这个手动档？",
        "原有进度将被当前进度替换。",
        "覆盖存档",
      ))
    )
      return openSaves();
    if (saveSnapshot(key)) {
      setToast("已保存至手动档 " + key.slice(-1));
      playSfx("save");
    }
  }
  if (
    cmd === "remove" &&
    data &&
    (await warning("删除这份存档？", safe(describeSave(data)), "删除存档"))
  ) {
    store.set(key, null);
    setToast("此档已清空");
  }
  updateTitle();
  openSaves();
}
function rowSave(key, i) {
  const data = slotData(key),
    stamp = data
      ? new Date(data.savedAt).toLocaleString("zh-CN", { hour12: false })
      : "";
  const command = (cmd, label) =>
    `<button class="quietBtn" data-slot="${key}" data-order="${cmd}">${label}</button>`;
  return `<article class="saveRow"><div><small>${i ? "手动存档 " + i : "自动续玩"}　${stamp}</small><b>${safe(describeSave(data))}</b></div><div>
 ${data ? command("read", "读取") + command("out", "导出") : ""}
 ${i && playing ? command("write", data ? "覆盖" : "保存") : ""}${i && data ? command("remove", "删除") : ""}</div></article>`;
}
function openSaves() {
  openSheet(
    "王朝存档",
    `<p class="note">自动档在事件处理完毕后更新。更换文件或浏览器前，请先导出进度。</p>${saveSlots.map(rowSave).join("")}
 <div class="endTools"><button class="quietBtn" id="importFile">导入存档</button>${playing ? '<button class="jadeBtn" id="exportFile">导出当前进度</button>' : ""}</div>`,
  );
  $("#importFile").onclick = () => $("#inFile").click();
  if (playing) $("#exportFile").onclick = () => exportSave(collectSave());
  document
    .querySelectorAll("[data-order]")
    .forEach(
      (el) =>
        (el.onclick = () => slotCommand(el.dataset.order, el.dataset.slot)),
    );
}
$("#inFile").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    if (file.size > 6 * 1024 * 1024) throw Error();
    const raw = JSON.parse(await file.text());
    checkedSave(raw);
    await requestLoad(raw);
  } catch {
    setToast("未能导入。请选择本版导出的 JSON 存档。");
  }
};
window.addEventListener("pagehide", writeCheckpoint);
