let town = "court",
  route = null,
  arrived = 0;
const travelUI = $("#travelAtlas"),
  focusBtn = $("#walkLead"),
  gateButton = $("#walkMapBtn"),
  indicator = $("#walkBearing");
function markId() {
  const j = journeys[town];
  if (j) return j.points[readDistrict(storybook, town).index] || "";
  return targets[storybook.step] || "";
}
function currentPin(id = markId()) {
  return world?.pins.find((p) => p.id === id);
}
function destination() {
  return ["rice", "mooring", "ferry"].includes(markId()) ? "river" : "court";
}
function saveVisits() {
  if (live) refresh();
  else store.set("walkPreview3", storybook);
}
function refreshProgress() {
  const root = live ? reign() : preview;
  if (
    !root.pilgrim.outings ||
    Array.isArray(root.pilgrim.outings) ||
    typeof root.pilgrim.outings !== "object"
  )
    root.pilgrim.outings = {};
  for (const id of Object.keys(journeys))
    root.pilgrim.outings[id] = readDistrict(root.pilgrim, id);
}
function doChime() {
  if (!audioState.sfx) return;
  audioKick();
  for (let [f, g] of [
    [218, 0.075],
    [435, 0.031],
    [663, 0.018],
    [1107, 0.01],
  ])
    tone(f, 2.36, "sine", g);
}
function speakLocal(id) {
  const j = journeys[town],
    r = storybook.outings[town],
    n = r.index,
    k = j.points.indexOf(id);
  if (id === j.aside[0]) {
    talk(
      j.aside[1],
      j.aside[2],
      n < 3
        ? [
            [
              "找下一处",
              () => {
                shut();
                guideTo();
              },
            ],
          ]
        : [],
      j.chapter,
    );
    return;
  }
  if (n === 3) {
    let picked = j.choices[r.decision];
    talk(
      names[id],
      picked[2],
      [
        [
          id === "bell" ? "再听一次夜钟" : "查看行旅图",
          id === "bell" ? doChime : atlas,
        ],
      ],
      j.title + "　·　已结",
    );
    return;
  }
  if (k !== n) {
    const line = k < n ? j.scenes[k][2] : "这里的事还缺一条线索。";
    talk(
      names[id],
      line + "下一步，" + j.jobs[n] + "。",
      [
        [
          "带我前往",
          () => {
            shut();
            guideTo();
          },
        ],
      ],
      j.chapter,
    );
    return;
  }
  const next = () => {
    if (r.index !== n) return;
    if (id === "bell") doChime();
    r.index = n + 1;
    saveVisits();
    talk(
      j.scenes[n][2],
      j.jobs[n + 1] + "。",
      [
        [
          "带我前往",
          () => {
            shut();
            guideTo();
          },
        ],
      ],
      j.title + "　·　" + (n + 1) + "/3",
    );
    ui();
  };
  const resolve = (i) => {
    if (r.index !== 2) return;
    const [choice, delta, after] = j.choices[i];
    if (live && !affordEdict(delta)) return;
    r.index = 3;
    r.decision = i;
    if (live) {
      applyEdict(delta);
      addLog("行旅 · " + j.title + "，" + choice + "。" + effects(delta));
      lwRecord(j.title, after, "微服");
      addStoryHistory(j.title, choice, after, "行旅");
    }
    const count = Object.keys(journeys).filter(
      (key) => storybook.outings[key].index === 3,
    ).length;
    if (count === 4 && !storybook.album) {
      storybook.album = true;
      if (live) {
        applyEdict({ prestige: 4 });
        addLog("行旅四印集齐，四方来信。威望 +4");
      }
    }
    ui();
    saveVisits();
    talk(
      choice,
      after +
        "\n\n" +
        (live ? effects(delta) + "　" : "") +
        "收录「" +
        j.seal +
        "」字印　" +
        count +
        "/4" +
        (count === 4 ? (live ? "　四印齐，威望 +4" : "　四印齐") : ""),
      [["查看行旅图", atlas]],
      j.title + "　·　已结",
    );
  };
  const list =
    n === 2
      ? j.choices.map(([title, d], i) => [
          title + (live ? "　" + effects(d) : ""),
          () => resolve(i),
          live && !affordEdict(d),
        ])
      : [[j.scenes[n][1], next]];
  talk(
    names[id],
    j.scenes[n][0],
    list,
    j.title + "　·　第" + "一二三"[n] + "步",
  );
}
function dismissAtlas() {
  travelUI.hidden = true;
  layer.classList.remove("inAtlas");
  dropKeys();
  renderer?.domElement.focus({ preventScroll: true });
}
function atlas() {
  if (!world || player.onboard || busy) return;
  if (talking) shut();
  release();
  cancelRoute();
  const count = Object.keys(journeys).filter(
    (k) => storybook.outings[k]?.index === 3,
  ).length;
  travelUI.innerHTML = `<div class="atlasBody"><div class="atlasTop"><div><small>所至留印　·　${count} / 4</small><h2>山河行旅图</h2></div><div class="jadeStamps">${Object.entries(
    journeys,
  )
    .map(
      ([k, j]) =>
        `<span class="${storybook.outings[k]?.index === 3 ? "stamped" : ""}">${j.seal}</span>`,
    )
    .join(
      "",
    )}</div><button id="closeAtlas" aria-label="关闭行旅图">返回</button></div>
 <div class="roadGrid">${Object.keys(counties)
   .map((k) => travelCard(k, storybook, town))
   .join("")}</div>
 <div class="atlasFoot"><span>${live ? "换地点不耗行动。集齐四枚城镇印，威望 +4。" : "漫游进度独立保存。进入新朝可让决定影响国库和民心。"}</span><button id="roamNotes">操作与记事</button></div></div>`;
  travelUI.hidden = false;
  layer.classList.add("inAtlas");
  $("#closeAtlas").onclick = dismissAtlas;
  $("#roamNotes").onclick = () => {
    dismissAtlas();
    notes();
  };
  for (let btn of travelUI.querySelectorAll("[data-place]"))
    btn.onclick = () => {
      dismissAtlas();
      if (btn.dataset.place !== town) travel(btn.dataset.place);
    };
  $("#closeAtlas").focus({ preventScroll: true });
  travelUI.scrollTop = 0;
}
function cancelRoute() {
  route = null;
  focusBtn.textContent = markId() ? (currentPin() ? "带路" : "前往") : "行旅图";
}
function guideTo() {
  if (!world || busy || player.onboard) return;
  if (route) {
    cancelRoute();
    return;
  }
  if (!markId()) return atlas();
  if (!currentPin()) return travel(destination());
  let goal = currentPin();
  // 网格寻路，地面和碰撞判定与手动行走共用，不允许斜穿障碍。
  const step = 0.45,
    nodes = [{ x: player.x, z: player.z, i: 0, j: 0, prev: null }],
    seen = new Set(["0,0"]);
  let end;
  for (let i = 0; i < nodes.length && i < 11200; i++) {
    const q = nodes[i],
      dx = q.x - goal.x,
      dz = q.z - goal.z;
    if (
      Math.hypot(dx, dz) < 2.56 &&
      Math.abs(world.floor(q.x, q.z) + 1.5 - goal.y) < 3.3
    ) {
      end = q;
      break;
    }
    for (let [a, b] of [
      [0, -1],
      [0, 1],
      [1, 0],
      [-1, 0],
      [1, -1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      let m = q.i + a,
        n = q.j + b,
        k = m + "," + n;
      if (seen.has(k)) continue;
      let x = player.x + m * step,
        z = player.z + n * step;
      if (
        !world.allowed(x, z) ||
        !world.allowed(x, q.z) ||
        !world.allowed(q.x, z)
      )
        continue;
      seen.add(k);
      nodes.push({ x, z, i: m, j: n, prev: q });
    }
  }
  if (!end) {
    player.yaw = Math.atan2(goal.x - player.x, player.z - goal.z);
    help.textContent = "已面向目标，请沿路靠近。";
    return;
  }
  let points = [];
  while (end.prev) {
    points.push(end);
    end = end.prev;
  }
  route = { goal, points: points.reverse() };
  focusBtn.textContent = "停下";
  arrived = 0;
  dropKeys();
}
function followRoute(dt) {
  if (!route) return;
  let path = route.points,
    target = path[0],
    dx,
    dz;
  if (!target) {
    const q = route.goal;
    player.yaw = Math.atan2(q.x - player.x, player.z - q.z);
    player.pitch = 0.01;
    cancelRoute();
    arrived = elapsed + 2.6;
    return;
  }
  dx = target.x - player.x;
  dz = target.z - player.z;
  let length = Math.hypot(dx, dz),
    step = Math.min(length, dt * 4.72);
  const cue = path[Math.min(3, path.length - 1)],
    a = Math.atan2(cue.x - player.x, player.z - cue.z) - player.yaw;
  player.yaw += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(dt * 9, 1);
  player.pitch *= Math.max(0, 1 - dt * 7);
  if (length > 0.0001) {
    player.x += (dx * step) / length;
    player.z += (dz * step) / length;
  }
  if (length < 0.0001 || step >= length) path.shift();
}
function updateTour() {
  if (!world) return;
  const j = journeys[town],
    r = storybook.outings[town],
    p = currentPin();
  const at = j ? r.index : storybook.step,
    done = j ? at === 3 : at === 6;
  $("#walkTitle").textContent =
    counties[town].area + " · " + counties[town].name;
  task.innerHTML = `<i>◆</i><span><b>${j?.title || "一盏归灯"}　${at} / ${j ? 3 : 6}</b>${j ? j.jobs[at] || "本地故事已结，行旅图可换地点" : goals[at]}</span>`;
  for (let pin of world.pins)
    pin.el.classList.toggle(
      "target",
      p === pin || (!p && !done && pin.id === (river ? "road" : "courier")),
    );
  focusBtn.textContent = route ? "停下" : done ? "行旅图" : p ? "带路" : "前往";
  $("#walkFast").textContent = j ? "回皇城" : river ? "回皇城" : "去江南";
  help.textContent = player.onboard
    ? "乘舟过桥　·　拖动环顾　·　可提前靠岸"
    : compact()
      ? "摇杆移动　·　滑动环顾　·　靠近后点交互"
      : "WASD 移动　·　" +
        (document.pointerLockElement
          ? "鼠标环顾　·　Esc 解锁"
          : "拖动环顾　·　F 鼠标跟随") +
        "　·　E 互动　·　G 行旅图";
}
function direction() {
  const pin = currentPin();
  if (!pin || busy || player.onboard || talking) {
    indicator.hidden = true;
    return;
  }
  let dx = pin.x - player.x,
    dz = player.z - pin.z,
    a = Math.atan2(dx, dz) - player.yaw,
    d = Math.hypot(dx, dz),
    side = Math.atan2(Math.sin(a), Math.cos(a));
  const hint =
    near === pin
      ? "已到达"
      : Math.abs(side) < 0.37
        ? "前方"
        : (side < 0 ? "向左" : "向右") + (Math.abs(side) > 2.3 ? "后转" : "转");
  let s =
    (route ? "引路中 · " : hint + " · ") +
    names[pin.id] +
    " " +
    Math.ceil(d) +
    " 米";
  if (indicator.textContent !== s) indicator.textContent = s;
  indicator.hidden = !!(near === pin && elapsed > arrived);
}
gateButton.onclick = atlas;
focusBtn.onclick = guideTo;
