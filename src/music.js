// 无需网络的五声音阶配乐。每个音的泛音、包络与回声独立合成。
const melody = [
  0,
  7,
  12,
  14,
  16,
  14,
  12,
  null,
  7,
  9,
  7,
  4,
  2,
  null,
  0,
  null,
  4,
  7,
  9,
  null,
  12,
  9,
  7,
  4,
  2,
  4,
  0,
  null,
  -5,
  null,
  null,
  null,
  0,
  4,
  7,
  12,
  9,
  7,
  9,
  null,
  12,
  14,
  16,
  19,
  16,
  14,
  12,
  null,
  9,
  7,
  4,
  2,
  0,
  null,
  2,
  4,
  -5,
  0,
  null,
  2,
  0,
  null,
  null,
  null,
];
let soundBus = null,
  pianoTimer = null,
  beat = 0;
const options = {
  motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  hd: true,
  ...store.get("display", {}),
};
Object.assign(audioState, store.get("audio", {}));
function singleNote(f, time, vol) {
  const t = audioCtx.currentTime + time;
  for (const [n, v, length] of [
    [1, 1, 3.4],
    [2, 0.32, 1.9],
    [3.01, 0.18, 1.3],
    [4.02, 0.08, 0.55],
    [6, 0.05, 0.18],
  ]) {
    const osc = audioCtx.createOscillator(),
      env = audioCtx.createGain();
    osc.frequency.value = f * n;
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(v * vol, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.00001, t + length);
    osc.connect(env).connect(soundBus);
    osc.start(t);
    osc.stop(t + length + 0.01);
  }
}
function playBeat() {
  if (document.hidden || !audioState.music || warAudioMode || !audioCtx) return;
  const semitone = melody[beat];
  if (semitone != null) {
    const freq = 196 * Math.pow(2, semitone / 12);
    singleNote(freq, 0, 0.235);
    singleNote(freq, 0.36, 0.046);
  }
  if (beat % 8 === 0)
    singleNote(
      98 * 2 ** ([0, -5, 4, -5, 0, -3, -5, 0][beat / 8] / 12),
      0.06,
      0.145,
    );
  beat = (beat + 1) % melody.length;
}
function startBgm() {
  if (!audioState.music || pianoTimer || warAudioMode) return;
  ensureAudioContext();
  if (!audioCtx) return;
  if (!soundBus) {
    soundBus = audioCtx.createGain();
    soundBus.connect(audioCtx.destination);
  }
  soundBus.gain.value = audioState.musicVol;
  audioState.started = true;
  playBeat();
  pianoTimer = setInterval(playBeat, 655);
}
function stopBgm() {
  clearInterval(pianoTimer);
  pianoTimer = null;
  audioState.started = false;
  if (soundBus) soundBus.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04);
}
function applyOptions() {
  const { music, sfx, musicVol, sfxVol } = audioState;
  store.set("audio", { music, sfx, musicVol, sfxVol });
  store.set("display", options);
  if (soundBus) soundBus.gain.value = music ? musicVol : 0;
  document.documentElement.classList.toggle("quietScene", !options.motion);
  document.documentElement.classList.toggle("lite", !options.hd);
  if (!options.motion) {
    $("#silkTransition").classList.remove("travelling");
    $("#turnLeaf").classList.remove("turning");
    $("#inkSeal").classList.remove("pressed");
  }
  document.querySelectorAll("[data-sound]").forEach((btn) => {
    btn.innerHTML = glyph(music ? "sound" : "mute");
    btn.title = music ? "关闭音乐" : "开启音乐";
    btn.setAttribute("aria-pressed", String(music));
  });
}
function openConfig() {
  const toggle = (id, name, on) =>
    `<label class="switchLine">${name}<input type="checkbox" id="${id}" ${on ? "checked" : ""}></label>`;
  const range = (id, name, value) =>
    `<input id="${id}" type="range" min="0" max="100" aria-label="${name}" value="${Math.round(100 * value)}">`;
  openSheet(
    "游戏设置",
    `<div class="preferences">
 ${toggle("musicToggle", "背景音乐", audioState.music)}${range("musicVolume", "音乐音量", audioState.musicVol)}
 ${toggle("sfxToggle", "操作音效", audioState.sfx)}${range("sfxVolume", "音效音量", audioState.sfxVol)}
 ${toggle("motion", "登基演出与转场", options.motion)}
 ${toggle("hd", "高画质 · 光影与四季粒子", options.hd)}
 ${playing ? toggle("guideSwitch", "新手指引", reign().guide) : ""}
 <p class="note">《山河照夜》使用本地合成的五声配乐。所有游戏数据都保存在当前浏览器。</p>
 <div class="endTools"><button class="quietBtn" id="viewBook">本纪图鉴</button><button class="quietBtn" data-full>切换全屏</button>${playing ? '<button class="quietBtn" id="returnTitle">返回主菜单</button>' : ""}<button class="jadeBtn" data-dismiss>完成</button></div></div>`,
  );
  $("#viewBook").onclick = showCollection;
  $("#musicToggle").onchange = () => toggleMusic();
  $("#sfxToggle").onchange = (e) => {
    audioState.sfx = e.target.checked;
    applyOptions();
  };
  $("#musicVolume").oninput = (e) => {
    audioState.musicVol = +e.target.value / 100;
    applyOptions();
  };
  $("#sfxVolume").oninput = (e) => {
    audioState.sfxVol = +e.target.value / 100;
    applyOptions();
  };
  for (const k of ["hd", "motion"])
    $("#" + k).onchange = (e) => {
      options[k] = e.target.checked;
      applyOptions();
    };
  if (!playing) return;
  $("#guideSwitch").onchange = (e) => {
    reign().guide = e.target.checked;
    if (reign().guide) reign().lesson = {};
    renderGuidance();
    writeCheckpoint();
  };
  $("#returnTitle").onclick = returnToTitle;
}
function toggleMusic() {
  audioState.music = !audioState.music;
  if (audioState.music) startBgm();
  else stopBgm();
  applyOptions();
}
async function returnToTitle() {
  if (!canSave()) return setToast("请先完成当前事件。");
  const ok = saveSnapshot("auto");
  if (
    await warning(
      "返回主菜单？",
      ok ? "已保留自动续玩进度。" : "自动保存失败，建议取消并先导出存档。",
      "返回主菜单",
    )
  )
    location.reload();
}
