// 行旅图和各处独立的三段故事。走访不限次数，结算只在第一次决定时发生。
const counties = {
  court: {
    name: "宣政殿",
    area: "皇城",
    art: "vistaCourt",
    tag: "晨光",
    hint: "会见侍郎，接过灯签",
  },
  market: {
    name: "长安东市",
    area: "京师",
    art: "vistaMarket",
    tag: "灯市",
    hint: "沿铺访价，辨清短秤",
    link: "market",
  },
  academy: {
    name: "白鹭书院",
    area: "城南",
    art: "vistaAcademy",
    tag: "春日",
    hint: "问学落梅，补一页残卷",
    link: "academy",
  },
  farm: {
    name: "丰禾田庄",
    area: "京郊",
    art: "vistaFarm",
    tag: "麦秋",
    hint: "过桥看水，重分一渠清流",
    link: "farm",
  },
  river: {
    name: "江南渡口",
    area: "南津",
    art: "vistaRiver",
    tag: "晚霞",
    hint: "查米铺，乘舟穿过拱桥",
  },
  temple: {
    name: "栖云寺",
    area: "青山",
    art: "vistaTemple",
    tag: "月夜",
    hint: "登石阶，听钟辨粥簿",
  },
};
const journeys = {
  market: {
    title: "秤上星",
    seal: "市",
    chapter: "东市 · 两把秤",
    points: ["silkLady", "scale", "cake"],
    jobs: ["向绸商借一枚砝码", "到西巷校验公秤", "去东巷问饼师，定下新规"],
    scenes: [
      [
        "卖丝二十年，头一回有人说我短斤少两。昨天东巷的饼师也来诉苦，说他买的一斤面，怎么就少做了两张饼？您拿我这枚铜砝码，试试公秤吧。",
        "借走铜砝码",
        "砝码底下刻着一颗星。",
      ],
      [
        "秤杆正中有两个孔。挂在新孔上，铜砝码轻了两成。把提绳移回旧孔，秤星恰好归零。",
        "把两种读数拓在纸上",
        "公秤挪过提绳，买卖两头都吃了亏。",
      ],
      [
        "饼师把一个热饼掰开，里面塞满芝麻。“秤不准，小铺子谁也不敢用。要不立一杆大秤，让买饼的也能看见？”",
      ],
    ],
    choices: [
      [
        "设公秤，刻上验秤日",
        { treasury: -60, people: 4 },
        "东巷口添了杆铜秤，头一位上前试秤的是个捏着半块饼的小姑娘。",
      ],
      [
        "请行会轮流验秤",
        { treasury: 120, prestige: 2 },
        "绸商和饼师把两枚砝码拴在一起，轮流当值。复市后，税册也多了一页。",
      ],
    ],
    aside: [
      "clerk",
      "市署小吏",
      "主街往北，能看见几家铺子将买卖的规矩写在幌子上。升级市集后，两条横街会加挂花灯。",
    ],
  },
  academy: {
    title: "一页之差",
    seal: "学",
    chapter: "书院 · 风吹散卷",
    points: ["tutor", "inkstone", "artist"],
    jobs: ["请先生讲讲失落的残卷", "到北侧讲堂查墨迹", "请西庭的女史辨字"],
    scenes: [
      [
        "一阵风过，把两本书吹散了。学生争得脸红，一个说该先修渠，一个说该先下种。您可愿看看他们争的是哪一页？",
        "去找缺页",
        "先生让你留心墨色。",
      ],
      [
        "书案上放着一幅田图。墨迹浅的是旧渠，深的是新渠。纸角写着「先通水」，落款却被一瓣梅花盖住了。",
        "揭开花瓣",
        "纸上有两个人的名字。",
      ],
      [
        "“其实是两个人一起写的。”女史把两张纸合到灯下，“一人画水路，一人记农时。往日抄录，只留一个名字。”",
      ],
    ],
    choices: [
      [
        "并列署名，交书院传抄",
        { talent: 3, tech: 45 },
        "抄本传开，后来的学生也开始把不同意见并写在书页两边。",
      ],
      [
        "印作春耕图，发往乡里",
        { grain: 240, people: 2 },
        "插图贴上村口的墙。春耕时，田边多了一条从没干过的小渠。",
      ],
    ],
    aside: [
      "chess",
      "梅下棋坪",
      "棋盘上还剩一子未落。先生的批注写在石凳旁，观棋时先看对手下一步想去哪里。",
    ],
  },
  farm: {
    title: "半渠水",
    seal: "禾",
    chapter: "田庄 · 上下两村",
    points: ["grower", "wheel", "keeper"],
    jobs: ["听庄户说水情", "到桥东查看水车", "过桥后往西，找管仓人"],
    scenes: [
      [
        "去年夏天，上村的水车停了，下村倒还流着水。今年车子转得欢，渠尾却裂了缝。您替我看看，是哪里不对？",
        "拿上量水尺",
        "田间的量尺刻了两道水线。",
      ],
      [
        "轮斗都装得满，旁边的分水闸却只开了半寸。推开一格，清水便从车轮下冲进旧渠。",
        "提闸试水",
        "水车快了，渠尾也有了水。",
      ],
      [
        "“上村有秧，下村有麦。两家都要这几天的水。”管仓人打开粮仓，愿意拿出一部分存粮补偿晚灌的人家。",
      ],
    ],
    choices: [
      [
        "按昼夜轮灌，两村轮值",
        { grain: 320, people: 2 },
        "夜里上村点着灯来交班，下村端来了热面。秋后，两村合交了第一批新谷。",
      ],
      [
        "拨款开支渠",
        { treasury: -100, grain: 560, people: 3 },
        "新渠通了，田边又架起一只小水斗。最先发现渠里有鱼的，是个帮忙送饭的孩子。",
      ],
    ],
    aside: [
      "granary",
      "丰禾义仓",
      "新谷与旧谷分垛存放。御前扩建农田后，回来可以见到新增的粮垛。",
    ],
  },
  temple: {
    title: "迟来一钟",
    seal: "山",
    chapter: "栖云寺 · 夜钟",
    points: ["monk", "bell", "ledger"],
    jobs: ["向山门僧人问夜钟", "登阶到东边钟亭，叩响铜钟", "到西侧翻开施粥簿"],
    scenes: [
      [
        "寺里从前一听钟就收粥摊。可有几位挑夫走得慢，到了山门，只剩洗过的锅。今夜想请施主上去，替他们再敲一声。",
        "答应代为叩钟",
        "沿着石阶登上平台，钟在右手边。",
      ],
      [
        "铜钟下挂着一条旧布，缝着几个字。日落收摊，钟响开门。",
        "叩响夜钟",
        "桥下有人应声，山门重新打开。",
      ],
      [
        "簿子尾页记着七个没领到粥的名字。一个人用炭笔在旁边写，别多煮，给赶夜路的人留一碗就好。",
      ],
    ],
    choices: [
      [
        "留一锅晚粥",
        { grain: -90, people: 5 },
        "粥锅下留着一点火。夜班的挑夫第一次吃上了热饭。",
      ],
      [
        "将收摊的钟推迟一刻",
        { people: 2, prestige: 2 },
        "山下的人记住了新钟点。第二天，挑夫们主动送来了一捆柴。",
      ],
    ],
    aside: [
      "porridge",
      "山门粥棚",
      "三只陶碗的碗底都留着补过的金线。门外还有几双草鞋，留给雨天上山的人。",
    ],
  },
};
const peopleAt = {
  silkLady: "绸商",
  cake: "饼师",
  scale: "市口公秤",
  clerk: "市署小吏",
  tutor: "书院先生",
  artist: "女史",
  inkstone: "讲堂书案",
  chess: "梅下棋坪",
  grower: "庄户",
  wheel: "分水闸",
  keeper: "管仓人",
  granary: "丰禾义仓",
  monk: "山门僧人",
  bell: "钟亭",
  ledger: "施粥簿",
  porridge: "山门粥棚",
};
const roamActions = {
  scale: "验秤",
  chess: "观棋",
  inkstone: "看书",
  wheel: "查验",
  granary: "看仓",
  bell: "叩钟",
  ledger: "翻阅",
  porridge: "查看",
};
function travelCard(id, progress = {}, here = "") {
  const place = counties[id],
    j = journeys[id],
    total = j ? 3 : 6,
    n = j ? progress.outings?.[id]?.index || 0 : progress.step || 0;
  return `<button class="roadCard" data-place="${id}" style="--county:url('${plates[place.art]}')"><span class="routeTag">${here === id ? "所在位置" : place.tag}</span><strong>${place.name}</strong><small>${j?.title || "一盏归灯"}　${n}/${total}</small>${n === total ? "<i>已结</i>" : ""}</button>`;
}
function readDistrict(progress, id) {
  const r = progress.outings?.[id];
  if (!r || ![0, 1, 2, 3].includes(r.index)) return { index: 0 };
  return { index: r.index, decision: r.decision === 1 ? 1 : 0 };
}
