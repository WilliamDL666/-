GameUI.init({
  id: "dasheng.night.1",
  style: "mystic-night",
  layout: "auto",
  sound: false,
  haptics: false,
  sky: false,
  fonts: false,
});
function setup() {
  layGlyphs();
  makeMotes();
  createOrigins();
  mountNavigation();
  setupJade();
  setupPrimer();
  setupRoam();
  applyOptions();
  updateTitle();
  $("#achieveBtn").onclick = showCollection;
  $("#historyGate").onclick = openTang;
  $("#newGameBtn").onclick = () => toggleOrigins(true);
  $("#originBack").onclick = () => toggleOrigins(false);
  $("#coronate").onclick = startReign;
  $("#continueBtn").onclick = () => {
    const data = recentSave();
    if (data) requestLoad(data);
    else openSaves();
  };
  $("#chapterJournal").onclick = showJournal;
  $("#openLog").onclick = () =>
    openSheet(
      "御前纪事",
      Array.from(
        $("#log").children,
        (n) => `<p class="entry">${safe(n.textContent)}</p>`,
      ).join(""),
    );
  $("#shutLedger").onclick = closeSheet;
  $("#ledger").onclick = (e) => {
    if (e.target !== e.currentTarget) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    )
      closeSheet();
  };
  document.body.addEventListener("click", dispatchCommand);
  document.addEventListener("keydown", keyCommand, true);
  document.body.dataset.page = "main";
  new MutationObserver(() => {
    const showing = $("#manualOverlay").classList.contains("show");
    $("#startOverlay").inert = showing || playing || !$("#origins").hidden;
    $("#palace").inert = showing || !playing || !!activeImperialEvent;
  }).observe($("#manualOverlay"), {
    attributes: true,
    attributeFilter: ["class"],
  });
}
function dispatchCommand(e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.go) {
    closeSheet();
    navigateUi(btn.dataset.go);
  }
  if (btn.hasAttribute("data-config")) openConfig();
  if (btn.hasAttribute("data-dismiss")) closeSheet();
  if (btn.hasAttribute("data-sound")) toggleMusic();
  if (btn.dataset.command === "saves") openSaves();
  if (btn.hasAttribute("data-full")) {
    const call = document.fullscreenElement
      ? document.exitFullscreen?.()
      : document.documentElement.requestFullscreen?.();
    call?.catch(() => setToast("此浏览器不支持全屏，请使用 F11。"));
  }
}
function keyCommand(e) {
  if ($("#walk").open) return;
  if (e.ctrlKey || e.metaKey || e.altKey || $("#ledger").open || $(".veil"))
    return;
  if (e.repeat && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    return;
  }
  if (royalEntryBusy && [" ", "Escape", "Enter"].includes(e.key)) {
    e.preventDefault();
    $("#skipRite").click();
    return;
  }
  if (e.key === "Escape" && $("#manualOverlay.show")) {
    closeStandaloneManual();
    return;
  }
  if (e.key === "Escape" && !$("#origins").hidden) {
    toggleOrigins(false);
    return;
  }
  if ($("#manualOverlay.show")) return;
  if (activeImperialEvent) {
    if (e.key >= "1" && e.key <= "9" && e.key.length === 1) {
      e.preventDefault();
      $("#choices").children[+e.key - 1]?.click();
    }
    return;
  }
  if (
    e.target.closest(
      "button,select,input,textarea,[contenteditable],summary,dialog,[role=button]",
    ) ||
    queueAdvanceTimer
  )
    return;
  if (e.key === "Enter" || e.key === " ") {
    if (!playing) {
      e.preventDefault();
      (!$("#origins").hidden ? $("#coronate") : $("#newGameBtn")).click();
    } else if (
      !$(".show:not(.saveToast)") &&
      e.key === "Enter" &&
      $("#showTip") &&
      !$("#hintStrip").hidden
    )
      $("#showTip").click();
  }
}
setup();
