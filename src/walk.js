function setupRoam() {
  const layer = $("#walk"),
    stage = $("#walkStage"),
    task = $("#walkTask"),
    doIt = $("#walkDo"),
    say = $("#walkSay"),
    help = $("#walkHelp"),
    gate = $("#walkFade"),
    map = $("#walkMap"),
    stick = $("#walkStick");
  const keys = new Set(),
    V = THREE.Vector3,
    compact = () => innerWidth < 820 || navigator.maxTouchPoints > 0;
  let renderer,
    world,
    images,
    river = false,
    player,
    frame = 0,
    previous,
    elapsed = 0,
    clock3 = 0,
    moving = 0,
    token = 0,
    near = null,
    drag = null,
    joy = null,
    ax = 0,
    az = 0,
    live = false,
    talking = false,
    busy = false,
    storybook = {},
    preview = { pilgrim: store.get("walkPreview3", null) },
    motion = true,
    active,
    unlockTime = 0;
  const names = {
    ...peopleAt,
    minister: "户部侍郎",
    scribe: "典簿女官",
    courier: "驿使",
    hall: "宣政殿",
    rice: "米铺掌柜",
    road: "回京驿使",
    ferry: "船老大",
    mooring: "旧灯桩",
  };
  const goals = [
    "向户部侍郎问起渡灯",
    "找典簿女官查借灯簿",
    "去江南，请米铺掌柜认账",
    "找船老大，乘船查看桥洞",
    "到桥边的旧灯桩查看",
    "回皇城，向户部侍郎复命",
    "归灯已明，沿途随意走走",
  ];
  const targets = [
    "minister",
    "scribe",
    "rice",
    "ferry",
    "mooring",
    "minister",
    "",
  ];
  /*@outings*/
  function getStory() {
    let journal = live ? reign() : preview;
    if (
      !Number.isInteger(journal.pilgrim?.step) ||
      journal.pilgrim.step < 0 ||
      journal.pilgrim.step > 6
    )
      journal.pilgrim = { step: 0 };
    return journal.pilgrim;
  }
  function dropKeys() {
    keys.clear();
    drag = joy = null;
    ax = az = 0;
    stick.firstElementChild.style.transform = "";
  }
  function release() {
    if (document.pointerLockElement === renderer?.domElement)
      document.exitPointerLock();
    dropKeys();
  }
  function freeView() {
    if (document.pointerLockElement) {
      release();
      return;
    }
    if (!renderer || busy || talking) return;
    try {
      renderer.domElement.requestPointerLock?.()?.catch(() => {
        help.textContent = "按住画面拖动也能环顾";
      });
    } catch {
      help.textContent = "按住画面拖动也能环顾";
    }
  }
  function ui() {
    const b = storybook,
      at = b.step;
    $("#walkMode").textContent = live
      ? "景元" +
        (state.year === 1 ? "元" : state.year) +
        "年　·　余 " +
        (state.maxActions - state.actions) +
        " 次行动"
      : "自由漫游　·　独立存档";
    $("#walkTitle").textContent = river ? "出巡 · 江南渡口" : "皇城 · 宣政殿";
    $("#walkFast").textContent = river ? "回皇城" : "去江南";
    $("#walkLeave").textContent = live ? "返回朝政" : "主菜单";
    $("#walkLook").textContent = document.pointerLockElement
      ? "解锁鼠标"
      : "鼠标跟随";
    updateTour();
  }
  function refresh() {
    if (!live) return;
    update();
    writeCheckpoint();
  }
  function advance(step, log) {
    if (storybook.step !== step - 1) return;
    storybook.step = step;
    if (live) {
      addLog("一盏归灯 · " + log);
      lwRecord("一盏归灯", log, "微服");
      refresh();
    } else saveVisits();
    ui();
  }
  function shut() {
    talking = false;
    say.hidden = true;
    say.replaceChildren();
    dropKeys();
    layer.classList.remove("chatting");
    renderer?.domElement.focus({ preventScroll: true });
    ui();
  }
  function talk(title, body, buttons = [], label = "近前交谈") {
    if (!layer.open) return;
    cancelRoute();
    release();
    talking = true;
    doIt.hidden = true;
    say.hidden = false;
    layer.classList.add("chatting");
    say.innerHTML = `<small>${label}</small><h2>${title}</h2><p>${body}</p><div></div>`;
    const closeOption = ["收起", shut];
    for (const [name, act, disabled] of [...buttons, closeOption]) {
      const btn = document.createElement("button");
      btn.textContent = name;
      btn.disabled = !!disabled;
      btn.onclick = () => {
        if (!btn.disabled) {
          playSfx("page");
          act();
        }
      };
      say.lastChild.appendChild(btn);
    }
    say.scrollTop = 0;
    say.querySelector("button:enabled")?.focus({ preventScroll: true });
  }
  function notes() {
    if (journeys[town]) {
      const j = journeys[town],
        r = storybook.outings[town];
      const desc =
        r.index === 3
          ? j.choices[r.decision][2]
          : j.jobs[r.index] +
            "。用「带路」自动走近目标，手动移动可以随时打断。";
      talk(
        j.title,
        desc +
          "\n" +
          (compact()
            ? "左手摇杆移动，右手滑动转身，点下方提示交谈。"
            : "WASD 移动，拖动环顾，E 互动。按 G 可切换地点，Esc 关闭当前面板。"),
        [
          ...(r.index < 3
            ? [
                [
                  "带我前往",
                  () => {
                    shut();
                    guideTo();
                  },
                ],
              ]
            : []),
          ["行旅图", atlas],
          [
            "回到起点",
            () => {
              spawn();
              shut();
            },
          ],
        ],
        counties[town].name + "　·　" + r.index + "/3",
      );
      return;
    }
    if (!world || busy || player.onboard) return;
    const mark = world.pins.find((p) => p.id === targets[storybook.step]);
    let clue =
      live && reign().step < 4 && !reign().clues.includes(reign().step)
        ? "本折旁证可向" +
          names[["rice", "courier", "scribe", "minister"][reign().step]] +
          "查问。"
        : "";
    let details =
      storybook.step === 6
        ? storybook.policy === "public"
          ? "官库出油，渡灯常明。"
          : "渡户轮值，隔岸相应。"
        : goals[storybook.step] + "。";
    talk(
      "一盏归灯",
      details +
        clue +
        "\n" +
        (live
          ? "漫游不耗行动。只有查取漕案旁证会消耗一次行动。"
          : "自由漫游单独保存。进入「开启新朝」后，御前的 3D 漫游可把结果写入存档。") +
        "\n" +
        (compact()
          ? "用左侧摇杆移动，拖动画面转身。"
          : "WASD 移动，按住 Shift 快走。拖动环顾，方向键也能转动视角。") +
        "金菱标出目标，点「带路」自动靠近。点「行旅图」可以换地点。",
      [
        ...(mark
          ? [
              [
                "面向" + names[mark.id],
                () => {
                  player.yaw = Math.atan2(mark.x - player.x, player.z - mark.z);
                  player.pitch = 0;
                  shut();
                },
              ],
            ]
          : []),
        [river ? "前往皇城" : "前往江南", () => travel(!river)],
        [
          "回到起点",
          () => {
            spawn();
            shut();
          },
        ],
      ],
      "漫游记事　·　" + storybook.step + "/6",
    );
  }
  function investigate(i) {
    let b = reign(),
      clue = investigations[i];
    if (!live || b.step !== i || b.clues.includes(i) || !useAction()) return;
    b.clues.push(i);
    bookEntry("旁证", clue[2], clue[3]);
    refresh();
    ui();
    talk(clue[3], clue[4], [], "第十七艘船　·　已收入案卷");
  }
  function meet(id) {
    if (talking || busy || player.onboard) return;
    if (journeys[town]) {
      playSfx("page");
      speakLocal(id);
      return;
    }
    let s = storybook.step,
      list = [],
      line = "",
      t = names[id];
    const add = (...q) => list.push(q);
    playSfx("page");
    if (id === "minister") {
      if (s === 0) {
        line =
          "陛下，南津的渡灯灭了三夜，户部却月月都拨了灯油。昨夜有个孩子站在桥上，举着自家的灯等父亲回船。您若要亲查，我请典簿女官带来去年的借灯簿。";
        add("接过灯签", () => {
          advance(1, "侍郎交来一枚旧灯签");
          shut();
        });
      } else if (s === 5) {
        line =
          "原来宵禁后无人领油，船户只好各自出灯。给他们一间公用灯房，或让渡户轮值，您打算怎么定？" +
          (live ? "国库现有 " + state.treasury + " 金。" : "");
        const finish = (plan) => {
          if (storybook.step !== 5) return;
          const pub = plan === "public",
            out = pub
              ? "官库每夜交油，孩子终于可以把灯留在自己床头。"
              : "渡户两家一组，写好轮值。船到桥头，岸上便有人举灯。";
          storybook.policy = plan;
          if (live)
            applyEdict(
              pub ? { treasury: -80, people: 5 } : { people: 2, prestige: 3 },
            );
          advance(6, out);
          if (live)
            addStoryHistory(
              "一盏归灯",
              pub ? "出资建灯房" : "渡户轮值",
              out,
              "微服",
            );
          refresh();
          talk("渡灯又亮了", out, [], "一盏归灯　·　终章");
        };
        add(
          live ? "官建灯房　80 金 · 民心 +5" : "官建灯房",
          () => finish("public"),
          live && state.treasury < 80,
        );
        add(live ? "渡户轮值　民心 +2 · 威望 +3" : "渡户轮值", () =>
          finish("watch"),
        );
      } else
        line =
          s === 6
            ? "陛下，江南送来一张画。上头什么都没有，只有两点灯火，一点在岸上，一点在水里。"
            : goals[s] + "。典簿女官就在我身后西边，驿使在南门候着。";
    } else if (id === "scribe") {
      line = "灯油的领据全在这里。奇怪，南津米铺的印，怎么也盖在官家的灯簿上？";
      if (s === 1)
        add("拓下印记", () => {
          advance(2, "女官交出盖有米铺印记的领据");
          shut();
        });
      if (s >= 2) add("带着领据去江南", () => travel(true));
    } else if (id === "courier" || id === "road") {
      line = river
        ? "官道就在茶楼后面，回京的车马已经备下了。"
        : "出城往南，沿水路可到南津。岸上有卖米的铺子，摊主最熟当地民情。";
      add(river ? "回皇城" : "前往江南渡口", () => travel(!river));
    } else if (id === "hall") {
      line = live
        ? "陛下，百官已等在殿中。要回去听政么？"
        : "殿上正等着新君。回到主菜单选择「开启新朝」，即可在御前亲理政务。";
      add(live ? "返回御前" : "返回主菜单", () => {
        leave();
        if (live) navigateUi("main");
      });
    } else if (id === "rice") {
      line =
        s >= 2
          ? "大人，铺里只是代收灯油。官门落锁的时候，船家才刚回来。你若不信，让船老大带你去桥下瞧瞧。"
          : "那十七条船，我是数过的。白日里我卖米，夜里帮家里卸货。手上这茧，一半是麻袋磨的，一半是麻绳磨的。";
      if (s === 2)
        add("核对领据", () => {
          advance(3, "米铺代收灯油，夜里却无人来领");
          shut();
        });
    } else if (id === "ferry") {
      line =
        s === 3
          ? "瞧见桥洞没有？那根废灯绳还在水里拖着呢。坐稳了，我带您从底下过去。"
          : "两岸的灯点起来了。客官可要乘一程？我从桥下绕一圈，送你回这儿。";
      add("登船 · 沿河观灯", () => {
        shut();
        player.onboard = true;
        player.sail = 0;
        player.yaw = 0;
        player.pitch = 0.04;
        layer.classList.add("afloat");
        $("#walkEnd").hidden = false;
        ui();
        if (!motion) land();
      });
    } else if (id === "mooring") {
      line =
        s >= 4
          ? "断绳的另一头系着一块小牌。上面刻着「酉时领油」，背后又歪歪扭扭补了一行「戌时归船」。两行字只差一个时辰。"
          : "桩上钉着一块灯牌，字朝着河面。桥下的绳索要坐船才能看清。";
      if (s === 4)
        add("抄下时辰", () => {
          advance(5, "桩上记着酉时领油，戌时归船");
          shut();
        });
    }
    if (live) {
      let b = reign(),
        i = b.step;
      if (
        i < 4 &&
        !b.clues.includes(i) &&
        id === ["rice", "courier", "scribe", "minister"][i]
      ) {
        let out = state.actions >= state.maxActions;
        add(
          out ? "查旁证 · 本月行动已尽" : investigations[i][2] + "　·　行动 −1",
          () => investigate(i),
          out,
        );
      }
    }
    talk(t, line, list, id === "mooring" ? "岸边查验" : "近前交谈");
  }

  function fade(text) {
    gate.innerHTML = `<span>${text}</span>`;
    gate.hidden = false;
  }
  function spawn() {
    player = {
      x: 0,
      z: 8.08,
      y: 1.55,
      pitch: river ? -0.015 : 0.045,
      yaw:
        innerWidth < innerHeight ? (river ? 0.315 : 0.18) : river ? 0.186 : 0,
      onboard: false,
      sail: 0,
    };
    layer.classList.remove("afloat");
    $("#walkEnd").hidden = true;
    doIt.hidden = true;
    near = null;
    moving = 0;
  }
  function land() {
    if (!player?.onboard || busy) return;
    const quest = storybook.step === 3;
    spawn();
    release();
    if (quest) advance(4, "船过拱桥，寻到了断绳的去向");
    ui();
    if (quest)
      talk(
        "桥下的断绳",
        "灯绳没有漂走，另一端绕在岸边的旧灯桩上。沿着木道向桥走，到桩边看看。",
        [],
        "一盏归灯　·　船已靠岸",
      );
    else {
      fade("归舟靠岸");
      let last = token;
      setTimeout(
        () => {
          if (token === last) gate.hidden = true;
        },
        motion ? 560 : 60,
      );
    }
  }
  function leave() {
    route = null;
    travelUI.hidden = true;
    token++;
    busy = false;
    release();
    cancelAnimationFrame(frame);
    world?.destroy();
    world = null;
    near = null;
    if (renderer) {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer = null;
    }
    stage.replaceChildren();
    $("#walkLabels").replaceChildren();
    layer.close();
    document.body.classList.remove("walking");
    if (live) refresh();
    active?.focus({ preventScroll: true });
  }
  function resize() {
    if (!layer.open || !renderer || !world) return;
    let w = stage.clientWidth,
      h = stage.clientHeight;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        compact() ? 1.5 : 1.25,
        Math.sqrt(2200000 / (w * h)),
      ),
    );
    renderer.setSize(w, h, false);
    world.resize(w, h);
  }
  function assetLoad() {
    if (!images)
      images = Promise.all(
        "walker0 walker1 walker2 walker3 walker4 walker5 walker6 walker7 walker8 walker9 walker10 earth paddy grass books silk slate plum pine ginkgo willow skyDay skyDusk paving boards glazed doors cornice windows"
          .split(" ")
          .map(async (key) => {
            const im = new Image();
            im.src = plates[key];
            await im.decode();
            return [key, im];
          }),
      ).then(Object.fromEntries);
    return images;
  }
  async function travel(to) {
    if (busy) return;
    const id = ++token;
    busy = true;
    dropKeys();
    cancelAnimationFrame(frame);
    if (talking) shut();
    release();
    town =
      typeof to === "string" && Object.hasOwn(counties, to)
        ? to
        : to
          ? "river"
          : "court";
    river = town === "river";
    route = null;
    arrived = 0;
    indicator.hidden = true;
    spawn();
    fade(counties[town].area + " · " + counties[town].name);
    try {
      const [imgs] = await Promise.all([
        assetLoad(),
        new Promise((r) => setTimeout(r, motion ? 330 : 25)),
      ]);
      if (token !== id) return;
      if (!renderer) {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.shadowMap.autoUpdate = false;
        const canvas = renderer.domElement;
        canvas.tabIndex = 0;
        stage.replaceChildren(canvas);
        canvas.focus({ preventScroll: true });
      }
      world?.destroy();
      world = null;
      world = landscape(
        renderer,
        town,
        imgs,
        compact(),
        storybook.outings,
        live ? cityDev.buildings : {},
      );
      renderer.shadowMap.needsUpdate = true;
      resize();
      const labels = $("#walkLabels");
      labels.replaceChildren();
      for (let pin of world.pins) {
        const marker = document.createElement("div");
        marker.innerHTML = "<b></b><span>" + names[pin.id] + "</span>";
        marker.hidden = true;
        labels.appendChild(marker);
        pin.el = marker;
      }
      previous = performance.now();
      clock3 = 0;
      ui();
      busy = false;
      renderFrame(previous);
      if (!busy) gate.hidden = true;
    } catch (e) {
      failure(e);
    }
  }
  function failure(e) {
    console.warn("3D 漫游", e.message);
    busy = true;
    gate.hidden = false;
    gate.innerHTML =
      "<span>此处需要 WebGL 图形支持</span><p>请用已启用图形加速的 Edge 或 Chrome 重开。原有二维地图和剧情仍可使用。</p><button>返回游戏</button>";
    gate.querySelector("button").onclick = leave;
  }
  function open(which, btn) {
    if (
      layer.open ||
      activeImperialEvent ||
      royalEntryBusy ||
      $("#ledger").open
    )
      return;
    active = btn;
    live = playing;
    storybook = getStory();
    refreshProgress();
    motion = shouldAnimate();
    layer.className = "";
    say.hidden = true;
    talking = false;
    layer.showModal();
    document.body.classList.add("walking");
    travel(which);
  }
  function compass() {
    let g = map.getContext("2d"),
      k = river ? 7.4 : 7;
    const { x, z, yaw } = player;
    g.clearRect(0, 0, 260, 260);
    g.save();
    g.translate(130, 130);
    g.scale(k, k);
    g.translate(-x, -z);
    function block(x, z, w, d, color) {
      g.fillStyle = color;
      g.fillRect(x, z, w, d);
    }
    if (journeys[town]) {
      block(-15, -17, 30, 33, "#c4a474");
      if (town === "farm") {
        block(-17, -6, 34, 4, "#407879");
        block(-2, -6, 4, 4, "#957050");
      }
      if (town === "temple") {
        block(-13, -6, 26, 6, "#55706a");
        block(-2.8, -6, 5.6, 6, "#e1cda6");
      }
      if (town === "academy") block(-8, -14, 16, 5, "#907854");
      if (town === "market") {
        block(-14, -6, 28, 6, "#e7cf9f");
        block(-4, -16, 8, 32, "#e7cf9f");
      }
      for (let [l, r, n, s] of world.colliders)
        block(l, n, r - l, s - n, "#806046");
    } else if (!river) {
      block(-14, -15, 28, 31, "#c5ac7b");
      block(-3.9, -14, 7.8, 28, "#ead19a");
      block(-12, -19, 24, 6, "#86452e");
      for (let j of [-1, 1]) {
        block(14 * j - 2, -11, 4, 24, "#815039");
        block(9 * j - 3.5, 3, 7, 12, "#557a71");
      }
    } else {
      block(-12, -22, 15, 49, "#c39a68");
      block(-8, -22, 5, 48, "#824736");
      block(1, -15, 20, 4, "#ccb78b");
      block(19, -30, 8, 59, "#95705a");
    }
    for (let pin of world.pins) {
      let hi = pin.el.classList.contains("target");
      g.beginPath();
      g.arc(pin.x, pin.z, hi ? 0.95 : 0.63, 0, Math.PI * 2);
      g.fillStyle = hi ? "#ffb81c" : "#fff0c5";
      g.fill();
      g.lineWidth = 0.26;
      g.strokeStyle = "#55321d";
      g.stroke();
    }
    g.translate(x, z);
    g.rotate(yaw);
    g.beginPath();
    g.moveTo(0, -1.48);
    g.lineTo(0.99, 0.97);
    g.lineTo(0, 0.55);
    g.lineTo(-0.99, 0.97);
    g.closePath();
    g.fillStyle = "#f8ffff";
    g.fill();
    g.strokeStyle = "#173944";
    g.lineWidth = 0.36;
    g.stroke();
    g.restore();
    g.font = "bold 24px KaiTi,serif";
    g.fillStyle = "#fff2c6";
    g.fillText("北", 119, 28);
  }
  function locate() {
    if (talking || player.onboard || busy) {
      doIt.hidden = true;
      near = null;
      return;
    }
    let winner = null,
      distance = Infinity;
    for (const pin of world.pins) {
      let d = Math.hypot(player.x - pin.x, player.z - pin.z);
      let p = new V(pin.x, pin.y, pin.z).project(world.camera);
      let view = p.z < 1 && p.z > 0 && Math.abs(p.x) < 0.97;
      pin.el.hidden = !view || Math.abs(p.y) > 0.98;
      if (!pin.el.hidden) {
        pin.el.style.left = (p.x + 1) * 50 + "%";
        pin.el.style.top = (1 - p.y) * 50 + "%";
        pin.el.classList.toggle("far", d > 7.5);
      }
      if (
        view &&
        d <= 3.55 &&
        Math.abs(p.x) < 0.89 &&
        d < distance &&
        player.pitch < 0.75 &&
        player.pitch > -1.12
      ) {
        winner = pin;
        distance = d;
      }
    }
    if (winner !== near) {
      near = winner;
      doIt.hidden = !near;
      if (near)
        doIt.innerHTML =
          "<kbd>E</kbd> " +
          ({ ...roamActions, hall: "回殿", ferry: "登船", mooring: "查验" }[
            near.id
          ] || "交谈") +
          "　" +
          names[near.id];
    }
    compass();
  }
  function look(dx, dy) {
    player.yaw += dx;
    player.pitch = Math.max(-1.18, Math.min(1.14, player.pitch - dy));
  }
  function renderFrame(now) {
    if (!layer.open || busy || !world) return;
    try {
      const dt = Math.min(0.08, Math.max(0, (now - previous) / 1000));
      previous = now;
      if (!talking && travelUI.hidden && !document.hidden) {
        elapsed += dt;
        if (motion) clock3 += dt;
        const axis = (a, b) => Number(keys.has(a)) - Number(keys.has(b));
        look(
          axis("ArrowRight", "ArrowLeft") * dt * 1.8,
          axis("ArrowDown", "ArrowUp") * dt * 1.55,
        );
        if (player.onboard) {
          player.sail += dt / 10.6;
          if (player.sail >= 1) land();
        } else {
          let a = axis("KeyD", "KeyA") + ax,
            b = axis("KeyW", "KeyS") - az;
          if (route && (a || b)) cancelRoute();
          if (route) followRoute(dt);
          let step =
            (dt * (keys.has("ShiftLeft") ? 5.8 : 3.18)) /
            Math.max(1, Math.hypot(a, b));
          let sy = Math.sin(player.yaw),
            cy = Math.cos(player.yaw),
            dx = (a * cy + b * sy) * step,
            dz = (a * sy - b * cy) * step;
          if (world.allowed(player.x + dx, player.z)) player.x += dx;
          if (world.allowed(player.x, player.z + dz)) player.z += dz;
          if (motion) moving += Math.hypot(dx, dz) * 3.33;
          player.y =
            1.55 +
            world.floor(player.x, player.z) +
            (motion ? Math.sin(moving) * 0.019 : 0);
        }
      }
      world.render(player, clock3, dt, motion && !talking);
      locate();
      direction();
      frame = requestAnimationFrame(renderFrame);
    } catch (e) {
      failure(e);
    }
  }
  function action() {
    if (near && !busy && !talking && !player.onboard) meet(near.id);
  }
  document.addEventListener(
    "keydown",
    (e) => {
      if (!layer.open || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.code === "Escape") return;
      if (e.code === "KeyG" && !talking && !e.repeat) {
        e.preventDefault();
        travelUI.hidden ? atlas() : dismissAtlas();
        return;
      }
      if (!travelUI.hidden) return;
      if (talking) {
        if (!e.repeat && /^[1-9]$/.test(e.key))
          say.querySelectorAll("button")[+e.key - 1]?.click();
        return;
      }
      if (
        !busy &&
        [
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "ShiftLeft",
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "KeyE",
          "KeyF",
          "KeyM",
          "Space",
        ].includes(e.code)
      ) {
        e.preventDefault();
        keys.add(e.code);
        if (e.repeat) return;
        if (e.code === "KeyF") freeView();
        if (e.code === "KeyM") notes();
        if (e.code === "KeyE" || e.code === "Space") action();
      }
    },
    true,
  );
  document.addEventListener("keyup", (e) => keys.delete(e.code));
  layer.oncancel = (e) => {
    e.preventDefault();
    if (!travelUI.hidden) {
      dismissAtlas();
      return;
    }
    if (talking) shut();
    else if (performance.now() - unlockTime > 260) leave();
  };
  document.addEventListener("pointerlockchange", () => {
    if (layer.open) {
      if (!document.pointerLockElement) unlockTime = performance.now();
      ui();
    }
  });
  document.addEventListener("mousemove", (e) => {
    if (
      layer.open &&
      document.pointerLockElement === renderer?.domElement &&
      !talking &&
      !busy
    )
      look(e.movementX * 0.0026, e.movementY * 0.0026);
  });
  // 快速划动后部分触屏浏览器会吞掉下一次合成的 click。只在同一个
  // 按钮内抬手并且没有滚动时主动激活，取消对应的模拟鼠标事件。
  const taps = new Map();
  layer.addEventListener(
    "touchstart",
    (e) => {
      const btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      for (const t of e.changedTouches)
        taps.set(t.identifier, { btn, x: t.clientX, y: t.clientY });
    },
    { passive: true },
  );
  layer.addEventListener("touchcancel", () => taps.clear(), { passive: true });
  layer.addEventListener(
    "touchend",
    (e) => {
      for (const t of e.changedTouches) {
        const saved = taps.get(t.identifier);
        taps.delete(t.identifier);
        if (!saved || !e.cancelable) continue;
        e.preventDefault();
        if (
          Math.hypot(t.clientX - saved.x, t.clientY - saved.y) < 12 &&
          saved.btn.contains(document.elementFromPoint(t.clientX, t.clientY))
        )
          saved.btn.click();
      }
    },
    { passive: false },
  );
  stage.onpointerdown = (e) => {
    if (talking || busy || e.button !== 0) return;
    if (document.pointerLockElement) {
      if (player.onboard) land();
      else action();
      return;
    }
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, total: 0 };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId || busy || talking) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.total += Math.abs(dx) + Math.abs(dy);
    let f = e.pointerType === "touch" ? 0.0054 : 0.0042;
    look(dx * f, dy * f);
  };
  stage.onpointerup = (e) => {
    if (e.pointerId === drag?.id) {
      if (drag.total < 6) action();
      drag = null;
    }
  };
  stage.onpointercancel = () => (drag = null);
  stick.onpointerdown = (e) => {
    if (talking || busy) return;
    joy = e.pointerId;
    stick.setPointerCapture(joy);
    stick.onpointermove(e);
  };
  stick.onpointermove = (e) => {
    if (e.pointerId !== joy) return;
    let r = stick.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      z = e.clientY - r.top - r.height / 2,
      s = Math.max(r.width * 0.34, Math.hypot(x, z));
    ax = x / s;
    az = z / s;
    stick.firstElementChild.style.transform = `translate(${ax * 28}px,${az * 28}px)`;
  };
  stick.onlostpointercapture =
    stick.onpointercancel =
    stick.onpointerup =
      () => {
        joy = null;
        ax = az = 0;
        stick.firstElementChild.style.transform = "";
      };
  window.addEventListener("blur", dropKeys);
  window.addEventListener("resize", resize);
  for (const btn of document.querySelectorAll("[data-walk]"))
    btn.onclick = () => open(btn.dataset.walk, btn);
  task.onclick = notes;
  $("#walkEnd").onclick = land;
  $("#walkFast").onclick = () => travel(town === "court" ? "river" : "court");
  $("#walkLeave").onclick = leave;
  $("#walkLook").onclick = freeView;
  doIt.onclick = action;
}
