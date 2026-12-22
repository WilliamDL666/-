// 本纪封卷只生成一份纪年快照，仍可回到同一朝继续游戏。
const endings = {
  dawn: {
    name: "长风一统",
    need: "据有全部城池",
    story:
      "边郡送来最后一卷舆图。画师问两国交界该涂什么颜色，你取了笔，沿着旧界画了一条驿路。多年后，再没有过路人记得这里曾立过两座关门。",
  },
  lights: {
    name: "万家灯火",
    need: "民心 75 以上，存粮至少 1500",
    story:
      "元夕，你从南津下船，听见卖糖人的老汉同客人争论，究竟是哪一年免的渡钱。两人都记错了年号。船家笑着撑开竹篙，说他打记事起，过这条河便没给过钱。",
  },
  legacy: {
    name: "庭前新叶",
    need: "已立储君，或有六位名臣、两项任命",
    story:
      "几年后，你在殿外听见新君问老臣：“太上皇当年，怎样批这样的折子？”老人推开窗，让他听一听宫墙外的声音。你收回了正要叩门的手。",
  },
  snow: {
    name: "雪落空阶",
    need: "随时可以挂冠远游",
    story:
      "这一冬的雪来得早。你换了旧布袍，走过午门外那座桥。卖热汤的小贩问你从何处来。你回头望望，那些在梦里都数得清的台阶，已被雪填平了。",
  },
};
function endChoices() {
  const heir = state.children.find((c) => c.id === state.heirId);
  const court = Object.values(state.officials).filter(Boolean).length;
  return [
    ["dawn", "合九州图，告祭山河", ownedCount() === war.cities.length],
    [
      "lights",
      "散内府积谷，与民休息",
      state.people >= 75 && cityDev.grain >= 1500,
    ],
    [
      "legacy",
      heir ? "传位储君，退居别苑" : "召集群臣，择贤禅位",
      !!heir || (state.ministers.length >= 6 && court >= 2),
    ],
    ["snow", "挂冠而去，归隐江湖", true],
  ];
}
function yearSummary() {
  const b = reign(),
    o = sovereign(),
    year = $("#yearState"),
    button = $("#yearButton");
  const yearGoal = `${o.goal}　·　${o.check() ? "目标已达，岁末核定" : "元年期满时核定"}`;
  GameUI.setText(
    year,
    b.yearBook
      ? `元年本纪　·　${b.yearBook.title}　｜　${b.yearBook.success ? "已遂夙愿" : "夙愿未竟"}`
      : `元年夙愿　·　${o.aim}　｜　${yearGoal}`,
  );
  GameUI.setText(button, b.yearBook ? "封笔结局" : "查看本纪");
  button.onclick = b.yearBook ? selectEnding : showJournal;
}
function selectEnding() {
  const choices = endChoices();
  openSheet(
    "山河终卷",
    `<p>你可以在此写下最后一道诏书。封卷会留下本局的结局记录，随时可以回到御前继续执政。</p>
 <div class="finalPaths">${choices.map(([id, title, enabled]) => `<button data-end="${id}" ${enabled ? "" : "disabled"}><img src="${plates[id]}" alt=""><span><b>${title}</b><small>${enabled ? "已可选择" : "尚需"} · ${endings[id].need}</small></span></button>`).join("")}</div>
 <div class="endTools"><button data-dismiss class="jadeBtn">继续执政</button></div>`,
  );
  document
    .querySelectorAll("[data-end]")
    .forEach((el) => (el.onclick = () => makeEnding(el.dataset.end)));
}
function makeEnding(id) {
  if (!endChoices().some(([k, , enabled]) => k === id && enabled)) return;
  const end = endings[id],
    b = reign(),
    name = sovereign().name;
  const verdict = b.result
    ? `南津漕案以「${conclusions[b.result][0]}」入史。`
    : "史官在南津漕案末尾，留了一行空白。";
  const heir = state.children.find((c) => c.id === state.heirId);
  const who = heir
    ? "储君" + heir.name + "接过了玉玺。"
    : "新君即位的诏书，由群臣一同拟定。";
  const record = `起于${name}，临朝${storyTurn() - b.start}个月，辖城${ownedCount()}座，民心${state.people}。${verdict}${who}`;
  b.final = { id, title: end.name, record, date: storyDateLabel() };
  unlock("end:" + id);
  lwRecord("封卷 · " + end.name, record, "本纪");
  writeCheckpoint();
  playSfx("recruit");
  showEnding(b.final);
}
function showEnding(entry) {
  const end = endings[entry.id];
  if (!end) return;
  openSheet(
    "帝王本纪 · " + end.name,
    `<div class="finalArt"><img src="${plates[entry.id]}" alt="${end.name}"><b>${end.name}</b></div>
 <div class="finalCopy"><p>${end.story}</p><p>${safe(entry.record)}</p></div><div class="endTools"><button class="quietBtn" id="again">再开一朝</button><button class="quietBtn" id="keepRecord">导出本纪</button><button class="jadeBtn" data-dismiss>续写此朝</button></div>`,
  );
  $("#again").onclick = () => {
    closeSheet();
    if (writingFailed) return returnToTitle();
    location.reload();
  };
  $("#keepRecord").onclick = () => {
    const story = conclusions[reign().result];
    const text = `帝王养成记 · 山河照夜\n${entry.date}　${end.name}\n\n${end.story}\n\n${entry.record}\n\n元年本纪 · ${reign().yearBook.title}\n${reign().yearBook.text}\n\n南津漕案${story ? " · " + story[0] + "\n" + story[1] + "\n" + sovereign().echo : " · 待审"}\n\n御前批示\n${reign()
      .record.map(
        (r) => r.date + "　" + r.title + " · " + r.decision + "\n" + r.detail,
      )
      .join("\n\n")}`;
    const url = URL.createObjectURL(
      new Blob(["\ufeff" + text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "景元本纪-" + end.name + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
}
function showCollection() {
  const keys = store.get("collection", []),
    list = Object.keys(endings),
    books = Object.keys(conclusions);
  const tag = (type, id, name) => {
    const picture = type === "end" ? id : judgmentArt[id];
    return keys.includes(type + ":" + id)
      ? `<button class="leaf" data-leaf="${type}:${id}"><img alt="" src="${plates[picture]}"><b>${name}</b></button>`
      : `<span class="leaf locked">${glyph("scroll")}<b>未解锁</b></span>`;
  };
  const current = playing ? reign() : recentSave()?.state.reign;
  openSheet(
    "本纪与结局",
    `<div class="folioLinks"><button id="visitFolio" class="jadeBtn">赏画 · 人物与风物</button></div><h3>王朝终卷　${list.filter((k) => keys.includes("end:" + k)).length} / 4</h3><div class="collectionGrid">${list.map((k) => tag("end", k, endings[k].name)).join("")}</div>
 <p>元年期满后可在御前选择「封笔结局」。国土、粮食、民心与储位，都会影响可选诏令。</p>
 <h3>南津漕案　${books.filter((k) => keys.includes("case:" + k)).length} / 5</h3><div class="collectionGrid">${books.map((k) => tag("case", k, conclusions[k][0])).join("")}</div>
 <p>皇城、玄镜司、后宫与朝堂，各存一份旁证。即使走同一条路，不同的取舍也能改写判词。</p>${current?.final ? `<p>上次封卷　${safe(current.final.date)} · ${safe(current.final.title)}</p>` : ""}`,
  );
  $("#visitFolio").onclick = () => showArtIndex();
  document.querySelectorAll("[data-leaf]").forEach((el) => {
    el.onclick = () => showLeaf(...el.dataset.leaf.split(":"));
  });
}

const judgmentArt = {
  just: "trial",
  free: "bowl",
  trust: "oath",
  iron: "trial",
  secret: "boat",
};
function showLeaf(type, id) {
  if (!store.get("collection", []).includes(type + ":" + id)) return;
  const imperial = type === "end",
    image = imperial ? id : judgmentArt[id];
  const title = imperial ? endings[id].name : conclusions[id][0];
  const prose = imperial ? endings[id].story : conclusions[id][1];
  const note = imperial
    ? endings[id].need
    : conclusions[id][3] +
      "　·　此后六个月，每月" +
      effects(conclusions[id][4]);
  openSheet(
    imperial ? "王朝终卷" : "南津漕案",
    `<div class="finalArt"><img src="${plates[image]}" alt="${title}"><b>${title}</b></div>
    <div class="finalCopy"><p>${prose}</p><p>${note}</p></div>
    <div class="endTools"><button class="jadeBtn" id="backToBook">返回图鉴</button></div>`,
  );
  $("#backToBook").onclick = showCollection;
}
