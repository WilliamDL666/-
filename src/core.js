const $=s=>document.querySelector(s), clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)), rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const months=["正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","腊月"];
const ministerPortraits={"诸葛亮": plates["art09"], "魏征": plates["art10"], "房玄龄": plates["art11"], "杜如晦": plates["art12"], "狄仁杰": plates["art13"], "范仲淹": plates["art14"], "王安石": plates["art15"], "司马光": plates["art16"], "包拯": plates["art17"], "张居正": plates["art18"], "海瑞": plates["art19"], "于谦": plates["art20"], "岳飞": plates["art21"], "韩世忠": plates["art22"], "戚继光": plates["art23"], "李靖": plates["art24"], "郭子仪": plates["art25"], "霍去病": plates["art26"], "卫青": plates["art27"], "萧何": plates["art28"], "张良": plates["art29"], "商鞅": plates["art30"], "管仲": plates["art31"], "王猛": plates["art32"]};
const consortPortraits={"长孙皇后": plates["art33"], "卫子夫": plates["art34"], "阴丽华": plates["art35"], "独孤伽罗": plates["art36"], "马皇后": plates["art37"], "徐皇后": plates["art38"], "孝庄文皇后": plates["art39"], "甄宓": plates["art40"], "班婕妤": plates["art41"], "赵飞燕": plates["art42"], "杨贵妃": plates["art43"], "武则天": plates["art44"], "冯太后": plates["art45"], "吕雉": plates["art46"], "上官婉儿": plates["art47"], "卓文君": plates["art48"]};
const eventImages={"科举放榜": plates["art49"], "科举舞弊": plates["art50"], "江南水患": plates["art51"], "黄河决堤": plates["art52"], "边关狼烟": plates["art53"], "军饷拖欠": plates["art54"], "漕运受阻": plates["art55"], "盐税亏空": plates["art56"], "地方民变": plates["art57"], "蝗灾来袭": plates["art58"], "大疫流行": plates["art59"], "名医进京": plates["art60"], "祥瑞白鹿": plates["art61"], "天象异变": plates["art62"], "夜观星象": plates["art63"], "刺客夜袭": plates["art64"], "宫中失火": plates["art65"], "宗室争权": plates["art66"], "朋党之争": plates["art67"], "御史弹劾": plates["art68"], "外邦来朝": plates["art69"], "西域商队": plates["art70"], "海贸繁荣": plates["art71"], "丝路贡礼": plates["art72"], "名士拒仕": plates["art73"], "大臣举荐": plates["art74"], "太后懿旨": plates["art75"], "世家联姻": plates["art76"], "江南丰年": plates["art77"], "春耕祭田": plates["art78"], "粮仓充盈": plates["art79"], "龙舟盛会": plates["art80"], "山匪作乱": plates["art81"], "工匠献技": plates["art82"], "太学论道": plates["art83"], "河道新桥": plates["art84"], "宫宴献舞": plates["art85"], "攻城大捷": plates["art86"], "兵败城下": plates["art87"], "边关捷报": plates["art88"], "城池失守": plates["art89"], "京师告急": plates["art90"]};
const eventArt={"exam": plates["art91"], "flood": plates["art92"], "harvest": plates["art93"], "war": plates["art94"], "assassin": plates["art95"], "trade": plates["art96"], "plague": plates["art97"], "omen": plates["art98"]};
const ministerPool=[
{name:"诸葛亮",dynasty:"三国·蜀汉",rarity:"SSR",trait:"卧龙 · 顶级谋略与政务",icon:"🪶",bonus:{prestige:9,talent:10,people:4}},
{name:"魏征",dynasty:"唐",rarity:"SSR",trait:"直谏名臣 · 威望与民心极强",icon:"📜",bonus:{prestige:10,people:8}},
{name:"房玄龄",dynasty:"唐",rarity:"SR",trait:"贤相 · 政务与财政出众",icon:"🏛️",bonus:{treasury:800,prestige:5}},
{name:"杜如晦",dynasty:"唐",rarity:"SR",trait:"名相 · 决策力极强",icon:"📘",bonus:{prestige:6,talent:6}},
{name:"狄仁杰",dynasty:"唐",rarity:"SSR",trait:"名相 · 擅断案与平乱",icon:"⚖️",bonus:{prestige:7,people:7}},
{name:"范仲淹",dynasty:"北宋",rarity:"SSR",trait:"先忧后乐 · 民心极强",icon:"🌊",bonus:{people:11,prestige:5}},
{name:"王安石",dynasty:"北宋",rarity:"SSR",trait:"改革家 · 财政与才学提升",icon:"📚",bonus:{treasury:950,talent:7}},
{name:"司马光",dynasty:"北宋",rarity:"SR",trait:"史学名臣 · 威望与才学提升",icon:"📖",bonus:{prestige:5,talent:7}},
{name:"包拯",dynasty:"北宋",rarity:"SSR",trait:"清官 · 民心与秩序提升",icon:"⚫",bonus:{people:10,prestige:6}},
{name:"张居正",dynasty:"明",rarity:"SSR",trait:"首辅 · 财政与威望极强",icon:"🧾",bonus:{treasury:1200,prestige:8}},
{name:"海瑞",dynasty:"明",rarity:"SR",trait:"清官 · 民心与威望提升",icon:"🕯️",bonus:{people:9,prestige:6}},
{name:"于谦",dynasty:"明",rarity:"SSR",trait:"社稷重臣 · 军力与威望提升",icon:"🛡️",bonus:{army:9,prestige:8}},
{name:"岳飞",dynasty:"南宋",rarity:"SSR",trait:"名将 · 军力大幅提升",icon:"⚔️",bonus:{army:14,prestige:6}},
{name:"韩世忠",dynasty:"南宋",rarity:"SR",trait:"名将 · 军力与民心提升",icon:"🏹",bonus:{army:10,people:4}},
{name:"戚继光",dynasty:"明",rarity:"SSR",trait:"抗倭名将 · 军力与威望提升",icon:"🗡️",bonus:{army:12,prestige:6}},
{name:"李靖",dynasty:"唐",rarity:"SSR",trait:"军神 · 军力极强",icon:"🦅",bonus:{army:15,prestige:5}},
{name:"郭子仪",dynasty:"唐",rarity:"SR",trait:"名将 · 稳定朝局",icon:"🐯",bonus:{army:10,prestige:5}},
{name:"霍去病",dynasty:"西汉",rarity:"SSR",trait:"冠军侯 · 军力爆发提升",icon:"🐎",bonus:{army:16,prestige:7}},
{name:"卫青",dynasty:"西汉",rarity:"SSR",trait:"大将军 · 军力稳定提升",icon:"🏇",bonus:{army:13,prestige:6}},
{name:"萧何",dynasty:"西汉",rarity:"SSR",trait:"开国名相 · 财政与政务极强",icon:"📂",bonus:{treasury:1000,prestige:7}},
{name:"张良",dynasty:"西汉",rarity:"SSR",trait:"谋圣 · 才学与威望极高",icon:"🎐",bonus:{talent:10,prestige:8}},
{name:"商鞅",dynasty:"战国·秦",rarity:"SSR",trait:"变法名臣 · 国库与军力提升",icon:"📏",bonus:{treasury:900,army:8}},
{name:"管仲",dynasty:"春秋·齐",rarity:"SSR",trait:"治国名相 · 全面内政强化",icon:"📜",bonus:{treasury:900,people:6,prestige:6}},
{name:"王猛",dynasty:"前秦",rarity:"SR",trait:"名相 · 政略卓绝",icon:"🧠",bonus:{prestige:6,talent:7}}
,
{name:"白起",dynasty:"战国·秦",rarity:"SSR",trait:"武安君 · 歼灭战与攻坚极强",icon:"🗡️",bonus:{army:16,prestige:6}},
{name:"王翦",dynasty:"战国·秦",rarity:"SSR",trait:"灭国名将 · 稳健统军与攻城",icon:"🏯",bonus:{army:14,prestige:7}},
{name:"廉颇",dynasty:"战国·赵",rarity:"SSR",trait:"名将 · 防御与持久战极强",icon:"🛡️",bonus:{army:13,people:3}},
{name:"李牧",dynasty:"战国·赵",rarity:"SSR",trait:"名将 · 边防与骑兵克制",icon:"🏹",bonus:{army:15,prestige:5}},
{name:"韩信",dynasty:"西汉",rarity:"SSR",trait:"兵仙 · 大兵团机动与奇谋",icon:"🚩",bonus:{army:17,talent:5}},
{name:"周瑜",dynasty:"三国·东吴",rarity:"SSR",trait:"大都督 · 谋略与统军兼备",icon:"🔥",bonus:{army:12,talent:7,prestige:5}},
{name:"陆逊",dynasty:"三国·东吴",rarity:"SSR",trait:"名将 · 善守反击与火攻",icon:"🔥",bonus:{army:11,talent:7}},
{name:"曹操",dynasty:"三国·曹魏",rarity:"SSR",trait:"魏武帝 · 统帅、政略与用人皆强",icon:"🐺",bonus:{army:12,treasury:600,prestige:7}},
{name:"司马懿",dynasty:"三国·曹魏",rarity:"SSR",trait:"谋臣统帅 · 擅长持久战与反制",icon:"🦉",bonus:{army:10,talent:9}},
{name:"邓艾",dynasty:"三国·曹魏",rarity:"SR",trait:"奇袭名将 · 山地机动与突袭",icon:"⛰️",bonus:{army:10,prestige:4}},
{name:"羊祜",dynasty:"西晋",rarity:"SR",trait:"镇边名将 · 怀柔与边防兼备",icon:"🕊️",bonus:{army:8,people:5}},
{name:"谢玄",dynasty:"东晋",rarity:"SR",trait:"北府名将 · 精兵防御与逆袭",icon:"🛡️",bonus:{army:11,people:3}},
{name:"刘裕",dynasty:"东晋",rarity:"SSR",trait:"北府雄主 · 强攻与连续作战",icon:"⚔️",bonus:{army:14,prestige:7}},
{name:"苏定方",dynasty:"唐",rarity:"SSR",trait:"开疆名将 · 远征与追击出众",icon:"🐎",bonus:{army:14,prestige:5}},
{name:"薛仁贵",dynasty:"唐",rarity:"SR",trait:"猛将 · 突击与士气提升",icon:"🏹",bonus:{army:12,prestige:4}},
{name:"秦琼",dynasty:"唐",rarity:"SR",trait:"猛将 · 护军与正面作战",icon:"⚔️",bonus:{army:10,prestige:4}},
{name:"徐达",dynasty:"明",rarity:"SSR",trait:"开国名将 · 攻城与大军团统率",icon:"🏯",bonus:{army:14,prestige:6}},
{name:"常遇春",dynasty:"明",rarity:"SSR",trait:"猛将 · 高速突击与追击",icon:"🐎",bonus:{army:15,prestige:5}},
{name:"蓝玉",dynasty:"明",rarity:"SR",trait:"远征名将 · 骑兵与长途奔袭",icon:"🏇",bonus:{army:12,prestige:3}},
{name:"袁崇焕",dynasty:"明",rarity:"SR",trait:"边将 · 城防、火器与守城",icon:"🧱",bonus:{army:10,prestige:4}}
];
const consortPool=[
{name:"长孙皇后",dynasty:"唐",rarity:"SSR",trait:"贤后 · 稳定宫廷与民心",icon:"👑",bonus:{people:9,prestige:5,health:5}},
{name:"卫子夫",dynasty:"西汉",rarity:"SR",trait:"温厚端谨 · 民心与威望提升",icon:"🌺",bonus:{prestige:5,people:6}},
{name:"阴丽华",dynasty:"东汉",rarity:"SSR",trait:"光烈皇后 · 贤德温雅",icon:"🌸",bonus:{people:7,health:6}},
{name:"独孤伽罗",dynasty:"隋",rarity:"SSR",trait:"文献皇后 · 政治能力出众",icon:"🪷",bonus:{prestige:8,talent:6}},
{name:"马皇后",dynasty:"明",rarity:"SSR",trait:"孝慈高皇后 · 节俭仁厚",icon:"🌼",bonus:{people:8,treasury:500}},
{name:"徐皇后",dynasty:"明",rarity:"SR",trait:"仁孝皇后 · 才识与德望兼备",icon:"💮",bonus:{talent:6,prestige:6}},
{name:"孝庄文皇后",dynasty:"清",rarity:"SSR",trait:"贤后 · 稳定朝局",icon:"🦚",bonus:{prestige:9,people:5}},
{name:"甄宓",dynasty:"三国·魏",rarity:"SR",trait:"文昭皇后 · 才貌双全",icon:"🌙",bonus:{talent:7,prestige:4}},
{name:"班婕妤",dynasty:"西汉",rarity:"SR",trait:"才女 · 才学显著提升",icon:"📖",bonus:{talent:8,prestige:3}},
{name:"赵飞燕",dynasty:"西汉",rarity:"SR",trait:"善舞 · 宴会与威望提升",icon:"🪽",bonus:{prestige:5,health:3}},
{name:"杨贵妃",dynasty:"唐",rarity:"SSR",trait:"贵妃 · 宫廷魅力极高",icon:"🌹",bonus:{prestige:7,health:5}},
{name:"武则天",dynasty:"唐",rarity:"SSR",trait:"政治才能极强 · 才学与威望提升",icon:"🔥",bonus:{talent:9,prestige:9}},
{name:"冯太后",dynasty:"北魏",rarity:"SSR",trait:"政治能力出众 · 朝政强化",icon:"🪶",bonus:{prestige:8,treasury:700}},
{name:"吕雉",dynasty:"西汉",rarity:"SSR",trait:"强势政治人物 · 威望与控制力提升",icon:"🕸️",bonus:{prestige:8,people:-2}},
{name:"上官婉儿",dynasty:"唐",rarity:"SR",trait:"才女 · 文政与才学提升",icon:"✒️",bonus:{talent:8,prestige:4}},
{name:"卓文君",dynasty:"西汉",rarity:"R",trait:"才女 · 文化与才学提升",icon:"🎶",bonus:{talent:6,health:2}}
];
const eventCatalog=[
["科举放榜","亲阅策论，拔擢寒门"],
["科举舞弊","彻查考场或轻罚主考"],
["江南水患","拨银赈灾或保国库"],
["黄河决堤","治河、迁民或严惩地方官"],
["边关狼烟","增援边军或坚壁清野"],
["军饷拖欠","拨饷、裁军或查贪腐"],
["漕运受阻","疏浚河道或征调民夫"],
["盐税亏空","查盐政或提高税额"],
["地方民变","招抚、镇压或减税"],
["蝗灾来袭","赈粮、减税或祈雨"],
["大疫流行","设医馆、封城或调粮"],
["名医进京","召其入太医院或巡医民间"],
["祥瑞白鹿","大赦天下或斥为迷信"],
["天象异变","安抚人心或借势整顿朝纲"],
["夜观星象","问策钦天监或昭告天下"],
["刺客夜袭","亲审刺客或交廷尉"],
["宫中失火","彻查宫禁或重建宫殿"],
["宗室争权","削藩、安抚或赐爵"],
["朋党之争","平衡两派或扶持一方"],
["御史弹劾","查办权臣或压下奏章"],
["外邦来朝","厚赏使臣或展示国威"],
["西域商队","开放贸易或加征关税"],
["海贸繁荣","鼓励海运或增设市舶税"],
["丝路贡礼","接纳贡礼或互通商货"],
["名士拒仕","三顾其门或任其归隐"],
["大臣举荐","出现随机名臣候选"],
["太后懿旨","举荐名妃或干预朝政"],
["世家联姻","出现名妃候选或政治交易"],
["江南丰年","开仓平粜或收入国库"],
["春耕祭田","亲耕劝农或交地方办理"],
["粮仓充盈","赈济边军或储备备灾"],
["龙舟盛会","借节庆安民或整顿治安"],
["山匪作乱","剿匪安民或招安为用"],
["工匠献技","奖赏工匠或设官作坊"],
["太学论道","开馆讲学或择优入仕"],
["河道新桥","拨款修桥或暂缓工程"],
["宫宴献舞","设宴笼络群臣或节省开支"]
];
["白起","王翦","廉颇","李牧","韩信","周瑜","陆逊","曹操","司马懿","邓艾","羊祜","谢玄","刘裕","苏定方","薛仁贵","秦琼","徐达","常遇春","蓝玉","袁崇焕"].forEach((n,i)=>{
  ministerPortraits[n]=plates["general"+i];
});
ministerPool.forEach(p=>p.portrait=ministerPortraits[p.name]||"");
consortPool.forEach(p=>p.portrait=consortPortraits[p.name]||"");
const state={eventCooldown:0,randomEventThisMonth:false,visitsThisMonth:0,officials:{chancellor:null,marshal:null,censor:null},children:[],npcMemory:{},npcInbox:[],npcRelations:{},questFlags:{main1:false,main2:false,main3:false,main4:false,dailyCourt:false,dailyVisit:false,dailyWar:false},courtHeldThisMonth:false,courtReports:[],courtSuggestions:[],courtHeroImageKey:"科举放榜",year:1,month:1,actions:0,maxActions:3,treasury:5000,people:62,army:52,prestige:42,talent:38,health:88,
ministers:[ministerPool[1],ministerPool[12]],consorts:[consortPool[0]]};
const war={
  infantry:1800,
  archer:900,
  cavalry:500,
  weapons:{sword:0,bow:0,armor:0,siege:0},
  cities:[
    {id:"capital",name:"京师",owner:"us",enemyPower:0,reward:"王朝都城",income:180},
    {id:"yanbei",name:"燕北",owner:"enemy",enemyPower:4300,reward:"每月 +120 金，军力 +3",income:120},
    {id:"hexin",name:"河西",owner:"enemy",enemyPower:5100,reward:"每月 +160 金",income:160},
    {id:"xichuan",name:"西川",owner:"enemy",enemyPower:5900,reward:"每月 +200 金，民心 +2",income:200},
    {id:"jiangnan",name:"江南",owner:"enemy",enemyPower:6800,reward:"每月 +260 金",income:260},
    {id:"lingnan",name:"岭南",owner:"enemy",enemyPower:7600,reward:"每月 +300 金",income:300},
    {id:"liaodong",name:"辽东",owner:"enemy",enemyPower:8600,reward:"每月 +350 金，威望 +3",income:350}
  ]
};
const cityDev={
  level:1,population:20000,prosperity:35,grain:1200,
  buildings:{housing:1,farm:1,market:1,wall:1,academy:1,workshop:1}
};
const tech={
  points:0,
  unlocked:{
    irrigation:false,commerce:false,census:false,
    metallurgy:false,fortification:false,cavalryDoctrine:false,
    civilService:false,granary:false,logistics:false
  }
};
const techDefs=[
  {id:"irrigation",name:"水利灌溉",cost:4,desc:"农田月产粮 +20%，民心小幅提高。",req:[]},
  {id:"commerce",name:"商税改革",cost:4,desc:"市集月税收 +20%。",req:[]},
  {id:"census",name:"户籍制度",cost:5,desc:"人口增长 +25%，月税收小幅提升。",req:["commerce"]},
  {id:"metallurgy",name:"精炼冶铁",cost:5,desc:"刀剑与甲胄效果额外 +10%。",req:[]},
  {id:"fortification",name:"城防工程",cost:6,desc:"城墙防御效果 +25%。",req:["metallurgy"]},
  {id:"cavalryDoctrine",name:"骑军兵法",cost:7,desc:"骑兵进攻战力 +20%。",req:["metallurgy"]},
  {id:"civilService",name:"官吏考课",cost:6,desc:"每月威望 +1，举荐名臣概率提高。",req:["census"]},
  {id:"granary",name:"常平仓",cost:6,desc:"粮食上限与抗灾能力提升。",req:["irrigation"]},
  {id:"logistics",name:"军需转运",cost:8,desc:"攻城战力 +12%，战争战损降低。",req:["granary","metallurgy"]}
];
function addLog(t){
 if(document.body.dataset.page && !activeImperialEvent && /不足|无法|已耗尽|不能|不够|请先|已用尽|已满|还需|尚未/.test(t))setToast(t);
 const d=document.createElement("div");d.textContent=t;$("#log").prepend(d);if($("#log").childElementCount>80)$("#log").lastElementChild.remove()}
function applyBonus(b){if(b.treasury)state.treasury+=b.treasury;for(const k of ["people","army","prestige","talent","health"])if(b[k])state[k]=clamp(state[k]+b[k])}
function show(title,text,choices,imageSrc=""){
  if(typeof playSfx==="function") playSfx(typeof eventSound==="function"?eventSound(title):"event");
  const img=$("#eventImage");
  $("#eventTitle").textContent=title;
  $("#eventText").textContent=text;
  if(img){
    if(imageSrc){
      img.src=imageSrc;
      img.alt=title+"插画";
      img.style.display="block";
      img.onerror=()=>{ img.style.display="none"; };
    }else{
      img.removeAttribute("src");
      img.style.display="none";
    }
  }
  $("#choices").innerHTML="";
  choices.forEach(c=>{
    const b=document.createElement("button");
    b.className="choice";
    b.textContent=c.label;b.disabled=!!c.disabled;
    b.addEventListener("click",()=>{
      if (b.disabled) return;
      b.disabled=true;
      approveEdict(b);
      c.run();
      $("#modal").classList.remove("show");
      update();
    });
    $("#choices").appendChild(b);
  });
  $("#modal").classList.add("show");
}
function unseen(pool,owned){return pool.filter(x=>!owned.some(o=>o.name===x.name))}
function rarityClass(r){return "rarity-"+r}
function encounterMinister(source="寻访"){
 const a=unseen(ministerPool,state.ministers);if(!a.length){addLog("天下名臣几乎都已入朝。");return}
 const p=a[rnd(0,a.length-1)];
 show(`贤才现世 · ${p.name}`,`${source}之中，你遇到了${p.dynasty}人物【${p.name}】。稀有度：${p.rarity}。${p.trait}。是否延揽入朝？`,[
 {label:"厚礼延揽入朝",run:()=>{state.ministers.push(p);state.treasury=Math.max(0,state.treasury-(p.rarity==="SSR"?450:300));applyBonus(p.bonus);playSfx("recruit");addLog(`你成功招揽【${p.name}】入朝。`)}},
 {label:"先行结交",run:()=>{state.prestige=clamp(state.prestige+1);addLog(`你与【${p.name}】长谈，却暂未任用。`)}}
 ],p.portrait)}
function encounterConsort(source="寻访"){
 const a=unseen(consortPool,state.consorts);if(!a.length){addLog("天下名妃多已入宫。");return}
 const p=a[rnd(0,a.length-1)];
 show(`佳人入宫 · ${p.name}`,`${source}之中，你遇到了${p.dynasty}历史人物【${p.name}】。稀有度：${p.rarity}。${p.trait}。是否册封？`,[
 {label:"册封入宫",run:()=>{state.consorts.push(p);state.treasury=Math.max(0,state.treasury-(p.rarity==="SSR"?400:250));applyBonus(p.bonus);playSfx("recruit");addLog(`你册封【${p.name}】入宫。`)}},
 {label:"厚礼送归",run:()=>{state.people=clamp(state.people+2);addLog(`你赐礼送【${p.name}】归家。`)}}
 ],p.portrait)}
function canTriggerRandomEvent(){
  return !state.randomEventThisMonth && state.eventCooldown<=0;
}
function maybeTriggerRandomEvent(prob){
  if(canTriggerRandomEvent() && Math.random()<prob){
    state.randomEventThisMonth=true;
    state.eventCooldown=1;
    randomAncientEvent();
    return true;
  }
  return false;
}
function randomAncientEventLegacy(){
 const handlers=[
 ()=>show("科举放榜","本届科举人才济济，礼部请你亲自阅卷。",[
  {label:"亲阅策论，拔擢寒门",run:()=>{state.talent=clamp(state.talent+5);state.people=clamp(state.people+4);addLog("你亲阅策论，寒门士子得以入仕。")}},
  {label:"交由礼部办理",run:()=>{state.prestige=clamp(state.prestige+2);addLog("科举平稳结束。")}}
 ],eventImages["科举放榜"]),
 ()=>show("科举舞弊","主考官涉嫌泄题，士林议论纷纷。",[
  {label:"重开科举",run:()=>{state.treasury=Math.max(0,state.treasury-250);state.people=clamp(state.people+5);state.prestige=clamp(state.prestige+3);addLog("你下令重开科举，朝野称快。")}},
  {label:"轻罚主考",run:()=>{state.prestige=clamp(state.prestige-3);addLog("你从轻发落，士林不满。")}}
 ],eventImages["科举舞弊"]),
 ()=>show("江南水患","江南连日暴雨，数州受灾。",[
  {label:"拨银 600 赈灾",run:()=>{state.treasury=Math.max(0,state.treasury-600);state.people=clamp(state.people+9);addLog("赈灾及时，江南民心稳定。")}},
  {label:"减税赐粮",run:()=>{state.treasury=Math.max(0,state.treasury-300);state.people=clamp(state.people+5);addLog("灾区税赋减免。")}},
  {label:"暂缓处理",run:()=>{state.people=clamp(state.people-8);state.prestige=clamp(state.prestige-3);addLog("灾情拖延，民怨上升。")}}
 ],eventImages["江南水患"]),
 ()=>show("黄河决堤","黄河堤坝溃决，大量百姓流离失所。",[
  {label:"重金治河",run:()=>{state.treasury=Math.max(0,state.treasury-800);state.people=clamp(state.people+8);state.prestige=clamp(state.prestige+4);addLog("朝廷大规模治河。")}},
  {label:"迁民避灾",run:()=>{state.treasury=Math.max(0,state.treasury-350);state.people=clamp(state.people+4);addLog("灾民得到安置。")}}
 ],eventImages["黄河决堤"]),
 ()=>show("边关狼烟","敌骑扰边，大将军请求增援。",[
  {label:"增兵三千",run:()=>{state.treasury=Math.max(0,state.treasury-450);state.army=clamp(state.army+8);addLog("边军增援，士气上涨。")}},
  {label:"固守不出",run:()=>{state.prestige=clamp(state.prestige-1);addLog("你下令固守。")}}
 ],eventImages["边关狼烟"]),
 ()=>show("军饷拖欠","边军半年未足额发饷，军心不稳。",[
  {label:"补发军饷",run:()=>{state.treasury=Math.max(0,state.treasury-700);state.army=clamp(state.army+9);addLog("军饷及时补发，士气回升。")}},
  {label:"裁撤冗兵",run:()=>{state.army=clamp(state.army-5);state.treasury+=320;addLog("你裁撤冗兵以减军费。")}}
 ],eventImages["军饷拖欠"]),
 ()=>show("山匪作乱","州县上报山匪聚众劫掠，百姓不安。",[
  {label:"派兵剿匪",run:()=>{state.army=clamp(state.army+1);state.people=clamp(state.people+4);state.treasury=Math.max(0,state.treasury-220);addLog("官军剿匪成功，道路渐安。")}},
  {label:"招安为用",run:()=>{state.army=clamp(state.army+3);state.prestige=clamp(state.prestige-1);addLog("你招安部分匪众编入军中。")}}
 ],eventImages["山匪作乱"]),
 ()=>show("漕运受阻","南粮北运受阻，京城粮价上涨。",[
  {label:"疏浚河道",run:()=>{state.treasury=Math.max(0,state.treasury-500);state.people=clamp(state.people+5);addLog("漕运逐渐恢复。")}},
  {label:"征调民夫",run:()=>{state.treasury=Math.max(0,state.treasury-180);state.people=clamp(state.people-4);addLog("工程推进迅速，但百姓不满。")}}
 ],eventImages["漕运受阻"]),
 ()=>show("盐税亏空","御史查出盐政亏空巨大。",[
  {label:"彻查盐政",run:()=>{state.prestige=clamp(state.prestige+6);state.treasury+=500;addLog("盐政贪腐被查办。")}},
  {label:"提高盐税",run:()=>{state.treasury+=850;state.people=clamp(state.people-6);addLog("国库增加，但民间抱怨。")}}
 ],eventImages["盐税亏空"]),
 ()=>show("外邦来朝","西域与海外使者携奇珍异宝入京。",[
  {label:"厚赏使臣",run:()=>{state.treasury=Math.max(0,state.treasury-250);state.prestige=clamp(state.prestige+7);addLog("外邦称颂大晟威仪。")}},
  {label:"互通商贸",run:()=>{state.treasury+=420;state.prestige=clamp(state.prestige+3);addLog("你开放互市，商路更繁荣。")}}
 ],eventImages["外邦来朝"]),
 ()=>show("西域商队","大型商队请求入境贸易。",[
  {label:"开放贸易",run:()=>{state.treasury+=650;state.people=clamp(state.people+3);addLog("商贸繁荣。")}},
  {label:"提高关税",run:()=>{state.treasury+=900;state.people=clamp(state.people-2);addLog("国库充盈。")}}
 ],eventImages["西域商队"]),
 ()=>show("海贸繁荣","沿海港口商船云集，海贸收入大增。",[
  {label:"鼓励海运",run:()=>{state.treasury+=700;state.prestige=clamp(state.prestige+2);addLog("你鼓励海运，海贸兴盛。")}},
  {label:"增设市舶税",run:()=>{state.treasury+=980;state.people=clamp(state.people-1);addLog("税收增加，商人略有不满。")}}
 ],eventImages["海贸繁荣"]),
 ()=>show("丝路贡礼","远方商旅和诸国使臣进献珍宝与骆驼商队。",[
  {label:"接纳贡礼",run:()=>{state.prestige=clamp(state.prestige+5);state.treasury+=320;addLog("贡礼入库，朝廷气象更盛。")}},
  {label:"互通商货",run:()=>{state.treasury+=560;state.people=clamp(state.people+2);addLog("丝路市场一时繁华。")}}
 ],eventImages["丝路贡礼"]),
 ()=>show("地方民变","数县百姓聚众，地方官请求朝廷处置。",[
  {label:"招抚减税",run:()=>{state.treasury=Math.max(0,state.treasury-300);state.people=clamp(state.people+7);addLog("民变逐渐平息。")}},
  {label:"派兵镇压",run:()=>{state.army=clamp(state.army-3);state.prestige=clamp(state.prestige+2);state.people=clamp(state.people-8);addLog("叛乱迅速被压下。")}}
 ],eventImages["地方民变"]),
 ()=>show("蝗灾来袭","北方蝗灾严重，粮价暴涨。",[
  {label:"开仓赈粮",run:()=>{state.treasury=Math.max(0,state.treasury-450);state.people=clamp(state.people+8);addLog("朝廷开仓赈粮。")}},
  {label:"减免赋税",run:()=>{state.treasury=Math.max(0,state.treasury-250);state.people=clamp(state.people+5);addLog("灾区税赋减免。")}}
 ],eventImages["蝗灾来袭"]),
 ()=>show("江南丰年","今年江南仓廪丰盈，稻谷满仓。",[
  {label:"开仓平粜",run:()=>{state.people=clamp(state.people+6);state.treasury+=220;addLog("你平抑粮价，百姓称颂。")}},
  {label:"尽收入库",run:()=>{state.treasury+=620;addLog("丰年粮税大量入库。")}}
 ],eventImages["江南丰年"]),
 ()=>show("春耕祭田","礼官建议皇帝亲耕，以示重农。",[
  {label:"亲耕劝农",run:()=>{state.people=clamp(state.people+4);state.prestige=clamp(state.prestige+4);addLog("你亲耕祭田，天下劝农。")}},
  {label:"交地方办理",run:()=>{state.prestige=clamp(state.prestige+1);addLog("地方官依礼执行。")}}
 ],eventImages["春耕祭田"]),
 ()=>show("粮仓充盈","各地粮仓充实，仓官请示用途。",[
  {label:"赈济边军",run:()=>{state.army=clamp(state.army+4);state.treasury=Math.max(0,state.treasury-120);addLog("边军粮道无忧。")}},
  {label:"储备备灾",run:()=>{state.people=clamp(state.people+2);state.prestige=clamp(state.prestige+2);addLog("国朝应灾能力加强。")}}
 ],eventImages["粮仓充盈"]),
 ()=>show("大疫流行","京畿出现疫病，太医院告急。",[
  {label:"设立临时医馆",run:()=>{state.treasury=Math.max(0,state.treasury-500);state.people=clamp(state.people+7);state.health=clamp(state.health+2);addLog("疫情受到控制。")}},
  {label:"封城隔离",run:()=>{state.people=clamp(state.people-3);state.prestige=clamp(state.prestige+3);addLog("京城实施严格封禁。")}}
 ],eventImages["大疫流行"]),
 ()=>show("名医进京","地方举荐名医，请求入京行医。",[
  {label:"召入太医院",run:()=>{state.health=clamp(state.health+6);state.prestige=clamp(state.prestige+2);addLog("名医入太医院，宫廷与百姓皆受益。")}},
  {label:"巡医民间",run:()=>{state.people=clamp(state.people+6);state.health=clamp(state.health+2);addLog("名医巡诊，民心大增。")}}
 ],eventImages["名医进京"]),
 ()=>show("祥瑞白鹿","郊外出现通体雪白、光华流转的白鹿，群臣称祥瑞。",[
  {label:"大赦天下",run:()=>{state.people=clamp(state.people+7);state.prestige=clamp(state.prestige+4);addLog("你借祥瑞大赦天下。")}},
  {label:"斥为迷信",run:()=>{state.talent=clamp(state.talent+2);state.prestige=clamp(state.prestige+2);addLog("你强调务实治国。")}}
 ],eventImages["祥瑞白鹿"]),
 ()=>show("天象异变","钦天监奏称天象异常，民间议论纷纷。",[
  {label:"安抚百姓",run:()=>{state.people=clamp(state.people+5);addLog("你发布诏书安定人心。")}},
  {label:"借机整顿朝纲",run:()=>{state.prestige=clamp(state.prestige+5);addLog("你借机整顿百官。")}}
 ],eventImages["天象异变"]),
 ()=>show("夜观星象","钦天监深夜进奏，称新星高悬，或有变数。",[
  {label:"问策钦天监",run:()=>{state.talent=clamp(state.talent+3);state.prestige=clamp(state.prestige+2);addLog("你听取天文官分析，朝局更稳。")}},
  {label:"昭告天下",run:()=>{state.people=clamp(state.people+3);state.prestige=clamp(state.prestige+2);addLog("你以祥兆安抚民心。")}}
 ],eventImages["夜观星象"]),
 ()=>show("刺客夜袭","夜半宫禁惊变，刺客潜入寝宫。",[
  {label:"亲审刺客",run:()=>{state.health=clamp(state.health-4);state.prestige=clamp(state.prestige+7);addLog("你查出幕后线索。")}},
  {label:"交廷尉彻查",run:()=>{state.prestige=clamp(state.prestige+3);addLog("宫禁加强。")}}
 ],eventImages["刺客夜袭"]),
 ()=>show("宫中失火","内廷突发大火，宫人惊乱。",[
  {label:"重建宫殿",run:()=>{state.treasury=Math.max(0,state.treasury-600);state.prestige=clamp(state.prestige+3);addLog("宫殿重建。")}},
  {label:"严查责任",run:()=>{state.prestige=clamp(state.prestige+4);addLog("失职官员被问责。")}}
 ],eventImages["宫中失火"]),
 ()=>show("宗室争权","宗室诸王争夺封地与权力。",[
  {label:"削藩",run:()=>{state.prestige=clamp(state.prestige+7);state.army=clamp(state.army-3);addLog("宗室势力受到压制。")}},
  {label:"赐爵安抚",run:()=>{state.treasury=Math.max(0,state.treasury-400);state.prestige=clamp(state.prestige+2);addLog("宗室暂时安定。")}}
 ],eventImages["宗室争权"]),
 ()=>show("朋党之争","朝中两派互相攻讦，争权日甚。",[
  {label:"平衡两派",run:()=>{state.prestige=clamp(state.prestige+5);addLog("你暂时压住党争。")}},
  {label:"扶持清流",run:()=>{state.people=clamp(state.people+4);state.prestige=clamp(state.prestige+2);addLog("清流得势。")}}
 ],eventImages["朋党之争"]),
 ()=>show("御史弹劾","御史上奏弹劾权臣贪腐。",[
  {label:"彻查到底",run:()=>{state.prestige=clamp(state.prestige+6);state.treasury+=300;addLog("贪腐案被查实。")}},
  {label:"压下奏章",run:()=>{state.prestige=clamp(state.prestige-4);addLog("朝野议论纷纷。")}}
 ],eventImages["御史弹劾"]),
 ()=>show("龙舟盛会","节庆将至，地方请示是否举办龙舟盛会。",[
  {label:"借节庆安民",run:()=>{state.people=clamp(state.people+5);state.treasury=Math.max(0,state.treasury-180);addLog("节庆热闹，民心愉悦。")}},
  {label:"整顿治安",run:()=>{state.prestige=clamp(state.prestige+2);addLog("你要求从简举办并严控治安。")}}
 ],eventImages["龙舟盛会"]),
 ()=>show("工匠献技","能工巧匠献上新式机关器具与工法。",[
  {label:"奖赏工匠",run:()=>{state.talent=clamp(state.talent+4);state.treasury=Math.max(0,state.treasury-220);addLog("百工受奖，技术传播更广。")}},
  {label:"设官作坊",run:()=>{state.treasury+=120;state.prestige=clamp(state.prestige+2);addLog("你设立官作坊，器械制造更有序。")}}
 ],eventImages["工匠献技"]),
 ()=>show("太学论道","太学生于京师论政讲学，气氛高涨。",[
  {label:"开馆讲学",run:()=>{state.talent=clamp(state.talent+5);state.prestige=clamp(state.prestige+2);addLog("太学声望大振。")}},
  {label:"择优入仕",run:()=>{state.talent=clamp(state.talent+3);state.people=clamp(state.people+2);addLog("一批青年才俊被录用。")}}
 ],eventImages["太学论道"]),
 ()=>show("河道新桥","地方呈报新桥工程，可畅通商路。",[
  {label:"拨款修桥",run:()=>{state.treasury=Math.max(0,state.treasury-380);state.people=clamp(state.people+4);state.prestige=clamp(state.prestige+2);addLog("新桥建成，商旅称便。")}},
  {label:"暂缓工程",run:()=>{state.treasury+=0;state.people=clamp(state.people-1);addLog("工程暂缓，商路改善延后。")}}
 ],eventImages["河道新桥"]),
 ()=>show("宫宴献舞","宫中设宴，群臣与宗室齐集。",[
  {label:"设宴笼络群臣",run:()=>{state.prestige=clamp(state.prestige+4);state.health=clamp(state.health+2);state.treasury=Math.max(0,state.treasury-260);addLog("宴会气氛融洽，群臣归心。")}},
  {label:"节省开支",run:()=>{state.treasury+=80;state.prestige=clamp(state.prestige-1);addLog("你命从简，略显冷清。")}}
 ],eventImages["宫宴献舞"]),
 ()=>show("名士拒仕","一位名士拒绝朝廷征召。",[
  {label:"三顾其门",run:()=>{state.prestige=clamp(state.prestige+3);encounterMinister("你三顾草庐后");}},
  {label:"任其归隐",run:()=>{state.talent=clamp(state.talent+1);addLog("你尊重其选择。")}}
 ],eventImages["名士拒仕"]),
 ()=>show("太后懿旨","太后希望为你举荐一位名门女子。",[
  {label:"召入宫中相见",run:()=>encounterConsort("太后举荐")},
  {label:"婉拒",run:()=>{state.prestige=clamp(state.prestige+1);addLog("你婉拒了太后。")}}
 ],eventImages["太后懿旨"]),
 ()=>show("大臣举荐","丞相称有一位天下奇才，愿为朝廷效力。",[
  {label:"立即召见",run:()=>encounterMinister("丞相举荐")},
  {label:"暂缓",run:()=>addLog("你决定日后再议。")}
 ],eventImages["大臣举荐"]),
 ()=>show("世家联姻","世家希望以联姻换取政治支持。",[
  {label:"召见其女",run:()=>encounterConsort("世家联姻")},
  {label:"拒绝联姻",run:()=>{state.people=clamp(state.people+2);addLog("你拒绝以婚姻换取政治利益。")}}
 ],eventImages["世家联姻"])
 ];
 handlers[rnd(0,handlers.length-1)]();
}
/* ===== Multi-stage random events / butterfly system ===== */
function ensureStoryState(){
  if(!Array.isArray(state.pendingStoryEvents))state.pendingStoryEvents=[];
  if(!Array.isArray(state.storyHistory))state.storyHistory=[];
  if(!Array.isArray(state.storyEffects))state.storyEffects=[];
  if(!state.storyFlags || typeof state.storyFlags!=="object")state.storyFlags={};
  if(state.storySeq==null)state.storySeq=1;
}
function storyTurn(){return (state.year-1)*12+state.month}
function storyDateLabel(turn=storyTurn()){
  const y=Math.floor((turn-1)/12)+1, m=((turn-1)%12)+1;
  return `景元${y===1?"元":y}年${months[m-1]}`;
}
function addStoryHistory(title,decision,effect="",cause=""){
  ensureStoryState();
  state.storyHistory.unshift({id:state.storySeq++,turn:storyTurn(),title,decision,effect,cause});
  if(state.storyHistory.length>28)state.storyHistory.length=28;
}
function scheduleStoryEvent(arc,stage,monthsLater,origin,meta={}){
  ensureStoryState();
  state.pendingStoryEvents.push({id:state.storySeq++,arc,stage,due:storyTurn()+Math.max(1,monthsLater),origin,meta});
  state.pendingStoryEvents.sort((a,b)=>a.due-b.due);
}
function addStoryEffect(name,monthsLeft,deltas,desc,tone="neutral",source=""){
  ensureStoryState();
  state.storyEffects.push({id:state.storySeq++,name,monthsLeft,deltas,desc,tone,source});
}
function applyStoryMonthlyEffects(){
  ensureStoryState();
  const completed=[];
  for(const e of state.storyEffects){
    const d=e.deltas||{};
    if(d.treasury)state.treasury=Math.max(0,state.treasury+d.treasury);
    if(d.grain)cityDev.grain=Math.max(0,cityDev.grain+d.grain);
    if(d.infantry)war.infantry=Math.max(0,war.infantry+d.infantry);
    for(const k of ["people","army","prestige","talent","health"])if(d[k])state[k]=clamp(state[k]+d[k]);
    if(d.tech)tech.points=Math.max(0,tech.points+d.tech);
    e.monthsLeft--;
    if(e.monthsLeft<=0)completed.push(e.id);
  }
  if(completed.length)state.storyEffects=state.storyEffects.filter(e=>!completed.includes(e.id));
}
function storyImage(key){return eventImages[key]||eventArt.trade||eventArt.exam}
function renderStoryChronicle(){
  ensureStoryState();
  const badge=$("#storyPendingBadge"), effects=$("#storyEffectList"), hist=$("#storyHistoryList");
  if(badge){
    const next=state.pendingStoryEvents[0];
    badge.textContent=next?`${state.pendingStoryEvents.length} 条后续未决 · 最近 ${storyDateLabel(next.due)}`:"暂无未决后续";
  }
  if(effects){
    effects.innerHTML=state.storyEffects.length?state.storyEffects.map(e=>`<div class="storyEffectCard ${e.tone||"neutral"}"><b>${e.name} · 剩余 ${e.monthsLeft} 月</b><small>${e.desc}<br>${e.source?`源于：${e.source}`:""}</small></div>`).join(""):'<div class="npcThought">当前没有持续性的蝴蝶效应。</div>';
  }
  if(hist){
    hist.innerHTML=state.storyHistory.length?state.storyHistory.slice(0,10).map(h=>`<div class="storyHistoryItem"><div class="when">${storyDateLabel(h.turn)}</div><div><b>${h.title}</b><small>${h.decision}${h.effect?`<br><span class="butterflyTitle">后果：</span>${h.effect}`:""}</small>${h.cause?`<span class="causeTag">源于：${h.cause}</span>`:""}</div></div>`).join(""):'<div class="npcThought">你的第一个重大选择，会被记录在这里。</div>';
  }
}
function startFloodArc(){
  show("江南水患 · 第一幕","江南连日暴雨，三州决口。地方官请求朝廷立刻决定赈灾方式。这个决定不会马上结束，它会影响未来数月的江南局势。",[
    {label:"重金赈灾（-600金）",run:()=>{state.treasury=Math.max(0,state.treasury-600);state.people=clamp(state.people+7);state.storyFlags.floodPolicy="heavy";addStoryHistory("江南水患","重金赈灾","灾民得到及时救助，但巨额赈银流向地方，后续可能出现侵吞问题。");scheduleStoryEvent("flood","audit",2,"重金赈灾");}},
    {label:"减税赐粮（-260金 / -180粮）",run:()=>{state.treasury=Math.max(0,state.treasury-260);cityDev.grain=Math.max(0,cityDev.grain-180);state.people=clamp(state.people+5);state.storyFlags.floodPolicy="balanced";addStoryHistory("江南水患","减税赐粮","救灾较稳，但恢复速度较慢。");scheduleStoryEvent("flood","recovery",2,"减税赐粮");}},
    {label:"地方自筹",run:()=>{state.people=clamp(state.people-6);state.prestige=clamp(state.prestige-2);state.storyFlags.floodPolicy="delay";addStoryHistory("江南水患","让地方自筹","朝廷节省开支，但灾民对官府失望。");scheduleStoryEvent("flood","unrest",1,"地方自筹");}}
  ],storyImage("江南水患"));
}
function floodFollowup(ev){
  if(ev.stage==="audit"){
    show("蝴蝶效应 · 赈银失踪",`两个月前你拨下的大笔赈银本应救民，如今御史发现其中一部分被地方豪强与官员截留。\n\n【因果】源于：${ev.origin}`, [
      {label:"彻查到底",run:()=>{state.treasury+=260;state.prestige=clamp(state.prestige+4);addStoryHistory("赈银失踪","彻查贪腐","数名官员落马，江南士绅开始不安。",ev.origin);scheduleStoryEvent("flood","gentry",2,"彻查赈银");}},
      {label:"只追回赃银",run:()=>{state.treasury+=180;state.people=clamp(state.people+1);addStoryHistory("赈银失踪","追回赃银但不扩大案情","地方官场暂时稳定，但腐败根源未除。",ev.origin);addStoryEffect("江南官场积弊",4,{treasury:-60},"地方灰色损耗持续侵蚀税收。","bad","赈银案从轻处理");}}
    ],storyImage("御史弹劾"));
  }else if(ev.stage==="recovery"){
    show("蝴蝶效应 · 灾后复耕",`江南灾民逐渐回乡。由于你当初选择减税赐粮，许多农户保住了种粮和耕牛。\n\n【因果】源于：${ev.origin}`, [
      {label:"追加水利工程（-350金）",run:()=>{state.treasury=Math.max(0,state.treasury-350);addStoryEffect("江南水利新政",6,{treasury:90,grain:70,people:1},"复耕与水利带来持续增长。","good",ev.origin);addStoryHistory("灾后复耕","追加水利","未来六个月江南税粮和民心持续增长。",ev.origin);}},
      {label:"让百姓自行恢复",run:()=>{state.people=clamp(state.people+2);addStoryEffect("缓慢复苏",3,{treasury:45,grain:30},"江南逐步恢复，但速度有限。","neutral",ev.origin);addStoryHistory("灾后复耕","自行恢复","恢复较慢但没有额外财政压力。",ev.origin);}}
    ],storyImage("春耕祭田"));
  }else if(ev.stage==="unrest"){
    show("蝴蝶效应 · 灾民聚众",`灾区迟迟得不到中央救助，部分灾民与流民开始围堵县衙。\n\n【因果】源于：${ev.origin}`, [
      {label:"现在补赈（-500金）",run:()=>{state.treasury=Math.max(0,state.treasury-500);state.people=clamp(state.people+5);addStoryHistory("灾民聚众","紧急补赈","局势暂时平息，但成本远高于最初救灾。",ev.origin);}},
      {label:"派兵驱散",run:()=>{state.people=clamp(state.people-8);state.army=clamp(state.army-2);addStoryEffect("江南怨气",5,{treasury:-50,people:-1},"民怨持续，税收和民心每月受到影响。","bad",ev.origin);addStoryHistory("灾民聚众","派兵驱散","短期恢复秩序，长期留下怨气。",ev.origin);scheduleStoryEvent("flood","rebellion",3,"武力驱散灾民");}}
    ],storyImage("地方民变"));
  }else if(ev.stage==="gentry"){
    show("蝴蝶效应 · 江南士绅请愿","你彻查赈银案后，地方豪强担心朝廷继续追查土地与盐税问题，联合上书请求‘止案安民’。",[
      {label:"继续清查豪强",run:()=>{state.prestige=clamp(state.prestige+4);addStoryEffect("江南新政",6,{treasury:120,people:1},"豪强势力受抑，长期税收与民心上升。","good","彻查赈银");addStoryHistory("士绅请愿","继续清查","江南权力结构被重塑，朝廷控制力增强。","彻查赈银");}},
      {label:"见好就收",run:()=>{state.treasury+=180;state.prestige=clamp(state.prestige+1);addStoryHistory("士绅请愿","停止扩大清查","官绅关系缓和，改革止步。","彻查赈银");}}
    ],storyImage("朋党之争"));
  }else if(ev.stage==="rebellion"){
    show("蝴蝶效应 · 江南民变","数月前被武力驱散的灾民重新集结，并得到部分地方势力支持。原本的水灾已经演变成政治危机。",[
      {label:"招抚并追责地方官",run:()=>{state.treasury=Math.max(0,state.treasury-300);state.people=clamp(state.people+6);state.prestige=clamp(state.prestige+2);addStoryHistory("江南民变","招抚追责","危机被化解，但朝廷付出了额外代价。","武力驱散灾民");}},
      {label:"彻底镇压",run:()=>{state.army=clamp(state.army-4);state.people=clamp(state.people-10);state.prestige=clamp(state.prestige+3);addStoryEffect("江南高压统治",6,{treasury:-70,people:-1},"地方服从但长期民怨严重。","bad","江南民变");addStoryHistory("江南民变","彻底镇压","秩序恢复，长期民怨进一步固化。","武力驱散灾民");}}
    ],storyImage("地方民变"));
  }
}
function startExamArc(){
  show("科举舞弊 · 第一幕","主考官被举报提前泄题。表面只是一次科场丑闻，但处理方式可能改变士林、世家与寒门之间的力量平衡。",[
    {label:"重开科举（-260金）",run:()=>{state.treasury=Math.max(0,state.treasury-260);state.people=clamp(state.people+4);state.prestige=clamp(state.prestige+2);addStoryHistory("科举舞弊","重开科举","寒门士子欢欣，但世家开始担忧朝廷借机削弱旧关系。 ");scheduleStoryEvent("exam","scholars",2,"重开科举");}},
    {label:"严惩主考、不重考",run:()=>{state.prestige=clamp(state.prestige+3);addStoryHistory("科举舞弊","严惩主考但维持榜单","短期平稳，但落榜士子仍怀疑公正。 ");scheduleStoryEvent("exam","petition",2,"维持原榜");}},
    {label:"压下案件",run:()=>{state.prestige=clamp(state.prestige-4);addStoryHistory("科举舞弊","压下案件","世家满意，士林信任下降。 ");addStoryEffect("士林失望",4,{talent:-1,prestige:-1},"人才流入和朝廷声望受到持续影响。","bad","压下科举舞弊");scheduleStoryEvent("exam","pamphlet",3,"压下案件");}}
  ],storyImage("科举舞弊"));
}
function examFollowup(ev){
  if(ev.stage==="scholars"){
    show("蝴蝶效应 · 寒门入仕","重开科举后，一批寒门士子进入朝廷。他们要求进一步改革荐举和官员考课制度。",[
      {label:"推动官吏考课",run:()=>{tech.points+=2;state.talent=clamp(state.talent+4);addStoryEffect("新官僚体系",6,{treasury:60,prestige:1},"考课制度提升行政效率。","good",ev.origin);addStoryHistory("寒门入仕","推动官吏考课","未来数月行政效率提升。",ev.origin);}},
      {label:"维持旧制",run:()=>{state.prestige=clamp(state.prestige+1);addStoryHistory("寒门入仕","维持旧制","避免触动既得利益，但改革窗口关闭。",ev.origin);}}
    ],storyImage("太学论道"));
  }else if(ev.stage==="petition"){
    show("蝴蝶效应 · 士子联名","一批落榜士子联名请求复核试卷，声称即使主考被罚，原榜仍可能不公。",[
      {label:"公开复核",run:()=>{state.treasury=Math.max(0,state.treasury-120);state.people=clamp(state.people+3);state.talent=clamp(state.talent+2);addStoryHistory("士子联名","公开复核","朝廷公信力恢复。",ev.origin);}},
      {label:"驳回请求",run:()=>{state.prestige=clamp(state.prestige-2);addStoryEffect("士林猜疑",3,{prestige:-1},"士林议论持续。","bad",ev.origin);addStoryHistory("士子联名","驳回请求","争议暂时压下，但猜疑继续。",ev.origin);}}
    ],storyImage("御史弹劾"));
  }else if(ev.stage==="pamphlet"){
    show("蝴蝶效应 · 匿名檄文","京城忽然流传匿名文章，讥讽朝廷包庇科场舞弊。文章迅速在太学与书院传播。",[
      {label:"重新查案",run:()=>{state.prestige=clamp(state.prestige+2);state.treasury+=120;addStoryHistory("匿名檄文","重新查案","你挽回了一部分士林信任。",ev.origin);}},
      {label:"禁绝文章",run:()=>{state.prestige=clamp(state.prestige-2);state.people=clamp(state.people-2);addStoryEffect("士林噤声",4,{talent:-1},"表面安静，但人才流入变慢。","bad",ev.origin);addStoryHistory("匿名檄文","禁绝文章","议论减少，人才生态受损。",ev.origin);}}
    ],storyImage("太学论道"));
  }
}
function startBorderArc(){
  show("边关狼烟 · 第一幕","北境斥候急报：敌骑越境劫掠。边将请求增援，但也有人认为这是试探，不宜轻动主力。",[
    {label:"增兵边关（-450金）",run:()=>{state.treasury=Math.max(0,state.treasury-450);state.army=clamp(state.army+6);addStoryHistory("边关狼烟","增兵边关","边境暂稳，但大军集结可能刺激对方。 ");scheduleStoryEvent("border","standoff",2,"增兵边关");}},
    {label:"派使交涉（-120金）",run:()=>{state.treasury=Math.max(0,state.treasury-120);state.prestige=clamp(state.prestige+1);addStoryHistory("边关狼烟","先外交交涉","避免立刻升级冲突，但结果取决于对方反应。 ");scheduleStoryEvent("border","envoy",1,"外交交涉");}},
    {label:"固守不出",run:()=>{state.prestige=clamp(state.prestige-1);addStoryHistory("边关狼烟","固守不出","保存实力，但边民可能认为朝廷软弱。 ");scheduleStoryEvent("border","refugees",2,"固守不出");}}
  ],storyImage("边关狼烟"));
}
function borderFollowup(ev){
  if(ev.stage==="standoff"){
    show("蝴蝶效应 · 两军对峙","我军增兵后，对方也向边境调集骑兵。原本的小规模劫掠升级成持续对峙。",[
      {label:"展示武力后议和",run:()=>{state.prestige=clamp(state.prestige+4);addStoryEffect("边境威慑",4,{prestige:1},"边境暂时安定，朝廷威望持续受益。","good",ev.origin);addStoryHistory("两军对峙","武力威慑后议和","边境恢复稳定，威望上升。",ev.origin);}},
      {label:"趁势主动进军",run:()=>{state.army=clamp(state.army+2);state.treasury=Math.max(0,state.treasury-220);addStoryHistory("两军对峙","主动进军","战争风险被主动提高，边境进入战备状态。",ev.origin);addStoryEffect("边境战备",3,{treasury:-90,army:1},"持续军费换取军力增长。","neutral",ev.origin);}}
    ],storyImage("烽火雪山下的边关出征"));
  }else if(ev.stage==="envoy"){
    const success=(state.prestige+state.talent+rnd(0,40))>100;
    if(success){
      show("蝴蝶效应 · 使团归朝","使臣成功迫使对方交还俘虏，并同意重开边市。",[
        {label:"重开边市",run:()=>{addStoryEffect("北境互市",5,{treasury:100,people:1},"贸易带来持续收入与民心。","good",ev.origin);addStoryHistory("使团归朝","重开边市","边境由冲突转为贸易。",ev.origin);}},
        {label:"只签停战",run:()=>{state.prestige=clamp(state.prestige+2);addStoryHistory("使团归朝","只签停战","边境暂时无战事。",ev.origin);}}
      ],storyImage("外邦来朝"));
    }else{
      show("蝴蝶效应 · 使团受辱","对方拒绝赔礼，并扣留了部分使团成员。外交试探反而损伤了朝廷颜面。",[
        {label:"强硬增兵",run:()=>{state.treasury=Math.max(0,state.treasury-380);state.army=clamp(state.army+5);state.prestige=clamp(state.prestige+2);addStoryHistory("使团受辱","强硬增兵","边境重新进入军事对抗。",ev.origin);}},
        {label:"忍让换人",run:()=>{state.prestige=clamp(state.prestige-4);state.people=clamp(state.people-1);addStoryHistory("使团受辱","忍让换人","使团回归，但朝廷威望下降。",ev.origin);}}
      ],storyImage("边关狼烟"));
    }
  }else if(ev.stage==="refugees"){
    show("蝴蝶效应 · 边民南逃","持续的边境袭扰让大量边民向内地迁徙。你当初选择固守，虽然避免大战，却把压力转移到了地方。",[
      {label:"安置边民（-300金）",run:()=>{state.treasury=Math.max(0,state.treasury-300);state.people=clamp(state.people+4);addStoryEffect("边民垦殖",5,{grain:45,infantry:35},"安置边民逐步增加粮产与兵源。","good",ev.origin);addStoryHistory("边民南逃","安置垦殖","移民最终转化为粮产和兵源。",ev.origin);}},
      {label:"遣返边境",run:()=>{state.people=clamp(state.people-4);state.army=clamp(state.army+2);addStoryHistory("边民南逃","强制遣返","边防兵源增加，但民怨上升。",ev.origin);}}
    ],storyImage("边关狼烟"));
  }
}
function startTradeArc(){
  show("西域商队 · 第一幕","大型商队请求在京师设长期货栈，并愿意一次性缴纳重税。商人承诺带来繁荣，但御史担心他们形成垄断。",[
    {label:"开放长期货栈",run:()=>{state.treasury+=420;addStoryHistory("西域商队","开放长期货栈","短期税收增加，商帮势力开始扩张。 ");scheduleStoryEvent("trade","guild",2,"开放长期货栈");}},
    {label:"只许短期贸易",run:()=>{state.treasury+=260;state.people=clamp(state.people+2);addStoryHistory("西域商队","限制短期贸易","收益较小，但市场结构稳定。 ");addStoryEffect("稳健边贸",3,{treasury:55},"边贸稳定带来小额持续收入。","good","限制短期贸易");}},
    {label:"提高关税",run:()=>{state.treasury+=700;state.people=clamp(state.people-2);addStoryHistory("西域商队","提高关税","国库大增，但商人可能绕开官方市场。 ");scheduleStoryEvent("trade","smuggling",2,"提高关税");}}
  ],storyImage("西域商队"));
}
function tradeFollowup(ev){
  if(ev.stage==="guild"){
    show("蝴蝶效应 · 商帮坐大","获准长期经营后，外来商帮控制了部分香料与马匹价格，本地商户开始抗议。",[
      {label:"设商法限制垄断",run:()=>{state.treasury=Math.max(0,state.treasury-100);state.people=clamp(state.people+3);addStoryEffect("规范商贸",6,{treasury:85},"市场稳定并持续贡献税收。","good",ev.origin);addStoryHistory("商帮坐大","限制垄断","短期少赚，长期市场更健康。",ev.origin);}},
      {label:"换取更高税收",run:()=>{addStoryEffect("商帮特许",5,{treasury:180,people:-1},"税收大增，但本地民怨逐月累积。","bad",ev.origin);addStoryHistory("商帮坐大","授予特许","财政收益变高，市场公平恶化。",ev.origin);scheduleStoryEvent("trade","monopoly",3,"授予商帮特许");}}
    ],storyImage("海贸繁荣"));
  }else if(ev.stage==="smuggling"){
    show("蝴蝶效应 · 走私猖獗","高关税让官方税收短期暴涨，但越来越多商队开始绕关走私，边吏甚至参与分利。",[
      {label:"降低关税并整顿关卡",run:()=>{state.treasury=Math.max(0,state.treasury-120);state.prestige=clamp(state.prestige+2);addStoryEffect("关税改革",5,{treasury:90},"税率下降但税基扩大。","good",ev.origin);addStoryHistory("走私猖獗","降低关税整顿","长期税收趋于稳定。",ev.origin);}},
      {label:"重罚走私",run:()=>{state.prestige=clamp(state.prestige+3);state.people=clamp(state.people-2);addStoryEffect("严厉关禁",3,{treasury:120,people:-1},"税收维持高位，但商旅活力下降。","bad",ev.origin);addStoryHistory("走私猖獗","重罚走私","秩序恢复但商贸受挫。",ev.origin);}}
    ],storyImage("盐税亏空"));
  }else if(ev.stage==="monopoly"){
    show("蝴蝶效应 · 市价暴涨","被授予特许的商帮联合抬价，京师香料、药材和马匹价格同时上涨。三个月前的财政选择开始反噬民生。",[
      {label:"取消特许",run:()=>{state.treasury=Math.max(0,state.treasury-180);state.people=clamp(state.people+5);addStoryHistory("市价暴涨","取消商帮特许","民心恢复，但财政失去一块高收益来源。",ev.origin);}},
      {label:"维持特许",run:()=>{state.treasury+=300;state.people=clamp(state.people-5);addStoryEffect("市场垄断",4,{treasury:130,people:-1},"高税收与高民怨继续并存。","bad",ev.origin);addStoryHistory("市价暴涨","继续维持特许","选择财政优先，长期民怨扩大。",ev.origin);}}
    ],storyImage("西域商队"));
  }
}
function startPalaceArc(){
  show("宫中失火 · 第一幕","深夜内廷失火，火势很快被控制。奇怪的是，起火处恰好靠近档案库。有人怀疑这不是意外。",[
    {label:"秘密调查",run:()=>{state.treasury=Math.max(0,state.treasury-150);addStoryHistory("宫中失火","秘密调查","没有立刻惊动朝野，但调查可能牵出更深势力。 ");scheduleStoryEvent("palace","clue",2,"秘密调查宫火");}},
    {label:"公开问责",run:()=>{state.prestige=clamp(state.prestige+3);addStoryHistory("宫中失火","公开问责","内廷迅速整顿，但真正幕后者可能暂时隐去。 ");addStoryEffect("宫禁整顿",3,{prestige:1},"宫廷秩序短期改善。","good","公开问责宫火");}},
    {label:"定为意外",run:()=>{state.health=clamp(state.health+1);addStoryHistory("宫中失火","认定意外","朝局平静，但未解的疑点被埋下。 ");scheduleStoryEvent("palace","attempt",3,"忽略宫火疑点");}}
  ],storyImage("宫中失火"));
}
function palaceFollowup(ev){
  if(ev.stage==="clue"){
    show("蝴蝶效应 · 密信残片","调查人员从烧毁的档案中发现一张残缺密信，似乎涉及宫外权臣与内侍往来。",[
      {label:"继续顺藤摸瓜",run:()=>{state.prestige=clamp(state.prestige+2);addStoryHistory("密信残片","继续追查","调查逐渐触及权力核心。",ev.origin);scheduleStoryEvent("palace","network",2,"追查密信");}},
      {label:"到此为止",run:()=>{state.treasury+=100;addStoryHistory("密信残片","停止调查","朝廷避免震荡，但幕后网络仍存在。",ev.origin);addStoryEffect("宫中暗流",5,{prestige:-1},"隐患未除，皇权威信偶有损耗。","bad","停止调查");}}
    ],storyImage("刺客夜袭"));
  }else if(ev.stage==="attempt"){
    show("蝴蝶效应 · 再次行刺","数月后，一名刺客混入宫禁。此前被视为意外的火灾，似乎正是一次试探。",[
      {label:"彻查宫禁",run:()=>{state.health=clamp(state.health-3);state.prestige=clamp(state.prestige+5);addStoryHistory("再次行刺","彻查宫禁","你终于开始处理早先被忽略的隐患。",ev.origin);}},
      {label:"扩大禁军",run:()=>{state.treasury=Math.max(0,state.treasury-320);state.army=clamp(state.army+4);addStoryEffect("宫禁戒严",4,{treasury:-45,prestige:1},"安全提升但维护成本增加。","neutral",ev.origin);addStoryHistory("再次行刺","扩大禁军","安全成本持续增加。",ev.origin);}}
    ],storyImage("刺客夜袭"));
  }else if(ev.stage==="network"){
    show("蝴蝶效应 · 权臣网络","顺着密信线索，廷尉查出一批官员、内侍和商人之间长期输送利益。宫火只是他们销毁证据的一环。",[
      {label:"一网打尽",run:()=>{state.treasury+=520;state.prestige=clamp(state.prestige+6);state.people=clamp(state.people+2);addStoryEffect("肃清朝纲",5,{prestige:1,treasury:50},"官场效率短期提升。","good",ev.origin);addStoryHistory("权臣网络","一网打尽","宫火事件最终演变成一次大规模肃贪。",ev.origin);}},
      {label:"只办首恶",run:()=>{state.treasury+=260;state.prestige=clamp(state.prestige+2);addStoryHistory("权臣网络","只办首恶","维持朝局稳定，但部分网络仍被保留。",ev.origin);}}
    ],storyImage("御史弹劾"));
  }
}
function triggerStoryFollowup(ev){
  if(ev.arc==="flood")return floodFollowup(ev);
  if(ev.arc==="exam")return examFollowup(ev);
  if(ev.arc==="border")return borderFollowup(ev);
  if(ev.arc==="trade")return tradeFollowup(ev);
  if(ev.arc==="palace")return palaceFollowup(ev);
}
function processStoryEvents(){
  ensureStoryState();
  applyStoryMonthlyEffects();
  const due=state.pendingStoryEvents.filter(e=>e.due<=storyTurn());
  if(!due.length)return false;
  const ev=due[0];
  state.pendingStoryEvents=state.pendingStoryEvents.filter(e=>e.id!==ev.id);
  state.randomEventThisMonth=true;
  setTimeout(()=>triggerStoryFollowup(ev),180);
  return true;
}
function randomAncientEvent(){
  ensureStoryState();
  const starters=[startFloodArc,startExamArc,startBorderArc,startTradeArc,startPalaceArc];
  const activeArcs=new Set(state.pendingStoryEvents.map(e=>e.arc));
  const available=starters.filter((fn,i)=>!activeArcs.has(["flood","exam","border","trade","palace"][i]));
  if(available.length && Math.random()<0.62){
    available[rnd(0,available.length-1)]();
  }else{
    randomAncientEventLegacy();
  }
}
function totalTroops(){return war.infantry+war.archer+war.cavalry}
function attackPower(){
  const base=war.infantry*1 + war.archer*1.12 + war.cavalry*1.55;
  const weapon=(tech.unlocked.metallurgy?1.10:1)*(1+war.weapons.sword*.07+war.weapons.siege*.10)*(tech.unlocked.logistics?1.12:1);
  const prestige=1+state.prestige/500;
  const cavBonus=tech.unlocked.cavalryDoctrine ? war.cavalry*.30 : 0; return Math.round((base+cavBonus)*weapon*prestige);
}
function defensePower(){
  const base=war.infantry*1.08 + war.archer*1.42 + war.cavalry*.95;
  const metallurgyDef=tech.unlocked.metallurgy?1.10:1; const wallBonus=1+(cityDev.buildings.wall-1)*.04*(tech.unlocked.fortification?1.25:1); const gear=metallurgyDef*(1+war.weapons.armor*.08+war.weapons.bow*.08)*wallBonus;
  const morale=1+state.people/600;
  return Math.round(base*gear*morale);
}
function weaponCost(type){
  const base={sword:500,bow:520,armor:560,siege:700}[type];
  return Math.round(base*(1+war.weapons[type]*.55)*(1-Math.min(.25,(cityDev.buildings.workshop-1)*.04)));
}
function ownedCount(){return war.cities.filter(c=>c.owner==="us").length}
function buildingCost(type){
  const base={housing:450,farm:420,market:500,wall:650,academy:600,workshop:700}[type];
  return Math.round(base*(1+(cityDev.buildings[type]-1)*.55));
}
function renderCity(){
  $("#cityLevel").textContent=cityDev.level;
  $("#population").textContent=cityDev.population.toLocaleString();
  $("#prosperity").textContent=cityDev.prosperity;
  $("#grain").textContent=cityDev.grain;
  for(const t of ["housing","farm","market","wall","academy","workshop"]){
    $("#"+t+"Lv").textContent=cityDev.buildings[t];
    $("#"+t+"Cost").textContent=buildingCost(t);
    const bar=$("#"+t+"Bar"); if(bar) bar.style.width=Math.min(100,cityDev.buildings[t]*14)+"%";
  }
}
function build(type){playSfx("build");
  const cost=buildingCost(type);
  if(state.treasury<cost){setToast("国库不足，先上朝理政补充库银。");return}
  state.treasury-=cost;
  cityDev.buildings[type]++;
  cityDev.level=Math.floor(Object.values(cityDev.buildings).reduce((a,b)=>a+b,0)/6);
  if(type==="housing") cityDev.population+=2500;
  if(type==="farm"){cityDev.grain+=350;state.people=clamp(state.people+1)}
  if(type==="market"){cityDev.prosperity=clamp(cityDev.prosperity+5,0,100)}
  if(type==="wall") state.prestige=clamp(state.prestige+1);
  if(type==="academy") state.talent=clamp(state.talent+2);
  if(type==="workshop") state.army=clamp(state.army+1);
  addLog(`城建完成：【${{housing:"民居",farm:"农田",market:"市集",wall:"城墙",academy:"书院",workshop:"工坊"}[type]}】升至 Lv.${cityDev.buildings[type]}。`);
  update();
  renderWorldMap();
}
function monthlyDevelopment(){
  const farmLv=cityDev.buildings.farm, marketLv=cityDev.buildings.market, houseLv=cityDev.buildings.housing, acadLv=cityDev.buildings.academy;
  const grainGain=Math.round((180+farmLv*120)*(tech.unlocked.irrigation?1.2:1));
  cityDev.grain+=grainGain;
  const popGrowth=Math.round((280+houseLv*160)*(tech.unlocked.census?1.25:1));
  cityDev.population+=popGrowth;
  const marketIncome=Math.round((120+marketLv*95)*(tech.unlocked.commerce?1.2:1));
  state.treasury+=marketIncome;
  const tp=1+Math.floor(acadLv/2);
  tech.points+=tp;
  if(tech.unlocked.civilService) state.prestige=clamp(state.prestige+1);
  addLog(`城镇发展：粮食 +${grainGain}，人口 +${popGrowth.toLocaleString()}，商业税 +${marketIncome}，科技点 +${tp}。`);
}
function techReqMet(def){return def.req.every(r=>tech.unlocked[r])}
function unlockTech(id){playSfx("tech");
  const def=techDefs.find(x=>x.id===id); if(!def||tech.unlocked[id])return;
  if(!techReqMet(def)){addLog("前置科技尚未完成。");return}
  if(tech.points<def.cost){addLog("科技点不足。");return}
  tech.points-=def.cost; tech.unlocked[id]=true;
  addLog(`科技突破：【${def.name}】已完成研究。`);
  update();
}
function renderTech(){
  $("#techPoints").textContent=tech.points;
  $("#techTree").innerHTML=techDefs.map(d=>{
    const open=tech.unlocked[d.id], req=techReqMet(d);
    return `<div class="techCard ${(!req&&!open)?"locked":""}">
      <h4>${open?"◆":"◇"} ${d.name}</h4>
      <small>${d.desc}</small>
      <span class="techBadge">${open?"已研究":("消耗 "+d.cost+" 科技点")}</span>
      <button data-tech="${d.id}" ${open||!req?"disabled":""}>${open?"研究完成":(!req?"需要前置科技":"开始研究")}</button>
    </div>`;
  }).join("");
  document.querySelectorAll("[data-tech]").forEach(b=>b.addEventListener("click",()=>unlockTech(b.dataset.tech)));
}
function renderPages(){
  renderCity(); renderTech();
}
/* ===== World map / diplomacy / travel / incognito v2 ===== */
let selectedWorldCountry="dasheng";
let selectedLegionId=null;
const worldCountries=[
  {id:"dasheng",name:"大晟",size:"帝国",power:0,relation:100,x:49,y:47,desc:"你的王朝腹心之地，京畿殷实，四方皆视你为天下中心。",income:0,reward:"王朝本土",hero:"江南丰年",neighbors:["longxi","beiyan","zhao","jiangzhou","shu"]},
  {id:"longxi",name:"陇西",size:"小国",power:3900,relation:56,x:34,y:46,desc:"西线要冲，山道众多，盛产良马。适合作为向西推进的第一步。",income:130,reward:"月入 +130 金，骑兵训练小幅强化",hero:"西域商队",neighbors:["dasheng","xiliang","anshuo","shu"]},
  {id:"beiyan",name:"北燕",size:"中型国",power:5000,relation:42,x:52,y:27,desc:"北方骑兵强盛，风俗剽悍，机动作战能力出色。",income:180,reward:"骑兵训练效率提升",hero:"边关狼烟",neighbors:["dasheng","anshuo","mohe","zhao","gaoli"]},
  {id:"zhao",name:"赵",size:"中型国",power:5400,relation:46,x:64,y:43,desc:"居于东方腹地，兵甲整齐，是典型的均衡型国家。",income:210,reward:"月入 +210 金，军力 +2",hero:"外邦来朝",neighbors:["dasheng","beiyan","qi","jiangzhou","wu","gaoli"]},
  {id:"jiangzhou",name:"江州",size:"小国",power:4600,relation:60,x:58,y:60,desc:"江河交汇之地，水运便利，商贸发达。",income:190,reward:"粮食与商业收益提升",hero:"江南丰年",neighbors:["dasheng","zhao","wu","yue","shu"]},
  {id:"shu",name:"蜀",size:"中型国",power:4800,relation:52,x:36,y:73,desc:"天府之地，易守难攻，若纳入版图可作为西南稳固后方。",income:200,reward:"粮食 +200，民心 +2",hero:"江南水患",neighbors:["dasheng","longxi","jiangzhou","yue","dali"]},
  {id:"xiliang",name:"西凉",size:"小国",power:4200,relation:38,x:18,y:33,desc:"关外山国，马匹和边贸资源丰富，但地形险峻。",income:150,reward:"月入 +150 金",hero:"西域商队",neighbors:["longxi","anshuo","shule"]},
  {id:"shule",name:"疏勒",size:"小国",power:3500,relation:70,x:10,y:16,desc:"遥远西域绿洲，商旅往来不断，是前期极佳的贸易对象。",income:120,reward:"贸易收益提高",hero:"丝路贡礼",neighbors:["xiliang"]},
  {id:"anshuo",name:"安朔",size:"大国",power:6600,relation:33,x:35,y:22,desc:"北境重镇联盟，善据险而守，是通往更北方强敌的必经之路。",income:260,reward:"甲胄与守城强化",hero:"边关狼烟",neighbors:["longxi","xiliang","beiyan","mohe"]},
  {id:"mohe",name:"漠河",size:"大国",power:9800,relation:24,x:50,y:9,desc:"极北霸主，铁骑如云，若无强军和高阶军械，不宜轻启战端。",income:420,reward:"威望 +5，骑兵 doctrine 强化",hero:"边关狼烟",neighbors:["anshuo","beiyan"]},
  {id:"gaoli",name:"高丽",size:"中型国",power:7200,relation:35,x:84,y:23,desc:"东北沿海之国，弓兵充足、城防严整，难以速攻。",income:280,reward:"弓兵强化，月入 +280 金",hero:"边关狼烟",neighbors:["beiyan","zhao","qi"]},
  {id:"qi",name:"齐",size:"大国",power:6300,relation:40,x:79,y:45,desc:"东方强国，经济发达，海港众多，若占据可大幅提升财政。",income:300,reward:"月入 +300 金，商业收益提高",hero:"海贸繁荣",neighbors:["zhao","gaoli","wu","dongyue","tianhai"]},
  {id:"wu",name:"吴",size:"大国",power:6900,relation:43,x:72,y:68,desc:"江海相接，军舟精锐，外交与贸易都很活跃。",income:320,reward:"海贸 +320 金，威望 +2",hero:"海贸繁荣",neighbors:["zhao","jiangzhou","qi","yue","dongyue","nanhai"]},
  {id:"yue",name:"越",size:"中型国",power:6100,relation:49,x:58,y:82,desc:"南方山海之地，地形复杂，适合长期经营。",income:240,reward:"人口与粮食收益提升",hero:"祥瑞白鹿",neighbors:["jiangzhou","wu","shu","dali","nanhai"]},
  {id:"dali",name:"大理",size:"小国",power:4300,relation:76,x:26,y:83,desc:"西南山国，风土和顺，与诸国多持友善态度。",income:135,reward:"民心与健康收益",hero:"祥瑞白鹿",neighbors:["shu","yue"]},
  {id:"dongyue",name:"东越",size:"中型国",power:5600,relation:54,x:92,y:60,desc:"群岛之国，擅舟楫与海贸，往来多奇珍。",income:230,reward:"贸易与海贸事件收益提高",hero:"海贸繁荣",neighbors:["qi","wu","tianhai","nanhai"]},
  {id:"tianhai",name:"天海",size:"大国",power:7800,relation:30,x:96,y:41,desc:"东海深处的海上强权，攻打前应先确保沿海要地在握。",income:340,reward:"海权威望 +4，月入 +340 金",hero:"海贸繁荣",neighbors:["qi","dongyue"]},
  {id:"nanhai",name:"南海",size:"大国",power:7400,relation:36,x:85,y:88,desc:"南洋群岛广阔，港口众多，攻之难、守之亦难。",income:330,reward:"海贸收入 +330 金",hero:"海贸繁荣",neighbors:["wu","yue","dongyue"]}
];
const legionTemplates=[
  {key:"guard",name:"羽林禁军",cost:900,grain:140,move:2,attack:1.08,defense:1.18,siege:1.00,desc:"均衡偏守，适合镇守腹地与稳步推进。"},
  {key:"cavalry",name:"龙骧轻骑",cost:1100,grain:180,move:4,attack:0.98,defense:0.86,siege:0.92,desc:"高机动力，一回合最多可穿越 4 格己方领土。"},
  {key:"siege",name:"神机营",cost:1250,grain:220,move:1,attack:1.05,defense:0.92,siege:1.36,desc:"攻城专精，机动较慢，但对坚城最有效。"},
  {key:"shield",name:"北府重军",cost:1000,grain:170,move:2,attack:0.95,defense:1.30,siege:0.98,desc:"守御强，适合守边与吸收战损。"},
  {key:"tiger",name:"虎贲军",cost:1180,grain:190,move:2,attack:1.14,defense:1.02,siege:1.06,desc:"重突击军团，适合中后期正面突破。"}
];
/* ===== Legion commander system ===== */
let activeLegionActionId=null;
const commanderSpecials={
  "霍去病":{name:"封狼居胥",desc:"龙骧轻骑移动 +1，进攻额外 +8%。",move:1,attack:.08},
  "卫青":{name:"稳军持重",desc:"骑兵军团防御 +12%，战损降低。",defense:.12,loss:-.025},
  "岳飞":{name:"精忠岳家军",desc:"军团防御 +16%，士气稳定。",defense:.16,loss:-.02},
  "李靖":{name:"军神",desc:"军团进攻 +10%，攻城 +10%。",attack:.10,siege:.10},
  "韩信":{name:"兵仙",desc:"军团进攻 +13%，高机动战术更强。",attack:.13,move:1},
  "白起":{name:"杀神",desc:"攻坚战进攻 +14%，但战损略高。",attack:.14,loss:.015},
  "王翦":{name:"稳灭六国",desc:"攻城 +16%，战损降低。",siege:.16,loss:-.025},
  "廉颇":{name:"负荆名将",desc:"军团防御 +20%。",defense:.20},
  "李牧":{name:"边骑克制",desc:"进攻 +8%、防御 +12%。",attack:.08,defense:.12},
  "周瑜":{name:"大都督",desc:"谋略加成更高，攻城 +8%。",strategy:.08,siege:.08},
  "陆逊":{name:"善守反击",desc:"防御 +12%，战损降低。",defense:.12,loss:-.02},
  "司马懿":{name:"持久战",desc:"判断力高时显著降低战损。",loss:-.03},
  "徐达":{name:"开国大将",desc:"进攻 +9%，攻城 +12%。",attack:.09,siege:.12},
  "常遇春":{name:"常十万",desc:"进攻 +12%，但防御略低。",attack:.12,defense:-.04},
  "袁崇焕":{name:"宁远坚城",desc:"防御 +18%，守军型军团更强。",defense:.18},
  "诸葛亮":{name:"八阵谋略",desc:"谋略与判断力转换为更高综合加成。",strategy:.10},
  "张良":{name:"谋圣",desc:"战略判断加成显著，战损降低。",strategy:.10,loss:-.02}
};
function ownedCommanderCandidates(){
  return state.ministers.filter(m=>advisorAttrs(m));
}
function commanderForLegion(legion){
  return legion?.commanderName ? state.ministers.find(m=>m.name===legion.commanderName) || ministerPool.find(m=>m.name===legion.commanderName) : null;
}
function commanderBonuses(legion){
  const m=commanderForLegion(legion);
  if(!m)return {attack:1,defense:1,siege:1,move:0,loss:0,score:0,special:null};
  const a=advisorAttrs(m);
  const special=commanderSpecials[m.name]||{};
  const attack=1 + Math.max(-.05,(a.military-55)/360) + Math.max(-.03,(a.strategy-55)/700) + (special.attack||0) + (special.strategy||0);
  const defense=1 + Math.max(-.04,(a.military-55)/430) + Math.max(-.02,(a.judgment-55)/850) + (special.defense||0);
  const siege=1 + Math.max(-.04,(a.strategy-55)/520) + Math.max(-.02,(a.military-55)/900) + (special.siege||0);
  const loyaltyRisk=a.loyalty<60 ? .025 : a.loyalty<75 ? .01 : 0;
  const loss=Math.max(-.06, Math.min(.06, (70-a.judgment)/1200 + loyaltyRisk + (special.loss||0)));
  const score=Math.round(a.military*.45+a.strategy*.25+a.judgment*.20+a.loyalty*.10);
  const move=(special.move||0) + ((m.name==="霍去病"||m.name==="韩信") && legion.template==="cavalry" ? 1 : 0);
  return {attack,defense,siege,move,loss,score,special};
}
function effectiveLegionMove(legion){
  return Math.max(1,legion.move + commanderBonuses(legion).move);
}
function effectiveLegionStats(legion){
  const c=commanderBonuses(legion);
  return {
    move:effectiveLegionMove(legion),
    attack:legion.attack*c.attack,
    defense:legion.defense*c.defense,
    siege:legion.siege*c.siege,
    loss:c.loss,
    commander:c
  };
}
function assignCommanderToLegion(legionId,name){
  const legion=legionById(legionId); if(!legion)return;
  if(!name){legion.commanderName=null;addLog(`【${legion.name}】主将职位暂时空缺。`);renderWorldMap();renderLegionActionModal();return}
  const m=state.ministers.find(x=>x.name===name); if(!m)return;
  war.legions.forEach(l=>{if(l.id!==legion.id && l.commanderName===name)l.commanderName=null});
  legion.commanderName=name;
  addLog(`任命【${name}】为【${legion.name}】主将。`);
  playSfx("recruit");
  renderWorldMap();renderLegionActionModal();update();
}
function renderLegionMarkers(){
  const layer=$("#legionMapLayer"); if(!layer)return;
  const grouped={};
  war.legions.forEach(l=>(grouped[l.loc] ||= []).push(l));
  const htmlParts=[];
  Object.entries(grouped).forEach(([loc,list])=>{
    const n=nationById(loc); if(!n)return;
    list.forEach((l,i)=>{
      const commander=commanderForLegion(l);
      const angle=(i-((list.length-1)/2))*28;
      const x=n.x + (i%2?1:-1)*(2.1+Math.floor(i/2)*1.3);
      const y=n.y - 5.5 - Math.floor(i/3)*4.2;
      htmlParts.push(`<button class="legionMarker ${l.acted?"acted":""} ${selectedLegionId===l.id?"selected":""}" data-legion-marker="${l.id}" style="left:${x}%;top:${y}%">
        <b>军</b><small>${commander?commander.name:l.name.replace(/·\\d+$/,"")}</small>
      </button>`);
    });
  });
  layer.innerHTML=htmlParts.join("");
  document.querySelectorAll("[data-legion-marker]").forEach(b=>b.addEventListener("click",e=>{
    e.stopPropagation();
    selectedLegionId=b.dataset.legionMarker;
    activeLegionActionId=b.dataset.legionMarker;
    renderWorldMap();
    openLegionActionModal(activeLegionActionId);
  }));
}
function openLegionActionModal(id){
  activeLegionActionId=id;
  renderLegionActionModal();
  $("#legionActionModal").classList.add("show");
}
function closeLegionActionModal(){$("#legionActionModal").classList.remove("show")}
function renderLegionActionModal(){
  const legion=legionById(activeLegionActionId); if(!legion)return;
  const t=legionTemplateOf(legion), eff=effectiveLegionStats(legion), commander=commanderForLegion(legion);
  $("#legionActionTitle").textContent=legion.name;
  $("#legionActionSub").textContent=`驻地：${nationById(legion.loc)?.name||legion.loc} · ${legion.acted?"本月已行动":"本月可行动"} · ${t.desc}`;
  $("#legionActionStats").innerHTML=`
    <div><small>移动</small><b>${eff.move} 格</b></div>
    <div><small>进攻</small><b>${eff.attack.toFixed(2)}x</b></div>
    <div><small>防御</small><b>${eff.defense.toFixed(2)}x</b></div>
    <div><small>攻城</small><b>${eff.siege.toFixed(2)}x</b></div>
    <div><small>战损修正</small><b>${eff.loss>0?"+":""}${Math.round(eff.loss*100)}%</b></div>`;
  const detail=$("#commanderDetail");
  if(commander){
    const a=advisorAttrs(commander), sp=eff.commander.special;
    detail.innerHTML=`<div class="commanderRow">
      <img class="commanderPortrait" src="${commander.portrait||""}" alt="${commander.name}">
      <div><b style="color:#f3dbb1;font-size:18px">${commander.name} · ${commander.rarity}</b>
      <small style="display:block;color:#ad987e;margin-top:3px">${commander.dynasty} · ${commander.trait}</small>
      <div class="commanderStats">
        <div><small>军略</small><b>${a.military}</b></div><div><small>谋略</small><b>${a.strategy}</b></div>
        <div><small>判断</small><b>${a.judgment}</b></div><div><small>忠诚</small><b>${a.loyalty}</b></div>
      </div>
      ${sp?`<div class="commanderPowerNote"><b>${sp.name}</b>：${sp.desc}</div>`:""}</div>
    </div>`;
  }else{
    detail.innerHTML='<div class="npcThought">尚未任命主将。没有主将时，军团只能使用基础能力。</div>';
  }
  const candidates=ownedCommanderCandidates();
  $("#commanderSelect").innerHTML=`<option value="">— 不任命主将 —</option>`+candidates.map(m=>`<option value="${m.name}" ${legion.commanderName===m.name?"selected":""}>${m.name} · 军略 ${advisorAttrs(m).military} · 谋略 ${advisorAttrs(m).strategy}</option>`).join("");
  const moves=[...reachableCountries(legion)];
  $("#legionMoveTargets").innerHTML=moves.length?moves.map(id=>{
    const n=nationById(id);return `<button data-legion-move-target="${id}" ${legion.acted?"disabled":""}><b>${n.name}</b><small>移动至该已控制国家 · 本月消耗军团行动</small></button>`;
  }).join(""):'<div class="npcThought">当前没有可移动的已控制国家。</div>';
  const attacks=attackableCountries(legion);
  $("#legionAttackTargets").innerHTML=attacks.length?attacks.map(id=>{
    const n=worldCountryState(id);return `<button class="attackTarget" data-legion-attack-target="${id}" ${legion.acted?"disabled":""}><b>攻打 ${n.name}</b><small>${n.size} · 守军约 ${n.power.toLocaleString()} · ${difficultyLabel(n.power)}</small></button>`;
  }).join(""):'<div class="npcThought">当前驻地没有可直接攻打的敌国。</div>';
  document.querySelectorAll("[data-legion-move-target]").forEach(b=>b.addEventListener("click",()=>{
    selectedLegionId=legion.id;closeLegionActionModal();moveLegionTo(b.dataset.legionMoveTarget);
  }));
  document.querySelectorAll("[data-legion-attack-target]").forEach(b=>b.addEventListener("click",()=>{
    selectedLegionId=legion.id;closeLegionActionModal();openWorldBattleSim(b.dataset.legionAttackTarget,legion.id);
  }));
}
function nationById(id){return worldCountries.find(c=>c.id===id)}
function ensureWorldCountries(){
  if(!state.worldRelations)state.worldRelations={};
  if(!state.worldVisits)state.worldVisits={};
  if(!war.legions)war.legions=[];
  if(state.legionSeq==null)state.legionSeq=1;
  worldCountries.forEach(wc=>{
    if(state.worldRelations[wc.id]==null)state.worldRelations[wc.id]=wc.relation;
    if(wc.id!=="dasheng" && !war.cities.some(c=>c.id===wc.id)){
      war.cities.push({id:wc.id,name:wc.name,owner:"enemy",enemyPower:wc.power,reward:wc.reward,income:wc.income,worldNation:true});
    }
  });
  if(!war.legions.length){
    const tpl=legionTemplates[0];
    war.legions.push({id:"legion_1",name:tpl.name,template:tpl.key,loc:"dasheng",acted:false,move:tpl.move,attack:tpl.attack,defense:tpl.defense,siege:tpl.siege});
    state.legionSeq=2;
  }
  if(!selectedLegionId || !war.legions.some(l=>l.id===selectedLegionId))selectedLegionId=war.legions[0]?.id||null;
}
function nationControlled(id){return id==="dasheng" || war.cities.some(c=>c.id===id && c.owner==="us")}
function worldCountryState(id){const b=nationById(id); if(!b)return null; const city=war.cities.find(c=>c.id===id); return {...b, relation: state.worldRelations[id]??b.relation, conquered: nationControlled(id), enemyPower: city?.enemyPower ?? b.power};}
function relationLabel(v){return v>=80?"亲密":v>=65?"友好":v>=45?"中立":v>=30?"紧张":"敌对"}
function difficultyLabel(p){const ours=attackPower();const r=ours/Math.max(1,p);if(r>=1.55)return"容易";if(r>=1.20)return"较稳";if(r>=.95)return"有风险";if(r>=.72)return"困难";return"极难"}
function worldHeroImage(c){const map={"江南丰年":"江南丰年","边关狼烟":"边关狼烟","西域商队":"西域商队","海贸繁荣":"丝路贡礼","丝路贡礼":"丝路贡礼","祥瑞白鹿":"祥瑞白鹿","江南水患":"江南水患","外邦来朝":"外邦来朝"};return eventImages[map[c.hero]]||eventArt.trade||eventArt.war}
function legionTemplateOf(legion){return legionTemplates.find(t=>t.key===legion.template) || legionTemplates[0]}
function legionById(id){return war.legions.find(l=>l.id===id)}
function neighborsOf(id){return nationById(id)?.neighbors||[]}
function legionCountAt(id){return war.legions.filter(l=>l.loc===id).length}
function reachableCountries(legion){
  const visited=new Set([legion.loc]);
  const q=[[legion.loc,0]];
  const out=new Set();
  while(q.length){
    const [cur,dist]=q.shift();
    if(dist>=effectiveLegionMove(legion))continue;
    for(const nb of neighborsOf(cur)){
      if(visited.has(nb))continue;
      if(!nationControlled(nb))continue;
      visited.add(nb); out.add(nb); q.push([nb,dist+1]);
    }
  }
  return out;
}
function attackableCountries(legion){return neighborsOf(legion.loc).filter(id=>!nationControlled(id));}
function canLegionMoveTo(legion,targetId){return targetId!==legion.loc && !legion.acted && reachableCountries(legion).has(targetId)}
function canLegionAttack(legion,targetId){return !legion.acted && !nationControlled(targetId) && neighborsOf(legion.loc).includes(targetId)}
function renderWorldRoads(){
  const svg=$("#worldRoadSvg"); if(!svg)return;
  const seen=new Set();
  const lines=[];
  worldCountries.forEach(c=>{
    c.neighbors.forEach(nb=>{
      const key=[c.id,nb].sort().join("|"); if(seen.has(key))return; seen.add(key);
      const t=nationById(nb); if(!t)return;
      lines.push(`<line x1="${c.x}%" y1="${c.y}%" x2="${t.x}%" y2="${t.y}%"></line>`);
    });
  });
  svg.innerHTML=lines.join("");
}
function renderWorldMap(){
  ensureWorldCountries(); renderWorldRoads();
  const nodes=$("#worldCountryNodes"); if(!nodes)return;
  const selLegion=legionById(selectedLegionId);
  const reachable=selLegion?reachableCountries(selLegion):new Set();
  const attackable=new Set(selLegion?attackableCountries(selLegion):[]);
  nodes.innerHTML=worldCountries.map(c=>{
    const s=worldCountryState(c.id);
    const cls=[
      c.id===selectedWorldCountry?"selected":"",
      s.conquered?"ours":(s.relation>=65?"ally":s.relation<35?"hostile":""),
      reachable.has(c.id)?"reachable":"",
      attackable.has(c.id)?"attackable":""
    ].filter(Boolean).join(" ");
    const lcount=legionCountAt(c.id);
    return `<button class="countryNode ${cls}" data-country="${c.id}" style="left:${c.x}%;top:${c.y}%">${c.name}<small>${c.size}</small>${lcount?`<span class="legionDot">${lcount}</span>`:""}</button>`;
  }).join("");
  document.querySelectorAll("[data-country]").forEach(b=>b.addEventListener("click",()=>{selectedWorldCountry=b.dataset.country;renderWorldMap();renderWorldCountryDetail()}));
  renderWorldCountryDetail(); renderLegionPanel(); renderLegionMarkers();
}
function renderWorldCountryDetail(){
  const c=worldCountryState(selectedWorldCountry); if(!c)return;
  const selLegion=legionById(selectedLegionId);
  $("#worldCountryName").textContent=c.name+" · "+c.size;
  $("#worldCountryHero").style.backgroundImage=`url("${worldHeroImage(c)}")`;
  $("#worldCountryDesc").textContent=c.desc + (c.conquered&&c.id!=="dasheng"?" 该国已纳入你的版图。":"");
  $("#worldCountryFacts").innerHTML=`
    <div><small>关系</small><b>${relationLabel(c.relation)} ${c.relation}</b></div>
    <div><small>军力</small><b>${c.id==="dasheng"?attackPower().toLocaleString():c.power.toLocaleString()}</b></div>
    <div><small>攻打难度</small><b>${c.id==="dasheng"?"—":difficultyLabel(c.power)}</b></div>
    <div><small>国家规模</small><b>${c.size}</b></div>
    <div><small>每月收益</small><b>${c.income?`+${c.income} 金`:"王朝核心"}</b></div>
    <div><small>军团驻地</small><b>${legionCountAt(c.id)} 支</b></div>`;
  $("#worldRelationBar").style.width=Math.max(0,Math.min(100,c.relation))+"%";
  $("#worldNeighborLine").textContent="相邻国家：" + neighborsOf(c.id).map(id=>nationById(id)?.name||id).join("、");
  const acts=[];
  acts.push(`<button class="travel" data-world-action="travel">旅游</button>`);
  acts.push(`<button class="diplomacy" data-world-action="negotiate">谈判</button>`);
  acts.push(`<button class="marriage" data-world-action="marriage">和亲</button>`);
  if(selLegion){
    if(canLegionMoveTo(selLegion,c.id)) acts.push(`<button class="move" data-world-action="move">军团移动</button>`);
    else acts.push(`<button class="move" disabled>${c.conquered?"不可直达":"无法移动到敌国"}</button>`);
    if(c.id!=="dasheng" && !c.conquered && canLegionAttack(selLegion,c.id)) acts.push(`<button class="attack" data-world-action="attack">攻打</button>`);
    else if(c.id!=="dasheng" && !c.conquered) acts.push(`<button class="attack" disabled>${selLegion.acted?"本月已行动":"需军团相邻"}</button>`);
  }else{
    acts.push(`<button class="move" disabled>先选择军团</button><button class="attack" disabled>先选择军团</button>`);
  }
  if(c.conquered && c.id!=="dasheng") acts.push(`<button class="diplomacy" data-world-action="govern">安抚治理</button>`);
  $("#worldCountryActions").innerHTML=acts.join("");
  document.querySelectorAll("[data-world-action]").forEach(b=>b.addEventListener("click",()=>worldAction(b.dataset.worldAction,c.id)));
}
function setWorldLog(text){const el=$("#worldActionLog"); if(el) el.textContent=text}
function spendAction(cost=0){if(state.actions>=state.maxActions){setWorldLog("本月行动力已经耗尽。请先结束本月。") ; return false} if(state.treasury<cost){setWorldLog("国库不足，无法进行该行动。") ; return false} state.actions++; state.treasury-=cost; return true}
function createLegion(key){
  const tpl=legionTemplates.find(t=>t.key===key); if(!tpl)return;
  if(war.legions.length>=8){setWorldLog("军团数量已达上限（8 支）。");return}
  if(state.treasury<tpl.cost || cityDev.grain<tpl.grain){setWorldLog("国库或粮食不足，无法编成该军团。");return}
  state.treasury-=tpl.cost; cityDev.grain=Math.max(0,cityDev.grain-tpl.grain);
  const serial=state.legionSeq++;
  const id="legion_"+serial;
  war.legions.push({id,name:tpl.name+"·"+serial,template:tpl.key,loc:"dasheng",acted:false,move:tpl.move,attack:tpl.attack,defense:tpl.defense,siege:tpl.siege});
  selectedLegionId=id; addLog(`新建军团【${tpl.name}】。初始驻地：京师。`); update(); renderWorldMap();
}
function renderLegionPanel(){
  const create=$("#legionCreateGrid"), list=$("#legionList"), info=$("#legionSelectedInfo"); if(!create||!list||!info)return;
  create.innerHTML=legionTemplates.map(t=>`<div class="legionFactory"><b>${t.name}</b><small>${t.desc}<br>费用：${t.cost} 金 / ${t.grain} 粮<br>移动 ${t.move} 格 · 攻 ${t.attack.toFixed(2)}x · 守 ${t.defense.toFixed(2)}x · 攻城 ${t.siege.toFixed(2)}x</small><button data-create-legion="${t.key}">编成军团</button></div>`).join("");
  document.querySelectorAll("[data-create-legion]").forEach(b=>b.addEventListener("click",()=>createLegion(b.dataset.createLegion)));
  const sel=legionById(selectedLegionId);
  info.innerHTML = sel ? `当前选中军团：<b>${sel.name}</b> · 驻地 <b>${nationById(sel.loc)?.name||sel.loc}</b> · 主将 <b>${commanderForLegion(sel)?.name||"空缺"}</b> · ${sel.acted?"<span style=\"color:#dd9d8f\">本月已行动</span>":"<span style=\"color:#9fd0aa\">本月可行动</span>"}<br><small>点击地图上的军旗可直接打开军团行动面板。将领属性会实际改变军团进攻、防御、攻城和战损。</small>` : '请先在下方选择一支军团。';
  list.innerHTML=war.legions.map(l=>{ const t=legionTemplateOf(l), e=effectiveLegionStats(l), cmd=commanderForLegion(l); return `<div class="legionCard ${selectedLegionId===l.id?"selected":""} ${l.acted?"acted":""}"><div class="legionHead"><b>${l.name}</b><span>${l.acted?"已行动":"可行动"}</span></div><small style="display:block;color:#b6a384;margin-top:4px">驻地：${nationById(l.loc)?.name||l.loc} · 主将：${cmd?cmd.name:"空缺"}</small><div class="legionBadges"><span>移动 ${e.move}</span><span>进攻 ${e.attack.toFixed(2)}x</span><span>防御 ${e.defense.toFixed(2)}x</span><span>攻城 ${e.siege.toFixed(2)}x</span></div><button data-select-legion="${l.id}">选择并查看行动</button></div>`}).join("");
  document.querySelectorAll("[data-select-legion]").forEach(b=>b.addEventListener("click",()=>{selectedLegionId=b.dataset.selectLegion;activeLegionActionId=b.dataset.selectLegion;renderWorldMap();openLegionActionModal(activeLegionActionId)}));
}
function moveLegionTo(targetId){
  const legion=legionById(selectedLegionId); if(!legion)return;
  if(!canLegionMoveTo(legion,targetId)){setWorldLog("该军团本月无法移动到该地。") ; return}
  if(!spendAction(0))return;
  legion.loc=targetId; legion.acted=true; selectedWorldCountry=targetId;
  addLog(`军团【${legion.name}】已行军至【${nationById(targetId)?.name||targetId}】。`);
  setWorldLog(`【${legion.name}】本月已完成行军。若要继续前推，需要结束本月。`);
  update(); renderWorldMap();
}
function randomTravelEvent(c){
  const pool=[
    {title:"异国市集",text:`你在${c.name}的市集遇见来自多国的商队。`,img:"丝路贡礼",choices:[{label:"购买稀有货物（-120金）",run:()=>{if(state.treasury>=120){state.treasury-=120;state.prestige=clamp(state.prestige+2)}}},{label:"只看不买",run:()=>{state.talent=clamp(state.talent+1)}}]},
    {title:"旅途中遇袭",text:`你在${c.name}郊外的行馆遭遇不明武装试探。`,img:"刺客夜袭",choices:[{label:"护卫迎战",run:()=>{state.health=clamp(state.health-rnd(0,5));state.prestige=clamp(state.prestige+2)}},{label:"暂避锋芒",run:()=>{state.prestige=clamp(state.prestige-1)}}]},
    {title:"结识异国名士",text:`你在${c.name}旅途中与一位当地名士长谈。`,img:"名士拒仕",choices:[{label:"请教政务",run:()=>{state.talent=clamp(state.talent+3)}},{label:"赠礼结交",run:()=>{state.treasury=Math.max(0,state.treasury-100);state.worldRelations[c.id]=clamp(state.worldRelations[c.id]+5)}}]}
  ];
  const e=pool[rnd(0,pool.length-1)];
  show(e.title,e.text,e.choices,eventImages[e.img]||eventArt.trade);
}
function worldAction(type,id){
  const c=worldCountryState(id); if(!c)return;
  const legion=legionById(selectedLegionId);
  if(type==="move"){moveLegionTo(id);return}
  if(type==="attack"){
    if(!legion){setWorldLog("请先选择军团。") ; return}
    if(!canLegionAttack(legion,id)){setWorldLog("必须让军团驻扎在与目标相邻的国家，且军团本月尚未行动。") ; return}
    openWorldBattleSim(id,legion.id); return;
  }
  if(type==="travel"){
    if(!spendAction(140))return; state.worldVisits[id]=(state.worldVisits[id]||0)+1; state.worldRelations[id]=clamp(state.worldRelations[id]+2); setWorldLog(`你前往【${c.name}】游历，关系略有提升。`); randomTravelEvent(c); update(); renderWorldMap(); return;
  }
  if(type==="negotiate"){
    if(!spendAction(100))return;
    const skill=state.talent+state.prestige+rnd(-20,20);
    if(skill>=95){state.worldRelations[id]=clamp(state.worldRelations[id]+rnd(8,14)); show("谈判顺利",`你与${c.name}使臣达成数项互利约定，两国关系明显改善。`,[{label:"签订商约",run:()=>{state.treasury+=220}},{label:"交换国书",run:()=>{state.prestige=clamp(state.prestige+3)}}],eventImages["外邦来朝"]||eventArt.trade);} 
    else {state.worldRelations[id]=clamp(state.worldRelations[id]-rnd(2,7)); show("谈判僵局",`${c.name}使臣态度强硬，双方未能达成一致。`,[{label:"暂时搁置",run:()=>{}},{label:"赠礼缓和（-150金）",run:()=>{if(state.treasury>=150){state.treasury-=150;state.worldRelations[id]=clamp(state.worldRelations[id]+5)}}}],eventImages["朋党之争"]||eventArt.exam);}
    update(); renderWorldMap(); return;
  }
  if(type==="marriage"){
    if(!spendAction(260))return;
    if(c.relation<45){show("和亲被拒",`${c.name}与我国关系尚未稳定，对方婉拒了和亲提议。`,[{label:"接受结果",run:()=>{}},{label:"加赠聘礼（-200金）",run:()=>{if(state.treasury>=200){state.treasury-=200;state.worldRelations[id]=clamp(state.worldRelations[id]+6)}}}],eventImages["世家联姻"]||eventArt.trade);} 
    else {state.worldRelations[id]=clamp(state.worldRelations[id]+rnd(12,20)); state.prestige=clamp(state.prestige+2); show("两国和亲",`你与${c.name}达成联姻，两国关系大幅提升，边境短期趋于稳定。`,[{label:"厚礼相赠",run:()=>{state.treasury=Math.max(0,state.treasury-120);state.worldRelations[id]=clamp(state.worldRelations[id]+3)}},{label:"从简成礼",run:()=>{state.people=clamp(state.people+1)}}],eventImages["世家联姻"]||eventArt.trade);} 
    update(); renderWorldMap(); return;
  }
  if(type==="govern"){
    if(!spendAction(120))return; state.people=clamp(state.people+2); state.prestige=clamp(state.prestige+1); setWorldLog(`你安抚【${c.name}】新附百姓，民心与威望小幅提升。`); update(); return;
  }
}
const visitRegions=[
  {id:"capital",name:"京师",desc:"权贵、书院、坊市密集。容易遇到官员、名士与民间案件。",img:"科举放榜"},
  {id:"jiangnan",name:"江南",desc:"富庶水乡，商贸兴盛。可能遇到丰年、洪水、商旅和才子佳人。",img:"江南丰年"},
  {id:"yanbei",name:"燕北",desc:"边关重地。可能遇到军情、走私、边民和异族商队。",img:"边关狼烟"},
  {id:"xichuan",name:"西川",desc:"山路险峻，豪强与隐士并存。可能发现地方弊政或奇人。",img:"名士拒仕"},
  {id:"hexin",name:"河西",desc:"连接西域的商路。容易触发商队、贡礼和边贸事件。",img:"丝路贡礼"},
  {id:"lingnan",name:"岭南",desc:"山林湿热，物产丰富。可能遇到疫病、医者与奇珍。",img:"名医进京"}
];
function renderIncognito(){const box=$("#visitRegionGrid");if(!box)return;box.innerHTML=visitRegions.map(r=>`<button class="visitRegion" data-visit-region="${r.id}"><b>${r.name}</b><small>${r.desc}</small></button>`).join("");document.querySelectorAll("[data-visit-region]").forEach(b=>b.addEventListener("click",()=>doIncognitoVisit(b.dataset.visitRegion)))}
function doIncognitoVisit(id){if(state.actions>=state.maxActions){addLog("本月行动力已耗尽，无法微服私访。");return}const r=visitRegions.find(x=>x.id===id);if(!r)return;state.actions++;const events=[{title:`${r.name} · 民间诉冤`,text:"你在茶馆听到百姓议论一宗地方官强占田产的案件。",img:"御史弹劾",choices:[{label:"暗中查办",run:()=>{state.people=clamp(state.people+4);state.prestige=clamp(state.prestige+2)}},{label:"暂不惊动",run:()=>{state.talent=clamp(state.talent+1)}}]},{title:`${r.name} · 偶遇名士`,text:"一位谈吐不凡的旅人与你同桌而坐，对国政颇有见解。",img:"名士拒仕",choices:[{label:"与其长谈",run:()=>{state.talent=clamp(state.talent+3)}},{label:"留下信物",run:()=>{state.prestige=clamp(state.prestige+2)}}]},{title:`${r.name} · 市井烟火`,text:"街市灯火通明，百姓安居，你听见商户讨论近来的税赋与粮价。",img:r.img,choices:[{label:"减免杂税",run:()=>{state.treasury=Math.max(0,state.treasury-160);state.people=clamp(state.people+5)}},{label:"记录民情",run:()=>{state.people=clamp(state.people+2)}}]},{title:`${r.name} · 暗巷追踪`,text:"你发现有人似乎一路尾随，护卫提醒可能是刺客或探子。",img:"刺客夜袭",choices:[{label:"设伏擒拿",run:()=>{if(Math.random()<.65){state.prestige=clamp(state.prestige+3)}else state.health=clamp(state.health-5)}},{label:"迅速离开",run:()=>{state.health=clamp(state.health+1)}}]}]; const e=events[rnd(0,events.length-1)]; show(e.title,e.text,e.choices,eventImages[e.img]||eventArt.trade); addLog(`你微服私访【${r.name}】，触发了民间事件。`); update();}
function legionBattleForecast(city,legion){const eff=effectiveLegionStats(legion);const ours=Math.round(attackPower()*eff.attack*eff.siege); const enemy=city.enemyPower; const ratio=ours/enemy; let label,cls; if(ratio>=1.45){label="优势明显";cls="good"} else if(ratio>=1.15){label="略占优势";cls="good"} else if(ratio>=.92){label="胜负难料";cls="mid"} else if(ratio>=.72){label="明显劣势";cls="bad"} else {label="极度危险";cls="bad"} return {ours,enemy,ratio,label,cls};}
function openWorldBattleSim(id,legionId){
  const legion=legionById(legionId), c=war.cities.find(x=>x.id===id); if(!legion||!c||c.owner==="us")return;
  if(state.actions>=state.maxActions){addLog("本月行动力已耗尽，无法发动战争。");return}
  if(totalTroops()<1200){addLog("兵力过少，兵部拒绝出征。至少保有 1200 总兵力。");return}
  const f=legionBattleForecast(c,legion); battleState={cityId:id,phase:0,mod:1,lossMod:0,cost:0,log:[],started:false,finished:false,legionId:legionId,legionOrigin:legion.loc};
  $("#warHero").style.backgroundImage=`linear-gradient(180deg,rgba(7,5,4,.08),rgba(7,5,4,.55)),url("${eventImages["边关狼烟"]||eventArt.war}")`;
  $("#warTargetTitle").textContent="兵临 · "+c.name+`（${legion.name}）`;
  $("#warTargetDesc").textContent=`敌军守备约 ${c.enemyPower.toLocaleString()}。你正使用军团【${legion.name}】出征，主将【${commanderForLegion(legion)?.name||"空缺"}】。将领属性会计入军团实力。`;
  $("#warForecast").innerHTML=`<div class="fcell"><small>出征军团</small><b>${legion.name}</b></div><div class="fcell"><small>军团有效战力</small><b>${f.ours.toLocaleString()}</b></div><div class="fcell"><small>敌军守备</small><b>${f.enemy.toLocaleString()}</b></div><div class="fcell"><small>军团攻城修正</small><b>${legion.siege.toFixed(2)}x</b></div><div class="fcell"><small>战前判断</small><span class="forecastBadge ${f.cls}">${f.label}</span></div>`;
  renderBattlePhase(); buildArrowRain("#arrowRain",22); buildArrowRain("#grandArrowRain",28); startBattlefieldAnimation(); startAnimeBattleAnimation();  $("#warSimModal").classList.add("show"); enterWarAudio(); synthClash(.35); playSfx("war");
}
function renderWar(){
  $("#totalTroops").textContent=totalTroops().toLocaleString();
  $("#warPower").textContent=attackPower().toLocaleString();
  $("#defensePower").textContent=defensePower().toLocaleString();
  $("#ownedCities").textContent=ownedCount()+"/"+war.cities.length;
  $("#infantryNum").textContent=war.infantry.toLocaleString();
  $("#archerNum").textContent=war.archer.toLocaleString();
  $("#cavalryNum").textContent=war.cavalry.toLocaleString();
  for(const t of ["sword","bow","armor","siege"]){
    $("#"+t+"Lv").textContent=war.weapons[t];
    $("#"+t+"Cost").textContent=weaponCost(t);
  }
  $("#cityGrid").innerHTML=war.cities.map(c=>{
    const ours=c.owner==="us";
    return `<div class="cityCard ${ours?"owned":"enemy"}">
      <div class="cityHead"><b>${ours?"◆":"◇"} ${c.name}</b><span class="flag ${ours?"ours":"foe"}">${ours?"我方":"敌方"}</span></div>
      <small>${ours ? "已控制 · "+c.reward : "敌军守备："+c.enemyPower.toLocaleString()+" 战力"}<br>${ours?"月度税收："+c.income+" 金":"攻下后："+c.reward}</small>
      <div class="powerMeter"><i style="width:${ours?100:Math.min(100,c.enemyPower/9000*100)}%"></i></div>
      ${ours?'<button disabled>已纳入版图</button>':`<button data-siege-city="${c.id}">攻打 ${c.name}</button>`}
    </div>`
  }).join("");
  document.querySelectorAll("[data-siege-city]").forEach(b=>b.addEventListener("click",()=>openBattleSim(b.dataset.siegeCity)));
}
function trainUnit(type){state.questFlags.dailyWar=true;playSfx("coin");
  const data={
    infantry:{amount:500,cost:260,label:"步兵"},
    archer:{amount:400,cost:320,label:"弓兵"},
    cavalry:{amount:300,cost:420,label:"骑兵"}
  }[type];
  if(state.treasury<data.cost){addLog("国库不足，无法训练"+data.label+"。");return}
  state.treasury-=data.cost;war[type]+=data.amount;
  state.army=clamp(state.army+2);
  addLog(`兵部扩军：训练 ${data.amount} 名${data.label}。`);
  update();
}
function buyWeapon(type){playSfx("coin");
  const cost=weaponCost(type);
  if(state.treasury<cost){addLog("国库不足，无法升级军械。");return}
  state.treasury-=cost;war.weapons[type]++;
  const names={sword:"精钢刀剑",bow:"强弓劲弩",armor:"玄铁甲胄",siege:"攻城器械"};
  addLog(`军械库完成升级：【${names[type]}】升至 Lv.${war.weapons[type]}。`);
  update();
}
function casualties(rate){
  rate=rate*(tech.unlocked.logistics?.88:1); const lossInf=Math.min(war.infantry,Math.round(war.infantry*rate));
  const lossArc=Math.min(war.archer,Math.round(war.archer*rate*.9));
  const lossCav=Math.min(war.cavalry,Math.round(war.cavalry*rate*.75));
  war.infantry-=lossInf;war.archer-=lossArc;war.cavalry-=lossCav;
  return lossInf+lossArc+lossCav;
}
/* ===== War music / battle SFX engine ===== */
let warAudioMode=false, warMusicTimer=null, warSfxTimer=null, previousBgmTime=0;
function synthDrum(delay=0,gain=.11){
  if(!audioState.sfx)return;
  ensureAudioContext(); if(!audioCtx)return;
  const t=audioCtx.currentTime+delay;
  const osc=audioCtx.createOscillator(),g=audioCtx.createGain();
  osc.type="sine";osc.frequency.setValueAtTime(92,t);osc.frequency.exponentialRampToValueAtTime(48,t+.18);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain*audioState.sfxVol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.28);
  osc.connect(g).connect(audioCtx.destination);osc.start(t);osc.stop(t+.3);
}
function synthArrow(delay=0){
  if(!audioState.sfx)return;
  ensureAudioContext(); if(!audioCtx)return;
  const dur=.24,t=audioCtx.currentTime+delay,length=Math.floor(audioCtx.sampleRate*dur);
  const buf=audioCtx.createBuffer(1,length,audioCtx.sampleRate),arr=buf.getChannelData(0);
  for(let i=0;i<length;i++)arr[i]=(Math.random()*2-1)*(1-i/length);
  const src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),g=audioCtx.createGain();
  filter.type="bandpass";filter.frequency.setValueAtTime(2400,t);filter.frequency.exponentialRampToValueAtTime(900,t+dur);
  filter.Q.value=1.4;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055*audioState.sfxVol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.buffer=buf;src.connect(filter).connect(g).connect(audioCtx.destination);src.start(t);
}
function synthHoof(delay=0){
  if(!audioState.sfx)return;
  ensureAudioContext(); if(!audioCtx)return;
  [0,.11,.22,.33].forEach((d,i)=>{
    const t=audioCtx.currentTime+delay+d;
    const osc=audioCtx.createOscillator(),g=audioCtx.createGain();
    osc.type="triangle";osc.frequency.setValueAtTime(i%2?105:125,t);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055*audioState.sfxVol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.075);
    osc.connect(g).connect(audioCtx.destination);osc.start(t);osc.stop(t+.09);
  });
}
function synthClash(delay=0){
  if(!audioState.sfx)return;
  ensureAudioContext();if(!audioCtx)return;
  const t=audioCtx.currentTime+delay;
  [520,760,1030].forEach((freq,i)=>{
    const osc=audioCtx.createOscillator(),g=audioCtx.createGain();
    osc.type="square";osc.frequency.setValueAtTime(freq,t+i*.015);
    osc.frequency.exponentialRampToValueAtTime(freq*.55,t+.12+i*.015);
    g.gain.setValueAtTime(.0001,t+i*.015);
    g.gain.exponentialRampToValueAtTime((.035-i*.006)*audioState.sfxVol,t+.008+i*.015);
    g.gain.exponentialRampToValueAtTime(.0001,t+.15+i*.015);
    osc.connect(g).connect(audioCtx.destination);osc.start(t+i*.015);osc.stop(t+.18+i*.015);
  });
  noiseHit(.12,.055,delay+.02);
}
function warMusicPulse(){
  if(!warAudioMode||!audioState.music)return;
  synthDrum(0,.08);synthDrum(.42,.06);synthDrum(.88,.075);
}
function randomBattleSfx(){
  if(!warAudioMode||!audioState.sfx)return;
  const r=Math.random();
  if(r<.32){synthArrow();setTimeout(()=>synthArrow(.03),80)}
  else if(r<.62){synthHoof();setTimeout(()=>synthHoof(.08),220)}
  else if(r<.82){synthDrum(0,.14);noiseHit(.18,.07,.04)}
  else{
    synthArrow();synthHoof(.12);synthDrum(.28,.12);noiseHit(.14,.06,.36);
  }
}
function enterWarAudio(){
  if(warAudioMode)return;
  warAudioMode=true;
  ensureAudioContext();stopBgm();
  warMusicPulse();warMusicTimer=setInterval(warMusicPulse,3000);
  warSfxTimer=setInterval(randomBattleSfx,1650);
}
function stopAllBattleAudio(){clearInterval(warMusicTimer);clearInterval(warSfxTimer)}
function exitWarAudio(){warAudioMode=false;stopAllBattleAudio();if(audioState.music)startBgm()}
function buildArrowRain(id,count=18){
  const box=$(id);if(!box||box.children.length)return;
  for(let i=0;i<count;i++){
    const a=document.createElement("span");a.className="arrow";
    a.style.left=(-20-Math.random()*35)+"%";
    a.style.top=(-10+Math.random()*65)+"%";
    a.style.animationDelay=(-Math.random()*1.35)+"s";
    a.style.animationDuration=(.9+Math.random()*.8)+"s";
    a.style.opacity=(.35+Math.random()*.55);
    box.appendChild(a);
  }
}
/* ===== Top-down battlefield renderer ===== */
let battleAnimFrame=null,battleAnimLast=0,battleUnits=[],battleArrows=[],battleParticles=[];
let grandAnimFrame=null,grandUnits=[],grandArrows=[],grandParticles=[];
function seedBattlefield(canvas,grand=false){
  if(!canvas)return;
  const rect=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  canvas.width=Math.max(1,Math.floor(rect.width*dpr));
  canvas.height=Math.max(1,Math.floor(rect.height*dpr));
  const w=canvas.width,h=canvas.height;
  const units=[];
  const rows=grand?8:6,cols=grand?16:12;
  function addArmy(side){
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const type=r<2?"archer":(r>=rows-2 && c%3===0?"cav":"inf");
        const left=side==="us";
        const baseX=left?w*.18:w*.82;
        const spreadX=(c-cols/2)*(w*(grand?.018:.022));
        const spreadY=(r-rows/2)*(h*(grand?.042:.052));
        units.push({
          side,type,
          x:baseX+(left?spreadX:-spreadX)+(Math.random()-.5)*8*dpr,
          y:h*.52+spreadY+(Math.random()-.5)*7*dpr,
          ox:baseX+(left?spreadX:-spreadX),
          oy:h*.52+spreadY,
          hp:1,phase:Math.random()*6.28,
          speed:(type==="cav"?1.55:1)*(grand?1.08:1)
        });
      }
    }
  }
  addArmy("us");addArmy("enemy");
  return {units,arrows:[],particles:[]};
}
function drawTerrain(ctx,w,h,t){
  ctx.clearRect(0,0,w,h);
  const g=ctx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,"rgba(44,52,31,.34)");g.addColorStop(.55,"rgba(91,72,42,.38)");g.addColorStop(1,"rgba(52,39,26,.62)");
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="rgba(207,183,128,.08)";ctx.lineWidth=2;
  for(let i=0;i<9;i++){
    ctx.beginPath();ctx.moveTo(0,h*(.18+i*.08)+Math.sin(t*.0004+i)*8);
    ctx.bezierCurveTo(w*.33,h*(.12+i*.085),w*.66,h*(.22+i*.07),w,h*(.18+i*.08));
    ctx.stroke();
  }
  // central road / trampled ground
  const rg=ctx.createRadialGradient(w*.5,h*.52,10,w*.5,h*.52,w*.28);
  rg.addColorStop(0,"rgba(126,93,51,.34)");rg.addColorStop(1,"rgba(126,93,51,0)");
  ctx.fillStyle=rg;ctx.fillRect(0,0,w,h);
}
function drawUnit(ctx,u,dpr,t){
  const ours=u.side==="us";
  const s=u.type==="cav"?5.8*dpr:4.1*dpr;
  ctx.save();ctx.translate(u.x,u.y);
  if(u.type==="cav"){
    ctx.fillStyle=ours?"#dccb9f":"#a95a4c";
    ctx.beginPath();ctx.ellipse(0,0,s*1.4,s*.72,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#1c1612";ctx.beginPath();ctx.arc((ours?1:-1)*s*.72,-s*.72,s*.42,0,Math.PI*2);ctx.fill();
  }else{
    ctx.fillStyle=ours?(u.type==="archer"?"#809b72":"#d1ae66"):(u.type==="archer"?"#704f49":"#9f4038");
    ctx.beginPath();ctx.arc(0,0,s,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="rgba(20,13,10,.8)";ctx.lineWidth=1.2*dpr;ctx.stroke();
    if(u.type==="inf"){
      ctx.strokeStyle=ours?"#ead8a8":"#d7aaa2";ctx.lineWidth=1.1*dpr;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo((ours?1:-1)*s*2.2,-s*.9);ctx.stroke();
    }
  }
  ctx.restore();
}
function battleCanvasTick(canvas,stateObj,grand=false,time=0){
  if(!canvas||!stateObj)return;
  const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,dpr=Math.min(2,window.devicePixelRatio||1);
  drawTerrain(ctx,w,h,time);
  const center=w*.5;
  for(const u of stateObj.units){
    const dir=u.side==="us"?1:-1;
    const dist=Math.abs(u.x-center);
    const melee=u.type!=="archer";
    if(melee){
      if(dist>w*.045)u.x+=dir*.18*dpr*u.speed;
      else{
        u.x+=Math.sin(time*.012+u.phase)*.18*dpr;
        if(Math.random()<.0035){
          stateObj.particles.push({x:u.x,y:u.y,life:1,kind:"spark"});
          if(!grand&&Math.random()<.35)synthClash();
        }
      }
    }else{
      u.x+=(u.ox-u.x)*.008;
      if(Math.random()<.0038){
        stateObj.arrows.push({x:u.x,y:u.y,vx:dir*(2.8+Math.random()*1.8)*dpr,vy:(Math.random()-.5)*.8*dpr,life:1,side:u.side});
        if(!grand&&Math.random()<.22)synthArrow();
      }
    }
    drawUnit(ctx,u,dpr,time);
  }
  // arrows
  for(let i=stateObj.arrows.length-1;i>=0;i--){
    const a=stateObj.arrows[i];a.x+=a.vx;a.y+=a.vy;a.life-=.009;
    ctx.strokeStyle=a.side==="us"?"rgba(232,214,166,.8)":"rgba(207,139,128,.8)";
    ctx.lineWidth=1*dpr;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x-a.vx*4,a.y-a.vy*4);ctx.stroke();
    if(a.life<=0||a.x<0||a.x>w)stateObj.arrows.splice(i,1);
  }
  // sparks / dust
  for(let i=stateObj.particles.length-1;i>=0;i--){
    const p=stateObj.particles[i];p.life-=.035;
    ctx.fillStyle=`rgba(255,197,98,${Math.max(0,p.life)})`;
    ctx.beginPath();ctx.arc(p.x+(Math.random()-.5)*10*dpr,p.y+(Math.random()-.5)*10*dpr,2*dpr,0,Math.PI*2);ctx.fill();
    if(p.life<=0)stateObj.particles.splice(i,1);
  }
  // battle line & tactical labels
  ctx.fillStyle="rgba(20,13,10,.55)";ctx.fillRect(center-1*dpr,h*.15,2*dpr,h*.72);
  ctx.font=`${10*dpr}px sans-serif`;ctx.textAlign="center";
  ctx.fillStyle="rgba(239,220,180,.82)";ctx.fillText("交 战 线",center,h*.12);
}
function startBattlefieldAnimation(){
  stopBattlefieldAnimation();
  const c=$("#battlefieldCanvas");if(!c)return;
  const obj=seedBattlefield(c,false);battleUnits=obj.units;battleArrows=obj.arrows;battleParticles=obj.particles;
  const stateObj={units:battleUnits,arrows:battleArrows,particles:battleParticles};
  const tick=(t)=>{battleCanvasTick(c,stateObj,false,t);battleAnimFrame=requestAnimationFrame(tick)};
  battleAnimFrame=requestAnimationFrame(tick);
}
function stopBattlefieldAnimation(){
  if(battleAnimFrame)cancelAnimationFrame(battleAnimFrame);
  battleAnimFrame=null;
}
function startGrandBattleAnimation(){
  stopGrandBattleAnimation();
  const c=$("#grandBattleCanvas");if(!c)return;
  const obj=seedBattlefield(c,true);grandUnits=obj.units;grandArrows=obj.arrows;grandParticles=obj.particles;
  const stateObj={units:grandUnits,arrows:grandArrows,particles:grandParticles};
  const tick=(t)=>{battleCanvasTick(c,stateObj,true,t);grandAnimFrame=requestAnimationFrame(tick)};
  grandAnimFrame=requestAnimationFrame(tick);
}
function stopGrandBattleAnimation(){
  if(grandAnimFrame)cancelAnimationFrame(grandAnimFrame);
  grandAnimFrame=null;
}
/* ===== Anime melee battle animation engine ===== */
let animeBattleRAF=null,animeBattleWorld=null;
function resizeAnimeBattleCanvas(){
  const c=$("#animeBattleCanvas"); if(!c)return;
  const r=c.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  c.width=Math.max(1,Math.floor(r.width*dpr));
  c.height=Math.max(1,Math.floor(r.height*dpr));
}
function makeAnimeBattleWorld(){
  const c=$("#animeBattleCanvas"); if(!c)return null;
  resizeAnimeBattleCanvas();
  const w=c.width,h=c.height,dpr=Math.min(2,window.devicePixelRatio||1);
  const units=[],arrows=[],sparks=[],dust=[],slashes=[];
  const makeSide=(side)=>{
    const left=side==="us";
    // Infantry front ranks
    for(let row=0;row<4;row++){
      for(let i=0;i<10;i++){
        units.push({
          side,type:"inf",x:(left?.11:.89)*w+(left?1:-1)*i*10*dpr+(Math.random()-.5)*7*dpr,
          y:h*(.56+row*.055)+(Math.random()-.5)*8*dpr,
          targetX:w*.5+(left?-1:1)*(15+Math.random()*40)*dpr,
          speed:(.35+Math.random()*.24)*dpr,
          bob:Math.random()*6.28,attack:Math.random()*6.28,hp:1
        });
      }
    }
    // Archers behind
    for(let i=0;i<9;i++){
      units.push({
        side,type:"archer",x:(left?.08:.92)*w+(left?1:-1)*i*12*dpr,
        y:h*(.35+(i%3)*.05)+(Math.random()-.5)*8*dpr,
        targetX:left?w*.30:w*.70,speed:.10*dpr,bob:Math.random()*6.28,attack:Math.random()*6.28,hp:1
      });
    }
    // Cavalry wings
    for(let i=0;i<6;i++){
      units.push({
        side,type:"cav",x:(left?.03:.97)*w+(left?1:-1)*i*14*dpr,
        y:h*(.73+(i%2)*.055)+(Math.random()-.5)*7*dpr,
        targetX:w*.5+(left?-1:1)*(10+Math.random()*28)*dpr,
        speed:(.72+Math.random()*.30)*dpr,bob:Math.random()*6.28,attack:Math.random()*6.28,hp:1
      });
    }
  };
  makeSide("us");makeSide("enemy");
  for(let i=0;i<28;i++)dust.push({x:Math.random()*w,y:h*(.70+Math.random()*.22),r:(10+Math.random()*35)*dpr,a:.03+Math.random()*.08});
  return {c,w,h,dpr,units,arrows,sparks,dust,slashes,lastArrow:0,lastClash:0};
}
function drawAnimeSoldier(ctx,u,t,dpr){
  const ours=u.side==="us",dir=ours?1:-1;
  const bob=Math.sin(t*.009+u.bob)*1.5*dpr;
  ctx.save();ctx.translate(u.x,u.y+bob);
  if(u.type==="cav"){
    // horse
    ctx.fillStyle=ours?"#4a2d22":"#2e2621";
    ctx.beginPath();ctx.ellipse(0,0,10*dpr,5*dpr,0,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(dir*8*dpr,-5*dpr,3.5*dpr,0,Math.PI*2);ctx.fill();
    // rider
    ctx.fillStyle=ours?"#9b2d2a":"#334d6e";
    ctx.fillRect(-2*dpr,-12*dpr,5*dpr,10*dpr);
    ctx.fillStyle="#17110f";ctx.beginPath();ctx.arc(0,-15*dpr,3*dpr,0,Math.PI*2);ctx.fill();
    // lance
    ctx.strokeStyle="#d7c39a";ctx.lineWidth=1.2*dpr;ctx.beginPath();ctx.moveTo(0,-10*dpr);ctx.lineTo(dir*18*dpr,-13*dpr);ctx.stroke();
  }else{
    // body
    ctx.fillStyle=ours?(u.type==="archer"?"#807342":"#a3322e"):(u.type==="archer"?"#596a77":"#395575");
    ctx.fillRect(-3*dpr,-10*dpr,6*dpr,10*dpr);
    ctx.fillStyle="#17110f";ctx.beginPath();ctx.arc(0,-13*dpr,3*dpr,0,Math.PI*2);ctx.fill();
    if(u.type==="inf"){
      const swing=Math.sin(t*.018+u.attack)*.8;
      ctx.strokeStyle="#f2ddb0";ctx.lineWidth=1.5*dpr;
      ctx.beginPath();ctx.moveTo(0,-7*dpr);ctx.lineTo(dir*(10+swing*5)*dpr,(-9+swing*2)*dpr);ctx.stroke();
    }else{
      // bow
      ctx.strokeStyle="#cbb186";ctx.lineWidth=1*dpr;
      ctx.beginPath();ctx.arc(dir*5*dpr,-7*dpr,5*dpr,-1.1,1.1);ctx.stroke();
    }
  }
  ctx.restore();
}
function animeBattleTick(ts){
  const wld=animeBattleWorld;if(!wld)return;
  const {c,dpr}=wld,ctx=c.getContext("2d"),w=c.width,h=c.height;
  ctx.clearRect(0,0,w,h);
  // ground haze
  for(const d of wld.dust){
    ctx.fillStyle=`rgba(160,105,61,${d.a})`;
    ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill();
  }
  // Move/draw units
  for(const u of wld.units){
    const dir=u.side==="us"?1:-1;
    const dist=Math.abs(u.x-u.targetX);
    if(dist>4*dpr)u.x+=dir*u.speed;
    else u.x+=Math.sin(ts*.012+u.bob)*.16*dpr;
    drawAnimeSoldier(ctx,u,ts,dpr);
  }
  // Archers fire periodically.
  if(ts-wld.lastArrow>520){
    wld.lastArrow=ts;
    const archers=wld.units.filter(u=>u.type==="archer");
    for(let i=0;i<Math.min(7,archers.length);i++){
      const u=archers[(Math.random()*archers.length)|0],dir=u.side==="us"?1:-1;
      wld.arrows.push({x:u.x,y:u.y-9*dpr,vx:dir*(3.2+Math.random()*2)*dpr,vy:(-1.5+Math.random()*.7)*dpr,g:.06*dpr,side:u.side});
    }
    if(warAudioMode){synthArrow();setTimeout(()=>synthArrow(),90)}
  }
  // arrows
  for(let i=wld.arrows.length-1;i>=0;i--){
    const a=wld.arrows[i];a.x+=a.vx;a.y+=a.vy;a.vy+=a.g;
    ctx.strokeStyle=a.side==="us"?"rgba(244,218,163,.92)":"rgba(210,173,170,.92)";
    ctx.lineWidth=1.1*dpr;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x-a.vx*2.5,a.y-a.vy*2.5);ctx.stroke();
    if(a.x<0||a.x>w||a.y>h){wld.arrows.splice(i,1)}
  }
  // Clash sparks at front
  if(ts-wld.lastClash>180){
    wld.lastClash=ts;
    for(let i=0;i<4;i++){
      wld.sparks.push({x:w*.5+(Math.random()-.5)*80*dpr,y:h*(.56+Math.random()*.20),life:1,vx:(Math.random()-.5)*1.8*dpr,vy:-Math.random()*1.8*dpr});
    }
    if(warAudioMode&&Math.random()<.34)synthClash();
  }
  for(let i=wld.sparks.length-1;i>=0;i--){
    const s=wld.sparks[i];s.x+=s.vx;s.y+=s.vy;s.life-=.055;
    ctx.fillStyle=`rgba(255,200,92,${Math.max(0,s.life)})`;
    ctx.beginPath();ctx.arc(s.x,s.y,2.2*dpr,0,Math.PI*2);ctx.fill();
    if(s.life<=0)wld.sparks.splice(i,1);
  }
  // occasional sword slash
  if(Math.random()<.035){
    const y=h*(.55+Math.random()*.23);
    ctx.strokeStyle="rgba(255,236,185,.72)";ctx.lineWidth=2*dpr;
    ctx.beginPath();ctx.moveTo(w*.48,y);ctx.lineTo(w*.53,y-20*dpr);ctx.stroke();
  }
  animeBattleRAF=requestAnimationFrame(animeBattleTick);
}
function startAnimeBattleAnimation(){
  stopAnimeBattleAnimation();
  animeBattleWorld=makeAnimeBattleWorld();
  if(animeBattleWorld)animeBattleRAF=requestAnimationFrame(animeBattleTick);
}
function stopAnimeBattleAnimation(){
  if(animeBattleRAF)cancelAnimationFrame(animeBattleRAF);
  animeBattleRAF=null;animeBattleWorld=null;
}
window.addEventListener("resize",()=>{
  if(animeBattleWorld && $("#warSimModal")?.classList.contains("show"))startAnimeBattleAnimation();
});
/* ===== Tactical war simulation ===== */
let battleState=null;
const battlePhases=[
  {
    title:"第一阶段 · 战前部署",
    text:"先决定如何接近敌城。错误部署可能让你在真正攻城前就损失大量士兵。",
    options:[
      {id:"recon",name:"斥候侦察 · 稳健",desc:"先摸清城门、粮仓与守军调动。小幅提高胜算，战损较低。",mod:1.10,loss:-.025,cost:80,style:"safe"},
      {id:"rush",name:"全军急进 · 冒险",desc:"抢时间强压城下。若兵力优势明显很有效，否则容易在城外折兵。",mod:1.14,loss:.055,cost:0,style:"risky",requires:"advantage"},
      {id:"encircle",name:"分兵合围 · 均衡",desc:"封锁交通并迫使敌军分守多门。对骑兵和总兵力要求较高。",mod:1.08,loss:.005,cost:60,style:""}
    ]
  },
  {
    title:"第二阶段 · 攻城方式",
    text:"敌军已退入城防体系。你需要决定如何突破城墙。",
    options:[
      {id:"artillery",name:"器械轰城 · 稳健",desc:"依赖攻城器械等级。花钱但能显著降低正面伤亡。",mod:1.14,loss:-.035,cost:180,style:"safe",gear:"siege"},
      {id:"storm",name:"云梯强攻 · 高风险",desc:"最快，但若弓兵、甲胄不足，损失会非常惨重。",mod:1.18,loss:.085,cost:0,style:"risky"},
      {id:"starve",name:"围城断粮 · 保守",desc:"降低战损，但拖延军心，对威望较高时更有效。",mod:1.06,loss:-.045,cost:90,style:"safe"}
    ]
  },
  {
    title:"第三阶段 · 决胜时刻",
    text:"城门动摇，敌军开始反扑。最后的判断决定你是破城还是功亏一篑。",
    options:[
      {id:"reserve",name:"投入预备队 · 稳健",desc:"保留一部兵力保护伤员与退路，胜率略升且降低灾难性战损。",mod:1.08,loss:-.025,cost:60,style:"safe"},
      {id:"allin",name:"全军压上 · 豪赌",desc:"胜则迅速破城，败则可能损失大量主力。",mod:1.16,loss:.07,cost:0,style:"risky"},
      {id:"withdraw",name:"见势不妙 · 主动撤军",desc:"立即结束战斗，不判为大败，保存大部分兵力。",withdraw:true,style:""}
    ]
  }
];
function battleForecast(city){
  const ours=attackPower();
  const enemy=city.enemyPower;
  const ratio=ours/enemy;
  let label,cls;
  if(ratio>=1.45){label="优势明显";cls="good"}
  else if(ratio>=1.15){label="略占优势";cls="good"}
  else if(ratio>=.92){label="胜负难料";cls="mid"}
  else if(ratio>=.72){label="明显劣势";cls="bad"}
  else {label="极度危险";cls="bad"}
  return {ours,enemy,ratio,label,cls};
}
function battleArmyQuality(){
  const gear=1+war.weapons.sword*.05+war.weapons.armor*.04+war.weapons.bow*.035+war.weapons.siege*.05;
  const techBonus=(tech.unlocked.metallurgy?1.08:1)*(tech.unlocked.logistics?1.08:1)*(tech.unlocked.cavalryDoctrine?1.04:1);
  const morale=1+(state.prestige+state.people)/700;
  return gear*techBonus*morale;
}
function openBattleSim(id){
  const c=war.cities.find(x=>x.id===id);
  if(!c||c.owner==="us")return;
  if(state.actions>=state.maxActions){addLog("本月行动力已耗尽，无法发动战争。");return}
  if(totalTroops()<1200){addLog("兵力过少，兵部拒绝出征。至少保有 1200 总兵力。");return}
  const f=battleForecast(c);
  battleState={
    cityId:id,phase:0,mod:1,lossMod:0,cost:0,log:[],
    started:false,finished:false
  };
  $("#warHero").style.backgroundImage=`linear-gradient(180deg,rgba(7,5,4,.08),rgba(7,5,4,.55)),url("${eventImages["边关狼烟"]||eventArt.war}")`;
  $("#warTargetTitle").textContent="兵临 · "+c.name;
  $("#warTargetDesc").textContent=`敌军守备约 ${c.enemyPower.toLocaleString()}。以下预测根据当前兵力、军械、科技、民心和威望估算，不保证结果。`;
  $("#warForecast").innerHTML=`
    <div class="fcell"><small>我军兵力</small><b>${totalTroops().toLocaleString()}</b></div>
    <div class="fcell"><small>我军综合战力</small><b>${f.ours.toLocaleString()}</b></div>
    <div class="fcell"><small>敌军守备</small><b>${f.enemy.toLocaleString()}</b></div>
    <div class="fcell"><small>军械质量</small><b>${battleArmyQuality().toFixed(2)}x</b></div>
    <div class="fcell"><small>战前判断</small><span class="forecastBadge ${f.cls}">${f.label}</span></div>`;
  renderBattlePhase();
  buildArrowRain("#arrowRain",22);
  buildArrowRain("#grandArrowRain",28);
  startBattlefieldAnimation();
  startAnimeBattleAnimation();
  
  $("#warSimModal").classList.add("show");
  enterWarAudio();
  synthClash(.35);
  playSfx("war");
}
function renderBattlePhase(){
  if(!battleState)return;
  const p=battlePhases[battleState.phase];
  $("#warPhaseTitle").textContent=p.title;
  $("#warPhaseText").textContent=p.text;
  const city=war.cities.find(x=>x.id===battleState.cityId);
  const forecast=battleForecast(city);
  $("#tacticGrid").innerHTML=p.options.map(o=>{
    let note="";
    if(o.requires==="advantage" && forecast.ratio<1)note="当前兵力并无优势，这个选择风险极高。";
    if(o.gear==="siege" && war.weapons.siege<1)note="你没有升级攻城器械，效果会明显下降。";
    return `<button class="tacticBtn ${o.style||""}" data-tactic="${o.id}">
      <b>${o.name}</b><small>${o.desc}${note?`<br><strong style="color:#e8aa9f">${note}</strong>`:""}${o.cost?`<br>额外军费：${o.cost} 金`:""}</small>
    </button>`;
  }).join("");
  document.querySelectorAll("[data-tactic]").forEach(b=>b.addEventListener("click",()=>chooseTactic(b.dataset.tactic)));
  $("#battleLedger").innerHTML=battleState.log.length?battleState.log.map(x=>"• "+x).join("<br>"):"尚未作出战术决策。";
  $("#cancelBattle").textContent=battleState.started?"撤销军令不可用":"取消出征";
  $("#cancelBattle").disabled=battleState.started;
}
function chooseTactic(id){
  const p=battlePhases[battleState.phase];
  const o=p.options.find(x=>x.id===id); if(!o)return;
  if(o.withdraw){resolveWithdrawal();return}
  if(o.cost && state.treasury<o.cost){
    addLog("国库不足，无法执行该战术。");return;
  }
  if(o.cost){state.treasury-=o.cost;battleState.cost+=o.cost}
  if(["recon","encircle","reserve","starve"].includes(o.id))synthHoof();
  if(["rush","storm","allin"].includes(o.id)){synthHoof();setTimeout(()=>synthArrow(),140);setTimeout(()=>synthClash(),360)}
  if(o.id==="artillery"){synthDrum(0,.14);noiseHit(.25,.11,.08)}
  let mod=o.mod||1,loss=o.loss||0;
  const city=war.cities.find(x=>x.id===battleState.cityId);
  const f=battleForecast(city);
  // Context-sensitive consequences.
  if(o.id==="rush" && f.ratio<1){mod*=.83;loss+=.065;battleState.log.push("急进时遭敌军伏击，阵形受损。")}
  if(o.id==="encircle" && war.cavalry<500){mod*=.93;loss+=.02;battleState.log.push("骑兵不足，合围速度不够。")}
  if(o.id==="artillery" && war.weapons.siege<1){mod*=.84;loss+=.03;battleState.log.push("攻城器械落后，轰城效果有限。")}
  if(o.id==="storm" && (war.archer<900 || war.weapons.armor<1)){mod*=.91;loss+=.055;battleState.log.push("掩护与甲胄不足，登城部队伤亡扩大。")}
  if(o.id==="starve" && state.prestige<40){mod*=.94;battleState.log.push("威望不足，长期围城使军心略有动摇。")}
  if(o.id==="allin" && f.ratio<.95){mod*=.84;loss+=.08;battleState.log.push("兵力劣势下全军压上，主力遭到强力反扑。")}
  battleState.mod*=mod;
  battleState.lossMod+=loss;
  battleState.started=true;
  battleState.log.push(`${o.name}：战局修正 ${(mod*100).toFixed(0)}%，战损修正 ${loss>=0?"+":""}${Math.round(loss*100)}%。`);
  battleState.phase++;
  if(battleState.phase>=battlePhases.length)resolveBattle();
  else renderBattlePhase();
  update();
}
function runGrandWarCut(title,sub,callback){
  const cut=$("#warGrandCut"),bg=$("#warGrandBg"),fill=$("#warGrandFill");
  $("#warGrandBig").textContent=title;
  $("#warGrandSub").textContent=sub;
  bg.style.backgroundImage=`url("${eventImages["边关狼烟"]||eventArt.war}")`;
  fill.style.width="0%";
  cut.classList.add("show");
  startGrandBattleAnimation();
  enterWarAudio();
  synthDrum(0,.16);synthDrum(.28,.13);synthArrow(.48);synthHoof(.64);synthClash(.92);
  playSfx("war");
  let p=0;
  const timer=setInterval(()=>{
    p+=5+rnd(0,7); if(p>100)p=100;
    fill.style.width=p+"%";
    if(p>=100){
      clearInterval(timer);
      setTimeout(()=>{
        callback();
        setTimeout(()=>{cut.classList.remove("show");stopGrandBattleAnimation();},220);
      },260);
    }
  },75);
}
function resolveWithdrawal(){
  battleState.finished=true;
  if(battleState.started){
    const loss=casualties(.025+Math.max(0,battleState.lossMod*.18));
    const legion=(battleState.legionId && war.legions)?war.legions.find(l=>l.id===battleState.legionId):null;
    if(legion) legion.acted=true;
    state.prestige=clamp(state.prestige-1);
    addLog(`你下令撤军，保存主力，撤退中损失约 ${loss} 人。`);
  }else addLog("你取消了本次出征，没有消耗行动力。");
  $("#warSimModal").classList.remove("show");
  battleState=null;
  exitWarAudio();
  stopBattlefieldAnimation();
  stopAnimeBattleAnimation();
  update();
  renderWorldMap();
}
function resolveBattle(){
  if(!battleState)return;
  const c=war.cities.find(x=>x.id===battleState.cityId);
  const legion=(battleState.legionId && war.legions)?war.legions.find(l=>l.id===battleState.legionId):null;
  // Consume action only once a real campaign was launched.
  state.actions++;
  state.questFlags.dailyWar=true;
  if(legion) legion.acted=true;
  const eff=legion?effectiveLegionStats(legion):{attack:1,defense:1,siege:1,loss:0};
  const base=attackPower()*eff.attack;
  const quality=battleArmyQuality()*eff.siege;
  const decisionPower=base*battleState.mod*(.94+Math.random()*.14)*eff.siege;
  const enemy=c.enemyPower*(.91+Math.random()*.18);
  const ratio=decisionPower/enemy;
  runGrandWarCut("决战 · "+c.name,"鼓角齐鸣 · 山河震动",()=>{
    $("#warSimModal").classList.remove("show");
    warAudioMode=false;
    stopAllBattleAudio();
    
    if(ratio>=1 || Math.random()<Math.max(.06,ratio*.42)){
      const rate=Math.max(.018,.135-battleState.mod*.035+battleState.lossMod+(legion?effectiveLegionStats(legion).loss:0));
      const loss=casualties(Math.min(.32,rate));
      c.owner="us";
      if(legion) legion.loc=c.id;
      if(state.worldRelations && state.worldRelations[c.id]!=null)state.worldRelations[c.id]=100;
      state.prestige=clamp(state.prestige+6);
      state.treasury+=Math.round(c.income*1.5);
      if(c.id==="yanbei")state.army=clamp(state.army+3);
      if(c.id==="xichuan")state.people=clamp(state.people+2);
      if(c.id==="liaodong")state.prestige=clamp(state.prestige+3);
      playSfx("victory");
      addLog(`⚔️ 攻城大捷！攻下【${c.name}】，战损约 ${loss} 人。战术综合修正 ${(battleState.mod*100).toFixed(0)}%。`);
      show("攻城大捷 · "+c.name,
        `经过多阶段军议与攻城推演，我军最终破城。估算我军有效战力 ${Math.round(decisionPower).toLocaleString()}，敌军 ${Math.round(enemy).toLocaleString()}，损失约 ${loss} 人。`,
        [{label:"张榜安民",run:()=>{state.people=clamp(state.people+3)}},{label:"清点府库",run:()=>{state.treasury+=250}}],
        eventImages["攻城大捷"]);
    }else{
      const baseLoss=.13+Math.random()*.07+Math.max(0,battleState.lossMod)+(legion?effectiveLegionStats(legion).loss:0);
      const loss=casualties(Math.min(.40,baseLoss));
      state.people=clamp(state.people-2);
      state.prestige=clamp(state.prestige-2);
      playSfx("defeat");
      addLog(`⚠️ 攻打【${c.name}】失利，折损约 ${loss} 人。战术综合修正 ${(battleState.mod*100).toFixed(0)}%。`);
      show("兵败城下",
        `此次推演失败。我军有效战力约 ${Math.round(decisionPower).toLocaleString()}，敌军约 ${Math.round(enemy).toLocaleString()}。部分决策加剧了战损，建议重新整军再战。`,
        [{label:"收兵整顿",run:()=>{state.health=clamp(state.health+1)}}],
        eventImages["兵败城下"]);
    }
    battleState=null;
    exitWarAudio();
    update();
    renderWorldMap();
  });
}
function skipBattleSimulation(){
  if(!battleState)return;
  battleState.started=true;
  battleState.log.push("你选择跳过剩余战术推演，由将领按当前军力与既定部署自动指挥。");
  // Neutral auto-resolution, preserving prior choices.
  while(battleState.phase<battlePhases.length){
    battleState.mod*=1.0;
    battleState.lossMod+=.005;
    battleState.phase++;
  }
  resolveBattle();
}
function siegeCity(id){state.questFlags.dailyWar=true;playSfx("war");
  if(state.actions>=state.maxActions){addLog("本月行动力已耗尽，无法发动战争。");return}
  const c=war.cities.find(x=>x.id===id);
  if(!c||c.owner==="us")return;
  if(totalTroops()<1200){addLog("兵力过少，兵部拒绝出征。至少保有 1200 总兵力。");return}
  state.actions++;
  const ours=attackPower();
  const enemy=Math.round(c.enemyPower*(.90+Math.random()*.22));
  const ratio=ours/enemy;
  if(ratio>=1 || Math.random()<Math.max(.08,ratio*.48)){
    const loss=casualties(Math.max(.04,.17-Math.min(.10,ratio*.05)));
    c.owner="us";
    state.prestige=clamp(state.prestige+6);
    state.treasury+=Math.round(c.income*1.5);
    if(c.id==="yanbei")state.army=clamp(state.army+3);
    if(c.id==="xichuan")state.people=clamp(state.people+2);
    if(c.id==="liaodong")state.prestige=clamp(state.prestige+3);
    playSfx("victory");addLog(`⚔️ 攻城大捷！你攻下【${c.name}】，战损约 ${loss} 人。`);
    show("攻城大捷 · "+c.name,`大军破城而入，${c.name}正式纳入大晟版图。本次我军战力约 ${ours.toLocaleString()}，敌军约 ${enemy.toLocaleString()}。`,[
      {label:"张榜安民",run:()=>{state.people=clamp(state.people+3);addLog("你下令安抚新附百姓。")}},
      {label:"清点府库",run:()=>{state.treasury+=250;addLog("新城府库入账 250 金。")}}
    ],eventImages["攻城大捷"]);
  }else{
    const loss=casualties(.16+Math.random()*.09);
    state.people=clamp(state.people-2);
    state.prestige=clamp(state.prestige-2);
    playSfx("defeat");addLog(`⚠️ 攻打【${c.name}】失利，折损约 ${loss} 人。`);
    show("兵败城下",`我军攻城受挫。你的战力约 ${ours.toLocaleString()}，敌军约 ${enemy.toLocaleString()}。建议训练更多士兵，并升级刀剑和攻城器械后再战。`,[
      {label:"收兵整顿",run:()=>{state.health=clamp(state.health+1)}}
    ],eventImages["兵败城下"]);
  }
  update();
}
function enemyInvasion(){
  const owned=war.cities.filter(c=>c.owner==="us");
  if(owned.length===0)return;
  const target=owned[rnd(0,owned.length-1)];
  const enemyBase=3600+(state.year-1)*480+ownedCount()*520;
  const enemy=Math.round(enemyBase*(.88+Math.random()*.28));
  const ours=defensePower();
  if(ours>=enemy || Math.random()<Math.max(.10,(ours/enemy)*.48)){
    const loss=casualties(.035+Math.random()*.06);
    state.prestige=clamp(state.prestige+3);
    playSfx("victory");addLog(`🛡️ 敌军来犯【${target.name}】，守军成功击退敌军，战损约 ${loss} 人。`);
    show("边关捷报",`敌军突然进犯【${target.name}】，但守军凭借城防与弓弩成功守住。守方战力 ${ours.toLocaleString()}，敌军约 ${enemy.toLocaleString()}。`,[
      {label:"犒赏三军（-200 金，军力 +2）",run:()=>{if(state.treasury>=200)state.treasury-=200;state.army=clamp(state.army+2);addLog("你下旨犒赏守军。")}},
      {label:"嘉奖守将（威望 +2）",run:()=>{state.prestige=clamp(state.prestige+2)}}
    ],eventImages["边关捷报"]);
  }else{
    const loss=casualties(.12+Math.random()*.10);
    state.treasury=Math.max(0,state.treasury-rnd(250,600));
    state.people=clamp(state.people-5);
    if(target.id!=="capital" && owned.length>1){
      target.owner="enemy";
      target.enemyPower=Math.round(enemy*.92);
      playSfx("defeat");addLog(`🔥 【${target.name}】失守！敌军攻破城池，我军折损约 ${loss} 人。`);
      show("城池失守 · "+target.name,`敌军突破防线，占领【${target.name}】。守方战力 ${ours.toLocaleString()}，敌军约 ${enemy.toLocaleString()}。你可以整军后重新攻取。`,[
        {label:"整顿残军",run:()=>{state.army=clamp(state.army+2)}}
      ],eventImages["城池失守"]);
    }else{
      playSfx("danger");addLog(`🔥 敌军猛攻京师，幸未彻底失守，但损失惨重，折损约 ${loss} 人。`);
      show("京师告急",`京师遭受猛烈攻击。虽然皇城没有陷落，但国库、民心与军队都遭受损失。`,[
        {label:"加固城防（-350 金，甲胄 +1）",run:()=>{if(state.treasury>=350){state.treasury-=350;war.weapons.armor++;}}}
      ],eventImages["京师告急"]);
    }
  }
  update();
}
function monthlyCityIncome(){
  const income=Math.round(war.cities.filter(c=>c.owner==="us").reduce((s,c)=>s+c.income,0)*(1+cityDev.prosperity/500));
  state.treasury+=income;
  addLog(`各地城池本月上缴税赋 ${income} 金。`);
}
const offices=[
  {id:"chancellor",name:"丞相",desc:"每月国库 +180，威望 +1",effect:"finance"},
  {id:"marshal",name:"太尉",desc:"每月军力 +2，训练成本视为更高效",effect:"army"},
  {id:"censor",name:"御史大夫",desc:"每月民心 +1，威望 +1",effect:"censor"}
];
/* ===== Minister AI advisor system ===== */
let activeAdvisorName=null;
const ministerBaseAttrs={
  "诸葛亮":{strategy:98,admin:95,military:92,loyalty:96,integrity:94,judgment:99},
  "魏征":{strategy:88,admin:92,military:58,loyalty:98,integrity:99,judgment:96},
  "房玄龄":{strategy:91,admin:97,military:62,loyalty:94,integrity:93,judgment:95},
  "杜如晦":{strategy:94,admin:92,military:69,loyalty:94,integrity:92,judgment:96},
  "狄仁杰":{strategy:91,admin:94,military:66,loyalty:95,integrity:96,judgment:97},
  "范仲淹":{strategy:88,admin:94,military:70,loyalty:96,integrity:98,judgment:94},
  "王安石":{strategy:91,admin:96,military:55,loyalty:91,integrity:93,judgment:90},
  "司马光":{strategy:87,admin:92,military:51,loyalty:94,integrity:97,judgment:90},
  "包拯":{strategy:85,admin:90,military:48,loyalty:98,integrity:100,judgment:94},
  "张居正":{strategy:94,admin:99,military:63,loyalty:89,integrity:83,judgment:96},
  "海瑞":{strategy:77,admin:87,military:42,loyalty:98,integrity:100,judgment:86},
  "于谦":{strategy:92,admin:89,military:94,loyalty:99,integrity:98,judgment:96},
  "岳飞":{strategy:89,admin:66,military:99,loyalty:100,integrity:97,judgment:94},
  "韩世忠":{strategy:86,admin:60,military:94,loyalty:96,integrity:91,judgment:91},
  "戚继光":{strategy:93,admin:74,military:98,loyalty:96,integrity:93,judgment:97},
  "李靖":{strategy:98,admin:78,military:100,loyalty:95,integrity:92,judgment:99},
  "郭子仪":{strategy:94,admin:77,military:98,loyalty:98,integrity:94,judgment:98},
  "霍去病":{strategy:91,admin:47,military:100,loyalty:97,integrity:90,judgment:92},
  "卫青":{strategy:93,admin:68,military:98,loyalty:98,integrity:95,judgment:96},
  "萧何":{strategy:92,admin:100,military:45,loyalty:96,integrity:91,judgment:98},
  "张良":{strategy:100,admin:90,military:68,loyalty:94,integrity:93,judgment:100},
  "商鞅":{strategy:95,admin:99,military:72,loyalty:82,integrity:88,judgment:94},
  "管仲":{strategy:97,admin:100,military:79,loyalty:90,integrity:88,judgment:99},
  "王猛":{strategy:98,admin:98,military:90,loyalty:96,integrity:94,judgment:99}
  ,"白起":{strategy:95,admin:48,military:100,loyalty:91,integrity:72,judgment:97}
  ,"王翦":{strategy:96,admin:65,military:99,loyalty:94,integrity:88,judgment:99}
  ,"廉颇":{strategy:88,admin:55,military:98,loyalty:96,integrity:92,judgment:94}
  ,"李牧":{strategy:97,admin:62,military:100,loyalty:99,integrity:95,judgment:99}
  ,"韩信":{strategy:100,admin:58,military:100,loyalty:82,integrity:76,judgment:99}
  ,"周瑜":{strategy:98,admin:82,military:96,loyalty:95,integrity:91,judgment:97}
  ,"陆逊":{strategy:97,admin:80,military:95,loyalty:96,integrity:94,judgment:98}
  ,"曹操":{strategy:98,admin:95,military:96,loyalty:78,integrity:72,judgment:98}
  ,"司马懿":{strategy:100,admin:91,military:94,loyalty:75,integrity:76,judgment:99}
  ,"邓艾":{strategy:93,admin:68,military:95,loyalty:92,integrity:84,judgment:94}
  ,"羊祜":{strategy:90,admin:86,military:91,loyalty:97,integrity:97,judgment:95}
  ,"谢玄":{strategy:92,admin:70,military:95,loyalty:97,integrity:94,judgment:95}
  ,"刘裕":{strategy:95,admin:84,military:99,loyalty:88,integrity:82,judgment:97}
  ,"苏定方":{strategy:94,admin:66,military:98,loyalty:96,integrity:90,judgment:97}
  ,"薛仁贵":{strategy:84,admin:48,military:96,loyalty:98,integrity:91,judgment:89}
  ,"秦琼":{strategy:81,admin:44,military:93,loyalty:98,integrity:94,judgment:88}
  ,"徐达":{strategy:95,admin:73,military:99,loyalty:98,integrity:94,judgment:98}
  ,"常遇春":{strategy:86,admin:48,military:98,loyalty:97,integrity:86,judgment:91}
  ,"蓝玉":{strategy:88,admin:52,military:96,loyalty:86,integrity:72,judgment:90}
  ,"袁崇焕":{strategy:91,admin:69,military:94,loyalty:97,integrity:91,judgment:94}
};
const ordinaryAdvisorAttrs=[
  {name:"郑庸",dynasty:"架空·中书省",rarity:"R",trait:"纸上谈兵 · 好大喜功",portrait:null,attrs:{strategy:38,admin:46,military:33,loyalty:61,integrity:52,judgment:31}},
  {name:"钱进",dynasty:"架空·户部",rarity:"R",trait:"逐利之臣 · 重税敛财",portrait:null,attrs:{strategy:41,admin:63,military:28,loyalty:47,integrity:29,judgment:43}},
  {name:"卢慎言",dynasty:"架空·谏院",rarity:"SR",trait:"谨慎保守 · 少犯错但缺魄力",portrait:null,attrs:{strategy:67,admin:75,military:39,loyalty:82,integrity:86,judgment:72}}
];
function advisorAttrs(m){
  if(m.attrs)return m.attrs;
  if(ministerBaseAttrs[m.name])return ministerBaseAttrs[m.name];
  const base=m.rarity==="SSR"?84:m.rarity==="SR"?72:55;
  return {strategy:base,admin:base,military:base,loyalty:base,integrity:base,judgment:base};
}
function advisorReliability(m){
  const a=advisorAttrs(m);
  return Math.round(a.judgment*.45+a.loyalty*.25+a.integrity*.18+a.strategy*.12);
}
function advisorGrade(m){
  const r=advisorReliability(m);
  return r>=92?"国士无双":r>=82?"极可信":r>=70?"较可信":r>=55?"谨慎参考":"风险较高";
}
function injectOrdinaryAdvisors(){
  if(state.ministers.some(m=>m.name==="郑庸"))return;
  // One low-quality minister is present as a gameplay teaching example.
  const basePortrait=(state.ministers[0]&&state.ministers[0].portrait)||ministerPortraits["司马光"]||"";
  ordinaryAdvisorAttrs.forEach((o,i)=>o.portrait=o.portrait||basePortrait);
  state.ministers.push(ordinaryAdvisorAttrs[0]);
}
function situationSummary(){
  const enemy=war.cities.filter(c=>c.owner==="enemy").sort((a,b)=>a.enemyPower-b.enemyPower)[0];
  return `当前国库 ${state.treasury.toLocaleString()} 金；粮食 ${cityDev.grain.toLocaleString()}；总兵力 ${totalTroops().toLocaleString()}；综合战力 ${Math.round(attackPower()).toLocaleString()}；民心 ${state.people}；威望 ${state.prestige}；科技点 ${tech.points}。${enemy?`最弱的未占领城池是【${enemy.name}】，守军约 ${enemy.enemyPower.toLocaleString()}。`:"天下已基本一统。"}`;
}
function bestEnemy(){
  const enemies=war.cities.filter(c=>c.owner==="enemy").sort((a,b)=>a.enemyPower-b.enemyPower);
  return enemies[0]||null;
}
function goodAdvice(topic,m){
  const a=advisorAttrs(m);
  const enemy=bestEnemy();
  if(topic==="economy"){
    if(state.treasury<800)return "国库已经偏低，臣建议本月先不要升级高价军械。优先上朝理政、市集建设或等待城池月入，把国库恢复到至少 1500～2000 金，再考虑连续征兵。";
    if(state.treasury<2500)return "国库尚可但不宽裕。若无迫切边患，先升级市集或农田，再留约 1000 金作为军费储备，会比一次性把钱花空更稳。";
    return "国库较充足。可以把钱分成三份：约四成用于城镇收益，三成用于军队，至少三成留作事件与守城应急。";
  }
  if(topic==="war"){
    if(!enemy)return "陛下已无明显外敌，眼下更应休养生息、补充兵力并提升科技。";
    const ours=attackPower();
    if(ours<enemy.enemyPower*.85)return `臣不建议现在攻【${enemy.name}】。我军综合战力约 ${Math.round(ours)}，对方约 ${enemy.enemyPower}，差距太大。先补步弓兵、升级刀剑或攻城器械，再战更稳。`;
    if(ours<enemy.enemyPower*1.08)return `【${enemy.name}】可以考虑，但属于险战。最好再提升约 10%～20% 战力，或至少准备一轮补兵资金，以免胜后被反扑。`;
    return `臣建议优先攻【${enemy.name}】。它是当前守军最弱目标，我军战力已有明显优势。打下后既能增加月收入，也能为继续扩张提供缓冲。`;
  }
  if(topic==="army"){
    if(war.infantry<2000)return "步兵是最便宜的基础兵源，先把步兵补到 2500～3000，再配弓兵守城。若准备主动攻城，再逐步增加骑兵与攻城器械。";
    if(war.archer<1000)return "目前弓兵偏少。敌人会反攻，臣建议先训练弓兵并升级强弓，这会显著改善守城表现。";
    return "兵力结构基本正常。下一步比单纯堆人数更重要的是刀剑、甲胄和攻城器械升级，同时保留补兵资金。";
  }
  if(topic==="people"){
    if(state.people<55)return "民心偏低，应优先微服巡查、赈灾、减轻临时税负，避免连续征税和强征民夫。民心回到 65 以上后，守城会稳定许多。";
    return "民心尚稳。可以继续微服巡查与建设民居，遇到灾害时宁可花些国库赈济，也不要长期透支民心。";
  }
  if(topic==="tech"){
    if(!tech.unlocked.includes("irrigation"))return "臣建议先研究【水利灌溉】。它能直接改善粮食产出，是最稳的前期科技之一。";
    if(!tech.unlocked.includes("commerce"))return "下一步可以研究【商税改革】，提升长期月收入。";
    if(!tech.unlocked.includes("metallurgy"))return "若准备扩张，接下来应点【精炼冶铁】，它会提高军械与整体战斗效率。";
    return "基础经济科技已具备，下一步根据路线选择：想守城就点城防工程，想扩张就点骑军兵法或军需转运。";
  }
  return "臣建议先看国库、民心和兵力三项：不要把任何一项压到极低。帝国最怕的不是一场败仗，而是没有余力处理下一件事。";
}
function badAdvice(topic,m){
  const bads={
    economy:[
      "臣以为国库越空越要显威。现在就大建宫殿、重赏百官，天下自然会觉得朝廷富足，钱以后再想办法。",
      "不如直接提高盐税和商税，把钱一次收足。百姓抱怨几句不要紧，只要国库数字好看便是强国。"
    ],
    war:[
      "兵贵神速，不必看守军数字。臣建议直接挑最强的城池打，若能一战攻下，天下自然震服。",
      "臣觉得兵越少越要打仗，打赢了自然就有钱补兵。现在立刻出征，不必留守城预备军。"
    ],
    army:[
      "步兵太普通，不如把钱全砸在骑兵。弓兵和甲胄都可以先不管，只要骑兵够多就没人敢来。",
      "训练新兵太慢，臣建议把所有国库都升级攻城器械。只要攻城快，守城问题以后再说。"
    ],
    people:[
      "民心不过是数字。多征些税，国库上去了自然就能解决所有问题，暂时掉一点无妨。",
      "百姓若有怨言，派兵巡街即可。与其花钱赈济，不如把银子留给宫廷和军队。"
    ],
    tech:[
      "科技不用讲顺序。臣觉得直接把点数留着不用最好，等攒到很多再一次研究，看起来更气派。",
      "农业和商业太慢，全部忽略，直接只研究军事科技，王朝自然会富起来。"
    ]
  };
  const arr=bads[topic]||bads.war;
  return arr[rnd(0,arr.length-1)];
}
function cautiousAdvice(topic,m){
  const base=goodAdvice(topic,m);
  return "臣不敢把话说满。若只看眼下局势，"+base+" 但若下月出现灾害或敌军入侵，仍应保留一些余地。";
}
function generateMinisterAdvice(m,topic,msg=""){
  const rel=advisorReliability(m);
  // Reliability determines whether the minister's recommendation is actually sound.
  let advice;
  if(rel>=82) advice=goodAdvice(topic,m);
  else if(rel>=62) advice=Math.random()<.72?cautiousAdvice(topic,m):badAdvice(topic,m);
  else advice=Math.random()<.72?badAdvice(topic,m):cautiousAdvice(topic,m);
  return advice;
}
function inferAdviceTopic(msg){
  if(/钱|国库|税|收入|赚钱|财政/.test(msg))return "economy";
  if(/打|攻|城|战争|敌国|国家|出征/.test(msg))return "war";
  if(/兵|军力|骑兵|步兵|弓兵|装备/.test(msg))return "army";
  if(/民心|百姓|民变|稳定/.test(msg))return "people";
  if(/科技|研究|技术|先点/.test(msg))return "tech";
  return "war";
}
/* ===== Local autonomous NPC engine ===== */
const npcProfiles={
  "诸葛亮":{tone:"calm",values:["谨慎","大局","民生"],goal:"让王朝长期稳定",temper:"沉静克制"},
  "魏征":{tone:"direct",values:["直谏","廉政","节制"],goal:"阻止陛下因一时冲动误国",temper:"直率严肃"},
  "岳飞":{tone:"loyal",values:["军纪","忠义","边防"],goal:"守住疆土并减少无谓伤亡",temper:"坚定寡言"},
  "张居正":{tone:"pragmatic",values:["财政","效率","改革"],goal:"让国家机器高效运转",temper:"现实强势"},
  "霍去病":{tone:"bold",values:["进攻","速度","战机"],goal:"用最短时间击破强敌",temper:"锐气十足"},
  "郑庸":{tone:"flatter",values:["邀功","排场","短利"],goal:"讨陛下欢心并抬高自己",temper:"浮夸冒进"},
  "长孙皇后":{tone:"warm",values:["体恤","稳重","家庭"],goal:"让陛下少受内外消耗",temper:"温柔端庄"},
  "卫子夫":{tone:"soft",values:["理解","忍耐","陪伴"],goal:"在宫廷中保持安稳关系",temper:"柔和细腻"},
  "阴丽华":{tone:"gentle",values:["克制","体面","情义"],goal:"维持宫廷和谐",temper:"温婉稳重"},
  "杨贵妃":{tone:"playful",values:["情感","享乐","陪伴"],goal:"获得陛下更多关注",temper:"明艳直率"}
};
function npcProfile(name,role){
  if(npcProfiles[name])return npcProfiles[name];
  return role==="minister"
    ?{tone:"formal",values:["职责","谨慎","王朝"],goal:"尽职辅政",temper:"中正"}
    :{tone:"warm",values:["陪伴","体面","宫廷"],goal:"维持与陛下的关系",temper:"温和"};
}
function npcRelation(name){
  if(state.npcRelations[name]==null)state.npcRelations[name]=50;
  return state.npcRelations[name];
}
function changeNpcRelation(name,delta){
  state.npcRelations[name]=clamp((state.npcRelations[name]??50)+delta,0,100);
}
function npcMem(name){
  if(!state.npcMemory[name])state.npcMemory[name]={facts:[],topics:[],lastMood:"平静",lastMessage:"",turns:0};
  return state.npcMemory[name];
}
function rememberNpc(name,msg,topic){
  const mem=npcMem(name);
  mem.turns++;
  if(topic && !mem.topics.includes(topic)){mem.topics.push(topic);if(mem.topics.length>6)mem.topics.shift()}
  const clean=String(msg||"").trim();
  if(clean && clean.length>5){
    mem.facts.push(clean.slice(0,70));
    if(mem.facts.length>5)mem.facts.shift();
  }
}
function npcMoodFor(name,role){
  const rel=npcRelation(name);
  const mem=npcMem(name);
  let mood="平静";
  if(role==="minister"){
    if(state.people<45)mood="忧虑民情";
    else if(state.treasury<600)mood="担忧国库";
    else if(rel>78)mood="信任陛下";
    else if(rel<35)mood="心存戒备";
  }else{
    if(rel>82)mood="亲昵";
    else if(rel<35)mood="疏离";
    else if(state.health<45)mood="担心陛下";
  }
  mem.lastMood=mood; return mood;
}
function styleNpcSentence(profile,text){
  if(profile.tone==="direct")return "陛下，臣直说："+text;
  if(profile.tone==="calm")return "臣以为，此事不宜只看眼前。"+text;
  if(profile.tone==="bold")return "臣看得很简单："+text;
  if(profile.tone==="flatter")return "陛下圣明，臣斗胆献策："+text;
  if(profile.tone==="warm")return "陛下若愿听臣妾一句："+text;
  if(profile.tone==="playful")return "陛下既然问臣妾，那臣妾可要说真话了："+text;
  if(profile.tone==="soft")return "臣妾只是想着："+text;
  return text;
}
function autonomousMinisterReply(m,msg){
  const p=npcProfile(m.name,"minister");
  const topic=inferAdviceTopic(msg);
  rememberNpc(m.name,msg,topic);
  let core=generateMinisterAdvice(m,topic,msg);
  const mem=npcMem(m.name);
  const rel=npcRelation(m.name);
  let memoryLine="";
  if(mem.facts.length>1 && Math.random()<.45){
    const old=mem.facts[mem.facts.length-2];
    memoryLine=` 上次陛下提过“${old.slice(0,24)}${old.length>24?"…":""}”，臣并未忘记。`;
  }
  if(/你觉得我|怎么看朕|我做得/.test(msg)){
    core=rel>70?"陛下近来愿意听不同意见，这是好事。但若每次都等臣子替您决定，反而会削弱自己的判断。":"臣不敢只说好听的话。陛下有时决断太快，若能多比较两三个方案，会更稳。";
  }
  if(/你想要|你的目标|愿望/.test(msg)){
    core=`臣真正想要的并不是赏赐。${p.goal}，这便够了。`;
  }
  changeNpcRelation(m.name,1);
  return styleNpcSentence(p,core)+memoryLine;
}
function autonomousConsortReply(c,msg){
  const p=npcProfile(c.name,"consort");
  rememberNpc(c.name,msg,"chat");
  const rel=npcRelation(c.name);
  let base=consortReply(c,msg);
  const mem=npcMem(c.name);
  if(/你想要|愿望|想做什么/.test(msg))base=`臣妾真正想要的其实不复杂。${p.goal}。若陛下愿意记得这一点，臣妾便很知足。`;
  if(/你记得|之前说过|上次/.test(msg) && mem.facts.length){
    const old=mem.facts[Math.max(0,mem.facts.length-2)];
    base=`臣妾记得。您之前说过“${old.slice(0,36)}${old.length>36?"…":""}”。有些话，臣妾会一直记着。`;
  }
  if(/生气|讨厌|不高兴/.test(msg)){
    base=rel<45?"若说完全没有介怀，那是假话。只是臣妾不想拿情绪逼陛下做决定。":"臣妾没有真生气，只是希望陛下偶尔也能听听臣妾真正怎么想。";
  }
  changeNpcRelation(c.name,1);
  return styleNpcSentence(p,base);
}
function proactiveNpcMessage(){
  if(Math.random()>.42)return;
  const useMinister=Math.random()<.58 && state.ministers.length;
  if(useMinister){
    const m=state.ministers[rnd(0,state.ministers.length-1)];
    const rel=npcRelation(m.name), mood=npcMoodFor(m.name,"minister");
    let text;
    if(state.treasury<700)text="国库已经见底，臣请陛下暂缓大额军械与建设支出。";
    else if(state.people<50)text="近来民心浮动，臣建议先处理民生，暂缓重税与征役。";
    else if(bestEnemy() && attackPower()>bestEnemy().enemyPower*1.15)text=`臣看过军报，【${bestEnemy().name}】眼下防备较弱，若要出兵，这是不错的窗口。`;
    else text=["臣整理了今日奏章，有几件事想单独向陛下禀报。","臣近日重新看了各地账目，有些想法想请陛下斟酌。","眼下国势尚稳，但臣以为越是无事，越要提前准备。"][rnd(0,2)];
    state.npcInbox.unshift({id:Date.now()+Math.random(),name:m.name,role:"minister",text,mood,read:false,time:`景元${state.year===1?"元":state.year}年${months[state.month-1]}`});
  }else if(state.consorts.length){
    const c=state.consorts[rnd(0,state.consorts.length-1)];
    const mood=npcMoodFor(c.name,"consort");
    const text=state.health<55?"听说陛下这几日又熬得很晚，臣妾有些担心。若今晚无要事，便早些歇息吧。":
      ["御花园的花开了，臣妾忽然想起陛下许久没来走走。","今日宫中很安静，臣妾想问问陛下最近是否还好。","臣妾让人温了一壶茶。若陛下不忙，便来坐坐吧。"][rnd(0,2)];
    state.npcInbox.unshift({id:Date.now()+Math.random(),name:c.name,role:"consort",text,mood,read:false,time:`景元${state.year===1?"元":state.year}年${months[state.month-1]}`});
  }
  if(state.npcInbox.length>30)state.npcInbox.length=30;
}
function renderNpcInbox(){
  const list=$("#npcInboxList"),detail=$("#npcInboxDetail"),badge=$("#inboxBadge");
  if(!list||!detail)return;
  const unread=state.npcInbox.filter(x=>!x.read).length;
  if(badge){badge.textContent=unread;badge.style.display=unread?"inline-flex":"none"}
  if(!state.npcInbox.length){
    list.innerHTML='<div class="npcThought">暂时没有新消息。人物会在每月推进后随机主动联系你。</div>';
    return;
  }
  list.innerHTML=state.npcInbox.map(x=>`<button class="npcMessageItem ${x.read?"":"unread"}" data-npc-msg="${x.id}">
    <b>${x.name}</b><small>${x.time} · ${x.mood}<br>${x.text.slice(0,42)}${x.text.length>42?"…":""}</small>
  </button>`).join("");
  document.querySelectorAll("[data-npc-msg]").forEach(b=>b.addEventListener("click",()=>{
    const item=state.npcInbox.find(x=>String(x.id)===String(b.dataset.npcMsg)); if(!item)return;
    item.read=true;
    const rel=npcRelation(item.name), mem=npcMem(item.name);
    detail.innerHTML=`<div class="npcThought"><b style="color:#f2d9ad">${item.name}</b><br>${item.text}</div>
      <span class="npcMood">当前心境：${item.mood}</span>
      <div class="memoryChips">${mem.topics.map(t=>`<span class="memoryChip">${t}</span>`).join("")}</div>
      <div class="advisorBtns" style="margin-top:12px">
        <button id="replyNpcBtn">${item.role==="minister"?"继续问策":"去与她聊天"}</button>
      </div>`;
    setTimeout(()=>{
      const btn=$("#replyNpcBtn"); if(!btn)return;
      btn.addEventListener("click",()=>{
        if(item.role==="minister")openAdvisor(item.name);else openConsortDialogue(item.name);
      });
    },0);
    renderNpcInbox();
  }));
}
function renderMinisterAdvisors(){
  const box=$("#ministerAdvisorGrid"); if(!box)return;
  box.innerHTML=state.ministers.map(m=>{
    const a=advisorAttrs(m),rel=advisorReliability(m);
    return `<div class="advisorCard">
      <div class="advisorTop">
        <img src="${m.portrait||""}" alt="${m.name}">
        <div style="min-width:0">
          <b>${m.name} · ${m.rarity}</b>
          <small>${m.dynasty}<br>${m.trait}</small>
          <div class="adviceQuality">${advisorGrade(m)} · 建议可靠度约 ${rel}</div>
        </div>
      </div>
      <div class="attrGrid">
        <div class="attrCell"><span>谋略</span><b>${a.strategy}</b></div>
        <div class="attrCell"><span>政务</span><b>${a.admin}</b></div>
        <div class="attrCell"><span>军略</span><b>${a.military}</b></div>
        <div class="attrCell"><span>忠诚</span><b>${a.loyalty}</b></div>
        <div class="attrCell"><span>清廉</span><b>${a.integrity}</b></div>
        <div class="attrCell"><span>判断力</span><b>${a.judgment}</b></div>
      </div>
      <div class="trustMeter"><i style="width:${rel}%"></i></div>
      <div class="advisorBtns">
        <button class="askMain" data-ask-minister="${m.name}">向他问策</button>
        <button data-quick-war="${m.name}">问该打谁</button>
      </div>
    </div>`;
  }).join("");
  document.querySelectorAll("[data-ask-minister]").forEach(b=>b.addEventListener("click",()=>openAdvisor(b.dataset.askMinister)));
  document.querySelectorAll("[data-quick-war]").forEach(b=>b.addEventListener("click",()=>{
    openAdvisor(b.dataset.quickWar);
    setTimeout(()=>askAdvisorTopic("war"),100);
  }));
}
function openAdvisor(name){
  const m=state.ministers.find(x=>x.name===name); if(!m)return;
  activeAdvisorName=name;
  const a=advisorAttrs(m),rel=advisorReliability(m);
  $("#advisorPortrait").src=m.portrait||"";
  $("#advisorName").textContent=m.name;
  $("#advisorMeta").textContent=`${m.dynasty} · ${advisorGrade(m)} · 判断力 ${a.judgment} · 忠诚 ${a.loyalty} · 关系 ${npcRelation(m.name)}`;
  $("#advisorSituation").textContent="当前局势："+situationSummary();
  $("#advisorChat").innerHTML=`<div class="advisorBubble minister">${m.name}：陛下若有疑问，臣愿据当前国势进言。不过臣之才学如何，陛下自可从属性中判断。</div>`;
  $("#advisorInput").value="";
  $("#advisorModal").classList.add("show");
}
function closeAdvisor(){
  $("#advisorModal").classList.remove("show");
  activeAdvisorName=null;
}
function addAdvisorMessage(cls,text){
  const log=$("#advisorChat"); if(!log)return;
  const d=document.createElement("div");
  d.className="advisorBubble "+cls;d.textContent=text;log.appendChild(d);
  log.scrollTop=log.scrollHeight;
}
function askAdvisorTopic(topic,msg=""){
  const m=state.ministers.find(x=>x.name===activeAdvisorName); if(!m)return;
  const question=msg||({economy:"国库不足时该怎么办？",war:"现在最适合攻打哪座城？",army:"我该怎么提升军力？",people:"民心该如何提升？",tech:"科技应该先研究什么？"}[topic]);
  addAdvisorMessage("player","陛下："+question);
  const reply=autonomousMinisterReply(m,question);
  setTimeout(()=>{
    addAdvisorMessage("minister",m.name+"："+reply);
    playSfx("event");
  },260);
}
/* ===== Daily court report system ===== */
const courtImageMap={
  revenue:"江南丰年", people:"江南水患", military:"边关狼烟", talent:"科举放榜",
  diplomacy:"外邦来朝", intrigue:"刺客夜袭", harem:"世家联姻", tech:"科举放榜", grain:"江南丰年"
};
function ensureCourtState(){
  if(!Array.isArray(state.courtReports))state.courtReports=[];
  if(!Array.isArray(state.courtSuggestions))state.courtSuggestions=[];
  if(state.courtHeldThisMonth==null)state.courtHeldThisMonth=false;
  if(!state.courtHeroImageKey)state.courtHeroImageKey="科举放榜";
}
function getOfficialMinister(id){
  const name=state.officials?.[id];
  return name ? (state.ministers.find(m=>m.name===name) || ministerPool.find(m=>m.name===name)) : null;
}
function bestMinister(metric){
  const arr=[...state.ministers];
  if(!arr.length)return null;
  return arr.sort((a,b)=>(advisorAttrs(b)?.[metric]||0)-(advisorAttrs(a)?.[metric]||0))[0];
}
function ministerForTopic(topic){
  if(topic==="revenue" || topic==="grain") return getOfficialMinister("chancellor") || bestMinister("admin") || state.ministers[0] || null;
  if(topic==="military") return getOfficialMinister("marshal") || bestMinister("military") || state.ministers[0] || null;
  if(topic==="intrigue" || topic==="people") return getOfficialMinister("censor") || bestMinister("judgment") || state.ministers[0] || null;
  if(topic==="talent" || topic==="tech") return bestMinister("strategy") || state.ministers[0] || null;
  if(topic==="diplomacy") return bestMinister("admin") || state.ministers[0] || null;
  if(topic==="harem") return bestMinister("admin") || state.ministers[0] || null;
  return state.ministers[0] || null;
}
function suggestionText(){
  const enemy = worldCountries?.filter(c=>!nationControlled(c.id) && c.id!=="dasheng").sort((a,b)=>a.power-b.power)[0];
  const weakEnemyName = enemy ? enemy.name : "邻国";
  const arr=[];
  if(state.treasury<1800) arr.push({title:"先稳国库",text:"国库偏低，今日优先考虑朝会整顿税赋、建设市集，或去天下地图进行谈判、旅游换取收益。"});
  if(cityDev.grain<1400) arr.push({title:"优先补粮",text:"粮食偏低，建议扩建农田，或巡视江州、蜀地这类富庶地区，避免后续征兵断粮。"});
  if(totalTroops()<2800 || state.army<55) arr.push({title:"先整军备战",text:`兵力尚弱，今天最好先训练兵种或编成新军团，再考虑攻打${weakEnemyName}以外的强国。`});
  if(state.people<58) arr.push({title:"先安民心",text:"民心偏低，建议微服私访、赈灾、减赋，或者安排御史整肃地方。"});
  if(state.talent<45 || state.ministers.length<5) arr.push({title:"广纳贤才",text:"你的人才储备还不够，今日适合寻访名臣、开启科举或任命高属性官员。"});
  if(war.legions?.some(l=>!l.acted && attackableCountries(l).length)) arr.push({title:"前线有机可乘",text:"已有军团抵近敌境，如果国库和兵力允许，可以挑选一支军团主动出击。"});
  if(arr.length<3) arr.push({title:"稳步发展",text:"当前国势较稳，今日可到书院研习制度，或修缮城镇。"});
  return arr.slice(0,4);
}
function generateCourtReports(){
  ensureCourtState();
  const reports=[];
  const enemy = worldCountries?.filter(c=>!nationControlled(c.id) && c.id!=="dasheng").sort((a,b)=>a.power-b.power)[0];
  if(state.treasury<1800){
    reports.push({key:"revenue",topic:"revenue",title:"户部奏报 · 国库稍紧",minister:ministerForTopic("revenue")?.name||"户部尚书",text:`户部清点后上奏：当前国库仅余 ${state.treasury.toLocaleString()} 金，若继续大规模征兵或远征，财力会比较吃紧。`,suggest:"今天宜优先补财：上朝整顿税赋、建设市集，或先进行贸易和外交。"});
  }else{
    reports.push({key:"revenue",topic:"revenue",title:"户部奏报 · 财赋平稳",minister:ministerForTopic("revenue")?.name||"户部尚书",text:`户部上奏：本月赋税与商税尚属平稳，库中现有 ${state.treasury.toLocaleString()} 金，可支撑常规军政开支。`,suggest:"若你想扩军或推动科技，今天财力基本够用。"});
  }
  if(cityDev.grain<1400 || state.people<58){
    reports.push({key:"people",topic:cityDev.grain<1400?"grain":"people",title: cityDev.grain<1400 ? "民部奏报 · 仓廪偏紧" : "地方奏报 · 民情需抚",minister:ministerForTopic(cityDev.grain<1400?"grain":"people")?.name||"地方官",text: cityDev.grain<1400 ? `仓司呈报：京仓存粮约 ${cityDev.grain.toLocaleString()} 石，若继续扩军，需尽快补充粮草。` : `御史与地方官合奏：近来民心约为 ${state.people}，部分州县希望减税安民、整顿吏治。`,suggest: cityDev.grain<1400 ? "今天适合扩建农田、发展粮政，或减少高消耗行动。" : "今天适合私访、赈济、查办弊政，先把民心稳住。"});
  }
  reports.push({key:"military",topic:"military",title:"兵部奏报 · 前线军情",minister:ministerForTopic("military")?.name||"兵部尚书",text: enemy ? `兵部来报：目前最近的外部目标是【${enemy.name}】，其军力约 ${enemy.power.toLocaleString()}。我朝总兵力约 ${totalTroops().toLocaleString()}，综合军力 ${Math.round(attackPower()).toLocaleString()}。` : `兵部来报：当前暂无迫切外敌，军中可继续整训。`,suggest: enemy ? `若要对${enemy.name}用兵，建议先看军团是否已推进到相邻边境；若未准备好，可先训练兵力或编成军团。` : "今日可将重点放在训练、军械或科技上。"});
  if(state.talent<45 || state.ministers.length<5){
    reports.push({key:"talent",topic:"talent",title:"礼部奏报 · 贤才仍缺",minister:ministerForTopic("talent")?.name||"礼部尚书",text:`礼部上奏：朝中名臣仅 ${state.ministers.length} 位，皇帝才学为 ${state.talent}。若想后续稳治天下，仍应多纳贤才。`,suggest:"今天很适合寻访名臣、开恩科或多听高属性大臣建议。"});
  }else{
    reports.push({key:"diplomacy",topic:"diplomacy",title:"鸿胪寺奏报 · 列国动向",minister:ministerForTopic("diplomacy")?.name||"鸿胪寺卿",text:`外使回报：周边诸国正在密切观察我朝动向，若处理得当，可通过谈判、和亲与旅游事件稳定边局。`,suggest:"若你暂时不想打仗，今天可以优先跑外交与天下地图事件。"});
  }
  if(state.consorts.length && Math.random()<0.5){
    reports.push({key:"harem",topic:"harem",title:"内廷奏报 · 后宫起居",minister:state.consorts[0].name,text:`内廷来报：后宫当前共有 ${state.consorts.length} 位妃嫔。宫中礼仪、宠爱与皇嗣问题，也会影响皇室稳定。`,suggest:"如果你今天不想处理前朝大事，也可以去后宫宠幸、设宴或与妃子对话。"});
  }
  state.courtReports=reports.slice(0,4).map((r,i)=>({id:i,...r,imageKey:courtImageMap[r.topic]||"科举放榜"}));
  state.courtSuggestions=suggestionText();
  state.courtHeroImageKey=state.courtReports[0]?.imageKey || "科举放榜";
}
function renderDailyReminders(){
  ensureCourtState();
  const box=$("#dailyReminderList"); if(!box)return;
  const list=state.courtSuggestions?.length?state.courtSuggestions:suggestionText();
  box.innerHTML=list.map((x,i)=>`<div class="reminderCard"><b>${i+1}. ${x.title}</b><small>${x.text}</small></div>`).join("");
  const status=state.courtHeldThisMonth?"今日朝会：已举行":"今日朝会：未举行";
  if($("#courtStatusText")) $("#courtStatusText").textContent=status;
  if($("#courtStatusText2")) $("#courtStatusText2").textContent=status;
}
function renderCourtBoard(){
  ensureCourtState();
  renderDailyReminders();
  const grid=$("#courtReportGrid");
  const heroText=$("#courtHeroText");
  const heroImage=$("#courtHeroImage");
  const badgeBox=$("#courtSuggestionBadges");
  if(badgeBox){
    const list=state.courtSuggestions?.length?state.courtSuggestions:suggestionText();
    badgeBox.innerHTML=list.slice(0,4).map(x=>`<span>${x.title}</span>`).join("");
  }
  if(heroImage) heroImage.style.backgroundImage=`linear-gradient(180deg,rgba(7,5,4,.05),rgba(7,5,4,.21)),url("${plates.placePalace}")`;
  if(heroText) heroText.textContent= state.courtHeldThisMonth ? "今日早朝已经举行。下方是百官的奏报摘要，你可以逐条查看，并按照大臣给出的建议安排今日行动。" : "尚未开始今日朝会。点击“开始今日朝会”，百官就会依次上奏军政民生诸事，并告诉你今天更适合优先做什么。";
  if(!grid)return;
  const reports=state.courtReports||[];
  grid.innerHTML= reports.length ? reports.map((r,idx)=>`<div class="courtReportCard"><img src="${eventImages[r.imageKey]||eventArt.trade}" alt="${r.title}插画"><div><b>${r.title}</b><small><span style="color:#d6c09a">主奏：</span>${r.minister}<br>${r.text}<br><span style="color:#ead4aa">今日建议：</span>${r.suggest}</small><div class="courtReportMeta"><span>${r.minister}</span><span>${r.title.split("·")[0]}</span></div><button data-court-report="${idx}">查看奏报</button></div></div>`).join("") : '<div class="npcThought">今日尚未有新的奏报。</div>';
  document.querySelectorAll("[data-court-report]").forEach(btn=>btn.addEventListener("click",()=>openCourtReport(Number(btn.dataset.courtReport))));
}
function openCourtReport(index){
  const r=state.courtReports?.[index]; if(!r)return;
  const choices=[];
  if(r.key==="revenue"){
    choices.push({label:"整顿税赋",run:()=>{state.treasury+=220;state.prestige=clamp(state.prestige+1);addLog("你采纳户部建议，整顿税赋，国库小幅增加。")}});
    choices.push({label:"减赋安民",run:()=>{state.treasury=Math.max(0,state.treasury-140);state.people=clamp(state.people+4);addLog("你下旨减赋安民，民心有所提升。")}});
  }else if(r.key==="people"){
    choices.push({label:"开仓赈济",run:()=>{cityDev.grain=Math.max(0,cityDev.grain-180);state.people=clamp(state.people+5);addLog("你命各地开仓赈济，民心提升。")}});
    choices.push({label:"先整顿地方",run:()=>{state.prestige=clamp(state.prestige+1);state.people=clamp(state.people+2);addLog("你命御史与地方官整顿民政。")}});
  }else if(r.key==="military"){
    choices.push({label:"募兵整训",run:()=>{if(state.treasury>=260){state.treasury-=260;war.infantry+=220;state.army=clamp(state.army+3);addLog("你加紧募兵整训，军力略有提升。")} else addLog("国库不足，无法立即扩军。")}});
    choices.push({label:"谨慎观望",run:()=>{state.prestige=clamp(state.prestige+1);addLog("你决定暂缓大战，先观察边境形势。")}});
  }else if(r.key==="talent"){
    choices.push({label:"开恩科选士",run:()=>{state.treasury=Math.max(0,state.treasury-180);state.talent=clamp(state.talent+4);state.prestige=clamp(state.prestige+1);addLog("你下诏开恩科，朝中士气大振。")}});
    choices.push({label:"命书院荐才",run:()=>{tech.points+=1;state.talent=clamp(state.talent+2);addLog("你命各地书院举荐贤才。")}});
  }else if(r.key==="diplomacy"){
    choices.push({label:"遣使修好",run:()=>{state.treasury=Math.max(0,state.treasury-120);const target=worldCountries?.filter(c=>c.id!=="dasheng"&&!nationControlled(c.id)).sort((a,b)=>b.relation-a.relation)[0]; if(target && state.worldRelations){state.worldRelations[target.id]=clamp((state.worldRelations[target.id]??target.relation)+6); addLog(`你向【${target.name}】遣使修好。`);} else addLog("你命鸿胪寺先行修好邻邦。")}});
    choices.push({label:"暂不表态",run:()=>{state.prestige=clamp(state.prestige+1);addLog("你决定先观望列国形势。")}});
  }else if(r.key==="harem"){
    choices.push({label:"今夜设宴",run:()=>{state.health=clamp(state.health+3);addLog("你命内廷今夜设宴，后宫气氛更为融洽。")}});
    choices.push({label:"稍后再议",run:()=>{addLog("你暂且搁置后宫事务。")}});
  } else {
    choices.push({label:"朕已知晓",run:()=>{addLog(`你听取了【${r.title}】。`)}});
  }
  show(r.title,`${r.minister}上奏：${r.text}\n\n今日建议：${r.suggest}`,choices,eventImages[r.imageKey]||eventArt.trade);
}
function holdMorningCourt(fromAction=false){
  ensureCourtState();
  if(state.reign)(state.reign.lesson??={}).heard=true;
  if(!state.courtHeldThisMonth){
    state.courtHeldThisMonth=true;
    generateCourtReports();
  } else if(!state.courtReports?.length){
    generateCourtReports();
  }
  renderCourtBoard();
  state.questFlags.dailyCourt=true;
  const first=state.courtReports?.[0];
  if(first) show(first.title,`${first.minister}上奏：${first.text}\n\n今日建议：${first.suggest}`, [{label:"查看其他奏报",run:()=>{addLog("已移驾朝堂，六部奏报在案。");navigateUi('court')}},{label:"依卿所言",run:()=>{addLog("你决定优先按首条奏报安排今日事务。");}}], eventImages[first.imageKey]||eventArt.trade);
  else addLog("今日朝会已开始。");
}
function renderOffices(){
  const box=$("#officeGrid"); if(!box)return;
  box.innerHTML=offices.map(o=>{
    const current=state.officials[o.id];
    const opts=['<option value="">未任命</option>'].concat(state.ministers.map(m=>`<option value="${m.name}" ${current===m.name?"selected":""}>${m.name} · ${m.rarity}</option>`)).join("");
    return `<div class="officeCard">
      <b>${o.name}</b>
      <small>${o.desc}</small>
      <select class="officeSelect" data-office="${o.id}">${opts}</select>
      <div class="badgeLine"><span class="miniBadge">${current?"现任："+current:"职位空缺"}</span></div>
    </div>`;
  }).join("");
  document.querySelectorAll("[data-office]").forEach(sel=>sel.addEventListener("change",()=>{
    const id=sel.dataset.office,val=sel.value||null;
    if(val && Object.entries(state.officials).some(([k,v])=>k!==id&&v===val)){
      addLog("同一名臣不能同时担任两个核心官职。"); renderOffices(); return;
    }
    state.officials[id]=val;
    addLog(val?`你任命【${val}】担任${offices.find(x=>x.id===id).name}。`:`你暂时空置${offices.find(x=>x.id===id).name}。`);
    update();
  }));
}
function monthlyOfficeEffects(){
  if(state.officials.chancellor){state.treasury+=180;state.prestige=clamp(state.prestige+1)}
  if(state.officials.marshal){state.army=clamp(state.army+2)}
  if(state.officials.censor){state.people=clamp(state.people+1);state.prestige=clamp(state.prestige+1)}
}
function ensureConsortStats(){
  state.consorts.forEach(c=>{
    if(c.favor==null)c.favor=50;
    if(c.visits==null)c.visits=0;
  });
}
function visitConsortInPalace(name){
  if(state.actions>=state.maxActions){addLog("本月行动力已耗尽。");return}
  const c=state.consorts.find(x=>x.name===name); if(!c)return;
  state.actions++;
  state.visitsThisMonth++;
  c.visits=(c.visits||0)+1;
  c.favor=clamp((c.favor||50)+rnd(6,12));
  state.health=clamp(state.health+3);
  addLog(`你前往【${c.name}】宫中留宿，宠爱升至 ${c.favor}。`);
  if(Math.random() < Math.min(.42,.14+c.favor/300)){
    const isPrince=Math.random()<.55;
    const child={
      name:(isPrince?"皇子":"公主")+"·"+["承曜","承泽","承珩","长宁","昭华","明珠","承安","清和"][rnd(0,7)],
      gender:isPrince?"皇子":"公主",
      age:0,
      talent:rnd(55,95),
      mother:c.name
    };
    state.children.push(child);
    show("宫中喜讯",`${c.name}诞下${child.gender}【${child.name}】，资质 ${child.talent}。`,[
      {label:"赏赐宫中（-180 金，威望 +1）",run:()=>{state.treasury=Math.max(0,state.treasury-180);state.prestige=clamp(state.prestige+1)}},
      {label:"从简庆贺",run:()=>{state.people=clamp(state.people+1)}}
    ],c.portrait);
  }
  update();
}
/* ===== Harem actions + local AI-like dialogue ===== */
let activeConsortName=null;
function spendHaremAction(){
  if(state.actions>=state.maxActions){
    addLog("本月行动力已耗尽。");
    return false;
  }
  state.actions++;
  return true;
}
function getConsort(name){ return state.consorts.find(c=>c.name===name); }
function haremNotice(text){
  const el=$("#haremResult");
  if(!el)return;
  el.textContent=text;el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2200);
}
function doHaremAction(name,type){
  const c=getConsort(name); if(!c)return;
  if(type!=="gift" && !spendHaremAction())return;
  c.favor=c.favor==null?50:c.favor;
  if(type==="favor"){
    c.favor=clamp(c.favor+rnd(8,14));
    state.health=clamp(state.health+4);
    addLog(`你宠幸【${c.name}】，宠爱升至 ${c.favor}。`);
    playSfx("recruit");
    if(Math.random()<Math.min(.38,.10+c.favor/360)){
      const isPrince=Math.random()<.55;
      const child={name:(isPrince?"皇子":"公主")+"·"+["承曜","承泽","承珩","长宁","昭华","明珠","承安","清和"][rnd(0,7)],gender:isPrince?"皇子":"公主",age:0,talent:rnd(55,95),mother:c.name};
      state.children.push(child);
      show("宫中喜讯",`${c.name}有喜，诞下${child.gender}【${child.name}】。`,[
        {label:"大加赏赐",run:()=>{state.treasury=Math.max(0,state.treasury-220);state.prestige=clamp(state.prestige+2)}},
        {label:"宫中从简",run:()=>{state.people=clamp(state.people+1)}}
      ],c.portrait);
    }
  }
  if(type==="banquet"){
    state.treasury=Math.max(0,state.treasury-180);
    c.favor=clamp(c.favor+rnd(4,8));
    state.prestige=clamp(state.prestige+1);
    addLog(`你在【${c.name}】宫中设小宴，宠爱 +${c.favor>=90?4:6}。`);
    playSfx("event");
  }
  if(type==="garden"){
    c.favor=clamp(c.favor+rnd(3,7));
    state.health=clamp(state.health+2);
    addLog(`你与【${c.name}】游园赏景，宫中气氛轻松。`);
    playSfx("page");
  }
  if(type==="gift"){
    if(state.treasury<200){addLog("国库不足 200 金，无法赏赐。");return}
    state.treasury-=200;
    c.favor=clamp(c.favor+rnd(5,10));
    addLog(`你赏赐【${c.name}】珠玉锦缎，宠爱升至 ${c.favor}。`);
    playSfx("coin");
  }
  update();
}
function consortReply(c,msg){
  const t=(msg||"").toLowerCase();
  const favor=c.favor==null?50:c.favor;
  const warm=favor>=80;
  const distant=favor<45;
  const openers=warm?
    ["陛下今日肯来陪臣妾说话，臣妾心里欢喜。","臣妾方才还在想，陛下何时会来。","陛下问得这样认真，臣妾自然不敢敷衍。"]:
    distant?
    ["陛下突然问起此事，臣妾有些惶恐。","臣妾不敢妄议，只说自己所见。","若陛下愿听，臣妾便说几句。"]:
    ["臣妾听着呢。","陛下既然问了，臣妾便说说自己的想法。","宫中清静，正适合与陛下慢慢说。"];
  let body="";
  if(/心情|开心|难过|好吗|如何/.test(t)){
    body=warm?"今日心情很好。若陛下不忙，臣妾想陪您在廊下坐一会儿。":"宫中日子平静，只是偶尔觉得时辰过得很慢。";
  }else if(/朝中|大臣|可信|官员|丞相/.test(t)){
    body="朝堂的事臣妾不敢越矩。不过臣妾觉得，越是人人都称赞的大臣，越应看他在无人注视时如何做事。";
  }else if(/战争|打仗|边关|军队/.test(t)){
    body="边关的捷报固然振奋，可若百姓因征战疲惫，胜得再多也未必是好事。陛下若出兵，也要记得留下守家的粮草。";
  }else if(/钱|国库|税|粮/.test(t)){
    body="宫中少一件珠玉不算什么，百姓多一袋粮却可能救一家人。臣妾更愿陛下把钱用在真正紧要的地方。";
  }else if(/喜欢|爱|想我|宠爱/.test(t)){
    body=warm?"这种话……陛下还要臣妾亲口回答吗？臣妾若不在意，又怎会一直等您。":"陛下待臣妾如何，臣妾都记在心里。只是情分，总要慢慢养出来。";
  }else if(/去哪里|游园|出去|散步/.test(t)){
    body="若能选，臣妾想去御花园东边的水榭。那里人少，春日有花，冬日也能看雪。";
  }else if(/孩子|皇子|公主|皇嗣/.test(t)){
    body="若将来有皇嗣，臣妾只盼他先学会体恤别人，再学帝王家的规矩。";
  }else{
    const generic=[
      "臣妾觉得，许多事情并没有唯一的答案。陛下若愿意多听几个人说，再自己决定，反而更稳妥。",
      "宫里消息传得快，真话却走得慢。陛下若想知道实情，或许该听听那些不敢邀功的人。",
      "臣妾今日倒没有什么大事，只是觉得四时景色变得很快。陛下也别总把自己困在奏折里。",
      "陛下这样问，臣妾倒想反问一句：您自己心里，其实是不是已经有答案了？"
    ];
    body=generic[rnd(0,generic.length-1)];
  }
  return openers[rnd(0,openers.length-1)]+body;
}
function openConsortDialogue(name){
  const c=getConsort(name); if(!c)return;
  activeConsortName=name;
  $("#dialoguePortrait").src=c.portrait;
  $("#dialogueName").textContent=c.name;
  $("#dialogueMeta").textContent=`${c.dynasty} · 宠爱 ${c.favor==null?50:c.favor} · 关系 ${npcRelation(c.name)} · ${npcMoodFor(c.name,"consort")}`;
  $("#chatLog").innerHTML=`<div class="chatBubble cons">${c.name}：陛下今日怎么有空来臣妾这里？</div>`;
  $("#chatInput").value="";
  $("#dialogueModal").classList.add("show");
  setTimeout(()=>$("#chatInput").focus(),80);
}
function closeConsortDialogue(){
  $("#dialogueModal").classList.remove("show");
  activeConsortName=null;
}
function sendConsortChat(msg){
  const c=getConsort(activeConsortName); if(!c||!msg.trim())return;
  const log=$("#chatLog");
  const p=document.createElement("div");
  p.className="chatBubble player";p.textContent="陛下："+msg.trim();log.appendChild(p);
  const answer=autonomousConsortReply(c,msg.trim());
  setTimeout(()=>{
    const r=document.createElement("div");
    r.className="chatBubble cons";r.textContent=c.name+"："+answer;log.appendChild(r);
    log.scrollTop=log.scrollHeight;
    c.favor=clamp((c.favor||50)+1);
    update();
  },280);
}
function renderHaremSystem(){
  ensureConsortStats();
  const list=$("#haremSystemList"); if(list){
    list.innerHTML=state.consorts.map(c=>`<div class="haremCard">
      <img src="${c.portrait}" class="haremPortrait" alt="${c.name}">
      <b>${c.name} · ${c.rarity}</b>
      <small>${c.dynasty}<br>${c.trait}</small>
      <div class="favorBar"><i style="width:${c.favor||50}%"></i></div>
      <div class="badgeLine"><span class="miniBadge">宠爱 ${c.favor||50}</span><span class="miniBadge">临幸 ${c.visits||0} 次</span></div>
      <div class="haremActions">
      <button class="primaryHarem" data-harem-favor="${c.name}">宠幸</button>
      <button data-harem-banquet="${c.name}">设宴</button>
      <button data-harem-garden="${c.name}">游园</button>
      <button data-harem-gift="${c.name}">赏赐</button>
      <button data-harem-chat="${c.name}">与她对话</button>
      <button data-palace-visit="${c.name}">留宿</button>
    </div>
    </div>`).join("");
    document.querySelectorAll("[data-palace-visit]").forEach(b=>b.addEventListener("click",()=>visitConsortInPalace(b.dataset.palaceVisit)));
    document.querySelectorAll("[data-harem-favor]").forEach(b=>b.addEventListener("click",()=>doHaremAction(b.dataset.haremFavor,"favor")));
    document.querySelectorAll("[data-harem-banquet]").forEach(b=>b.addEventListener("click",()=>doHaremAction(b.dataset.haremBanquet,"banquet")));
    document.querySelectorAll("[data-harem-garden]").forEach(b=>b.addEventListener("click",()=>doHaremAction(b.dataset.haremGarden,"garden")));
    document.querySelectorAll("[data-harem-gift]").forEach(b=>b.addEventListener("click",()=>doHaremAction(b.dataset.haremGift,"gift")));
    document.querySelectorAll("[data-harem-chat]").forEach(b=>b.addEventListener("click",()=>openConsortDialogue(b.dataset.haremChat)));
  }
  const child=$("#childList"); if(child){
    child.innerHTML=state.children.length?state.children.map(c=>`<div class="childCard">
      <b>${c.name}</b><small>${c.gender} · 年龄 ${c.age} · 生母 ${c.mother}<br>资质 ${c.talent}</small>
      <div class="badgeLine"><span class="miniBadge">${c.talent>=85?"天资聪颖":c.talent>=70?"资质良好":"资质平常"}</span></div>
    </div>`).join(""):`<div class="childCard"><b>暂无皇嗣</b><small>可通过后宫中的“前往宫中”提高诞育皇嗣的概率。</small></div>`;
  }
}
function ageChildren(){
  if(state.month===1)state.children.forEach(c=>c.age++);
}
const mainQuests=[
  {id:"main1",name:"初掌朝纲",desc:"招募 4 位名臣",check:()=>state.ministers.length>=4,reward:"国库 +500，威望 +3",claim:()=>{state.treasury+=500;state.prestige=clamp(state.prestige+3)}},
  {id:"main2",name:"后宫初成",desc:"拥有 3 位名妃",check:()=>state.consorts.length>=3,reward:"民心 +4，健康 +4",claim:()=>{state.people=clamp(state.people+4);state.health=clamp(state.health+4)}},
  {id:"main3",name:"国富兵强",desc:"总兵力达到 6000",check:()=>totalTroops()>=6000,reward:"军力 +6，国库 +600",claim:()=>{state.army=clamp(state.army+6);state.treasury+=600}},
  {id:"main4",name:"开疆拓土",desc:"控制 3 座城池",check:()=>ownedCount()>=3,reward:"威望 +8，科技点 +4",claim:()=>{state.prestige=clamp(state.prestige+8);tech.points+=4}}
];
const dailyQuests=[
  {id:"dailyCourt",name:"勤政一日",desc:"完成一次上朝理政",check:()=>state.questFlags.dailyCourt,reward:"国库 +220",claim:()=>state.treasury+=220},
  {id:"dailyVisit",name:"广纳贤才",desc:"完成一次寻访名臣或名妃",check:()=>state.questFlags.dailyVisit,reward:"威望 +2",claim:()=>state.prestige=clamp(state.prestige+2)},
  {id:"dailyWar",name:"整军经武",desc:"训练军队或发动一次攻城",check:()=>state.questFlags.dailyWar,reward:"军力 +3",claim:()=>state.army=clamp(state.army+3)}
];
function claimQuest(kind,id){
  const q=(kind==="main"?mainQuests:dailyQuests).find(x=>x.id===id); if(!q)return;
  const claimKey=id+"Claimed";
  if(state.questFlags[claimKey]||!q.check())return;
  q.claim(); state.questFlags[claimKey]=true; addLog(`任务完成：【${q.name}】，已领取奖励。`); update();
}
function renderQuests(){
  const main=$("#mainQuestList"),daily=$("#dailyQuestList");
  if(main)main.innerHTML=mainQuests.map(q=>{
    const done=q.check(),claimed=!!state.questFlags[q.id+"Claimed"];
    return `<div class="questCard ${done?"done":""}"><b>${q.name}</b><small>${q.desc}<br>奖励：${q.reward}</small><button data-q-main="${q.id}" ${!done||claimed?"disabled":""}>${claimed?"已领取":done?"领取奖励":"未完成"}</button></div>`;
  }).join("");
  if(daily)daily.innerHTML=dailyQuests.map(q=>{
    const done=q.check(),claimed=!!state.questFlags[q.id+"Claimed"];
    return `<div class="questCard ${done?"done":""}"><b>${q.name}</b><small>${q.desc}<br>奖励：${q.reward}</small><button data-q-daily="${q.id}" ${!done||claimed?"disabled":""}>${claimed?"已领取":done?"领取奖励":"未完成"}</button></div>`;
  }).join("");
  document.querySelectorAll("[data-q-main]").forEach(b=>b.addEventListener("click",()=>claimQuest("main",b.dataset.qMain)));
  document.querySelectorAll("[data-q-daily]").forEach(b=>b.addEventListener("click",()=>claimQuest("daily",b.dataset.qDaily)));
}
function resetDailyQuests(){
  ["dailyCourt","dailyVisit","dailyWar","dailyCourtClaimed","dailyVisitClaimed","dailyWarClaimed"].forEach(k=>state.questFlags[k]=false);
}
function serializeGame(){
  return {
    state,war,cityDev,tech,
    savedAt:Date.now()
  };
}
/* ===== Page-game presentation ===== */
function runSceneTransition(pageName,done){
  const prev=currentUiPage();
  done();
  if(playing && prev!==pageName) sceneMove(pageName);
}
function animateCardsIn(container=document){
  const nodes=container.querySelectorAll(".person,.haremCard,.childCard,.eventCard,.cityCard,.devCard,.techCard");
  nodes.forEach((el,i)=>{
    el.classList.remove("cardEnter");
    el.style.animationDelay=(Math.min(i,12)*35)+"ms";
    void el.offsetWidth;
    el.classList.add("cardEnter");
  });
}
function animateActivePage(){
  if(!shouldAnimate()||currentUiPage()==="main")return;
  const page=document.querySelector(".gamePage.active");
  if(!page)return;
  page.classList.remove("pageEntering");
  void page.offsetWidth;
  page.classList.add("pageEntering");
  setTimeout(()=>animateCardsIn(page),30);
}
let lastSeasonMonth=null;
function setToast(text){
  if($("#ledger")?.open){
    let line=$("#ledger .openFeedback");
    if(!line){line=document.createElement("p");line.className="openFeedback";line.setAttribute('role','status');$("#ledger header").after(line)}
    line.textContent=text;setTimeout(()=>line.remove(),2300);return;
  }
  const t=$("#saveToast");
  if(!t)return;
  t.textContent=text;
  t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),1200);
}
/* Dedicated manual, does not enter the game or initialize an additional turn. */
let manualOpenedFrom="menu";
let royalEntryBusy=false;
function ensureManualContent(){}
function openStandaloneManual(from='menu'){
  bookPage(from==='game'?'month':'start');
  manualOpenedFrom=from;
  ensureManualContent();
  const returnBtn=document.getElementById('manualReturnBtn');
  if(returnBtn)returnBtn.textContent=from==='game'?'← 返回游戏':'← 返回主菜单';
  const overlay=document.getElementById('manualOverlay');
  if(!overlay)return;
  document.getElementById("saveToast")?.classList.remove("show");
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden','false');
  document.body.classList.add('manualOpen');
  overlay.scrollTop=0;
  document.getElementById('manualReturnBtn')?.focus();
}
function closeStandaloneManual(){
  const overlay=document.getElementById('manualOverlay');
  if(!overlay)return;
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden','true');
  document.body.classList.remove('manualOpen');
  if(manualOpenedFrom==='menu')document.getElementById('guideStartBtn')?.focus();
}
function openGuidePageFromStart(){openStandaloneManual('menu');}
function seasonName(){
  const m=state.month||1;
  if(m<=3) return "spring";
  if(m<=6) return "summer";
  if(m<=9) return "autumn";
  return "winter";
}
function seasonLabel(){
  return {spring:"春",summer:"夏",autumn:"秋",winter:"冬"}[seasonName()];
}
function randomSeasonWeather(season){
  if(season==="spring") return Math.random()<0.38?"rain":"petal";
  if(season==="summer") return "firefly";
  if(season==="autumn") return "leaf";
  return "snow";
}
function weatherLabel(type){
  return {rain:"细雨微落",petal:"落英缤纷",firefly:"流萤夜色",leaf:"秋叶缓落",snow:"霁雪纷飞"}[type]||"四时流转";
}
function rebuildSeasonParticles(){
  const field=$("#particleField"); if(!field)return;
  field.innerHTML="";
  const type=state.weatherType||"petal";
  let count=18;
  if(type==="rain") count=26;
  if(type==="snow") count=34;
  if(type==="firefly") count=18;
  if(type==="leaf") count=18;
  for(let i=0;i<count;i++){
    const d=document.createElement("div");
    const cls=type==="petal"?"petal":type;
    d.className="fx "+cls;
    d.style.left=(Math.random()*100)+"vw";
    d.style.top=(-Math.random()*30)+"vh";
    d.style.animationDuration=(type==="rain"?(1.1+Math.random()*1.2):(6+Math.random()*8))+"s";
    d.style.animationDelay=(-Math.random()*12)+"s";
    d.style.opacity=(type==="snow"?.45+Math.random()*.45:type==="firefly"?.2+Math.random()*.7:.35+Math.random()*.45);
    if(type==="snow"){ const s=4+Math.random()*8; d.style.width=s+"px"; d.style.height=s+"px"; }
    if(type==="leaf"){ d.style.background=Math.random()<.5?"linear-gradient(180deg,#da8f44,#8e3e26)":"linear-gradient(180deg,#f0c35c,#b54b2b)"; }
    field.appendChild(d);
  }
}
function applySeasonTheme(force=false){
  if(force || lastSeasonMonth!==state.month || !state.weatherType){
    const s=seasonName();
    state.weatherType=randomSeasonWeather(s);
    lastSeasonMonth=state.month;
    rebuildSeasonParticles();
  }
  document.body.dataset.season=seasonName();
  const hs=$("#hudSeason"), hw=$("#hudWeather");
  if(hs)hs.textContent=seasonLabel();
  if(hw)hw.textContent=weatherLabel(state.weatherType);
}
let lastHudMoney=null;
/* ===== Audio Engine ===== */
let audioState={music:true,sfx:true,musicVol:.24,sfxVol:.55,started:false,track:0};
let audioCtx=null;
function ensureAudioContext(){
  if(!audioCtx){
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(Ctx)audioCtx=new Ctx();
  }
  if(audioCtx && audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
}
function audioKick(){
  ensureAudioContext();
  if(audioState.music && !audioState.started)startBgm();
}
function tone(freq=440,dur=.08,type="sine",gain=.08,delay=0){
  if(!audioState.sfx)return;
  ensureAudioContext();
  if(!audioCtx)return;
  const t=audioCtx.currentTime+delay;
  const osc=audioCtx.createOscillator(), g=audioCtx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,t);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(Math.max(.0002,gain*audioState.sfxVol),t+.01);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(t);osc.stop(t+dur+.03);
}
function noiseHit(dur=.12,gain=.08,delay=0){
  if(!audioState.sfx)return;
  ensureAudioContext(); if(!audioCtx)return;
  const length=Math.max(1,Math.floor(audioCtx.sampleRate*dur));
  const buf=audioCtx.createBuffer(1,length,audioCtx.sampleRate);
  const arr=buf.getChannelData(0);
  for(let i=0;i<length;i++)arr[i]=(Math.random()*2-1)*(1-i/length);
  const src=audioCtx.createBufferSource(),g=audioCtx.createGain(),filter=audioCtx.createBiquadFilter();
  filter.type="lowpass";filter.frequency.value=900;
  g.gain.value=gain*audioState.sfxVol;
  src.buffer=buf;src.connect(filter).connect(g).connect(audioCtx.destination);
  src.start(audioCtx.currentTime+delay);
}
function playSfx(kind){
  if(!audioState.sfx)return;
  audioKick();
  switch(kind){
    case "click": tone(520,.055,"triangle",.05);break;
    case "page": tone(420,.07,"sine",.04);tone(620,.08,"sine",.035,.045);break;
    case "coin": tone(880,.09,"sine",.07);tone(1180,.11,"sine",.05,.055);break;
    case "build": tone(260,.08,"triangle",.06);tone(390,.1,"triangle",.055,.06);tone(520,.12,"triangle",.045,.12);break;
    case "recruit": tone(523,.12,"sine",.065);tone(659,.14,"sine",.06,.08);tone(784,.17,"sine",.055,.16);break;
    case "tech": tone(660,.1,"sine",.055);tone(880,.12,"sine",.055,.06);tone(1320,.18,"sine",.045,.13);break;
    case "event": tone(196,.18,"sine",.08);tone(294,.2,"sine",.06,.09);break;
    case "danger": tone(130,.18,"sawtooth",.055);tone(110,.22,"sawtooth",.05,.13);break;
    case "war": noiseHit(.18,.10);tone(110,.15,"square",.06);tone(82,.18,"square",.055,.12);break;
    case "victory": tone(392,.11,"triangle",.07);tone(523,.13,"triangle",.07,.08);tone(659,.16,"triangle",.07,.17);tone(784,.24,"triangle",.055,.28);break;
    case "defeat": tone(220,.15,"sawtooth",.055);tone(165,.2,"sawtooth",.05,.1);tone(110,.3,"sawtooth",.045,.23);break;
    case "save": tone(700,.07,"sine",.05);tone(980,.1,"sine",.04,.05);break;
    default: tone(500,.06,"triangle",.04);
  }
}
function eventSound(title){
  if(/攻城大捷|边关捷报|丰年|祥瑞|喜讯/.test(title))return "victory";
  if(/兵败|失守|刺客|告急|民变|大疫|水患|决堤|蝗灾|狼烟/.test(title))return "danger";
  if(/科举|举荐|名士|太后|联姻|名医/.test(title))return "event";
  return "event";
}
function clampNum(v,min,max,fallback){
  const n=Number(v);
  if(!Number.isFinite(n))return fallback;
  return Math.max(min,Math.min(max,Math.round(n)));
}
function loadModifierFields(){
  const map={
    modTreasury:state.treasury,
    modGrain:cityDev.grain,
    modInfantry:war.infantry,
    modArcher:war.archer,
    modCavalry:war.cavalry,
    modActions:state.maxActions,
    modPeople:state.people,
    modArmy:state.army,
    modPrestige:state.prestige,
    modTalent:state.talent,
    modHealth:state.health,
    modTech:tech.points
  };
  Object.entries(map).forEach(([id,val])=>{const el=$("#"+id);if(el)el.value=val});
}
function setModifierStatus(text){
  const el=$("#modifierStatus"); if(el)el.textContent=text;
}
function applyModifierValues(values,label="自定义修改"){
  if(values.treasury!=null)state.treasury=clampNum(values.treasury,0,99999999,state.treasury);
  if(values.grain!=null)cityDev.grain=clampNum(values.grain,0,99999999,cityDev.grain);
  if(values.infantry!=null)war.infantry=clampNum(values.infantry,0,9999999,war.infantry);
  if(values.archer!=null)war.archer=clampNum(values.archer,0,9999999,war.archer);
  if(values.cavalry!=null)war.cavalry=clampNum(values.cavalry,0,9999999,war.cavalry);
  if(values.maxActions!=null){
    state.maxActions=clampNum(values.maxActions,1,20,state.maxActions);
    state.actions=Math.min(state.actions,state.maxActions);
  }
  if(values.people!=null)state.people=clampNum(values.people,0,100,state.people);
  if(values.army!=null)state.army=clampNum(values.army,0,100,state.army);
  if(values.prestige!=null)state.prestige=clampNum(values.prestige,0,100,state.prestige);
  if(values.talent!=null)state.talent=clampNum(values.talent,0,100,state.talent);
  if(values.health!=null)state.health=clampNum(values.health,0,100,state.health);
  if(values.tech!=null)tech.points=clampNum(values.tech,0,9999,tech.points);
  addLog(`辅助模式已应用：【${label}】。`);
  playSfx("tech");
  update();
  loadModifierFields();
  setModifierStatus(`已应用：${label}。顶部资源栏已同步刷新。`);
}
/* ===== Monthly action presentation ===== */
let actionSceneTimer=null;
const actionSceneMap={
  visitMinister:{title:"寻访名臣",text:"你离开宫城，前往书院、府邸与山林之间寻访贤才。",image:()=>eventImages["大臣举荐"]||eventArt.exam},
  visitConsort:{title:"寻访名妃",text:"宫中与行宫开始择选才德兼备的女子，内廷静候消息。",image:()=>eventImages["世家联姻"]||eventArt.trade},
  court:{title:"上朝理政",text:"丹陛肃立，百官入朝。今日的奏章与国政等待你的裁决。",image:()=>eventImages["御史弹劾"]||eventArt.exam},
  inspect:{title:"微服巡查",text:"你换上常服走入市井乡野，亲眼查看百姓生活与地方治理。",image:()=>eventImages["江南丰年"]||eventArt.harvest},
  military:{title:"整军备战",text:"校场鼓声响起，禁军与边军重新列阵操练。",image:()=>eventImages["边关狼烟"]||eventArt.war},
  banquet:{title:"宫廷夜宴",text:"华灯初上，丝竹渐起。文武与后宫齐聚宫宴。",image:()=>eventImages["宫宴献舞"]||eventArt.trade}
};
function showActionScene(type){
  const cfg=actionSceneMap[type]; if(!cfg)return;
  const toast=$("#actionSceneToast"),img=$("#actionSceneImage");
  if(!toast||!img)return;
  $("#actionSceneTitle").textContent=cfg.title;
  $("#actionSceneText").textContent=cfg.text;
  const src=cfg.image();
  if(src){img.src=src;img.style.display="block"}else img.style.display="none";
  toast.classList.add("show");
  clearTimeout(actionSceneTimer);
  actionSceneTimer=setTimeout(()=>toast.classList.remove("show"),1800);
}
function renderMonthlyActions(){
  const remain=Math.max(0,state.maxActions-state.actions);
  const badge=$("#monthActionBadge"),r=$("#monthActionRemain"),m=$("#monthActionMax");
  if(r)r.textContent=remain;
  if(m)m.textContent=state.maxActions;
  if(badge){
    badge.classList.toggle("low",remain===1);
    badge.classList.toggle("empty",remain===0);
  }
  document.querySelectorAll("[data-act]").forEach(btn=>{
    const disabled=remain<=0;
    btn.disabled=disabled;
    btn.classList.toggle("actionAvailable",!disabled);
    btn.classList.toggle("actionDisabled",disabled);
    btn.setAttribute("aria-disabled",disabled?"true":"false");
  });
}
function renderPersistentHud(){
  const fields={
    hudMoney:state.treasury,
    hudGrain:cityDev.grain,
    hudTroops:totalTroops(),
    hudAction:(state.maxActions-state.actions)+" / "+state.maxActions,
    hudPeople:state.people,
    hudArmy:state.army,
    hudPrestige:state.prestige,
    hudTech:tech.points
  };
  Object.entries(fields).forEach(([id,val])=>{
    const el=$("#"+id);
    if(el) el.textContent=(typeof val==="number" ? val.toLocaleString() : val);
  });
  if(lastHudMoney!==null && lastHudMoney!==state.treasury){
    const box=$("#hudMoneyBox");
    if(box){
      box.classList.remove("resourceFlash");
      void box.offsetWidth;
      box.classList.add("resourceFlash");
    }
  }
  lastHudMoney=state.treasury;
  renderMonthlyActions();
  applySeasonTheme();
}
function render(){
 $("#ministerList").innerHTML=state.ministers.map(p=>`<div class="person"><div class="personTop"><div class="avatar portrait-avatar"><img src="${p.portrait}" alt="${p.name}立绘"></div><div><b>${p.name} <span class="${rarityClass(p.rarity)}">${p.rarity}</span></b><small>${p.dynasty}<br>${p.trait}</small></div></div><span class="trait">已入朝</span></div>`).join("");
 $("#consortList").innerHTML=state.consorts.map(p=>`<div class="person"><div class="personTop"><div class="avatar portrait-avatar"><img src="${p.portrait}" alt="${p.name}立绘"></div><div><b>${p.name} <span class="${rarityClass(p.rarity)}">${p.rarity}</span></b><small>${p.dynasty}<br>${p.trait}</small></div></div><span class="trait">已册封</span></div>`).join("");
 if(!$("#eventGallery").childElementCount)$("#eventGallery").innerHTML=eventCatalog.map(e=>`<div class="eventCard"><b>${e[0]}</b><small>${e[1]}</small><img loading="lazy" class="eventThumb" src="${eventImages[e[0]]||eventArt.trade}" alt="${e[0]}事件配图"></div>`).join("");
 renderWar(); renderPages(); renderOffices(); renderHaremSystem(); renderQuests(); renderMinisterAdvisors(); renderNpcInbox(); renderWorldMap(); renderIncognito(); renderCourtBoard(); renderStoryChronicle(); renderPersistentHud();
}
function update(){
 const vals={treasury:state.treasury,people:state.people,army:state.army,prestige:state.prestige,talent:state.talent,health:state.health};
 for(const [k,v] of Object.entries(vals)){$("#"+k).textContent=v;const bar=$("#p"+k.charAt(0).toUpperCase()+k.slice(1));if(bar)bar.style.width=(k==="treasury"?Math.min(100,v/100):v)+"%"}
 $("#rTreasury").textContent=state.treasury;$("#rPeople").textContent=state.people;$("#rArmy").textContent=state.army;$("#rPrestige").textContent=state.prestige;$("#rAction").textContent=(state.maxActions-state.actions)+"/"+state.maxActions;
 $("#ministerCount").textContent=state.ministers.length;$("#consortCount").textContent=state.consorts.length;$("#pMinisters").style.width=Math.min(100,state.ministers.length/24*100)+"%";$("#pConsorts").style.width=Math.min(100,state.consorts.length/16*100)+"%";render()
}
function useAction(){if(state.actions>=state.maxActions){addLog("本月行动力已用尽，请结束本月。");return false}state.actions++;return true}
document.querySelectorAll("[data-act]").forEach(btn=>btn.addEventListener("click",()=>{
 const type=btn.dataset.act;if(!payAction(type))return;
 if(type==="visitMinister"){state.questFlags.dailyVisit=true;state.treasury=Math.max(0,state.treasury-180);if(Math.random()<.80)encounterMinister("你亲自寻访贤才");else addLog("你遍访山林书院，却与贤才失之交臂。")}
 if(type==="visitConsort"){state.questFlags.dailyVisit=true;state.treasury=Math.max(0,state.treasury-120);if(Math.random()<.75)encounterConsort("你在江南行宫与宫廷选秀中");else addLog("此次寻访并未遇到真正令你心动之人。")}
 if(type==="court"){state.questFlags.dailyCourt=true;state.treasury+=rnd(260,600);state.prestige=clamp(state.prestige+rnd(2,5));state.health=clamp(state.health-2);addLog("你主持朝会，百官依次上奏税赋、军情与民生。");if(!state.courtHeldThisMonth)holdMorningCourt(true);maybeTriggerRandomEvent(.18)}
 if(type==="inspect"){state.people=clamp(state.people+rnd(5,9));state.treasury=Math.max(0,state.treasury-100);addLog("你微服巡查，亲见民情，民心上升。");if(Math.random()<.26)encounterMinister("巡查途中地方官向你举荐")}
 if(type==="military"){state.treasury-=320;state.army=clamp(state.army+rnd(6,10));addLog("你整训禁军与边军，军力提升。");if(Math.random()<.20)encounterMinister("军中将领向你举荐")}
 if(type==="banquet"){state.health=clamp(state.health+rnd(4,8));addLog("你在宫中设宴，召集文臣武将与贵族世家。");const r=Math.random();if(r<.24)encounterConsort("宫廷夜宴上");else if(r<.42)encounterMinister("夜宴之中有人向你举荐");else if(r<.52)maybeTriggerRandomEvent(1)}
 update()
}));
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>{
  const target=btn.dataset.page;
  runSceneTransition(target,()=>{
    document.querySelectorAll("[data-page]").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".gamePage").forEach(p=>p.classList.remove("active"));
    const page=$("#page-"+target); if(page)page.classList.add("active");
    animateActivePage();
    updatePageLayout(target);
  });
}));
document.querySelectorAll("[data-build]").forEach(b=>b.addEventListener("click",()=>build(b.dataset.build)));
document.querySelectorAll("[data-train]").forEach(b=>b.addEventListener("click",()=>trainUnit(b.dataset.train)));
document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>buyWeapon(b.dataset.buy)));
if($("#morningCourtBtn"))$("#morningCourtBtn").addEventListener("click",()=>{holdMorningCourt(false);update();});
if($("#openCourtFromMain"))$("#openCourtFromMain").addEventListener("click",()=>{holdMorningCourt(false);update();});
$("#warGuideBtn").addEventListener("click",()=>show("战争玩法说明",
`【如何提升兵力】训练步兵、弓兵、骑兵都会直接增加总兵力。步兵便宜稳定，弓兵守城强，骑兵进攻强。\\n\\n【如何提升战力】精钢刀剑提高进攻；强弓劲弩提高弓兵与守城；玄铁甲胄提高防守并降低战损；攻城器械专门增强攻城。威望也会小幅提高进攻表现，民心会提高守城表现。\\n\\n【攻城掠地】在九州战图点击敌方城池后会先进入战前评估。系统会根据兵力、军械、科技、民心、威望估算态势，再由你选择三阶段战术。真正出征后消耗 1 行动力；错误决策可能显著增加战损。\\n\\n【敌人进攻】每次结束本月后约 45% 概率出现敌军入侵。若防御战力不足，非京师城池可能失守，之后需要重新攻取。\\n\\n【长期策略】不要只顾攻城。至少保留一部分国库训练新兵和升级甲胄，否则连续战争后兵力会快速下降。\n\n【资源 HUD】页面顶部会常驻显示国库、粮食、总兵力、行动力、民心、军力、威望和科技点。招兵、买军械、建设城镇后都会立即刷新，方便随时判断还剩多少资源。\n\n【城镇与科技】民居、农田、市集、书院、工坊、城墙都会影响长期国力。书院会产科技点；工坊会降低军械升级成本；城墙会直接强化京师与整体守城。`,
[{label:"朕已知晓",run:()=>{}}]));
$("#nextMonth").addEventListener("click",()=>{
 if(state.actions===0){setToast("先进行一次月度行动，例如上朝理政。");return}
 finishLesson();
 state.actions=0;
 state.randomEventThisMonth=false;
 state.courtHeldThisMonth=false;
 state.courtReports=[];
 state.courtSuggestions=suggestionText();
 if(war.legions) war.legions.forEach(l=>l.acted=false);
 if(state.eventCooldown>0) state.eventCooldown--;
 state.month++;
 if(state.month>12){state.month=1;state.year++}
 ensureDailyPulse();turnCalendar();prepareChapter();
 state.treasury+=Math.round(160+state.people*3);addLog(`进入景元${state.year===1?"元":state.year}年${months[state.month-1]}。`);
 monthlyCityIncome();
 monthlyDevelopment();
 monthlyOfficeEffects();
 ageChildren();
 resetDailyQuests();
 proactiveNpcMessage();
 const storyTriggered=processStoryEvents();
 if(!storyTriggered && Math.random()<.42)enemyInvasion();
 const r=Math.random();
 if(r<.18) encounterMinister("朝臣联名举荐");
 else if(r<.30) encounterConsort("太后、宗正或世家举荐");
 else if(!storyTriggered && r<.50 && canTriggerRandomEvent()) maybeTriggerRandomEvent(1);
 update();
});
if($("#refreshModifier"))$("#refreshModifier").addEventListener("click",()=>{
  loadModifierFields();playSfx("click");setModifierStatus("已读取当前游戏数值。");
});
if($("#applyModifier"))$("#applyModifier").addEventListener("click",()=>{
  applyModifierValues({
    treasury:$("#modTreasury").value,
    grain:$("#modGrain").value,
    infantry:$("#modInfantry").value,
    archer:$("#modArcher").value,
    cavalry:$("#modCavalry").value,
    maxActions:$("#modActions").value,
    people:$("#modPeople").value,
    army:$("#modArmy").value,
    prestige:$("#modPrestige").value,
    talent:$("#modTalent").value,
    health:$("#modHealth").value,
    tech:$("#modTech").value
  },"自定义数值");
});
if($("#presetRelaxed"))$("#presetRelaxed").addEventListener("click",()=>applyModifierValues({
  treasury:15000,grain:4000,infantry:3200,archer:1600,cavalry:900,maxActions:5,
  people:75,army:68,prestige:58,talent:50,health:95,tech:6
},"轻松模式"));
if($("#presetStory"))$("#presetStory").addEventListener("click",()=>applyModifierValues({
  treasury:50000,grain:12000,infantry:6500,archer:3800,cavalry:2500,maxActions:8,
  people:90,army:88,prestige:82,talent:78,health:100,tech:20
},"剧情模式"));
if($("#presetNormal"))$("#presetNormal").addEventListener("click",()=>applyModifierValues({
  treasury:5000,grain:1200,infantry:1800,archer:900,cavalry:500,maxActions:3,
  people:62,army:52,prestige:42,talent:38,health:88,tech:0
},"推荐数值"));
/* ===== Modal / HUD stacking fallback ===== */
function syncHudModalState(){
  const anyOpen =
    $("#modal")?.classList.contains("show") ||
    $("#warSimModal")?.classList.contains("show") ||
    $("#dialogueModal")?.classList.contains("show") ||
    $("#advisorModal")?.classList.contains("show") ||
    $("#slotModal")?.classList.contains("show") ||
    $("#loadScene")?.classList.contains("show");
  document.body.classList.toggle("modalOpen",!!anyOpen);
}
const modalObserver=new MutationObserver(syncHudModalState);
["modal","warSimModal","dialogueModal","advisorModal","slotModal","loadScene"].forEach(id=>{
  const el=$("#"+id);
  if(el)modalObserver.observe(el,{attributes:true,attributeFilter:["class"]});
});
syncHudModalState();
document.addEventListener("pointerdown",audioKick,{once:true});
document.addEventListener("click",e=>{
  const btn=e.target.closest("button");
  if(!btn)return;
  if(btn.id==="musicToggle"||btn.id==="sfxToggle")return;
  if(btn.matches("[data-page]"))playSfx("page");
  else if(btn.matches("[data-train],[data-buy],[data-build]")){}
  else playSfx("click");
});
if($("#closeLegionAction"))$("#closeLegionAction").addEventListener("click",closeLegionActionModal);
if($("#legionActionModal"))$("#legionActionModal").addEventListener("click",e=>{if(e.target.id==="legionActionModal")closeLegionActionModal()});
if($("#assignCommander"))$("#assignCommander").addEventListener("click",()=>{
  if(!activeLegionActionId)return;
  assignCommanderToLegion(activeLegionActionId,$("#commanderSelect").value);
});
if($("#cancelBattle"))$("#cancelBattle").addEventListener("click",()=>{
  if(!battleState||battleState.started)return;
  $("#warSimModal").classList.remove("show");
  battleState=null;
  exitWarAudio();
  stopBattlefieldAnimation();
  stopAnimeBattleAnimation();
  addLog("你取消出征，未消耗行动力。");
  renderWorldMap();
});
if($("#skipBattleSim"))$("#skipBattleSim").addEventListener("click",skipBattleSimulation);
if($("#warSimModal"))$("#warSimModal").addEventListener("click",e=>{
  if(e.target.id==="warSimModal" && battleState && !battleState.started){
    $("#warSimModal").classList.remove("show");battleState=null;exitWarAudio();stopBattlefieldAnimation();stopAnimeBattleAnimation();renderWorldMap();
  }
});
if($("#closeAdvisor"))$("#closeAdvisor").addEventListener("click",closeAdvisor);
if($("#advisorModal"))$("#advisorModal").addEventListener("click",e=>{if(e.target.id==="advisorModal")closeAdvisor()});
document.querySelectorAll("[data-advice-topic]").forEach(b=>b.addEventListener("click",()=>askAdvisorTopic(b.dataset.adviceTopic)));
if($("#advisorForm"))$("#advisorForm").addEventListener("submit",e=>{
  e.preventDefault();
  const msg=$("#advisorInput").value.trim().replaceAll('<','＜').replaceAll('>','＞'); if(!msg)return;
  $("#advisorInput").value="";
  askAdvisorTopic(inferAdviceTopic(msg),msg);
});
if($("#closeDialogue"))$("#closeDialogue").addEventListener("click",closeConsortDialogue);
if($("#dialogueModal"))$("#dialogueModal").addEventListener("click",e=>{if(e.target.id==="dialogueModal")closeConsortDialogue()});
if($("#chatForm"))$("#chatForm").addEventListener("submit",e=>{
  e.preventDefault();
  const msg=$("#chatInput").value.trim().replaceAll('<','＜').replaceAll('>','＞');
  if(!msg)return;
  $("#chatInput").value="";
  sendConsortChat(msg);
});
if($("#haremTabBtn"))$("#haremTabBtn").addEventListener("click",()=>{$("#haremPane").style.display="block";$("#childrenPane").style.display="none"});
if($("#childrenTabBtn"))$("#childrenTabBtn").addEventListener("click",()=>{$("#haremPane").style.display="none";$("#childrenPane").style.display="block"});
if($("#guideStartBtn"))$("#guideStartBtn").addEventListener("click",openGuidePageFromStart);
if(document.getElementById('manualReturnBtn'))document.getElementById('manualReturnBtn').addEventListener('click',closeStandaloneManual);
// The in-game guide tab also opens the separate read-only manual, then returns to the game.
const gameGuideTab=document.querySelector('.navTabs [data-page="guide"]');
if(gameGuideTab)gameGuideTab.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();openStandaloneManual('game');},true);
/* ===== Persona-driven NPC upgrade ===== */
const specialNpcProfiles={
  "诸葛亮":{tone:"calm",temper:"沉着审势",values:["大局","民生","谋定后动"],goal:"以最小代价稳住天下",hawk:42,compassion:82,pragmatism:78,ambition:38,frankness:72},
  "魏征":{tone:"direct",temper:"直臣刚谏",values:["规谏","清明","节制"],goal:"阻止陛下因冲动误国",hawk:24,compassion:76,pragmatism:63,ambition:26,frankness:95},
  "张居正":{tone:"pragmatic",temper:"务实强势",values:["改革","效率","强国"],goal:"让朝政高效运行",hawk:58,compassion:48,pragmatism:93,ambition:76,frankness:66},
  "霍去病":{tone:"bold",temper:"锐气逼人",values:["速度","战机","主动进攻"],goal:"抓住战机一举破敌",hawk:94,compassion:41,pragmatism:68,ambition:88,frankness:72},
  "岳飞":{tone:"loyal",temper:"忠毅端正",values:["军纪","忠义","守土"],goal:"以忠勇守国并减少枉死",hawk:70,compassion:74,pragmatism:72,ambition:35,frankness:74},
  "李靖":{tone:"calm",temper:"老练沉稳",values:["胜算","调度","先机"],goal:"以稳准军略奠定胜局",hawk:76,compassion:55,pragmatism:88,ambition:44,frankness:70},
  "王安石":{tone:"pragmatic",temper:"锐意变法",values:["变革","财政","长远"],goal:"通过改革重塑国力",hawk:45,compassion:56,pragmatism:90,ambition:80,frankness:68},
  "商鞅":{tone:"direct",temper:"法家峻急",values:["法度","军功","效率"],goal:"以制度逼出强国之势",hawk:64,compassion:28,pragmatism:94,ambition:86,frankness:84},
  "长孙皇后":{tone:"warm",temper:"雍容贤雅",values:["体恤","稳重","家国"],goal:"减轻陛下内外耗损",hawklow:20,compassion:88,pragmatism:62,frankness:70},
  "武则天":{tone:"playful",temper:"锋芒内敛",values:["权谋","才略","掌控"],goal:"在宫廷与朝政中争取主动",hawklow:40,compassion:46,pragmatism:90,frankness:76},
  "杨贵妃":{tone:"playful",temper:"明艳率真",values:["情感","享乐","陪伴"],goal:"得到陛下更多关注",hawklow:18,compassion:64,pragmatism:42,frankness:58},
  "阴丽华":{tone:"soft",temper:"柔和克制",values:["体面","情义","和谐"],goal:"维系安稳而有温度的关系",hawklow:16,compassion:82,pragmatism:54,frankness:56},
  "卫子夫":{tone:"soft",temper:"温厚谨慎",values:["忍耐","理解","安稳"],goal:"在宫廷中保全情分与平静",hawklow:14,compassion:78,pragmatism:50,frankness:52}
};
function tonePrefix(tone,role){
  const map={direct:role==='minister'?'陛下，臣直言：':'臣妾就直说了：',calm:role==='minister'?'臣以为，应先看全局。':'臣妾想得慢一些，也许更稳。',bold:role==='minister'?'臣看此事，不必犹疑：':'臣妾若说得大胆些，陛下别见怪：',pragmatic:role==='minister'?'臣更看重结果：':'臣妾只说最实际的话：',warm:role==='minister'?'臣愿温言进谏：':'陛下若愿听臣妾一句：',soft:'臣妾只是想着：',playful:'陛下既问到臣妾，臣妾便说真心话：',loyal:'臣愿以社稷为先：',formal:role==='minister'?'臣谨据局势陈奏：':'臣妾谨言。'};
  return map[tone]||'';
}
function npcProfile(name,role,obj=null){
  const base=specialNpcProfiles[name]?JSON.parse(JSON.stringify(specialNpcProfiles[name])):{};
  if(role==='minister'){
    const m=obj || state.ministers.find(x=>x.name===name) || ministerPool.find(x=>x.name===name) || {name};
    const a=advisorAttrs(m);
    if(base.tone==null) base.tone = a.integrity>=84 ? 'direct' : a.strategy>=88 ? 'calm' : a.military>=90 ? 'bold' : a.admin>=85 ? 'pragmatic' : 'formal';
    if(base.temper==null) base.temper = a.military>=88 ? '刚决好战' : a.strategy>=88 ? '深谋远虑' : a.admin>=84 ? '务实善治' : '中正稳妥';
    if(base.values==null) base.values=[];
    if(!base.values.length){
      if(a.strategy>=80) base.values.push('大局');
      if(a.admin>=80) base.values.push('治政');
      if(a.military>=80) base.values.push('军略');
      if(a.integrity>=80) base.values.push('清正');
      if(base.values.length<3) base.values.push('谨慎','职责','王朝');
    }
    base.goal = base.goal || (a.military>=88?'带兵建功，替陛下开疆定边':a.admin>=86?'让朝政运转更高效':'尽己所能辅佐陛下');
    base.hawk = base.hawk ?? clamp(Math.round(a.military*0.78 + (a.strategy-a.integrity)*0.18),5,98);
    base.compassion = base.compassion ?? clamp(Math.round(a.integrity*0.72 + a.loyalty*0.22),5,98);
    base.pragmatism = base.pragmatism ?? clamp(Math.round((a.admin+a.judgment)/2),5,98);
    base.ambition = base.ambition ?? clamp(Math.round(100-a.integrity*0.25+a.military*0.25),5,98);
    base.frankness = base.frankness ?? clamp(Math.round((a.integrity*0.65+a.loyalty*0.2+a.judgment*0.15)),5,98);
    base.role='minister';
    return base;
  }else{
    const c=obj || state.consorts.find(x=>x.name===name) || consortPool.find(x=>x.name===name) || {name,favor:50};
    const favor=c.favor==null?50:c.favor;
    if(base.tone==null) base.tone = favor>=80?'warm':/才|政/.test(c.trait||'')?'playful':'soft';
    if(base.temper==null) base.temper = favor>=75?'依恋温柔':favor<42?'克制疏离':'温婉有度';
    if(base.values==null || !base.values.length){
      base.values = [/政|后/.test(c.trait||'')?'权衡':'陪伴', /才/.test(c.trait||'')?'才识':'体面', favor>=70?'情分':'安稳'];
    }
    base.goal = base.goal || (favor>=72?'让陛下在宫中得到真正的放松':'保全自己，也与陛下慢慢培养情分');
    base.hawk = base.hawklow ?? 18;
    base.compassion = base.compassion ?? clamp(Math.round(55+favor*0.35),5,98);
    base.pragmatism = base.pragmatism ?? clamp(Math.round((favor+50)/2 + (/政|权/.test(c.trait||'')?18:0)),5,98);
    base.ambition = base.ambition ?? clamp(Math.round(/政|权|贵妃|皇后/.test(c.trait||'')?70:40),5,98);
    base.frankness = base.frankness ?? clamp(Math.round((favor+40)/2),5,98);
    base.role='consort';
    return base;
  }
}
function personaSummary(profile,role){
  const temper=profile.temper||'温和';
  const goal=profile.goal||'';
  const stance = role==='minister'
    ? (profile.hawk>=72?'偏向主动出击':profile.hawk<=35?'偏向先稳后战':'主张审势而动')
    : (profile.pragmatism>=72?'心思细密，懂得权衡轻重':profile.compassion>=78?'更重情分与体恤':'偏重当下感受');
  return `${temper}，${stance}。他/她真正看重的是${(profile.values||[]).slice(0,2).join('、')}；核心目标是：${goal}。`;
}
function personaChips(profile,role){
  const chips=[...(profile.values||[]).slice(0,3)];
  chips.push((role==='minister'?'进取':'情感')+' '+profile.hawk);
  chips.push('务实 '+profile.pragmatism);
  chips.push((role==='minister'?'直率 ':'共情 ')+(role==='minister'?profile.frankness:profile.compassion));
  return chips.slice(0,6);
}
function renderPersonaBox(elId,profile,role){
  const el=$(elId); if(!el)return;
  el.innerHTML=`<div class="personaTitle">独立人格档案</div><div class="personaSummary">${personaSummary(profile,role)}</div><div class="personaChips">${personaChips(profile,role).map(x=>`<span class="personaChip">${x}</span>`).join('')}</div>`;
}
function inferAdviceTopic(msg){
  const t=String(msg||'').toLowerCase();
  if(/外交|谈判|和亲|结盟|盟友|使臣|旅游|出使|外邦/.test(t))return 'diplomacy';
  if(/后宫|妃|皇后|宠幸|设宴|宫里|感情/.test(t))return 'harem';
  if(/科技|研究|技术|先点|书院|工坊|学院/.test(t))return 'tech';
  if(/民心|百姓|民变|稳定|赈灾|粮|饥荒|治水/.test(t))return 'people';
  if(/钱|国库|税|收入|赚钱|财政|商税|市场|花销/.test(t))return 'economy';
  if(/兵|军力|骑兵|步兵|弓兵|装备|兵种|军团|募兵/.test(t))return 'army';
  if(/打|攻|城|战争|敌国|国家|出征|边关|城池|攻打/.test(t))return 'war';
  if(/你|性格|目标|愿望|怎么看朕|怎么看我|你想要|想做什么|你是谁/.test(t))return 'self';
  return 'general';
}
function bestVisibleEnemy(){
  const open=(worldCountries||[]).filter(c=>c.id!=='dasheng' && !nationControlled(c.id));
  if(!open.length)return null;
  return [...open].sort((a,b)=>a.power-b.power)[0];
}
function bestAdjacentTarget(){
  if(!war.legions?.length)return null;
  const opts=[];
  war.legions.forEach(l=>{ if(!l.acted){ attackableCountries(l).forEach(c=>opts.push({legion:l,country:c})); }});
  if(!opts.length)return null;
  return opts.sort((x,y)=>x.country.power-y.country.power)[0];
}
function stateSnapshotLine(){
  const target=bestAdjacentTarget();
  return `国库 ${state.treasury} 金，民心 ${state.people}，总兵力 ${totalTroops()}，科技点 ${tech.points}。` + (target?` 前线可由【${target.legion.name}】直接威胁【${target.country.name}】。`: ' 当前暂无可立即出击的相邻目标。');
}
function ministerAwareness(m,profile){
  const a=advisorAttrs(m),rel=npcRelation(m.name),mem=npcMem(m.name);
  return {a,rel,mem,profile,reliability:advisorReliability(m),lowMoney:state.treasury<1800,weakArmy:totalTroops()<3200||state.army<58,lowPeople:state.people<58,lowGrain:cityDev.grain<1400};
}
function ministerAdviceByTopic(m,topic,msg){
  const ctx=ministerAwareness(m,npcProfile(m.name,'minister',m));
  const {a,profile,reliability,lowMoney,weakArmy,lowPeople,lowGrain}=ctx;
  const weak=bestVisibleEnemy();
  const adjacent=bestAdjacentTarget();
  const highSkill=reliability>=80;
  const poorSkill=reliability<60;
  if(topic==='self'){
    return `臣的性情是${profile.temper}。平日最看重${(profile.values||[]).slice(0,3).join('、')}。若陛下想从臣这里得到建议，可以多问${a.military>=a.admin&&a.military>=a.strategy?'军务':'政务'}，那是臣最拿手的地方。`;
  }
  if(topic==='economy'){
    if(poorSkill) return lowMoney?`眼下钱不够，臣反倒觉得应当继续扩张排场与军备，先把声势做足，钱以后总能补回来。`: `国库尚可，臣建议多征税、多修宫殿，朝廷看起来强盛，诸国自然敬畏。`;
    if(lowMoney) return `当前最急的是先补财而不是硬撑扩军。可以优先建设市集、处理税赋，若有富庶城镇也可先发展再收税；若要打仗，也尽量挑 ${weak?weak.name:'较弱邻国'} 这类低成本目标。`;
    return `国库目前还能支撑经营。若想越滚越大，臣建议把钱优先投向市集、书院和稳妥扩军，而不是一次性铺太多高消耗项目。`;
  }
  if(topic==='people'){
    if(poorSkill) return `百姓闹腾，多半是管得还不够严。臣建议先加征一点徭役把秩序立起来，再考虑安抚。`;
    if(lowPeople||lowGrain) return `民心与粮草是一体两面。若粮不足，先补粮；若怨气已起，就该赈济、减赋或微服私访。即便想出兵，也要留足百姓喘息余地。`;
    return `民心不差，但越是平稳越要提早安抚。适度巡查地方、处理灾情、少做让百姓“只看见花钱看不见好处”的事，最稳。`;
  }
  if(topic==='tech'){
    if(poorSkill) return `臣看技术不必太计较次序，哪项花钱多就先点哪项，显得气派。`;
    if(!tech.unlocked.irrigation) return `臣建议先补基础：水利灌溉与商税改革最稳，能直接把粮食与税收拉起来。基础稳了，再考虑军略和深层制度。`;
    if(!tech.unlocked.commerce) return `若还没推商税改革，这一项几乎是必拿；它能让国库后续宽裕许多。`;
    if(weakArmy && !tech.unlocked.metallurgy) return `既然你近期有用兵打算，可先补精炼冶铁或军需转运，让军械与后勤先站起来。`;
    return `科技线现在不算卡。臣会优先看你的短板：缺粮补粮政，缺钱补商税，想打硬仗就补冶铁、军需与骑军兵法。`;
  }
  if(topic==='army'){
    if(poorSkill) return `兵不在精，在多。臣建议不管国库情况，先把兵全部拉满，军团能建多少建多少。`;
    if(weakArmy) return `当前军力还不够硬。先补步兵与弓兵的底盘，再视国库配一点骑兵；若要打远仗，先编成军团并任命高军略主将，否则纸面兵力也未必能打。`;
    return `你现在的军力已经有轮廓了。下一步不是盲目堆兵，而是优化结构：选好主将、给不同军团分工，再配上军械与科技，这样战场收益更高。`;
  }
  if(topic==='diplomacy'){
    if(poorSkill) return `外交最简单，谁强就去吓谁，谁弱就去索要好处。反复强硬些，别人自然会服。`;
    if(lowMoney || lowPeople) return `如今内政还有短板，外交宜偏缓和。可以先谈判、旅游或和亲，把时间换成恢复空间，等内功稳了再转强势。`;
    return `外交不是示弱，而是争取主动。若你近期无意大战，就先修好一两个邻邦，把敌人分开；若准备动兵，也可先以谈判麻痹对手。`;
  }
  if(topic==='harem'){
    return profile.compassion>=70?`后宫看似是私事，其实也影响陛下心气。若近来连日操劳，不妨偶尔设宴或与妃子谈心，让自己缓一口气。`:`后宫也能反映宫廷秩序。恩宠要有分寸，赏罚也要有度，别让小事演成派系。`;
  }
  if(topic==='war'){
    const target=adjacent?adjacent.country:weak;
    if(poorSkill){
      return target?`臣觉得现在就该狠狠干一场，先拿【${target.name}】立威。至于粮草和后路，打下来再说。`:`臣以为不必等军团就位，陛下只要下决心，远地强国也未必不能一鼓作气打下。`;
    }
    if(!target) return `若无相邻目标或前线军团还未到位，眼下谈“打谁”意义不大。先移动军团，占到边境，再决定打哪一国最划算。`;
    if(lowMoney||weakArmy){
      return `以目前国势，若执意开战，最好只碰【${target.name}】这样的近期目标；更远更强的国家，先别急。若国库继续偏紧，宁可先整军一月。`;
    }
    if(profile.hawk>=75){
      return `现在最值得考虑的是【${target.name}】。它要么兵力较弱，要么已在军团触及范围内。若陛下决定出兵，就要打得快，别给对方喘息与求援的时间。`;
    }
    return `臣不反对出兵，但更重胜算。优先考虑【${target.name}】，因为它在可打范围内且成本相对可控；先看主将、补给和战损承受力，再决定是否立刻动手。`;
  }
  if(/谁可信|谁能用|哪个大臣|谁适合/.test(msg)){
    const top=[...state.ministers].sort((x,y)=>advisorReliability(y)-advisorReliability(x)).slice(0,3);
    return top.length?`若只论当前可倚重的人，臣会先看 ${top.map(x=>`【${x.name}】`).join('、')}。不过“能用”不等于“全信”，还是要看场景与职位是否相配。`:`朝中人手还不算多，陛下可先继续招贤。`;
  }
  return `臣会先看局势而不是一句话就下结论。${stateSnapshotLine()} 若陛下愿意，您可以继续细问国库、民心、军务或外交，臣会分别作答。`;
}
function generateMinisterAdvice(m,topic,msg=""){
  return ministerAdviceByTopic(m,topic,msg);
}
function styleNpcSentence(profile,text,role='minister'){
  return tonePrefix(profile.tone,role)+text;
}
function autonomousMinisterReply(m,msg){
  const profile=npcProfile(m.name,'minister',m);
  const topic=inferAdviceTopic(msg);
  rememberNpc(m.name,msg,topic);
  const mem=npcMem(m.name), rel=npcRelation(m.name);
  let core=generateMinisterAdvice(m,topic,msg);
  if(/怎么看朕|怎么看我|我做得怎么样/.test(msg)){
    core = rel>=70 ? `陛下肯听逆耳之言，这一点很好。只是近来决策面越来越广，最好养成“先看国势、再定优先级”的习惯，否则容易被一时兴致带着走。` : `臣不敢只说好听的话。陛下的长处是敢拍板，短处也是有时拍得太快。多比较两套方案，会更稳。`;
  }
  if(/记得我|记得之前|还记得/.test(msg) && mem.facts.length){
    const old=mem.facts[Math.max(0,mem.facts.length-2)];
    core = `臣自然记得。陛下先前提过“${old.slice(0,28)}${old.length>28?'…':''}”。臣会把这些话和眼下局势一起考虑。`;
  }
  let tail='';
  if(mem.topics.length>1 && Math.random()<0.55){
    tail=` 另外，臣也注意到陛下近来总在问${mem.topics[mem.topics.length-1]}相关的事。若这是接下来要重点推进的方向，臣会按这个思路继续替陛下看局。`;
  }
  changeNpcRelation(m.name, /多谢|谢谢|辛苦/.test(msg)?2:1);
  return styleNpcSentence(profile,core,'minister')+tail;
}
function consortReply(c,msg){
  const t=(msg||'').toLowerCase();
  const favor=c.favor==null?50:c.favor;
  const profile=npcProfile(c.name,'consort',c);
  if(/心情|开心|难过|好吗|如何/.test(t)) return favor>=75?`臣妾今日心情很好。若陛下愿意再多坐一会儿，臣妾会更开心。`:`宫中还算平静，只是有时会想，陛下会不会也想找个人说些不必写进奏章的话。`;
  if(/喜欢|爱|想我|宠爱|在乎/.test(t)) return favor>=75?`若臣妾说不在意，那一定是假话。只是比起甜言蜜语，臣妾更在意陛下是否会记得臣妾说过的话。`:`情分是慢慢养出来的。陛下若愿意常来，臣妾自然会更信您。`;
  if(/朝中|大臣|可信|官员|丞相|谁能用/.test(t)) return profile.pragmatism>=72?`臣妾不敢代替陛下用人，不过若一个人只会当面逢迎、从不说难听话，那多半并不可靠。`:`臣妾只觉得，越是人人夸赞的人，越要看他在无人看见时怎么做事。`;
  if(/战争|打仗|边关|军队|出征/.test(t)) return profile.compassion>=75?`出征的捷报固然动人，可宫外真正流血的是百姓和士卒。若一定要打，请至少确保粮草、后援和退路都准备好了。`:`若陛下决意出兵，臣妾不会拦着。只是请别为了面子而战，要为了值得的结果而战。`;
  if(/钱|国库|税|粮|花销/.test(t)) return `臣妾总觉得，宫里少一点铺张并无妨。若能换来百姓多一口粮、多一分安心，这笔账就不亏。`;
  if(/孩子|皇子|公主|皇嗣/.test(t)) return favor>=70?`若将来有皇嗣，臣妾盼他先学会体恤别人，再学帝王家的规矩。`:`皇嗣之事，臣妾不敢强求。若真有那一天，只愿他平安。`;
  if(/宫里|后宫|其他妃子|谁最/.test(t)) return profile.ambition>=70?`后宫从来不只是赏花饮茶的地方。谁受宠、谁得势，都会影响很多人的心思。臣妾希望自己不是最后一个知道风向的人。`:`后宫看似安静，其实也藏着很多小心思。臣妾更希望这里能少一些争强，多一些体面。`;
  if(/想去哪里|游园|出去|散步|旅游/.test(t)) return `若让臣妾选，臣妾想去风景清静些的地方。不是为了热闹，只是想和陛下不必被任何人打扰地待一会儿。`;
  const generic=[`许多事并没有唯一答案。陛下若愿意，先听几个人说，再按自己的心意下决断，会比急着要一个“标准答案”更好。`,`宫里消息传得快，真话却走得慢。若陛下真想知道实情，不妨多听听那些不敢邀功的人。`,`臣妾有时会想，陛下问这么多，其实是不是也累了？若累了，就别总逼自己立刻做决定。`,`臣妾会有自己的想法，但不会逼陛下按臣妾的意思走。只是若您愿意听，臣妾会一直说真话。`];
  return generic[rnd(0,generic.length-1)];
}
function autonomousConsortReply(c,msg){
  const profile=npcProfile(c.name,'consort',c);
  rememberNpc(c.name,msg,'chat');
  const mem=npcMem(c.name), rel=npcRelation(c.name);
  let base=consortReply(c,msg);
  if(/你想要|愿望|想做什么|你的目标/.test(msg)) base=`臣妾真正想要的其实不复杂。${profile.goal}。若陛下愿意把臣妾当成一个有想法的人，而不只是后宫里的一张名册，臣妾就会很高兴。`;
  if(/你记得|之前说过|上次/.test(msg) && mem.facts.length){
    const old=mem.facts[Math.max(0,mem.facts.length-2)];
    base=`臣妾记得。您之前对臣妾说过“${old.slice(0,34)}${old.length>34?'…':''}”。对别人也许只是随口一提，对臣妾却会记很久。`;
  }
  if(/生气|讨厌|不高兴/.test(msg)) base = rel<45 ? `若说一点都不介意，那是假话。只是臣妾不想拿情绪绑住陛下。` : `臣妾没有真生气，只是希望陛下偶尔也能问问臣妾真正怎么想。`;
  changeNpcRelation(c.name, /喜欢|谢谢|想你/.test(msg)?2:1);
  return styleNpcSentence(profile,base,'consort');
}
function proactiveNpcMessage(){
  if(Math.random()>.5)return;
  const useMinister=Math.random()<.58 && state.ministers.length;
  if(useMinister){
    const m=state.ministers[rnd(0,state.ministers.length-1)], p=npcProfile(m.name,'minister',m);
    const mood=npcMoodFor(m.name,'minister');
    let text;
    if(state.treasury<900) text = p.pragmatism>=75 ? '臣重新看过账册，若再不补财，许多计划都会被拖慢。' : '近来花钱处太多，臣担心国库会拖后腿。';
    else if(state.people<52) text = p.compassion>=70 ? '百姓情绪已有些浮动，臣建议陛下尽快安民。' : '地方上已有怨气，若不及早处理，后患会更大。';
    else if(bestAdjacentTarget()) text = p.hawk>=72 ? `臣看前线已有战机，【${bestAdjacentTarget().country.name}】值得一试。` : `臣已看过边报。虽有可打之敌，但仍建议先衡量损耗，再定是否出兵。`;
    else text = [`臣想提醒陛下，最近最该先看的不是热闹，而是轻重缓急。`,`臣把近来的奏报重新归了一遍类，有些事想单独向陛下提醒。`,`陛下若今日还未定主线，臣建议先看朝会奏报。`][rnd(0,2)];
    state.npcInbox.unshift({id:Date.now()+Math.random(),name:m.name,role:'minister',text,mood,read:false,time:`景元${state.year===1?'元':state.year}年${months[state.month-1]}`});
  }else if(state.consorts.length){
    const c=state.consorts[rnd(0,state.consorts.length-1)], p=npcProfile(c.name,'consort',c);
    const mood=npcMoodFor(c.name,'consort');
    let text = state.health<55 ? '臣妾听说陛下近来又劳神太多，心里有些担心。若今晚无要事，早些歇息吧。' : (p.compassion>=75 ? '臣妾只是想问问，陛下最近是不是太累了。' : '宫里今日很安静，臣妾忽然想起陛下许久没来坐坐了。');
    state.npcInbox.unshift({id:Date.now()+Math.random(),name:c.name,role:'consort',text,mood,read:false,time:`景元${state.year===1?'元':state.year}年${months[state.month-1]}`});
  }
  if(state.npcInbox.length>30)state.npcInbox.length=30;
}
function renderMinisterAdvisors(){
  const box=$("#ministerAdvisorGrid"); if(!box)return;
  box.innerHTML=state.ministers.map(m=>{
    const a=advisorAttrs(m),rel=advisorReliability(m),profile=npcProfile(m.name,'minister',m);
    return `<div class="advisorCard">
      <div class="advisorTop">
        <img src="${m.portrait||""}" alt="${m.name}">
        <div style="min-width:0">
          <b>${m.name} · ${m.rarity}</b>
          <small>${m.dynasty}<br>${m.trait}</small>
          <div class="adviceQuality">${advisorGrade(m)} · 建议可靠度约 ${rel}</div>
        </div>
      </div>
      <div class="personaTiny">${personaChips(profile,'minister').map(x=>`<span>${x}</span>`).join('')}</div>
      <div style="font-size:12px;color:#cdb393;line-height:1.6;margin-top:8px">${personaSummary(profile,'minister')}</div>
      <div class="attrGrid">
        <div class="attrCell"><span>谋略</span><b>${a.strategy}</b></div>
        <div class="attrCell"><span>政务</span><b>${a.admin}</b></div>
        <div class="attrCell"><span>军略</span><b>${a.military}</b></div>
        <div class="attrCell"><span>忠诚</span><b>${a.loyalty}</b></div>
        <div class="attrCell"><span>清廉</span><b>${a.integrity}</b></div>
        <div class="attrCell"><span>判断力</span><b>${a.judgment}</b></div>
      </div>
      <div class="trustMeter"><i style="width:${rel}%"></i></div>
      <div class="advisorBtns">
        <button class="askMain" data-ask-minister="${m.name}">向他问策</button>
        <button data-quick-war="${m.name}">问该打谁</button>
      </div>
    </div>`;
  }).join('');
  document.querySelectorAll('[data-ask-minister]').forEach(b=>b.addEventListener('click',()=>openAdvisor(b.dataset.askMinister)));
  document.querySelectorAll('[data-quick-war]').forEach(b=>b.addEventListener('click',()=>{openAdvisor(b.dataset.quickWar);setTimeout(()=>askAdvisorTopic('war'),100)}));
}
function openAdvisor(name){
  const m=state.ministers.find(x=>x.name===name); if(!m)return;
  activeAdvisorName=name;
  const a=advisorAttrs(m),rel=advisorReliability(m),profile=npcProfile(m.name,'minister',m);
  $("#advisorPortrait").src=m.portrait||"";
  $("#advisorName").textContent=m.name;
  $("#advisorMeta").textContent=`${m.dynasty} · ${advisorGrade(m)} · 判断力 ${a.judgment} · 忠诚 ${a.loyalty} · 关系 ${npcRelation(m.name)}`;
  $("#advisorSituation").textContent="当前局势："+stateSnapshotLine();
  renderPersonaBox('#advisorPersona',profile,'minister');
  $("#advisorChat").innerHTML=`<div class="advisorBubble minister">${m.name}：臣已整理好眼下局势。陛下可直接问臣国库、军务、民心、外交，或问臣自己怎么看。</div>`;
  $("#advisorInput").value="";
  $("#advisorModal").classList.add('show');
}
function renderHaremSystem(){
  ensureConsortStats();
  const list=$("#haremSystemList"); if(list){
    list.innerHTML=state.consorts.map(c=>{
      const profile=npcProfile(c.name,'consort',c);
      return `<div class="haremCard">
      <img src="${c.portrait}" class="haremPortrait" alt="${c.name}">
      <b>${c.name} · ${c.rarity}</b>
      <small>${c.dynasty}<br>${c.trait}</small>
      <div class="personaTiny">${personaChips(profile,'consort').map(x=>`<span>${x}</span>`).join('')}</div>
      <div style="font-size:12px;color:#cdb393;line-height:1.6;margin-top:8px">${personaSummary(profile,'consort')}</div>
      <div class="favorBar"><i style="width:${c.favor||50}%"></i></div>
      <div class="badgeLine"><span class="miniBadge">宠爱 ${c.favor||50}</span><span class="miniBadge">临幸 ${c.visits||0} 次</span></div>
      <div class="haremActions">
      <button class="primaryHarem" data-harem-favor="${c.name}">宠幸</button>
      <button data-harem-banquet="${c.name}">设宴</button>
      <button data-harem-garden="${c.name}">游园</button>
      <button data-harem-gift="${c.name}">赏赐</button>
      <button data-harem-chat="${c.name}">与她对话</button>
      <button data-palace-visit="${c.name}">留宿</button>
    </div>
    </div>`;
    }).join('');
    document.querySelectorAll('[data-palace-visit]').forEach(b=>b.addEventListener('click',()=>visitConsortInPalace(b.dataset.palaceVisit)));
    document.querySelectorAll('[data-harem-favor]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremFavor,'favor')));
    document.querySelectorAll('[data-harem-banquet]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremBanquet,'banquet')));
    document.querySelectorAll('[data-harem-garden]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremGarden,'garden')));
    document.querySelectorAll('[data-harem-gift]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremGift,'gift')));
    document.querySelectorAll('[data-harem-chat]').forEach(b=>b.addEventListener('click',()=>openConsortDialogue(b.dataset.haremChat)));
  }
  const child=$("#childList"); if(child){
    child.innerHTML=state.children.length?state.children.map(c=>`<div class="childCard"><b>${c.name}</b><small>${c.gender} · 年龄 ${c.age} · 生母 ${c.mother}<br>资质 ${c.talent}</small><div class="badgeLine"><span class="miniBadge">${c.talent>=85?"天资聪颖":c.talent>=70?"资质良好":"资质平常"}</span></div></div>`).join(''):`<div class="childCard"><b>暂无皇嗣</b><small>可通过后宫中的“前往宫中”提高诞育皇嗣的概率。</small></div>`;
  }
}
function openConsortDialogue(name){
  const c=getConsort(name); if(!c)return;
  activeConsortName=name;
  const profile=npcProfile(c.name,'consort',c);
  $("#dialoguePortrait").src=c.portrait;
  $("#dialogueName").textContent=c.name;
  $("#dialogueMeta").textContent=`${c.dynasty} · 宠爱 ${c.favor==null?50:c.favor} · 关系 ${npcRelation(c.name)} · ${npcMoodFor(c.name,'consort')}`;
  renderPersonaBox('#dialoguePersona',profile,'consort');
  $("#chatLog").innerHTML=`<div class="chatBubble cons">${c.name}：陛下今日想和臣妾聊什么？朝堂、出征、后宫，或是臣妾自己，都可以。</div>`;
  $("#chatInput").value='';
  $("#dialogueModal").classList.add('show');
  setTimeout(()=>$("#chatInput").focus(),80);
}
function renderNpcInbox(){
  const list=$("#npcInboxList"),detail=$("#npcInboxDetail"),badge=$("#inboxBadge");
  if(!list||!detail)return;
  const unread=state.npcInbox.filter(x=>!x.read).length;
  if(badge){badge.textContent=unread;badge.style.display=unread?'inline-flex':'none'}
  if(!state.npcInbox.length){list.innerHTML='<div class="npcThought">暂时没有新消息。人物会在每月推进后随机主动联系你。</div>';return;}
  list.innerHTML=state.npcInbox.map(x=>`<button class="npcMessageItem ${x.read?'':'unread'}" data-npc-msg="${x.id}"><b>${x.name}</b><small>${x.time} · ${x.mood}<br>${x.text.slice(0,42)}${x.text.length>42?'…':''}</small></button>`).join('');
  document.querySelectorAll('[data-npc-msg]').forEach(b=>b.addEventListener('click',()=>{
    const item=state.npcInbox.find(x=>String(x.id)===String(b.dataset.npcMsg)); if(!item)return;
    item.read=true;
    const profile = item.role==='minister' ? npcProfile(item.name,'minister',state.ministers.find(m=>m.name===item.name)) : npcProfile(item.name,'consort',getConsort(item.name));
    const mem=npcMem(item.name);
    detail.innerHTML=`<div class="npcThought"><b style="color:#f2d9ad">${item.name}</b><br>${item.text}</div><span class="npcMood">当前心境：${item.mood}</span><div class="memoryChips">${mem.topics.map(t=>`<span class="memoryChip">${t}</span>`).join('')}</div><div class="personaBox" style="margin-top:12px"><div class="personaTitle">人物个性</div><div class="personaSummary">${personaSummary(profile,item.role)}</div><div class="personaChips">${personaChips(profile,item.role).map(x=>`<span class="personaChip">${x}</span>`).join('')}</div></div><div class="advisorBtns" style="margin-top:12px"><button id="replyNpcBtn">${item.role==='minister'?'继续问策':'去与她聊天'}</button></div>`;
    setTimeout(()=>{ const btn=$("#replyNpcBtn"); if(!btn)return; btn.addEventListener('click',()=>{ if(item.role==='minister')openAdvisor(item.name); else openConsortDialogue(item.name); }); },0);
    renderNpcInbox();
  }));
}
/* ===== Advanced optimization: factions, palace intrigue, strategic agenda ===== */
const ministerFactionDefs={
  reform:{name:'变法派',icon:'📘',desc:'偏重财政、制度与国家长期成长。'},
  war:{name:'主战派',icon:'⚔️',desc:'偏好扩军、抓战机、主动进攻。'},
  upright:{name:'清流派',icon:'🕯️',desc:'重视清正、民心与朝纲秩序。'},
  balance:{name:'守成派',icon:'🏛️',desc:'重视稳健经营、控制风险。'},
  intrigue:{name:'权谋派',icon:'🦊',desc:'擅长权衡利害，注重局势与位置。'}
};
const consortArchetypeDefs={
  gentle:{name:'温婉型',icon:'🌸',desc:'偏重陪伴、安稳与情感支持。'},
  virtuous:{name:'贤德型',icon:'👑',desc:'偏重家国、节制与后宫秩序。'},
  clever:{name:'机敏型',icon:'🪶',desc:'擅长观察风向、揣摩宫中局势。'},
  ambitious:{name:'争宠型',icon:'🔥',desc:'更积极争取注意与地位。'}
};
function ensureAdvancedNpcState(){
  if(!state.politicalTracks) state.politicalTracks={};
  if(!state.followupEvents) state.followupEvents=[];
  if(!state.monthMarkers) state.monthMarkers={};
  if(!Array.isArray(state.courtPlans)) state.courtPlans=[];
  state.ministers.forEach(m=>{ if(!m.faction) m.faction=detectMinisterFaction(m); if(m.stance==null) m.stance=rnd(40,75); });
  state.consorts.forEach(c=>{
    if(!c.archetype) c.archetype=detectConsortArchetype(c);
    if(c.jealousy==null) c.jealousy=rnd(8,24);
    if(!c.moodText) c.moodText='平和';
  });
}
function detectMinisterFaction(m){
  const a=advisorAttrs(m);
  if(a.military>=88) return 'war';
  if(a.integrity>=88 && a.loyalty>=78) return 'upright';
  if(a.admin>=85 && a.strategy>=80) return 'reform';
  if(a.strategy>=88 && a.integrity<72) return 'intrigue';
  return 'balance';
}
function detectConsortArchetype(c){
  const t=(c.trait||'');
  if(/贤|德|后/.test(t)) return 'virtuous';
  if(/政|才|文|政治/.test(t)) return 'clever';
  if(/贵妃|强势|控制|魅力/.test(t)) return 'ambitious';
  return 'gentle';
}
function getFactionInfluence(code){
  const members=state.ministers.filter(m=>(m.faction||detectMinisterFaction(m))===code);
  const value=members.reduce((s,m)=>s+advisorReliability(m),0);
  return {members,value:Math.min(100,Math.round(value/Math.max(1,members.length)))||0};
}
function factionMoodText(code){
  const info=getFactionInfluence(code);
  if(info.value>=85) return '气势正盛';
  if(info.value>=68) return '朝中活跃';
  if(info.value>=45) return '声量平稳';
  return '人少势微';
}
function strategicAgenda(){
  ensureAdvancedNpcState();
  const agendas=[];
  if(state.treasury<2000) agendas.push({pri:'高优先级',title:'先补国库',reason:`当前国库仅 ${state.treasury} 金，建议优先理政、发展市集、贸易或减少高消耗扩军。`,tags:['财政','稳态','发展']});
  if(cityDev.grain<1500) agendas.push({pri:'高优先级',title:'先稳粮政',reason:`仓廪仅 ${cityDev.grain} 石，若继续扩军或远征，后勤会很吃紧。`,tags:['粮食','民生','农田']});
  if(totalTroops()<3200 || state.army<58) agendas.push({pri:'高优先级',title:'优先整军',reason:`总兵力 ${totalTroops()}，综合军力仍偏弱，建议训练兵种、购买军械并任命强将统军。`,tags:['军力','军团','主将']});
  const target=bestAdjacentTarget?bestAdjacentTarget():null;
  if(target && state.treasury>=2200 && totalTroops()>=3200) agendas.push({pri:'机会窗口',title:`前线可试探 ${target.country.name}`,reason:`【${target.legion.name}】已经抵边，可考虑小规模出击或先谈判再动兵。`,tags:['战争','前线','战机']});
  if(state.ministers.length<5 || state.talent<46) agendas.push({pri:'长期发展',title:'补人才储备',reason:'名臣数量或皇帝才学仍不足，建议继续寻访、科举、提升官职配置。',tags:['名臣','科举','朝堂']});
  if(state.people<60) agendas.push({pri:'长期发展',title:'先安抚民心',reason:'民心偏低，微服私访、赈灾、减税与清理吏治会更稳。',tags:['民心','私访','赈济']});
  if(!agendas.length) agendas.push({pri:'自由经营',title:'当前国势平稳',reason:'你可以按偏好发展：科技、后宫、外交、世界地图或战争准备。',tags:['自由','养成','布局']});
  state.courtPlans=agendas.slice(0,3);
  return state.courtPlans;
}
function injectOptimizationPanels(){
  const advisorPage=$('#page-advisors section.panel');
  if(advisorPage && !$('#factionSystemWrap')){
    const wrap=document.createElement('div');
    wrap.id='factionSystemWrap';
    wrap.className='systemSection';
    wrap.innerHTML=`<div class="sectionTitleTiny">◆ 朝堂派系与今日三策</div><div id="factionBoard" class="factionBoard"></div><div id="agendaBoard" class="agendaBoard"></div>`;
    advisorPage.appendChild(wrap);
  }
  const haremPage=$('#page-harem section.panel');
  if(haremPage && !$('#haremIntrigueWrap')){
    const wrap=document.createElement('div');
    wrap.id='haremIntrigueWrap';
    wrap.className='systemSection';
    wrap.innerHTML=`<div class="sectionTitleTiny">◆ 后宫风向与宫闱流言</div><div id="haremIntrigueBoard" class="haremIntrigueBoard"></div><div id="haremRumorBox" class="rumorLine"></div>`;
    haremPage.appendChild(wrap);
  }
}
function renderFactionBoard(){
  const box=$('#factionBoard'); if(!box)return;
  ensureAdvancedNpcState();
  const entries=Object.keys(ministerFactionDefs).map(code=>({code,def:ministerFactionDefs[code],info:getFactionInfluence(code)})).filter(x=>x.info.members.length);
  box.innerHTML=entries.map(x=>`<div class="factionCard2"><div class="factionHead"><b>${x.def.icon} ${x.def.name}</b><small>${factionMoodText(x.code)}</small></div><div style="color:#cdb393;font-size:12px;line-height:1.65">${x.def.desc}</div><div class="factionBar"><i style="width:${x.info.value}%"></i></div><div class="factionMembers">${x.info.members.slice(0,4).map(m=>`<span>${m.name}</span>`).join('')}</div></div>`).join('') || '<div class="factionCard2"><b>暂无派系信息</b></div>';
}
function renderAgendaBoard(){
  const box=$('#agendaBoard'); if(!box)return;
  const plans=strategicAgenda();
  box.innerHTML=plans.map(p=>`<div class="agendaCard"><div class="agendaPriority">${p.pri}</div><b>${p.title}</b><small style="display:block;margin-top:6px;line-height:1.7">${p.reason}</small><div class="agendaTags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div>`).join('');
}
function renderHaremIntrigueBoard(){
  const box=$('#haremIntrigueBoard'); const rumor=$('#haremRumorBox'); if(!box || !rumor)return;
  ensureAdvancedNpcState();
  const maxFavor=Math.max(50,...state.consorts.map(c=>c.favor||50));
  box.innerHTML=state.consorts.slice(0,6).map(c=>{
    const a=consortArchetypeDefs[c.archetype||detectConsortArchetype(c)];
    const mood=c.moodText||'平和';
    const jealousy=clamp(c.jealousy||0,0,100);
    return `<div class="haremMoodCard"><div class="factionHead"><b>${a.icon} ${c.name}</b><small>${a.name} · ${mood}</small></div><div style="color:#cdb393;font-size:12px;line-height:1.6">${a.desc}</div><div class="moodTags"><span>宠爱 ${c.favor||50}</span><span>醋意 ${jealousy}</span></div><div class="moodBar"><i style="width:${jealousy}%"></i></div></div>`;
  }).join('') || '<div class="haremMoodCard"><b>暂无后宫成员</b></div>';
  const hot=[...state.consorts].sort((a,b)=>(b.jealousy||0)-(a.jealousy||0))[0];
  rumor.textContent = hot ? `最近后宫风向：${hot.name}的情绪最为明显。${hot.jealousy>=70?'她似乎已经非常在意陛下最近的恩宠分配。':hot.jealousy>=45?'她开始留意宫中谁最受宠。':'暂时还算平稳。'}` : '后宫暂时平静。';
}
function addFactionBadge(profile,m){
  const code=m.faction||detectMinisterFaction(m), f=ministerFactionDefs[code];
  return `<span class="factionBadge">${f.icon} ${f.name}</span>`;
}
function addArchetypeBadge(c){
  const a=consortArchetypeDefs[c.archetype||detectConsortArchetype(c)];
  return `<span class="factionBadge">${a.icon} ${a.name}</span>`;
}
function renderMinisterAdvisors(){
  const box=$("#ministerAdvisorGrid"); if(!box)return;
  ensureAdvancedNpcState();
  box.innerHTML=state.ministers.map(m=>{
    const a=advisorAttrs(m),rel=advisorReliability(m),profile=npcProfile(m.name,'minister',m);
    return `<div class="advisorCard"><div class="advisorTop"><img src="${m.portrait||''}" alt="${m.name}"><div style="min-width:0"><b>${m.name} · ${m.rarity}</b><small>${m.dynasty}<br>${m.trait}</small><div class="adviceQuality">${advisorGrade(m)} · 建议可靠度约 ${rel}</div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${addFactionBadge(profile,m)} ${personaChips(profile,'minister').slice(0,2).map(x=>`<span class="factionBadge">${x}</span>`).join(' ')}</div><div style="font-size:12px;color:#cdb393;line-height:1.6;margin-top:8px">${personaSummary(profile,'minister')}</div><div class="attrGrid"><div class="attrCell"><span>谋略</span><b>${a.strategy}</b></div><div class="attrCell"><span>政务</span><b>${a.admin}</b></div><div class="attrCell"><span>军略</span><b>${a.military}</b></div><div class="attrCell"><span>忠诚</span><b>${a.loyalty}</b></div><div class="attrCell"><span>清廉</span><b>${a.integrity}</b></div><div class="attrCell"><span>判断力</span><b>${a.judgment}</b></div></div><div class="trustMeter"><i style="width:${rel}%"></i></div><div class="advisorBtns"><button class="askMain" data-ask-minister="${m.name}">向他问策</button><button data-quick-war="${m.name}">问该打谁</button></div></div>`;
  }).join('');
  document.querySelectorAll('[data-ask-minister]').forEach(b=>b.addEventListener('click',()=>openAdvisor(b.dataset.askMinister)));
  document.querySelectorAll('[data-quick-war]').forEach(b=>b.addEventListener('click',()=>{openAdvisor(b.dataset.quickWar);setTimeout(()=>askAdvisorTopic('war'),100)}));
}
function renderHaremSystem(){
  ensureConsortStats(); ensureAdvancedNpcState();
  const list=$("#haremSystemList"); if(list){
    list.innerHTML=state.consorts.map(c=>{
      const profile=npcProfile(c.name,'consort',c);
      return `<div class="haremCard"><img src="${c.portrait}" class="haremPortrait" alt="${c.name}"><b>${c.name} · ${c.rarity}</b><small>${c.dynasty}<br>${c.trait}</small><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${addArchetypeBadge(c)} <span class="factionBadge">醋意 ${c.jealousy||0}</span></div><div style="font-size:12px;color:#cdb393;line-height:1.6;margin-top:8px">${personaSummary(profile,'consort')}</div><div class="favorBar"><i style="width:${c.favor||50}%"></i></div><div class="badgeLine"><span class="miniBadge">宠爱 ${c.favor||50}</span><span class="miniBadge">临幸 ${c.visits||0} 次</span><span class="miniBadge">${c.moodText||'平和'}</span></div><div class="haremActions"><button class="primaryHarem" data-harem-favor="${c.name}">宠幸</button><button data-harem-banquet="${c.name}">设宴</button><button data-harem-garden="${c.name}">游园</button><button data-harem-gift="${c.name}">赏赐</button><button data-harem-chat="${c.name}">与她对话</button><button data-palace-visit="${c.name}">留宿</button></div></div>`;
    }).join('');
    document.querySelectorAll('[data-palace-visit]').forEach(b=>b.addEventListener('click',()=>visitConsortInPalace(b.dataset.palaceVisit)));
    document.querySelectorAll('[data-harem-favor]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremFavor,'favor')));
    document.querySelectorAll('[data-harem-banquet]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremBanquet,'banquet')));
    document.querySelectorAll('[data-harem-garden]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremGarden,'garden')));
    document.querySelectorAll('[data-harem-gift]').forEach(b=>b.addEventListener('click',()=>doHaremAction(b.dataset.haremGift,'gift')));
    document.querySelectorAll('[data-harem-chat]').forEach(b=>b.addEventListener('click',()=>openConsortDialogue(b.dataset.haremChat)));
  }
  const child=$("#childList"); if(child){ child.innerHTML=state.children.length?state.children.map(c=>`<div class="childCard"><b>${c.name}</b><small>${c.gender} · 年龄 ${c.age} · 生母 ${c.mother}<br>资质 ${c.talent}</small><div class="badgeLine"><span class="miniBadge">${c.talent>=85?'天资聪颖':c.talent>=70?'资质良好':'资质平常'}</span></div></div>`).join(''):`<div class="childCard"><b>暂无皇嗣</b><small>可通过后宫中的“前往宫中”提高诞育皇嗣的概率。</small></div>`; }
}
function updateConsortIntrigue(){
  if(!state.consorts.length) return;
  const maxFavor=Math.max(...state.consorts.map(c=>c.favor||50));
  state.consorts.forEach(c=>{
    const gap=maxFavor-(c.favor||50);
    c.jealousy=clamp((c.jealousy||12)+Math.round(gap/7)-((c.favor||50)>72?2:0),0,100);
    c.moodText = c.jealousy>=75?'明显吃味':c.jealousy>=50?'暗自较劲':c.jealousy>=30?'留心风向':'平和';
  });
}
function scheduleFollowup(title,text,afterMonths=1,type='generic'){ state.followupEvents.push({id:Date.now()+Math.random(),title,text,after:afterMonths,type}); }
function resolveFollowups(){
  if(!state.followupEvents?.length) return;
  state.followupEvents.forEach(f=>f.after--);
  const due=state.followupEvents.filter(f=>f.after<=0);
  state.followupEvents=state.followupEvents.filter(f=>f.after>0);
  due.forEach((f,i)=>(()=>{ if(typeof show==='function') show(`后续发展 · ${f.title}`,f.text,[{label:'知道了',run:()=>addLog(`事件后续：${f.title}`)}]); else addLog(`事件后续：${f.title} —— ${f.text}`); })());
}
function processFactionDebate(){
  ensureAdvancedNpcState();
  const reform=getFactionInfluence('reform'), warf=getFactionInfluence('war'), upright=getFactionInfluence('upright');
  const candidates=[];
  if(reform.members.length) candidates.push('reform');
  if(warf.members.length) candidates.push('war');
  if(upright.members.length) candidates.push('upright');
  if(!candidates.length) return;
  const code=candidates[rnd(0,candidates.length-1)], def=ministerFactionDefs[code];
  let title=`朝堂风向 · ${def.name}发声`, text='', choices=[];
  if(code==='war'){
    const tgt=bestAdjacentTarget?bestAdjacentTarget():null;
    text=`${def.name}在朝堂上声量上升，主张把握军机${tgt?`，优先关注【${tgt.country.name}】边境局势。`:''} 他们认为若长期按兵不动，会错失扩张窗口。`;
    choices=[{label:'采纳主张（军力+3，国库-180）',run:()=>{state.army=clamp(state.army+3); state.treasury=Math.max(0,state.treasury-180); addLog('你偏向采纳主战派意见，边军气势上升。'); scheduleFollowup('边军回响','你的表态鼓舞了军中士气。若近期再度整军，收益会略高一些。',1,'war');}},{label:'暂缓（威望+1）',run:()=>{state.prestige=clamp(state.prestige+1); addLog('你暂缓主战派提议，决定再观察局势。');}}];
  }else if(code==='reform'){
    text=`${def.name}联名上奏，希望你优先处理财政、粮政与制度建设。他们认为“先富国，再争雄”。`;
    choices=[{label:'批准改革（国库+260，才学+2）',run:()=>{state.treasury+=260; state.talent=clamp(state.talent+2); addLog('你批准了一项改革试行。'); scheduleFollowup('改革余波','新政初见成效，但也让守旧官员心生不满。',2,'reform');}},{label:'维持现状（无消耗）',run:()=>addLog('你暂时未推动新的制度改革。')}];
  }else{
    text=`${def.name}上奏，请求清查地方吏治、减轻扰民之举，认为当下最该先稳民心与朝纲。`;
    choices=[{label:'采纳整肃（民心+3，威望+2）',run:()=>{state.people=clamp(state.people+3); state.prestige=clamp(state.prestige+2); addLog('你着手整肃吏治，民心与威望上升。'); scheduleFollowup('吏治回声','地方风评改善，但部分既得利益者开始私下不满。',2,'upright');}},{label:'缓议',run:()=>addLog('你表示此事留待后议。')}];
  }
  (()=>{ if(typeof show==='function') show(title,text,choices); else addLog(title+'：'+text); })();
}
function processHaremMonthlyEvent(){
  updateConsortIntrigue();
  const hot=[...state.consorts].sort((a,b)=>(b.jealousy||0)-(a.jealousy||0))[0];
  if(!hot || hot.jealousy<52) return;
  const title=`宫闱风波 · ${hot.name}`;
  let text=`近来陛下的恩宠分配引起了后宫微妙变化。${hot.name}${hot.jealousy>=75?'明显心中有结，': '开始留意风向，'}宫人私下议论渐多。`;
  const choices=[{label:'亲自安抚她（宠爱+6，行动力不变）',run:()=>{hot.favor=clamp((hot.favor||50)+6); hot.jealousy=clamp((hot.jealousy||0)-16,0,100); addLog(`你亲自安抚了【${hot.name}】。`); scheduleFollowup('后宫回暖',`你的安抚让${hot.name}心情好转，宫里暂时恢复平静。`,1,'harem');}},{label:'设宴调和（国库-160，后宫整体醋意下降）',run:()=>{state.treasury=Math.max(0,state.treasury-160); state.consorts.forEach(c=>c.jealousy=clamp((c.jealousy||0)-8,0,100)); addLog('你设宴调和后宫关系。');}},{label:'暂不理会',run:()=>{hot.jealousy=clamp((hot.jealousy||0)+8,0,100); addLog('你暂未处理宫中暗流。'); scheduleFollowup('宫人流言',`因为放任不理，宫中开始出现关于${hot.name}与其他妃嫔的流言。`,1,'harem');}}];
  (()=>{ if(typeof show==='function') show(title,text,choices,hot.portrait); else addLog(title+'：'+text); })();
}
function maybeRunMonthlyOptimization(){
  ensureAdvancedNpcState();
  const key=`${state.year}-${state.month}`;
  if(!state.monthMarkers.optimizationInitialized){ state.monthMarkers.optimizationInitialized=true; state.monthMarkers.lastResolved=key; return; }
  if(state.monthMarkers.lastResolved===key) return;
  state.monthMarkers.lastResolved=key;
  resolveFollowups();
  updateConsortIntrigue();
  if(Math.random()<0.55) processFactionDebate();
  if(Math.random()<0.6) processHaremMonthlyEvent();
}
function openAdvisor(name){
  const m=state.ministers.find(x=>x.name===name); if(!m)return;
  activeAdvisorName=name; ensureAdvancedNpcState();
  const a=advisorAttrs(m),rel=advisorReliability(m),profile=npcProfile(m.name,'minister',m), faction=ministerFactionDefs[m.faction||detectMinisterFaction(m)];
  $("#advisorPortrait").src=m.portrait||'';
  $("#advisorName").textContent=m.name;
  $("#advisorMeta").textContent=`${m.dynasty} · ${advisorGrade(m)} · ${faction.name} · 判断力 ${a.judgment} · 关系 ${npcRelation(m.name)}`;
  $("#advisorSituation").textContent='当前局势：'+stateSnapshotLine();
  renderPersonaBox('#advisorPersona',profile,'minister');
  $("#advisorChat").innerHTML=`<div class="advisorBubble minister">${m.name}：臣已看过近日局势。陛下若想知道今日优先做什么、该打谁、该听谁，或者想问臣对某位大臣的看法，都可以直说。</div>`;
  $("#advisorInput").value='';
  $("#advisorModal").classList.add('show');
}
function autonomousMinisterReply(m,msg){
  ensureAdvancedNpcState();
  const profile=npcProfile(m.name,'minister',m), topic=inferAdviceTopic(msg), mem=npcMem(m.name), rel=npcRelation(m.name);
  rememberNpc(m.name,msg,topic);
  let core='';
  if(/今天|今日|现在先做什么|优先做什么|该干嘛/.test(msg)){
    const p=strategicAgenda()[0];
    core=`若只给臣一个选择，臣会建议陛下先做【${p.title}】。${p.reason}`;
  }else if(/谁可信|谁能用|哪个大臣|谁适合/.test(msg)){
    const top=[...state.ministers].sort((x,y)=>advisorReliability(y)-advisorReliability(x)).slice(0,3);
    core=top.length?`若以当前局势论可倚重之人，臣会先看 ${top.map(x=>`【${x.name}】`).join('、')}。不过“可信”不等于“万能”，职位、场景与派系都要一并看。`:'朝中可用之人还不算多。';
  }else if(/派系|结党|党争|朝堂风向/.test(msg)){
    const warf=getFactionInfluence('war').members.length?`主战派如今${factionMoodText('war')}`:'';
    const ref=getFactionInfluence('reform').members.length?`，变法派${factionMoodText('reform')}`:'';
    const up=getFactionInfluence('upright').members.length?`，清流派${factionMoodText('upright')}`:'';
    core=`朝堂并非只有一张声音。${warf}${ref}${up}。陛下若懂得平衡他们，各派就会是工具；若一味偏听，便可能变成牵制。`;
  }else if(/后宫|妃子|宫里/.test(msg)){
    const hot=[...state.consorts].sort((a,b)=>(b.jealousy||0)-(a.jealousy||0))[0];
    core=hot?`若问宫中风向，臣虽不便深议，但也能看出【${hot.name}】近来最受人注目。后宫之事看似私事，处理不好也会影响陛下心境与外廷流言。`:'后宫暂时平静。';
  }else{
    core=ministerAdviceByTopic(m,topic,msg);
  }
  if(/你觉得我|怎么看朕|怎么看我/.test(msg)) core = rel>=70?`陛下最大的优点，是愿意把不同意见摆到案上；最大的风险，是兴致一来会想同时推进太多事。若能分轻重缓急，国势会更稳。`:`臣不敢奉承。陛下有魄力，但有时太想兼顾所有方向，反而容易分神。`;
  if(/你想要|目标|愿望/.test(msg)) core = `臣真正想要的，并不是一句夸奖。${profile.goal}，这是臣最看重的事。`;
  let tail='';
  if(mem.topics.length>1 && Math.random()<0.45) tail=` 另外，臣记得陛下近来常问${mem.topics[mem.topics.length-1]}相关之事，看来您已经有了明确关注点。`;
  changeNpcRelation(m.name,/多谢|谢谢|辛苦/.test(msg)?2:1);
  return styleNpcSentence(profile,core,'minister')+tail;
}
function openConsortDialogue(name){
  const c=getConsort(name); if(!c)return; ensureAdvancedNpcState();
  activeConsortName=name;
  const profile=npcProfile(c.name,'consort',c), arch=consortArchetypeDefs[c.archetype||detectConsortArchetype(c)];
  $("#dialoguePortrait").src=c.portrait; $("#dialogueName").textContent=c.name;
  $("#dialogueMeta").textContent=`${c.dynasty} · ${arch.name} · 宠爱 ${c.favor==null?50:c.favor} · 醋意 ${c.jealousy||0} · ${npcMoodFor(c.name,'consort')}`;
  renderPersonaBox('#dialoguePersona',profile,'consort');
  $("#chatLog").innerHTML=`<div class="chatBubble cons">${c.name}：陛下想聊什么？臣妾可以陪您说心事，也可以说说宫里、朝堂，或者臣妾自己的想法。</div>`;
  $("#chatInput").value=''; $("#dialogueModal").classList.add('show'); setTimeout(()=>$("#chatInput").focus(),80);
}
function autonomousConsortReply(c,msg){
  ensureAdvancedNpcState();
  const profile=npcProfile(c.name,'consort',c), mem=npcMem(c.name), rel=npcRelation(c.name);
  rememberNpc(c.name,msg,'chat');
  let base='';
  const hot=[...state.consorts].sort((a,b)=>(b.jealousy||0)-(a.jealousy||0))[0];
  if(/今天|今日|现在先做什么|该干嘛/.test(msg)) base = rel>=70?`若陛下累了，臣妾会先劝您做最紧要的一件事，而不是想把所有事都办完。${strategicAgenda()[0].reason}`:`臣妾不懂朝堂细务太深，但也看得出眼下最该先顾的是轻重缓急。`;
  else if(/其他妃子|谁受宠|谁在争宠|宫里风向/.test(msg)) base = hot?`臣妾若装作没看见，未免太假了。近来宫里议论最多的，确实是【${hot.name}】。不过真正重要的，从来不是谁一时得宠，而是谁能让陛下安心。`:`宫里近来还算平静。`;
  else if(/喜欢|爱|想我|宠爱|在乎/.test(msg)) base = rel>=72?`臣妾自然在意陛下，也在意您是否真的把臣妾当作一个有心思的人。`:`臣妾不敢把话说满，只能说，若陛下常来，情分自然会更深。`;
  else if(/大臣|朝中|谁可信|官员/.test(msg)) base = `臣妾不敢替陛下拍板用人，只是觉得：若一个人永远只说陛下爱听的话，那他多半不是最可靠的。`;
  else if(/你想要|目标|愿望/.test(msg)) base = `臣妾真正想要的其实不复杂。${profile.goal}。比起赏赐，臣妾更在意陛下是否愿意认真听臣妾说话。`;
  else if(/生气|吃醋|不高兴/.test(msg)) base = (c.jealousy||0)>=55?`若说一点都不介意，那是假话。只是臣妾不想用情绪逼着陛下站队。`:`臣妾没有真生气，只是偶尔会在意自己是不是也被陛下放在心上。`;
  else base = consortReply(c,msg);
  if(/之前|上次|记得/.test(msg) && mem.facts.length){ const old=mem.facts[Math.max(0,mem.facts.length-2)]; base=`臣妾记得。您先前提过“${old.slice(0,34)}${old.length>34?'…':''}”。这些话，臣妾会放在心里。`; }
  changeNpcRelation(c.name,/喜欢|谢谢|想你/.test(msg)?2:1);
  return styleNpcSentence(profile,base,'consort');
}
const __baseUpdateAdvanced = update;
update=function(){
  ensureAdvancedNpcState();
  maybeRunMonthlyOptimization();
  __baseUpdateAdvanced();
  injectOptimizationPanels();
  renderFactionBoard();
  renderAgendaBoard();
  renderHaremIntrigueBoard();
};
/* ===== Dynasty-level advanced systems ===== */
function ensureDynastySystems(){
  ensureAdvancedNpcState();
  if(!state.haremRelations) state.haremRelations={};
  if(!state.worldDiplomacy) state.worldDiplomacy={};
  if(!state.heirId) state.heirId=null;
  if(!state.childSeq) state.childSeq=1;
  if(!state.dynastyFlags) state.dynastyFlags={};
  if(!state.monthMarkers) state.monthMarkers={};
  worldCountries.forEach(c=>{
    if(c.id==='dasheng')return;
    if(!state.worldDiplomacy[c.id]) state.worldDiplomacy[c.id]={status:'neutral',truceMonths:0,trust:clamp(state.worldRelations?.[c.id]??c.relation),grievance:0,royalMarriage:null,allianceMonths:0};
  });
  state.children.forEach(c=>ensureChildProfile(c));
  state.consorts.forEach(c=>{if(c.jealousy==null)c.jealousy=rnd(8,24)});
  state.ministers.forEach(m=>{if(m.factionSupport==null)m.factionSupport=rnd(38,68)});
}
function ensureChildProfile(c){
  if(!c.id)c.id='child_'+(state.childSeq++);
  if(!c.education)c.education='未定';
  if(!c.tutor)c.tutor=null;
  if(c.politics==null)c.politics=clamp(Math.round((c.talent||65)*.62+rnd(-5,8)),20,95);
  if(c.military==null)c.military=clamp(Math.round((c.talent||65)*.55+rnd(-5,10)),20,95);
  if(c.virtue==null)c.virtue=clamp(rnd(45,82),10,100);
  if(c.ambition==null)c.ambition=clamp(rnd(25,80)+(c.gender==='皇子'?8:0),5,100);
  if(c.support==null)c.support=clamp(rnd(20,50)+(c.talent>=80?12:0),5,100);
  if(c.relationToEmperor==null)c.relationToEmperor=60;
  if(c.marriedTo===undefined)c.marriedTo=null;
  return c;
}
function haremPairKey(a,b){return [a,b].sort().join('|')}
function getHaremRelation(a,b){
  if(a===b)return 100;
  const k=haremPairKey(a,b);
  if(state.haremRelations[k]==null) state.haremRelations[k]=rnd(-12,22);
  return state.haremRelations[k];
}
function changeHaremRelation(a,b,d){const k=haremPairKey(a,b);state.haremRelations[k]=clamp(getHaremRelation(a,b)+d,-100,100)}
function haremRelationLabel(v){return v>=55?'结盟亲近':v>=20?'关系尚可':v>-20?'彼此观望':v>-55?'暗有嫌隙':'势同水火'}
function diplomacyState(id){ensureDynastySystems();return state.worldDiplomacy[id]||null}
function treatyLabel(d){if(!d)return '无'; if(d.status==='alliance')return '正式盟约'; if(d.status==='truce')return `停战 ${d.truceMonths}月`; return '无正式条约'}
function eligiblePrincesses(){return state.children.filter(c=>ensureChildProfile(c).gender==='公主' && c.age>=14 && !c.marriedTo)}
function coupRiskData(){
  ensureDynastySystems();
  const disloyal=state.ministers.filter(m=>advisorAttrs(m).loyalty<72);
  const factionCounts={};
  state.ministers.forEach(m=>{const f=m.faction||detectMinisterFaction(m);factionCounts[f]=(factionCounts[f]||0)+1});
  const dominant=Object.entries(factionCounts).sort((a,b)=>b[1]-a[1])[0]||['none',0];
  const concentration=state.ministers.length?dominant[1]/state.ministers.length:0;
  let risk=8 + disloyal.reduce((s,m)=>s+Math.max(0,75-advisorAttrs(m).loyalty)*.65,0) + concentration*28;
  risk += Math.max(0,55-state.prestige)*.45 + Math.max(0,48-state.people)*.35;
  if(state.treasury<800)risk+=8;
  risk=clamp(Math.round(risk),0,100);
  return {risk,disloyal,dominant:dominant[0],dominantCount:dominant[1],concentration};
}
function successionRiskData(){
  ensureDynastySystems();
  const princes=state.children.filter(c=>ensureChildProfile(c).gender==='皇子' && c.age>=10);
  if(princes.length<2)return {risk:0,princes};
  const sorted=[...princes].sort((a,b)=>b.support-a.support);
  let risk=(princes.length-1)*10 + sorted.reduce((s,c)=>s+Math.max(0,c.ambition-55)*.35,0);
  if(!state.heirId)risk+=18;
  else risk+=sorted.filter(c=>c.id!==state.heirId && c.support>55).length*12;
  return {risk:clamp(Math.round(risk),0,100),princes:sorted};
}
function injectDynastyPanels(){
  const adv=$('#page-advisors section.panel');
  if(adv && !$('#coupPanel')){const d=document.createElement('div');d.id='coupPanel';d.className='coupPanel';adv.appendChild(d)}
  const childPane=$('#childrenPane');
  if(childPane && !$('#dynastyPanel')){const d=document.createElement('div');d.id='dynastyPanel';d.className='dynastyPanel';childPane.appendChild(d)}
  const worldSide=document.querySelector('.worldSide');
  if(worldSide && !$('#diplomacyTreatyPanel')){const d=document.createElement('div');d.id='diplomacyTreatyPanel';d.className='diplomacyTreatyPanel';worldSide.appendChild(d)}
  const haremPage=$('#page-harem section.panel');
  if(haremPage && !$('#haremRelationPanel')){const d=document.createElement('div');d.id='haremRelationPanel';d.className='dynastyPanel';haremPage.appendChild(d)}
}
function renderCoupPanel(){
  const box=$('#coupPanel');if(!box)return;const r=coupRiskData(),def=ministerFactionDefs[r.dominant]||{name:'暂无'};
  const cls=r.risk>=70?'riskHigh':r.risk>=40?'riskMid':'riskLow';
  box.innerHTML=`<h3>◆ 皇权稳定 / 结党风险</h3><div class="coupGrid"><div class="coupStat"><small>政变风险</small><b class="${cls}">${r.risk}%</b></div><div class="coupStat"><small>最大派系</small><b>${def.name}</b></div><div class="coupStat"><small>低忠诚大臣</small><b>${r.disloyal.length} 人</b></div></div><div class="coupMeter"><i style="width:${r.risk}%"></i></div><div style="font-size:12px;color:#bda487;line-height:1.65">风险来自：低忠诚大臣、单一派系过强、威望/民心不足与国库紧张。风险高时可能出现密谋、逼宫或权臣架空事件，但不会无提示直接判负。</div>`;
}
function renderDynastyPanel(){
  const box=$('#dynastyPanel');if(!box)return;ensureDynastySystems();
  const s=successionRiskData();
  let html=`<h3>◆ 皇嗣成长 · 教育 / 立储 / 联姻</h3><div style="font-size:12px;color:#bda487;line-height:1.6">皇子公主会随年龄成长。教育路线、老师与宠爱会改变政治、军事、德行、野心和支持度；储君选择可能引发夺嫡。</div><div class="successionMeter"><i style="width:${s.risk}%"></i></div><div style="font-size:11px;color:#c6ad89;margin-bottom:10px">当前储位争夺风险：${s.risk}% · 储君：${state.children.find(c=>c.id===state.heirId)?.name||'未立'}</div>`;
  html+=`<div class="heirGrid">`+state.children.map(c=>{ensureChildProfile(c);const heir=c.id===state.heirId;const tutors=state.ministers.map(m=>`<option value="${m.name}" ${c.tutor===m.name?'selected':''}>${m.name}</option>`).join('');return `<div class="heirCard ${heir?'heirChosen':''}"><div class="heirHead"><div><b>${c.name}${heir?' · 储君':''}</b><small>${c.gender} · ${c.age}岁 · 生母 ${c.mother}</small></div><span class="factionBadge">${c.education}</span></div><div class="heirStats"><div><small>政治</small><b>${c.politics}</b></div><div><small>军事</small><b>${c.military}</b></div><div><small>德行</small><b>${c.virtue}</b></div><div><small>野心</small><b>${c.ambition}</b></div><div><small>支持</small><b>${c.support}</b></div></div><div class="heirActions"><button data-child-edu="${c.id}" data-edu="文治">文治</button><button data-child-edu="${c.id}" data-edu="武略">武略</button><button data-child-edu="${c.id}" data-edu="仁德">仁德</button><button data-child-edu="${c.id}" data-edu="权谋">权谋</button>${c.gender==='皇子'&&c.age>=8?`<button data-set-heir="${c.id}">${heir?'已立储':'立为储君'}</button>`:''}</div><div class="dynastyTutorLine"><select data-child-tutor-select="${c.id}"><option value="">未设老师</option>${tutors}</select><button data-set-tutor="${c.id}">任命老师</button></div><div class="longMemoryLine">${c.marriedTo?`已与【${nationById(c.marriedTo)?.name||c.marriedTo}】联姻。`:`尚未联姻。`} ${c.tutor?`老师：${c.tutor}。`:''}</div></div>`}).join('')+`</div>`;
  if(!state.children.length)html+='<div class="npcThought">暂无皇嗣。后宫宠幸或留宿仍可触发皇嗣出生。</div>';
  box.innerHTML=html;
  document.querySelectorAll('[data-child-edu]').forEach(b=>b.addEventListener('click',()=>{const c=state.children.find(x=>x.id===b.dataset.childEdu);if(!c)return;c.education=b.dataset.edu;addLog(`你为【${c.name}】确定教育方向：${c.education}。`);update()}));
  document.querySelectorAll('[data-set-heir]').forEach(b=>b.addEventListener('click',()=>{const c=state.children.find(x=>x.id===b.dataset.setHeir);if(!c)return;state.heirId=c.id;c.support=clamp(c.support+12);state.children.filter(x=>x.id!==c.id&&x.gender==='皇子').forEach(x=>x.ambition=clamp(x.ambition+5));show('册立储君',`你正式册立【${c.name}】为储君。此举稳定了名分，但其他皇子的态度可能因此改变。`,[{label:'诏告天下',run:()=>{state.prestige=clamp(state.prestige+4)}},{label:'从简册立',run:()=>{}}],eventImages['太后懿旨']||eventArt.exam);update()}));
  document.querySelectorAll('[data-set-tutor]').forEach(b=>b.addEventListener('click',()=>{const c=state.children.find(x=>x.id===b.dataset.setTutor);const sel=document.querySelector(`[data-child-tutor-select="${c?.id}"]`);if(!c||!sel)return;c.tutor=sel.value||null;addLog(c.tutor?`你命【${c.tutor}】教导【${c.name}】。`:`你暂未为【${c.name}】设置老师。`);update()}));
}
function renderHaremRelationPanel(){
  const box=$('#haremRelationPanel');if(!box)return;ensureDynastySystems();
  const pairs=[];for(let i=0;i<state.consorts.length;i++)for(let j=i+1;j<state.consorts.length;j++){const a=state.consorts[i],b=state.consorts[j],v=getHaremRelation(a.name,b.name);pairs.push({a,b,v})}
  pairs.sort((x,y)=>Math.abs(y.v)-Math.abs(x.v));
  box.innerHTML=`<h3>◆ 宫斗关系网</h3><div style="font-size:12px;color:#bda487;line-height:1.6">妃子之间会形成联盟、竞争与嫌隙。醋意、宠爱差距和你的处理方式会继续改变这些关系。</div><div class="haremRelationGrid">${pairs.slice(0,8).map(p=>`<div class="haremRelationCard"><b>${p.a.name} ↔ ${p.b.name}</b><small>${haremRelationLabel(p.v)}</small><div class="relationScore">关系值 ${p.v>0?'+':''}${p.v}</div></div>`).join('')||'<div class="haremRelationCard"><small>至少拥有两位妃子后才会形成宫斗关系。</small></div>'}</div>`;
}
function renderDiplomacyPanel(){
  const box=$('#diplomacyTreatyPanel');if(!box)return;const c=worldCountryState(selectedWorldCountry);if(!c||c.id==='dasheng'){box.innerHTML='<h3>◆ 外交条约</h3><div style="font-size:12px;color:#bda487">请选择外国查看盟约、停战与皇室联姻状态。</div>';return}
  const d=diplomacyState(c.id);const princess=eligiblePrincesses()[0];
  box.innerHTML=`<h3>◆ 外交条约 · ${c.name}</h3><div class="treatyBadges"><span class="treatyBadge ${d.status==='alliance'?'ally':''}">${d.status==='alliance'?'🤝 盟国':d.status==='truce'?'🕊️ 停战':'📜 无正式条约'}</span>${d.royalMarriage?`<span class="treatyBadge marriage">💮 皇室联姻：${d.royalMarriage.childName}</span>`:''}<span class="treatyBadge">信任 ${d.trust}</span><span class="treatyBadge">积怨 ${d.grievance}</span></div><div style="font-size:11px;color:#bba283;line-height:1.55">${d.status==='alliance'?'盟国之间通常不会互相攻打，但关系恶化或高积怨可能导致背盟。':d.status==='truce'?`停战还剩 ${d.truceMonths} 个月，期间无法主动攻打。`:'可通过谈判提高关系，再签订盟约或皇室联姻。'}</div><div class="worldActions" style="margin-top:10px">${d.status==='neutral'&&c.relation>=65?`<button class="diplomacy" data-treaty-action="alliance">缔结盟约</button>`:''}${d.status==='neutral'&&c.relation>=30?`<button class="diplomacy" data-treaty-action="truce">签订停战</button>`:''}${d.status==='neutral'&&c.relation>=60&&princess?`<button class="marriage" data-treaty-action="royalMarriage">公主出嫁：${princess.name}</button>`:''}${d.status!=='neutral'?`<button class="attack" data-treaty-action="break">撕毁条约</button>`:''}</div>`;
  document.querySelectorAll('[data-treaty-action]').forEach(b=>b.addEventListener('click',()=>handleTreatyAction(b.dataset.treatyAction,c.id)));
}
function handleTreatyAction(type,id){
  const c=worldCountryState(id),d=diplomacyState(id);if(!c||!d)return;
  if(type==='alliance'){
    if(!spendAction(180))return;d.status='alliance';d.trust=clamp(d.trust+12);d.grievance=clamp(d.grievance-10,0,100);d.allianceMonths=0;state.worldRelations[id]=clamp((state.worldRelations[id]??c.relation)+10);show('两国结盟',`你与【${c.name}】正式缔结盟约。双方短期内不可互相攻打，盟友也可能在后续事件中请求援助。`,[{label:'交换国书',run:()=>{state.prestige=clamp(state.prestige+3)}}],eventImages['外邦来朝']||eventArt.trade);update();return;
  }
  if(type==='truce'){
    if(!spendAction(100))return;d.status='truce';d.truceMonths=6;d.trust=clamp(d.trust+5);state.worldRelations[id]=clamp((state.worldRelations[id]??c.relation)+5);show('边境停战',`你与【${c.name}】签订六个月停战协议。期间双方暂不互相攻打。`,[{label:'准奏',run:()=>{}}],eventImages['外邦来朝']||eventArt.trade);update();return;
  }
  if(type==='royalMarriage'){
    const princess=eligiblePrincesses()[0];if(!princess)return;if(!spendAction(260))return;princess.marriedTo=id;d.royalMarriage={childId:princess.id,childName:princess.name};d.status='alliance';d.trust=clamp(d.trust+20);state.worldRelations[id]=clamp((state.worldRelations[id]??c.relation)+18);state.prestige=clamp(state.prestige+4);show('公主和亲',`【${princess.name}】奉旨出嫁【${c.name}】，两国由此结为姻亲。她今后仍会在事件中来信，联姻也可能影响盟约稳定。`,[{label:'厚备嫁妆（-300金）',run:()=>{state.treasury=Math.max(0,state.treasury-300);d.trust=clamp(d.trust+6)}},{label:'从礼制办理',run:()=>{}}],eventImages['世家联姻']||eventArt.trade);update();return;
  }
  if(type==='break'){
    if(!spendAction(0))return;d.status='neutral';d.truceMonths=0;d.grievance=clamp(d.grievance+30);d.trust=clamp(d.trust-30);state.worldRelations[id]=clamp((state.worldRelations[id]??c.relation)-22);state.prestige=clamp(state.prestige-3);show('撕毁条约',`你单方面撕毁了与【${c.name}】的条约。此举恢复了军事行动自由，但会留下明显外交积怨。`,[{label:'朕意已决',run:()=>{}}],eventImages['边关狼烟']||eventArt.war);update();return;
  }
}
const __baseCanLegionAttackDynasty=canLegionAttack;
canLegionAttack=function(legion,targetId){const d=diplomacyState(targetId);if(d && (d.status==='alliance'||d.status==='truce'))return false;return __baseCanLegionAttackDynasty(legion,targetId)};
const __baseRenderWorldDetailDynasty=renderWorldCountryDetail;
renderWorldCountryDetail=function(){__baseRenderWorldDetailDynasty();renderDiplomacyPanel()};
const __baseRenderWorldMapDynasty=renderWorldMap;
renderWorldMap=function(){
  __baseRenderWorldMapDynasty();ensureDynastySystems();
  worldCountries.forEach(c=>{if(c.id==='dasheng')return;const d=diplomacyState(c.id),node=document.querySelector(`[data-country="${c.id}"]`);if(!node||!d)return;node.classList.toggle('treatyAlliance',d.status==='alliance');node.classList.toggle('treatyTruce',d.status==='truce');if(d.status!=='neutral'&&!node.querySelector('.treatySymbol'))node.insertAdjacentHTML('beforeend',`<span class="treatySymbol">${d.status==='alliance'?'🤝':'🕊️'}</span>`);});
};
function tickDiplomacy(){
  ensureDynastySystems();
  Object.entries(state.worldDiplomacy).forEach(([id,d])=>{if(d.status==='truce'&&d.truceMonths>0){d.truceMonths--;if(d.truceMonths<=0)d.status='neutral'}if(d.status==='alliance')d.allianceMonths=(d.allianceMonths||0)+1;d.trust=clamp(Math.round(d.trust*.98+(state.worldRelations?.[id]??50)*.02));});
}
function buildDiplomacyEvent(){
  const allies=worldCountries.filter(c=>c.id!=='dasheng'&&diplomacyState(c.id).status==='alliance'&&!nationControlled(c.id));
  const risky=allies.filter(c=>{const d=diplomacyState(c.id);return d.trust<45||d.grievance>55});
  if(risky.length){const c=risky[rnd(0,risky.length-1)],d=diplomacyState(c.id);return {title:`盟约危机 · ${c.name}`,text:`【${c.name}】朝中出现反对盟约的声音。使臣暗示，如果你不尽快修补关系，对方可能单方面背盟。`,image:eventImages['外邦来朝']||eventArt.trade,choices:[{label:'赠礼修好（-240金）',run:()=>{state.treasury=Math.max(0,state.treasury-240);d.trust=clamp(d.trust+18);d.grievance=clamp(d.grievance-15,0,100)}},{label:'强硬回应',run:()=>{d.trust=clamp(d.trust-12);d.grievance=clamp(d.grievance+16);if(Math.random()<.45){d.status='neutral';state.worldRelations[c.id]=clamp((state.worldRelations[c.id]??c.relation)-18);scheduleFollowup('盟国背离',`【${c.name}】最终宣布中止盟约，边境重新进入不稳定状态。`,1,'diplomacy')}}}]};}
  const candidates=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id)&&diplomacyState(c.id).status==='neutral'&&(state.worldRelations[c.id]??c.relation)>=72);
  if(candidates.length&&Math.random()<.45){const c=candidates[rnd(0,candidates.length-1)],d=diplomacyState(c.id);return {title:`盟约试探 · ${c.name}`,text:`【${c.name}】主动遣使来朝，试探是否愿意建立更稳定的盟约关系。`,image:eventImages['外邦来朝']||eventArt.trade,choices:[{label:'接受结盟',run:()=>{d.status='alliance';d.trust=clamp(d.trust+10);state.worldRelations[c.id]=clamp((state.worldRelations[c.id]??c.relation)+8);state.prestige=clamp(state.prestige+2)}},{label:'暂不承诺',run:()=>{d.grievance=clamp(d.grievance+4)}}]};}
  return null;
}
function buildHaremPlotEvent(){
  if(state.consorts.length<2)return null;ensureDynastySystems();
  let pairs=[];for(let i=0;i<state.consorts.length;i++)for(let j=i+1;j<state.consorts.length;j++){const a=state.consorts[i],b=state.consorts[j],v=getHaremRelation(a.name,b.name);pairs.push({a,b,v})}
  pairs.sort((x,y)=>x.v-y.v);const p=pairs[0];
  if(p.v<-25 || (p.a.jealousy||0)>55 || (p.b.jealousy||0)>55){const aggressor=(p.a.jealousy||0)>=(p.b.jealousy||0)?p.a:p.b,target=aggressor===p.a?p.b:p.a;return {title:`宫斗暗流 · ${aggressor.name}与${target.name}`,text:`宫人送来密报：${aggressor.name}与${target.name}近日关系紧张，甚至出现“借宫人传话、暗中构陷”的迹象。事情尚未闹到明面，但如果继续放任，可能形成真正的后宫派系。`,image:aggressor.portrait||eventImages['宫宴献舞']||eventArt.trade,choices:[{label:'召两人当面对质',run:()=>{changeHaremRelation(aggressor.name,target.name,18);aggressor.jealousy=clamp((aggressor.jealousy||0)-10);target.jealousy=clamp((target.jealousy||0)-6);scheduleFollowup('宫斗暂息',`${aggressor.name}与${target.name}表面和解，但两人是否真正释怀仍未可知。`,2,'harem')}},{label:`偏袒 ${target.name}`,run:()=>{target.favor=clamp((target.favor||50)+7);aggressor.jealousy=clamp((aggressor.jealousy||0)+18);changeHaremRelation(aggressor.name,target.name,-20);scheduleFollowup('宫中结盟',`${aggressor.name}开始寻找其他妃嫔支持自己，宫斗关系网进一步复杂。`,1,'harem')}},{label:'暂时压下消息',run:()=>{changeHaremRelation(aggressor.name,target.name,-10);aggressor.jealousy=clamp((aggressor.jealousy||0)+8)}}]};}
  const close=pairs.sort((x,y)=>y.v-x.v)[0];if(close&&close.v>35&&Math.random()<.5)return {title:`后宫结盟 · ${close.a.name}与${close.b.name}`,text:`你注意到${close.a.name}与${close.b.name}近日往来颇多，两人在宫中逐渐形成互相照应的关系。`,image:eventImages['宫宴献舞']||close.a.portrait,choices:[{label:'顺其自然',run:()=>{changeHaremRelation(close.a.name,close.b.name,8)}},{label:'稍作分隔',run:()=>{changeHaremRelation(close.a.name,close.b.name,-12);state.prestige=clamp(state.prestige+1)}}]};
  return null;
}
function buildCoupEvent(){
  const r=coupRiskData();if(r.risk<58)return null;
  const suspect=[...r.disloyal].sort((a,b)=>advisorAttrs(a).loyalty-advisorAttrs(b).loyalty)[0]||state.ministers.find(m=>(m.faction||detectMinisterFaction(m))===r.dominant);if(!suspect)return null;
  if(r.risk>=82)return {title:'禁中密报 · 疑有逼宫之谋',text:`禁军截获密信，矛头指向【${suspect.name}】及其周边势力。当前皇权风险已达 ${r.risk}%。这不代表对方一定谋反，但放任不查可能让派系进一步坐大。`,image:eventImages['刺客夜袭']||eventArt.assassin,choices:[{label:'密令彻查',run:()=>{const a=advisorAttrs(suspect);if(a.loyalty<60||Math.random()<.45){state.prestige=clamp(state.prestige+4);state.ministers=state.ministers.filter(m=>m.name!==suspect.name);addLog(`彻查后【${suspect.name}】被罢黜出朝。`);scheduleFollowup('党羽震动','首要人物被清出朝堂后，其同派官员暂时收敛，但也有人心生不满。',2,'court')}else{state.prestige=clamp(state.prestige-2);addLog('彻查未发现实证，朝中有人认为陛下猜忌过重。')}}},{label:'召入宫中敲打',run:()=>{suspect.factionSupport=clamp((suspect.factionSupport||50)-12);changeNpcRelation(suspect.name,-5);state.prestige=clamp(state.prestige+1)}},{label:'暂不惊动',run:()=>{suspect.factionSupport=clamp((suspect.factionSupport||50)+8);scheduleFollowup('权臣试探','由于没有立即处理，对方开始试探禁军与朝臣的态度。',1,'court')}}]};
  return {title:`朝堂密议 · ${suspect.name}声望渐盛`,text:`近来【${suspect.name}】在朝中影响力明显上升。部分官员开始只听其号令，虽然尚未构成政变，但皇权与派系之间的平衡正在变化。`,image:eventImages['朋党之争']||eventArt.exam,choices:[{label:'分散其权力',run:()=>{suspect.factionSupport=clamp((suspect.factionSupport||50)-10);state.prestige=clamp(state.prestige+2)}},{label:'继续重用',run:()=>{changeNpcRelation(suspect.name,5);suspect.factionSupport=clamp((suspect.factionSupport||50)+6)}},{label:'提拔另一派制衡',run:()=>{const other=state.ministers.find(m=>(m.faction||detectMinisterFaction(m))!==(suspect.faction||detectMinisterFaction(suspect)));if(other)other.factionSupport=clamp((other.factionSupport||50)+8);state.treasury=Math.max(0,state.treasury-120)}}]};
}
function buildSuccessionEvent(){
  const r=successionRiskData();if(r.risk<45||r.princes.length<2)return null;const a=r.princes[0],b=r.princes[1],heir=state.children.find(c=>c.id===state.heirId);return {title:'东宫暗流 · 皇子党争',text:`随着皇子逐渐长成，朝中开始有人分别围绕【${a.name}】与【${b.name}】下注。${heir?`当前储君是【${heir.name}】。`:'你尚未正式立储，反而让各方猜测更多。'} 当前夺嫡风险约 ${r.risk}%。`,image:eventImages['宗室争权']||eventImages['太后懿旨']||eventArt.exam,choices:[{label:'公开重申储位',run:()=>{if(heir){heir.support=clamp(heir.support+10);state.children.filter(c=>c.id!==heir.id&&c.gender==='皇子').forEach(c=>c.ambition=clamp(c.ambition-4));state.prestige=clamp(state.prestige+2)}else addLog('你尚未立储，无法重申储位。')}},{label:'让皇子各自历练',run:()=>{[a,b].forEach(c=>{c.politics=clamp(c.politics+2);c.military=clamp(c.military+2);c.support=clamp(c.support+2)});scheduleFollowup('皇子历练','两位皇子在不同差事上展现才能，也让朝臣更加关注储位之争。',2,'dynasty')}},{label:'压下党争',run:()=>{[a,b].forEach(c=>c.support=clamp(c.support-5));state.prestige=clamp(state.prestige+1)}}]};
}
function developChildrenYearly(){
  state.children.forEach(c=>{ensureChildProfile(c);if(c.age>0){let p=1,m=1,v=1,a=0;if(c.education==='文治'){p=4;v=2}else if(c.education==='武略'){m=4;a=2}else if(c.education==='仁德'){v=4;p=2;a=-1}else if(c.education==='权谋'){p=3;a=4;v=-1}if(c.tutor){const t=state.ministers.find(x=>x.name===c.tutor);if(t){const at=advisorAttrs(t);p+=Math.round(at.admin/35);m+=Math.round(at.military/38);v+=Math.round(at.integrity/45)}}c.politics=clamp(c.politics+p+rnd(0,2));c.military=clamp(c.military+m+rnd(0,2));c.virtue=clamp(c.virtue+v+rnd(-1,1));c.ambition=clamp(c.ambition+a+rnd(-1,1));c.support=clamp(c.support+(c.id===state.heirId?4:1)+(c.talent>=85?1:0));}});
}
const __baseAgeChildrenDynasty=ageChildren;
ageChildren=function(){__baseAgeChildrenDynasty();ensureDynastySystems();if(state.month===1)developChildrenYearly()};
function rememberNpc(name,msg,topic){
  const mem=npcMem(name);mem.turns=(mem.turns||0)+1;if(!mem.topics)mem.topics=[];if(!mem.facts)mem.facts=[];if(!mem.history)mem.history=[];if(!mem.opinions)mem.opinions={};
  if(topic){mem.topics=mem.topics.filter(t=>t!==topic);mem.topics.push(topic);if(mem.topics.length>12)mem.topics.shift()}
  const clean=String(msg||'').trim();if(clean.length>2){mem.facts.push(clean.slice(0,110));if(mem.facts.length>20)mem.facts.shift();mem.history.push({year:state.year,month:state.month,text:clean.slice(0,120)});if(mem.history.length>24)mem.history.shift();}
  const allNames=[...state.ministers.map(x=>x.name),...state.consorts.map(x=>x.name),...worldCountries.map(x=>x.name)];allNames.forEach(n=>{if(n!==name&&clean.includes(n))mem.opinions[n]=(mem.opinions[n]||0)+1});
}
function opinionOnMinister(speaker,target){
  if(!target)return '';
  const sa=advisorAttrs(speaker),ta=advisorAttrs(target),same=(speaker.faction||detectMinisterFaction(speaker))===(target.faction||detectMinisterFaction(target));
  if(target.name===speaker.name)return '臣不便自夸，陛下还是看臣做了什么。';
  if(same&&advisorReliability(target)>=75)return `【${target.name}】与臣虽未必事事相同，但同属${ministerFactionDefs[target.faction||detectMinisterFaction(target)].name}，其能力值得一用。`;
  if(ta.loyalty<65)return `【${target.name}】有才不假，但忠诚并不稳。若委以重权，最好同时留下制衡。`;
  if(advisorReliability(target)>=85)return `【${target.name}】是可用之才，尤其在${ta.military>=ta.admin?'军务':'政务'}上值得倚重。只是任何人都不该被毫无保留地放权。`;
  return `【${target.name}】有自己的长处，但陛下应把他放到合适的位置，而不是只看名声。`;
}
const __baseMinisterReplyDynasty=autonomousMinisterReply;
autonomousMinisterReply=function(m,msg){
  ensureDynastySystems();
  const mentioned=state.ministers.find(x=>x.name!==m.name&&String(msg).includes(x.name));
  if(mentioned){rememberNpc(m.name,msg,'人物评价');const p=npcProfile(m.name,'minister',m);return styleNpcSentence(p,opinionOnMinister(m,mentioned),'minister')}
  const reply=__baseMinisterReplyDynasty(m,msg);const mem=npcMem(m.name);if(mem.history?.length>=4&&Math.random()<.35){const old=mem.history[Math.max(0,mem.history.length-4)];return reply+` 臣还记得景元${old.year===1?'元':old.year}年${months[old.month-1]}，陛下也曾问过类似的事。您的想法其实一直在变化。`; }return reply;
};
const __baseConsortReplyDynasty=autonomousConsortReply;
autonomousConsortReply=function(c,msg){
  ensureDynastySystems();
  const other=state.consorts.find(x=>x.name!==c.name&&String(msg).includes(x.name));
  if(other){rememberNpc(c.name,msg,'后宫人物');const rel=getHaremRelation(c.name,other.name),p=npcProfile(c.name,'consort',c);let core=rel>=45?`臣妾与【${other.name}】相处得还算好。宫里能有一个说得上话的人，其实很难得。`:rel<=-40?`若陛下问真话……臣妾与【${other.name}】确实不算投缘。只是臣妾不愿在背后编排她。`:`臣妾与【${other.name}】只是普通往来，谈不上亲近，也不至于交恶。`;return styleNpcSentence(p,core,'consort')}
  const reply=__baseConsortReplyDynasty(c,msg);const mem=npcMem(c.name);if(mem.history?.length>=4&&Math.random()<.35){const old=mem.history[Math.max(0,mem.history.length-4)];return reply+` 臣妾还记得从前您也提过相似的话，那时的语气和今天还不太一样。`; }return reply;
};
const __baseRenderPersonaDynasty=renderPersonaBox;
renderPersonaBox=function(elId,profile,role){__baseRenderPersonaDynasty(elId,profile,role);const el=$(elId);if(!el)return;const name=role==='minister'?activeAdvisorName:activeConsortName;if(!name)return;const mem=npcMem(name);if(mem.history?.length)el.insertAdjacentHTML('beforeend',`<div class="longMemoryLine">长期记忆：已记录 ${mem.history.length} 段对话 · 最近关注：${mem.topics.slice(-4).join('、')||'暂无'}</div>`)};
function chooseAdvancedMonthlyEvent(){
  const coup=buildCoupEvent(),succ=buildSuccessionEvent(),dip=buildDiplomacyEvent(),har=buildHaremPlotEvent();
  if(coup&&coupRiskData().risk>=82)return coup;
  if(succ&&successionRiskData().risk>=70)return succ;
  const pool=[coup,succ,dip,har].filter(Boolean);if(!pool.length)return null;return pool[rnd(0,pool.length-1)];
}
maybeRunMonthlyOptimization=function(){
  ensureDynastySystems();
  const key=`${state.year}-${state.month}`;
  if(!state.monthMarkers.optimizationInitialized){state.monthMarkers.optimizationInitialized=true;state.monthMarkers.lastResolved=key;state.monthMarkers.dynastyLast=key;return}
  if(state.monthMarkers.dynastyLast===key)return;
  state.monthMarkers.dynastyLast=key;
  resolveFollowups();tickDiplomacy();updateConsortIntrigue();
  state.consorts.forEach((a,i)=>state.consorts.slice(i+1).forEach(b=>{let delta=0;if(Math.abs((a.favor||50)-(b.favor||50))>22)delta-=2;if((a.jealousy||0)<25&&(b.jealousy||0)<25)delta+=1;changeHaremRelation(a.name,b.name,delta)}));
  const ev=chooseAdvancedMonthlyEvent();
  if(ev)show(ev.title,ev.text,ev.choices,ev.image||'');
  else if(Math.random()<.32)processFactionDebate();
};
const __baseUpdateDynasty=update;
update=function(){ensureDynastySystems();__baseUpdateDynasty();injectDynastyPanels();renderCoupPanel();renderDynastyPanel();renderHaremRelationPanel();renderDiplomacyPanel()};
/* ===== Qilin Pavilion + Intelligence + Secret Court Threats ===== */
let selectedIntelMinister=null;
let selectedIntelCountry=null;
function ensureShadowSystems(){
  ensureDynastySystems();
  if(!state.qilin) state.qilin={members:[],lastCouncilKey:null,lastDiscussion:null,archives:[]};
  if(!state.intelligence) state.intelligence={name:'玄镜司',level:1,agents:3,counter:20,operations:[],reports:[],reportSeq:1,opSeq:1};
  if(!state.ministerSecrets) state.ministerSecrets={};
  if(!state.foreignIntel) state.foreignIntel={};
  if(!state.monthMarkers) state.monthMarkers={};
  state.ministers.forEach(m=>{
    if(!state.ministerSecrets[m.name]){
      const a=advisorAttrs(m);
      const darkRoll=Math.random()<0.17 ? rnd(18,36) : 0; // 本局世界线随机暗面
      state.ministerSecrets[m.name]={
        corruption:clamp(Math.round((100-a.integrity)*.72+rnd(0,18)+darkRoll)),
        treachery:clamp(Math.round((100-a.loyalty)*.78+rnd(0,16)+darkRoll)),
        ambition:clamp(Math.round((m.factionSupport||50)*.55+rnd(10,36)+darkRoll*.45)),
        foreignTies:clamp(rnd(0,24)+Math.round(darkRoll*.55)),
        evidence:0,
        monitored:false,
        exposed:false,
        knownLevel:0,
        lastInvestigated:null
      };
    }
  });
  Object.keys(state.ministerSecrets).forEach(name=>{
    if(!state.ministers.some(m=>m.name===name)) state.ministerSecrets[name].inactive=true;
  });
  worldCountries.forEach(c=>{
    if(c.id==='dasheng')return;
    if(!state.foreignIntel[c.id]) state.foreignIntel[c.id]={level:0,estimate:null,confidence:0,lastSeen:null,courtPenetration:0};
  });
  state.qilin.members=state.qilin.members.filter(n=>state.ministers.some(m=>m.name===n)).slice(0,5);
  if(!state.qilin.members.length && state.ministers.length){
    state.qilin.members=[...state.ministers].sort((a,b)=>advisorReliability(b)-advisorReliability(a)).slice(0,Math.min(3,state.ministers.length)).map(m=>m.name);
  }
  if(!selectedIntelMinister || !state.ministers.some(m=>m.name===selectedIntelMinister)) selectedIntelMinister=state.ministers[0]?.name||null;
  if(!selectedIntelCountry || !nationById(selectedIntelCountry) || selectedIntelCountry==='dasheng') selectedIntelCountry=worldCountries.find(c=>c.id!=='dasheng'&&!nationControlled(c.id))?.id||worldCountries.find(c=>c.id!=='dasheng')?.id||null;
}
function ministerSecret(name){ensureShadowSystems();return state.ministerSecrets[name]}
function hiddenThreatScore(m){
  const s=ministerSecret(m.name); if(!s)return 0;
  return clamp(Math.round(s.treachery*.42+s.corruption*.22+s.ambition*.22+s.foreignTies*.14));
}
function intelligenceCapacity(){ensureShadowSystems();return Math.max(1,2+state.intelligence.level)}
function activeIntelCount(){return state.intelligence.operations.length}
function intelDetection(){return clamp(48+state.intelligence.level*11+Math.round(state.intelligence.counter*.18),45,96)}
function intelCost(base){return Math.max(80,Math.round(base*(1-Math.min(.25,(state.intelligence.level-1)*.04))))}
function qilingeRiskCells(){
  const coup=coupRiskData(),succ=successionRiskData();
  const hostile=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id)&&(state.worldRelations?.[c.id]??c.relation)<36).length;
  const highSecret=state.ministers.filter(m=>hiddenThreatScore(m)>=68).length;
  return [
    {k:'皇权稳定',v:`${coup.risk}%`,d:coup.risk>=70?'危险':coup.risk>=40?'需警惕':'平稳'},
    {k:'储位争夺',v:`${succ.risk}%`,d:succ.risk>=60?'暗流明显':'尚可'},
    {k:'敌对邻邦',v:`${hostile}`,d:'外交/战争'},
    {k:'玄镜密档',v:`${state.intelligence.reports.length}`,d:'已归档'},
    {k:'潜在内患',v:`${highSecret}`,d:'仅系统暗线'}
  ];
}
function renderQilinCrisis(){
  const box=$('#qilinCrisisBoard');if(!box)return;
  box.innerHTML=qilingeRiskCells().map(x=>`<div class="crisisCell"><small>${x.k}</small><b>${x.v}</b><em>${x.d}</em></div>`).join('');
}
function renderQilinSeats(){
  const box=$('#qilinSeats');if(!box)return;ensureShadowSystems();
  const members=state.qilin.members;
  const options=state.ministers.map(m=>`<option value="${m.name}">${m.name} · ${m.faction?ministerFactionDefs[m.faction]?.name||'朝臣':'朝臣'}</option>`).join('');
  box.innerHTML=Array.from({length:5},(_,i)=>{
    const name=members[i],m=state.ministers.find(x=>x.name===name);
    if(m){
      const p=npcProfile(m.name,'minister',m),f=ministerFactionDefs[m.faction||detectMinisterFaction(m)];
      return `<div class="qilinSeat"><img src="${m.portrait||''}" alt="${m.name}"><b>${m.name}</b><small>${f?.name||'朝臣'} · ${p.temper}<br>可靠度 ${advisorReliability(m)}</small><select data-qilin-seat="${i}"><option value="">空置此席</option>${state.ministers.map(x=>`<option value="${x.name}" ${x.name===m.name?'selected':''}>${x.name}</option>`).join('')}</select></div>`;
    }
    return `<div class="qilinSeat"><div style="height:116px;border-radius:10px;background:#120d0b;display:grid;place-items:center;color:#76634e">空席</div><b>尚未任命</b><small>可从已入朝大臣中挑选</small><select data-qilin-seat="${i}"><option value="">空置此席</option>${options}</select></div>`;
  }).join('');
  document.querySelectorAll('[data-qilin-seat]').forEach(sel=>sel.addEventListener('change',()=>{
    const idx=Number(sel.dataset.qilinSeat),name=sel.value;
    const next=[...state.qilin.members];
    if(name && next.some((n,j)=>n===name&&j!==idx)){addLog('麒麟阁同一位大臣不能占据两个席位。');renderQilinSeats();return}
    if(name)next[idx]=name;else next.splice(idx,1);
    state.qilin.members=next.filter(Boolean).slice(0,5);
    addLog(name?`你将【${name}】列入麒麟阁密议。`:'你空置了一席麒麟阁席位。');
    update();
  }));
}
function renderQilinQuick(){
  const box=$('#qilinQuick');if(!box)return;
  const qs=['今日最该做什么？','现在最适合打谁？','朝中谁最需要防备？','国库接下来怎么花？','如何平衡各派？','玄镜司应该先调查谁？'];
  box.innerHTML=qs.map(q=>`<button type="button" data-qilin-q="${q}">${q}</button>`).join('');
  document.querySelectorAll('[data-qilin-q]').forEach(b=>b.addEventListener('click',()=>{$('#qilinQuestion').value=b.dataset.qilinQ}));
}
function councilConsensus(question,members){
  const q=String(question);
  const profiles=members.map(m=>npcProfile(m.name,'minister',m));
  const avg=(k)=>Math.round(profiles.reduce((s,p)=>s+(p[k]||50),0)/Math.max(1,profiles.length));
  if(/打|战争|出征|攻/.test(q)){
    const hawk=avg('hawk');
    return hawk>=68?'多数意见偏向主动用兵，但仍建议先确认粮草、军团位置和主将。':hawk<=38?'多数意见偏向暂缓大战，先经营国力与外交。':'阁中意见明显分裂：有人主战，有人主稳，适合由陛下根据成本亲自裁决。';
  }
  if(/奸|防备|调查|反叛|情报/.test(q)){
    const risky=state.ministers.map(m=>({m,s:ministerSecret(m.name)})).filter(x=>x.s.evidence>=20).sort((a,b)=>b.s.evidence-a.s.evidence)[0];
    return risky?`阁中共识是：不能凭传闻定罪。玄镜司目前对【${risky.m.name}】掌握的证据相对最多，应优先核实。`:'阁中共识是：暂时没有足够证据指向某一人，应让玄镜司先做风险筛查。';
  }
  if(/钱|国库|财政|花/.test(q))return avg('pragmatism')>=65?'多数阁臣主张先投能产生长期回报的财政、粮政与技术，而不是把国库一次性耗在排场上。':'阁中对财政安排意见各异，建议保留至少一轮战争与灾害的应急储备。';
  if(/派|平衡|结党/.test(q))return '多数阁臣认为派系本身并不可怕，真正危险的是某一派同时掌握人事、军权和情报。应避免权力长期集中于同一批人。';
  return `麒麟阁整体意见：先抓最紧迫的一项事务。当前战略建议是【${strategicAgenda()[0]?.title||'稳步发展'}】。`;
}
function holdQilinCouncil(){
  ensureShadowSystems();
  const q=$('#qilinQuestion')?.value.trim();
  if(!q){addLog('请先写下麒麟阁议题。');return}
  const members=state.qilin.members.map(n=>state.ministers.find(m=>m.name===n)).filter(Boolean);
  if(!members.length){addLog('麒麟阁尚未任命任何阁臣。');return}
  const key=`${state.year}-${state.month}`;
  if(state.qilin.lastCouncilKey===key){
    if(state.actions>=state.maxActions){addLog('本月行动力已耗尽，无法再次召开麒麟阁密议。');return}
    state.actions++;
  }
  state.qilin.lastCouncilKey=key;
  const answers=members.map(m=>({name:m.name,portrait:m.portrait||'',meta:`${ministerFactionDefs[m.faction||detectMinisterFaction(m)]?.name||'朝臣'} · ${npcProfile(m.name,'minister',m).temper}`,text:autonomousMinisterReply(m,q)}));
  const consensus=councilConsensus(q,members);
  state.qilin.lastDiscussion={key,question:q,answers,consensus};
  state.qilin.archives.unshift({year:state.year,month:state.month,question:q,consensus});
  if(state.qilin.archives.length>20)state.qilin.archives.length=20;
  addLog(`你在麒麟阁密议：“${q.slice(0,32)}${q.length>32?'…':''}”`);
  renderQilinResult();update();
}
function renderQilinResult(){
  const box=$('#qilinResult');if(!box)return;
  const d=state.qilin?.lastDiscussion;
  if(!d){box.innerHTML='<div class="qilinConsensus">麒麟阁尚未留下本月议事记录。先挑选阁臣并提出议题。</div>';return}
  box.innerHTML=`<div class="qilinConsensus"><b>御前议题：</b>${d.question}<br><b>阁议汇总：</b>${d.consensus}</div>`+
    d.answers.map(a=>`<div class="qilinAnswer"><div class="qilinAnswerHead"><img src="${a.portrait}" alt="${a.name}"><div><b>${a.name}</b><small>${a.meta}</small></div></div><p>${a.text}</p></div>`).join('');
}
function renderQilinPage(){ensureShadowSystems();renderQilinCrisis();renderQilinSeats();renderQilinQuick();renderQilinResult()}
function startIntelOperation(kind,target,mode,cost,months){
  ensureShadowSystems();
  if(activeIntelCount()>=intelligenceCapacity()){addLog(`玄镜司同时最多执行 ${intelligenceCapacity()} 项行动。`);return false}
  cost=intelCost(cost);
  if(!spendAction(cost))return false;
  const op={id:state.intelligence.opSeq++,kind,target,mode,months,total:months,startYear:state.year,startMonth:state.month};
  state.intelligence.operations.push(op);
  addLog(`玄镜司启动秘密行动：${intelOperationTitle(op)}，预计 ${months} 个月。`);
  update();return true;
}
function intelOperationTitle(op){
  const modeNames={assets:'暗查财产',letters:'截查往来',faction:'追查党羽',army:'探查军力',court:'渗透朝廷',disrupt:'散布疑兵'};
  const targetName=op.kind==='minister'?op.target:(nationById(op.target)?.name||op.target);
  return `${modeNames[op.mode]||op.mode} · ${targetName}`;
}
function reportConfidence(){return clamp(intelDetection()+rnd(-8,8),45,98)}
function addIntelReport(report){
  report.id=state.intelligence.reportSeq++;report.year=state.year;report.month=state.month;
  state.intelligence.reports.unshift(report);if(state.intelligence.reports.length>40)state.intelligence.reports.length=40;
}
function completeMinisterIntel(op){
  const m=state.ministers.find(x=>x.name===op.target);if(!m)return;
  const s=ministerSecret(m.name),conf=reportConfidence();
  let gain=0,findings=[];
  if(op.mode==='assets'){
    gain=Math.round((s.corruption*.45+rnd(10,28))*conf/100);
    findings.push(s.corruption>=68?'发现来源可疑的私产与账目缺口。':s.corruption>=38?'发现部分财产申报无法完全对上。':'财产情况大体正常，未发现明显贪墨痕迹。');
  }else if(op.mode==='letters'){
    gain=Math.round(((s.treachery+s.foreignTies)/2*.48+rnd(8,25))*conf/100);
    findings.push(s.foreignTies>=55?'截获与外邦中间人往来的可疑线索。':s.treachery>=62?'往来书信中出现拉拢亲信、试探禁军的迹象。':'未发现足以证明谋逆的直接书信。');
  }else{
    gain=Math.round(((s.ambition+s.treachery)/2*.42+rnd(8,24))*conf/100);
    findings.push(s.ambition>=65?'其门生故吏网络明显扩大，正在形成稳定私党。':'目前党羽规模尚未达到危险程度。');
  }
  s.evidence=clamp(s.evidence+gain);s.knownLevel=Math.max(s.knownLevel,op.mode==='letters'?2:1);s.lastInvestigated=`${state.year}-${state.month}`;
  if(s.evidence>=70)s.exposed=true;
  addIntelReport({type:'minister',target:m.name,title:`朝臣密档 · ${m.name}`,confidence:conf,evidence:s.evidence,text:findings.join(' '),risk:hiddenThreatScore(m)});
}
function completeForeignIntel(op){
  const c=nationById(op.target);if(!c)return;
  const f=state.foreignIntel[c.id],conf=reportConfidence();
  if(op.mode==='army'){
    f.level=Math.max(f.level,state.intelligence.level>=3?3:2);
    const error=f.level>=3?0:rnd(-12,12)/100;
    f.estimate=Math.max(100,Math.round(c.power*(1+error)));f.confidence=conf;f.lastSeen=`${state.year}-${state.month}`;
    addIntelReport({type:'country',target:c.id,title:`列国军报 · ${c.name}`,confidence:conf,text:f.level>=3?`已基本掌握其真实守备，约 ${c.power.toLocaleString()}。`:`估算其守备约 ${f.estimate.toLocaleString()}，仍存在一定误差。`,risk:Math.round(c.power/100)});
  }else if(op.mode==='court'){
    f.courtPenetration=clamp((f.courtPenetration||0)+rnd(12,25)+state.intelligence.level*3);
    const d=diplomacyState(c.id);d.trust=clamp(d.trust+rnd(1,4));
    addIntelReport({type:'country',target:c.id,title:`敌廷耳目 · ${c.name}`,confidence:conf,text:`玄镜司已在${c.name}朝中建立新的消息渠道。当前渗透度 ${f.courtPenetration}%。今后外交危机更容易提前察觉。`,risk:Math.round(c.power/110)});
  }else{
    const d=diplomacyState(c.id);d.grievance=clamp(d.grievance+5,0,100);
    c.power=Math.max(1000,Math.round(c.power*(1-rnd(2,5)/100)));
    addIntelReport({type:'country',target:c.id,title:`疑兵奏效 · ${c.name}`,confidence:conf,text:`假情报扰乱了${c.name}的部分军政部署，其有效守备出现小幅下降，但也增加了对我国的不满。`,risk:Math.round(c.power/110)});
  }
}
function processIntelOperationsMonthly(){
  ensureShadowSystems();
  const key=`${state.year}-${state.month}`;
  if(!state.monthMarkers.intelInitialized){state.monthMarkers.intelInitialized=true;state.monthMarkers.intelLast=key;return}
  if(state.monthMarkers.intelLast===key)return;
  state.monthMarkers.intelLast=key;
  const finished=[];
  state.intelligence.operations.forEach(op=>{
    op.months-=state.intelligence.level>=4&&Math.random()<.35?2:1;
    if(op.months<=0)finished.push(op);
  });
  state.intelligence.operations=state.intelligence.operations.filter(op=>op.months>0);
  finished.forEach(op=>op.kind==='minister'?completeMinisterIntel(op):completeForeignIntel(op));
  if(finished.length)addLog(`玄镜司送来 ${finished.length} 份新的密报。`);
  state.intelligence.counter=clamp(state.intelligence.counter-1,0,100);
  state.ministers.forEach(m=>{
    const s=ministerSecret(m.name);
    if(s.monitored){s.treachery=clamp(s.treachery-rnd(0,2));s.evidence=clamp(s.evidence+rnd(0,3))}
    if(state.prestige<45)s.treachery=clamp(s.treachery+rnd(0,2));
    if((m.factionSupport||50)>75)s.ambition=clamp(s.ambition+1);
    if(s.corruption>=72&&Math.random()<.18){
      const loss=rnd(60,180);state.treasury=Math.max(0,state.treasury-loss);
      addLog(`户部出现一笔 ${loss} 金的不明亏空。玄镜司怀疑朝中有人长期侵吞，但尚无公开证据。`);
    }
  });
}
function upgradeIntel(){
  ensureShadowSystems();
  const cost=650+state.intelligence.level*350;
  if(state.intelligence.level>=5){addLog('玄镜司已达到最高等级。');return}
  if(state.treasury<cost){addLog(`扩建玄镜司需要 ${cost} 金。`);return}
  state.treasury-=cost;state.intelligence.level++;state.intelligence.agents++;state.intelligence.counter=clamp(state.intelligence.counter+8);
  addLog(`玄镜司升至 ${state.intelligence.level} 级，调查效率与同时行动上限提升。`);update();
}
function counterIntel(){
  const cost=intelCost(260);if(!spendAction(cost))return;
  state.intelligence.counter=clamp(state.intelligence.counter+18+state.intelligence.level*3);
  state.ministers.forEach(m=>{const s=ministerSecret(m.name);s.foreignTies=clamp(s.foreignTies-rnd(1,5));if(s.monitored)s.treachery=clamp(s.treachery-rnd(1,4))});
  addLog('玄镜司展开反间肃谍，宫门、驿站与禁军文书均被重新核验。');update();
}
function auditCourt(){
  const cost=intelCost(220);if(!spendAction(cost))return;
  state.ministers.forEach(m=>{const s=ministerSecret(m.name);s.evidence=clamp(s.evidence+rnd(2,9)+Math.round(hiddenThreatScore(m)/25));s.knownLevel=Math.max(s.knownLevel,1)});
  addLog('玄镜司完成一次全朝风险筛查。没有直接定罪，但部分人的密档出现了新的风险线索。');update();
}
function disciplineMinister(name,action){
  const m=state.ministers.find(x=>x.name===name),s=ministerSecret(name);if(!m||!s)return;
  if(action==='monitor'){s.monitored=true;s.evidence=clamp(s.evidence+3);addLog(`你命玄镜司继续秘密监视【${name}】。`);update();return}
  if(action==='warn'){m.factionSupport=clamp((m.factionSupport||50)-10);s.treachery=clamp(s.treachery-7);changeNpcRelation(name,-6);state.prestige=clamp(state.prestige+1);addLog(`你私下敲打【${name}】，暂不公开处置。`);update();return}
  if(action==='dismiss'){
    const justified=s.evidence>=55 || s.corruption>=75 || s.treachery>=75;
    state.ministers=state.ministers.filter(x=>x.name!==name);
    Object.keys(state.officials||{}).forEach(k=>{if(state.officials[k]===name)state.officials[k]=null});
    war.legions?.forEach(l=>{if(l.commanderName===name)l.commanderName=null});
    state.qilin.members=state.qilin.members.filter(n=>n!==name);
    s.inactive=true;
    if(justified){state.prestige=clamp(state.prestige+3);state.treasury+=Math.round(s.corruption*4);addLog(`你依据玄镜司密档罢黜【${name}】，并追缴部分不法所得。`)}
    else {state.prestige=clamp(state.prestige-5);state.people=clamp(state.people-2);addLog(`你在证据不足时强行罢黜【${name}】，朝野对皇帝猜忌大臣的议论增加。`)}
    update();return;
  }
}
function renderIntelStats(){
  const box=$('#intelStats');if(!box)return;ensureShadowSystems();
  const exposed=state.ministers.filter(m=>ministerSecret(m.name).evidence>=55).length;
  const ops=activeIntelCount();
  box.innerHTML=[
    ['机构等级',`${state.intelligence.level}/5`],
    ['密探编制',`${state.intelligence.agents}`],
    ['同时行动',`${ops}/${intelligenceCapacity()}`],
    ['反间能力',`${state.intelligence.counter}%`],
    ['重点嫌疑',`${exposed} 人`]
  ].map(x=>`<div class="intelStat"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('');
}
function renderIntelSelectors(){
  const ms=$('#intelMinisterTarget'),cs=$('#intelCountryTarget');if(!ms||!cs)return;
  ms.innerHTML=state.ministers.map(m=>`<option value="${m.name}" ${m.name===selectedIntelMinister?'selected':''}>${m.name} · ${ministerFactionDefs[m.faction||detectMinisterFaction(m)]?.name||'朝臣'}</option>`).join('');
  cs.innerHTML=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id)).map(c=>`<option value="${c.id}" ${c.id===selectedIntelCountry?'selected':''}>${c.name}</option>`).join('');
  ms.onchange=()=>{selectedIntelMinister=ms.value};cs.onchange=()=>{selectedIntelCountry=cs.value};
}
function renderIntelOperations(){
  const box=$('#intelOperations');if(!box)return;
  box.innerHTML=state.intelligence.operations.length?state.intelligence.operations.map(op=>{
    const done=Math.max(0,op.total-op.months),pct=clamp(Math.round(done/op.total*100));
    return `<div class="intelOp"><b>${intelOperationTitle(op)}</b><small>还需约 ${Math.max(1,op.months)} 个月 · 玄镜司 ${state.intelligence.level} 级</small><div class="intelProgress"><i style="width:${pct}%"></i></div></div>`;
  }).join(''):'<div class="intelOp"><b>暂无行动</b><small>选择调查目标后，秘密行动会在月度推进中完成。</small></div>';
}
function renderIntelReports(){
  const box=$('#intelReports');if(!box)return;
  if(!state.intelligence.reports.length){box.innerHTML='<div class="intelReport"><b>密档为空</b><small>完成调查后，报告会归档在这里。</small></div>';return}
  box.innerHTML=state.intelligence.reports.slice(0,12).map(r=>{
    if(r.type==='minister'){
      const s=ministerSecret(r.target),m=state.ministers.find(x=>x.name===r.target);
      const level=s.evidence>=75?'高度危险':s.evidence>=45?'重点关注':'线索不足';
      const cls=s.evidence>=75?'threatHigh':s.evidence>=45?'threatMid':'threatLow';
      return `<div class="intelReport"><b>${r.title}</b><small>${r.text}</small><div class="intelBadges"><span>置信 ${r.confidence}%</span><span>证据 ${s.evidence}%</span><span class="${cls}">${level}</span></div>${m?`<div class="intelReportActions"><button data-intel-discipline="monitor" data-intel-name="${r.target}">继续监视</button><button data-intel-discipline="warn" data-intel-name="${r.target}">秘密敲打</button><button class="danger" data-intel-discipline="dismiss" data-intel-name="${r.target}">罢黜查办</button></div>`:''}</div>`;
    }
    const c=nationById(r.target);return `<div class="intelReport"><b>${r.title}</b><small>${r.text}</small><div class="intelBadges"><span>置信 ${r.confidence}%</span><span>${c?.size||'列国'}</span></div></div>`;
  }).join('');
  document.querySelectorAll('[data-intel-discipline]').forEach(b=>b.addEventListener('click',()=>disciplineMinister(b.dataset.intelName,b.dataset.intelDiscipline)));
}
function renderIntelligencePage(){ensureShadowSystems();renderIntelStats();renderIntelSelectors();renderIntelOperations();renderIntelReports()}
function startMinisterIntel(mode){
  if(!selectedIntelMinister){addLog('请先选择朝臣调查目标。');return}
  const cfg={assets:[150,1],letters:[190,2],faction:[210,2]}[mode];
  startIntelOperation('minister',selectedIntelMinister,mode,cfg[0],Math.max(1,cfg[1]-(state.intelligence.level>=4?1:0)));
}
function startCountryIntel(mode){
  if(!selectedIntelCountry){addLog('请先选择列国目标。');return}
  const cfg={army:[210,2],court:[280,3],disrupt:[330,2]}[mode];
  startIntelOperation('country',selectedIntelCountry,mode,cfg[0],Math.max(1,cfg[1]-(state.intelligence.level>=4?1:0)));
}
function foreignIntelLabel(id,realPower){
  ensureShadowSystems();
  const f=state.foreignIntel[id];if(!f||f.level===0)return '情报不足';
  if(f.level===1)return `${Math.round((f.estimate||realPower)/500)*500} 左右`;
  if(f.level===2)return `约 ${(f.estimate||realPower).toLocaleString()}`;
  return realPower.toLocaleString();
}
const __baseWorldDetailShadow=renderWorldCountryDetail;
renderWorldCountryDetail=function(){
  __baseWorldDetailShadow();
  ensureShadowSystems();
  const c=worldCountryState(selectedWorldCountry);if(!c||c.id==='dasheng'||c.conquered)return;
  const cells=document.querySelectorAll('#worldCountryFacts > div');
  if(cells[1]){const b=cells[1].querySelector('b');if(b)b.textContent=foreignIntelLabel(c.id,c.power)}
};
function buildSecretCourtEvent(){
  ensureShadowSystems();
  const active=state.ministers.map(m=>({m,s:ministerSecret(m.name),score:hiddenThreatScore(m)})).sort((a,b)=>b.score-a.score);
  const x=active[0];if(!x)return null;
  const coup=coupRiskData();
  if(x.s.treachery>=78 && x.score>=72 && coup.risk>=55){
    const known=x.s.evidence>=45||x.s.monitored||state.intelligence.counter>=55;
    return {
      title:known?`玄镜司急报 · ${x.m.name}疑有异志`:`禁军夜报 · 朝中有人调动私兵`,
      text:known
        ?`玄镜司将数条线索并案后认为，【${x.m.name}】存在严重越权与试探军权的迹象。现有证据 ${x.s.evidence}%，本局暗线风险很高，但最终处置仍由陛下决定。`
        :`京师夜间出现不明兵马调动，部分禁军口令疑似泄露。你此前没有掌握充分情报，因此暂时无法确定幕后主使。`,
      image:eventImages['刺客夜袭']||eventArt.assassin,
      priority:x.score>=86,
      choices:[
        {label:'命玄镜司先发制人',run:()=>{
          const chance=clamp(45+state.intelligence.level*8+state.intelligence.counter*.25+x.s.evidence*.3-x.s.treachery*.18,20,95);
          if(Math.random()*100<chance){x.s.evidence=clamp(x.s.evidence+30);x.s.treachery=clamp(x.s.treachery-30);x.s.monitored=true;state.prestige=clamp(state.prestige+3);addLog(`玄镜司及时控制【${x.m.name}】的关键党羽，谋变暂时瓦解。`)}
          else {state.army=clamp(state.army-5);state.prestige=clamp(state.prestige-3);x.s.treachery=clamp(x.s.treachery+5);addLog('先发制人失败，部分涉案人员逃脱，朝局更加紧张。')}
        }},
        {label:'召麒麟阁密议',run:()=>{
          const members=state.qilin.members.map(n=>state.ministers.find(m=>m.name===n)).filter(Boolean);
          const power=members.reduce((s,m)=>s+advisorAttrs(m).strategy+advisorAttrs(m).loyalty,0)/Math.max(1,members.length);
          if(power>=155){x.s.evidence=clamp(x.s.evidence+18);x.s.treachery=clamp(x.s.treachery-12);state.prestige=clamp(state.prestige+2);addLog('麒麟阁制定了分权、换防与监控方案，局势被稳住。')}
          else {state.treasury=Math.max(0,state.treasury-120);addLog('麒麟阁意见分裂，只能暂时加强宫禁。')}
        }},
        {label:'调忠军镇压',run:()=>{
          const success=state.army+state.prestige+rnd(-15,15)>100;
          if(success){state.ministers=state.ministers.filter(m=>m.name!==x.m.name);x.s.inactive=true;state.army=clamp(state.army-3);state.prestige=clamp(state.prestige+4);addLog(`禁军控制局势，【${x.m.name}】被拿下。`)}
          else {state.army=clamp(state.army-9);state.people=clamp(state.people-5);state.prestige=clamp(state.prestige-7);addLog('京师发生激烈冲突，虽然皇权仍在，但朝局元气大伤。')}
        }}
      ]
    };
  }
  if(x.s.corruption>=78 && x.score>=55 && Math.random()<.45){
    return {title:'暗账浮现 · 疑有重臣侵吞',text:`玄镜司与户部账目出现矛盾，一名朝中重臣可能长期利用门生故吏截留税银。若没有进一步调查，暂时无法确认全部事实。`,image:eventImages['御史弹劾']||eventArt.exam,priority:false,choices:[
      {label:'命玄镜司深挖',run:()=>{x.s.evidence=clamp(x.s.evidence+18);x.s.monitored=true;addLog(`你命玄镜司继续盯住【${x.m.name}】。`)}},
      {label:'令御史公开查账',run:()=>{state.prestige=clamp(state.prestige+1);x.s.evidence=clamp(x.s.evidence+10);if(x.s.corruption>75)state.treasury+=120}},
      {label:'暂压案卷',run:()=>{x.s.corruption=clamp(x.s.corruption+3)}}
    ]};
  }
  return null;
}
const __baseAdvancedEventShadow=chooseAdvancedMonthlyEvent;
chooseAdvancedMonthlyEvent=function(){
  ensureShadowSystems();
  const secret=buildSecretCourtEvent();
  if(secret?.priority)return secret;
  const base=__baseAdvancedEventShadow();
  if(secret&&Math.random()<.42)return secret;
  return base;
};
function renderShadowAdvisorBadges(){
  ensureShadowSystems();
  document.querySelectorAll('#ministerAdvisorGrid .advisorCard').forEach(card=>{
    const title=card.querySelector('.advisorTop b')?.textContent||'';
    const m=state.ministers.find(x=>title.startsWith(x.name));if(!m)return;
    const s=ministerSecret(m.name);
    if(s.evidence<20)return;
    if(card.querySelector('.shadowBadge'))return;
    const el=document.createElement('div');el.className='personaTiny shadowBadge';
    const label=s.evidence>=75?'玄镜司：高度风险':s.evidence>=45?'玄镜司：重点关注':'玄镜司：存在零散线索';
    el.innerHTML=`<span>${label}</span><span>证据 ${s.evidence}%</span>${s.monitored?'<span>秘密监视中</span>':''}`;
    card.insertBefore(el,card.querySelector('.attrGrid'));
  });
}
function renderShadowSystems(){renderQilinPage();renderIntelligencePage();renderShadowAdvisorBadges()}
if($('#holdQilinCouncil'))$('#holdQilinCouncil').addEventListener('click',holdQilinCouncil);
document.querySelectorAll('[data-intel-minister]').forEach(b=>b.addEventListener('click',()=>startMinisterIntel(b.dataset.intelMinister)));
document.querySelectorAll('[data-intel-country]').forEach(b=>b.addEventListener('click',()=>startCountryIntel(b.dataset.intelCountry)));
if($('#counterIntelBtn'))$('#counterIntelBtn').addEventListener('click',counterIntel);
if($('#upgradeIntelBtn'))$('#upgradeIntelBtn').addEventListener('click',upgradeIntel);
if($('#auditCourtBtn'))$('#auditCourtBtn').addEventListener('click',auditCourt);
const __baseUpdateShadow=update;
update=function(){
  ensureShadowSystems();
  processIntelOperationsMonthly();
  __baseUpdateShadow();
  renderShadowSystems();
};
/* ===== Connected power network: court, army, provinces, foreign influence ===== */
function ensurePowerNetwork(){
  ensureShadowSystems();
  if(!state.provinces)state.provinces={};
  if(!state.powerFlags)state.powerFlags={};
  if(!state.foreignInfluence)state.foreignInfluence={};
  worldCountries.forEach(c=>{
    if(c.id==='dasheng')return;
    if(nationControlled(c.id)&&!state.provinces[c.id])state.provinces[c.id]={governor:null,stability:58,autonomy:22,unrest:12,monthsHeld:0,lastGovernorChange:null};
    if(!state.foreignInfluence[c.id])state.foreignInfluence[c.id]={counterIntel:clamp(Math.round(c.power/150+rnd(8,24)),15,88),deception:clamp(rnd(5,28)+(c.size==='大国'?18:0)),agentPressure:clamp(rnd(6,25)),lastAction:null};
  });
  war.legions?.forEach(l=>{
    if(l.armyLoyalty==null)l.armyLoyalty=rnd(38,58);
    if(l.commanderPrestige==null)l.commanderPrestige=0;
    if(l.commanderTenure==null)l.commanderTenure=0;
    if(l.lastCommander===undefined)l.lastCommander=l.commanderName||null;
  });
}
function officeRoles(name){
  const roles=[];
  Object.entries(state.officials||{}).forEach(([k,v])=>{if(v===name)roles.push(({chancellor:'丞相',marshal:'太尉',censor:'御史大夫'})[k]||k)});
  if(state.qilin?.members?.includes(name))roles.push('麒麟阁');
  war.legions?.forEach(l=>{if(l.commanderName===name)roles.push(`${l.name}主将`)});
  Object.entries(state.provinces||{}).forEach(([id,p])=>{if(p.governor===name)roles.push(`${nationById(id)?.name||id}总督`)});
  return roles;
}
function publicPowerScore(m){
  ensurePowerNetwork();
  const roles=officeRoles(m.name);let score=(m.factionSupport||50)*.42;
  roles.forEach(r=>{if(r==='丞相'||r==='太尉')score+=20;else if(r==='御史大夫')score+=14;else if(r==='麒麟阁')score+=9;else if(/主将/.test(r))score+=18;else if(/总督/.test(r))score+=15});
  war.legions?.filter(l=>l.commanderName===m.name).forEach(l=>score+=(l.commanderPrestige||0)*.22+(l.armyLoyalty||0)*.12);
  return clamp(Math.round(score));
}
function visiblePowerRisk(m){
  const a=advisorAttrs(m),power=publicPowerScore(m),roles=officeRoles(m.name);
  let risk=power*.52+Math.max(0,76-a.loyalty)*.72+(roles.filter(r=>/主将|总督|丞相|太尉/.test(r)).length>=2?12:0);
  return clamp(Math.round(risk));
}
function governorEffect(id){
  const p=state.provinces[id],m=p?.governor?state.ministers.find(x=>x.name===p.governor):null;
  if(!m)return {admin:0,loyal:55,corruption:0};
  const a=advisorAttrs(m),s=ministerSecret(m.name);
  return {admin:a.admin,loyal:a.loyalty,corruption:s?.corruption||0};
}
function imperialAuthority(){
  const coup=coupRiskData().risk;
  const overmighty=state.ministers.reduce((mx,m)=>Math.max(mx,visiblePowerRisk(m)),0);
  const unrest=Object.values(state.provinces||{}).reduce((s,p)=>s+(p.unrest||0),0)/Math.max(1,Object.keys(state.provinces||{}).length);
  return clamp(Math.round(state.prestige*.5+state.people*.25+state.intelligence.counter*.15+10-coup*.22-overmighty*.08-unrest*.08));
}
function maxMilitaryRisk(){
  let best=0;war.legions?.forEach(l=>{const m=commanderForLegion(l);if(!m)return;const a=advisorAttrs(m);const risk=(l.armyLoyalty||0)*.42+(l.commanderPrestige||0)*.36+Math.max(0,72-a.loyalty)*.7;best=Math.max(best,risk)});return clamp(Math.round(best));
}
function provinceRisk(){const arr=Object.values(state.provinces||{});return arr.length?Math.round(arr.reduce((s,p)=>s+(p.unrest||0),0)/arr.length):0}
function foreignPenetrationRisk(){
  const suspects=state.ministers.map(m=>ministerSecret(m.name)).filter(Boolean);if(!suspects.length)return 0;
  return clamp(Math.round(suspects.reduce((s,x)=>s+(x.foreignTies||0),0)/suspects.length-state.intelligence.counter*.15));
}
function renderPowerSummary(){
  const box=$('#powerSummary');if(!box)return;ensurePowerNetwork();
  const maxP=state.ministers.length?Math.max(...state.ministers.map(publicPowerScore)):0;
  const cells=[['皇权掌控',`${imperialAuthority()}%`,'综合威望/民心/反间'],['最高臣权',`${maxP}%`,'权力高≠谋逆'],['军阀风险',`${maxMilitaryRisk()}%`,'主将私人威望'],['地方不稳',`${provinceRisk()}%`,'新附行省平均'],['外国渗透',`${foreignPenetrationRisk()}%`,'玄镜司估算']];
  box.innerHTML=cells.map(x=>`<div class="powerSummaryCell"><small>${x[0]}</small><b>${x[1]}</b><em>${x[2]}</em></div>`).join('');
}
function renderPowerMinisters(){
  const box=$('#powerMinisterList');if(!box)return;
  const list=[...state.ministers].sort((a,b)=>publicPowerScore(b)-publicPowerScore(a)).slice(0,12);
  box.innerHTML=list.map(m=>{const power=publicPowerScore(m),risk=visiblePowerRisk(m),a=advisorAttrs(m),roles=officeRoles(m.name),s=ministerSecret(m.name);const cls=risk>=70?'powerRiskHigh':risk>=45?'powerRiskMid':'powerRiskLow';const known=s.evidence>=25?`玄镜司证据 ${s.evidence}%`:'暂无公开证据';return `<div class="powerPerson"><div class="powerPersonHead"><div><b>${m.name}</b><small>${ministerFactionDefs[m.faction||detectMinisterFaction(m)]?.name||'朝臣'} · 忠诚 ${a.loyalty}</small></div><span class="${cls}">权势 ${power} / 风险 ${risk}</span></div><div class="powerRoleTags">${roles.length?roles.map(r=>`<span>${r}</span>`).join(''):'<span>暂无核心职权</span>'}</div><div class="powerBar"><i style="width:${power}%"></i></div><div class="intelWarning">${known}。权力风险只说明“有能力形成独立势力”，并不等于此人有罪。</div></div>`}).join('')||'<div class="powerPerson">暂无朝臣。</div>';
}
function renderMilitaryLoyalty(){
  const box=$('#militaryLoyaltyList');if(!box)return;
  box.innerHTML=(war.legions||[]).map(l=>{const m=commanderForLegion(l),loy=l.armyLoyalty||0,prest=l.commanderPrestige||0;let risk=0;if(m){risk=clamp(Math.round(loy*.42+prest*.36+Math.max(0,72-advisorAttrs(m).loyalty)*.7))}const cls=risk>=70?'powerRiskHigh':risk>=45?'powerRiskMid':'powerRiskLow';return `<div class="militaryPowerCard"><div class="militaryPowerHead"><div><b>${l.name}</b><small>驻地：${nationById(l.loc)?.name||l.loc} · 主将：${m?.name||'空缺'}</small></div><span class="${cls}">拥兵风险 ${risk}%</span></div><div class="provinceStatGrid"><div><small>军团认同</small><b>${loy}</b></div><div><small>主将威望</small><b>${prest}</b></div><div><small>任期</small><b>${l.commanderTenure||0} 月</b></div></div><div class="intelWarning">长期由同一主将统领、连续获胜会提升军中对主将个人的认同。轮换主将可降低私人军权，但会短期影响军团默契。</div></div>`}).join('')||'<div class="militaryPowerCard">尚无军团。</div>';
}
function assignGovernor(id,name){
  ensurePowerNetwork();const p=state.provinces[id];if(!p)return;
  p.governor=name||null;p.lastGovernorChange=`${state.year}-${state.month}`;p.unrest=clamp(p.unrest+3);p.stability=clamp(p.stability-2);
  addLog(name?`你任命【${name}】为【${nationById(id)?.name||id}】总督。`:`你暂时撤去【${nationById(id)?.name||id}】总督，由中央直辖。`);update();
}
function pacifyProvince(id){
  const p=state.provinces[id];if(!p)return;if(!spendAction(140))return;
  p.unrest=clamp(p.unrest-14);p.stability=clamp(p.stability+9);p.autonomy=clamp(p.autonomy-2);state.people=clamp(state.people+1);addLog(`你拨款安抚【${nationById(id)?.name||id}】，地方局势趋稳。`);update();
}
function renderProvinces(){
  const box=$('#provinceList');if(!box)return;ensurePowerNetwork();
  const ids=Object.keys(state.provinces).filter(id=>nationControlled(id));
  box.innerHTML=ids.map(id=>{const p=state.provinces[id],n=nationById(id),g=governorEffect(id);const opts=['<option value="">中央直辖</option>'].concat(state.ministers.map(m=>`<option value="${m.name}" ${p.governor===m.name?'selected':''}>${m.name} · 政务 ${advisorAttrs(m).admin}</option>`)).join('');return `<div class="provinceCard"><div class="provinceHead"><div><b>${n?.name||id}行省</b><small>总督：${p.governor||'中央直辖'} · 统治 ${p.monthsHeld||0} 月</small></div><span class="${p.unrest>=65?'powerRiskHigh':p.unrest>=35?'powerRiskMid':'powerRiskLow'}">不稳 ${p.unrest}%</span></div><div class="provinceStatGrid"><div><small>稳定</small><b>${p.stability}</b></div><div><small>自治</small><b>${p.autonomy}</b></div><div><small>总督政务</small><b>${g.admin||'—'}</b></div></div><div class="provinceControls"><select data-governor-select="${id}">${opts}</select><button data-pacify-province="${id}">安抚</button></div></div>`}).join('')||'<div class="provinceCard"><b>尚无新附行省</b><small>攻下世界地图上的其他国家后，可设置总督管理。</small></div>';
  document.querySelectorAll('[data-governor-select]').forEach(s=>s.addEventListener('change',()=>assignGovernor(s.dataset.governorSelect,s.value)));
  document.querySelectorAll('[data-pacify-province]').forEach(b=>b.addEventListener('click',()=>pacifyProvince(b.dataset.pacifyProvince)));
}
function renderBalanceAdvice(){
  const box=$('#balanceAdvice');if(!box)return;
  const advice=[];const emperor=imperialAuthority();
  const dangerous=[...state.ministers].sort((a,b)=>visiblePowerRisk(b)-visiblePowerRisk(a))[0];
  if(dangerous&&visiblePowerRisk(dangerous)>=55)advice.push(`<strong>分权：</strong>【${dangerous.name}】公开权势较高。即使此人忠诚，也不宜长期同时掌握军权、地方和中枢职位。`);
  if(maxMilitaryRisk()>=50)advice.push('<strong>轮将：</strong>部分军团对主将个人的认同正在上升。长期胜将是利器，也可能形成独立军心。');
  if(provinceRisk()>=35)advice.push('<strong>治地方：</strong>新附行省需要合适总督与安抚投入。高自治能暂时降冲突，但长期会削弱中央控制。');
  if(foreignPenetrationRisk()>=30)advice.push('<strong>防渗透：</strong>外邦正在尝试通过商旅、使臣和朝臣网络影响大晟。玄镜司应优先查往来书信。');
  if(emperor<45)advice.push('<strong>固皇权：</strong>当前皇权掌控偏弱。提高威望、民心、反间能力，并避免权力过度集中。');
  if(!advice.length)advice.push('<strong>当前平稳：</strong>朝廷、军团与地方尚未出现明显结构性失衡，可以继续扩张，但仍要定期轮换权力。');
  box.innerHTML=advice.map(x=>`<div class="balanceCard">${x}</div>`).join('');
}
function renderPowerPage(){ensurePowerNetwork();renderPowerSummary();renderPowerMinisters();renderMilitaryLoyalty();renderProvinces();renderBalanceAdvice()}
function recordLegionVictory(legion,countryId){
  if(!legion)return;ensurePowerNetwork();legion.armyLoyalty=clamp((legion.armyLoyalty||45)+rnd(4,9));legion.commanderPrestige=clamp((legion.commanderPrestige||0)+rnd(6,12));legion.commanderTenure=(legion.commanderTenure||0)+1;
  const m=commanderForLegion(legion);if(m){m.factionSupport=clamp((m.factionSupport||50)+3);const s=ministerSecret(m.name);if(s)s.ambition=clamp(s.ambition+rnd(0,3));}
}
function resetCommanderBondIfChanged(legion){
  if(legion.lastCommander!==legion.commanderName){legion.armyLoyalty=clamp((legion.armyLoyalty||45)-12,10,100);legion.commanderPrestige=Math.max(0,Math.round((legion.commanderPrestige||0)*.45));legion.commanderTenure=0;legion.lastCommander=legion.commanderName||null;}
}
const __baseAssignCommanderPower=assignCommanderToLegion;
assignCommanderToLegion=function(legionId,name){__baseAssignCommanderPower(legionId,name);const l=legionById(legionId);if(l){resetCommanderBondIfChanged(l);update()}};
function processPowerMonthly(){
  ensurePowerNetwork();const key=`${state.year}-${state.month}`;
  if(!state.monthMarkers.powerInit){state.monthMarkers.powerInit=true;state.monthMarkers.powerLast=key;return}
  if(state.monthMarkers.powerLast===key)return;state.monthMarkers.powerLast=key;
  war.legions?.forEach(l=>{resetCommanderBondIfChanged(l);if(l.commanderName){l.commanderTenure=(l.commanderTenure||0)+1;l.armyLoyalty=clamp((l.armyLoyalty||45)+((l.commanderTenure||0)>=8?2:1));const m=commanderForLegion(l);if(m&&(l.commanderTenure||0)>=10)m.factionSupport=clamp((m.factionSupport||50)+1)}});
  Object.entries(state.provinces||{}).forEach(([id,p])=>{
    if(!nationControlled(id))return;p.monthsHeld=(p.monthsHeld||0)+1;const g=governorEffect(id);
    if(p.governor){p.stability=clamp(p.stability+Math.round((g.admin-65)/18)-Math.round(g.corruption/42));p.unrest=clamp(p.unrest-Math.round((g.admin-55)/25)+Math.round(g.corruption/35));const tax=Math.max(0,Math.round((nationById(id)?.income||120)*(.08+(p.stability-50)/500)*(1-p.autonomy/140)));if(tax>0)state.treasury+=tax;const gm=state.ministers.find(m=>m.name===p.governor);if(gm){gm.factionSupport=clamp((gm.factionSupport||50)+1);const s=ministerSecret(gm.name);if(s&&g.corruption>65)s.corruption=clamp(s.corruption+1)}}else{p.stability=clamp(p.stability-1);p.unrest=clamp(p.unrest+1)}
  });
  processForeignInfluence();
}
function processForeignInfluence(){
  const hostile=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id)&&(state.worldRelations?.[c.id]??c.relation)<42);
  if(!hostile.length||!state.ministers.length)return;
  hostile.forEach(c=>{const fi=state.foreignInfluence[c.id];if(Math.random()<(fi.agentPressure||10)/240){const targets=state.ministers.map(m=>({m,s:ministerSecret(m.name)})).filter(x=>x.s&&!x.s.inactive).sort((a,b)=>(b.s.ambition+b.s.treachery+b.s.foreignTies)-(a.s.ambition+a.s.treachery+a.s.foreignTies));const x=targets[0];if(!x)return;x.s.foreignTies=clamp(x.s.foreignTies+rnd(4,10));if(!x.s.foreignSponsor)x.s.foreignSponsor=c.id;if(state.intelligence.counter>=65&&Math.random()<.55){addIntelReport({type:'minister',target:x.m.name,title:`反间截获 · ${x.m.name}`,confidence:reportConfidence(),evidence:x.s.evidence,text:`玄镜司截获一条疑似来自【${c.name}】外围商人与朝臣网络的联络线索。尚不足以直接定罪。`,risk:hiddenThreatScore(x.m)});x.s.evidence=clamp(x.s.evidence+8)}else if(Math.random()<.35){x.s.treachery=clamp(x.s.treachery+2)}}});
}
function militaryMutinyEvent(){
  let best=null;war.legions?.forEach(l=>{const m=commanderForLegion(l);if(!m)return;const risk=clamp(Math.round((l.armyLoyalty||0)*.42+(l.commanderPrestige||0)*.36+Math.max(0,72-advisorAttrs(m).loyalty)*.7));if(!best||risk>best.risk)best={l,m,risk}});if(!best||best.risk<68)return null;
  const s=ministerSecret(best.m.name);return {title:`军中异动 · ${best.l.name}`,text:`【${best.m.name}】长期统领【${best.l.name}】，军中对其个人认同已经很高。最近出现士卒“只知主将、不知朝廷”的议论。此事并不能直接证明谋反，但若继续放任，军权可能越来越私人化。`,image:eventImages['边关狼烟']||eventArt.war,priority:best.risk>=86,choices:[{label:'调回京师，另换主将',run:()=>{best.l.commanderName=null;best.l.lastCommander=null;best.l.armyLoyalty=clamp(best.l.armyLoyalty-22);best.l.commanderPrestige=Math.round(best.l.commanderPrestige*.35);changeNpcRelation(best.m.name,-8);state.prestige=clamp(state.prestige+2);addLog(`你将【${best.m.name}】调离军团，军权重新收归中央。`)}},{label:'加封安抚',run:()=>{best.l.armyLoyalty=clamp(best.l.armyLoyalty+4);best.l.commanderPrestige=clamp(best.l.commanderPrestige+8);changeNpcRelation(best.m.name,5);if(s)s.ambition=clamp(s.ambition+7);addLog(`你选择加封【${best.m.name}】，短期军心稳定，但其个人威望进一步上升。`)}},{label:'玄镜司秘密监军',run:()=>{if(s){s.monitored=true;s.evidence=clamp(s.evidence+5)}state.intelligence.counter=clamp(state.intelligence.counter+3);addLog('玄镜司派出监军暗线，军中异动被纳入长期监控。')}}]};
}
function provinceRebellionEvent(){
  const arr=Object.entries(state.provinces||{}).filter(([id,p])=>nationControlled(id)&&p.unrest>=62).sort((a,b)=>b[1].unrest-a[1].unrest);if(!arr.length)return null;const [id,p]=arr[0],n=nationById(id),g=p.governor?state.ministers.find(m=>m.name===p.governor):null;return {title:`地方告急 · ${n?.name||id}不稳`,text:`新附【${n?.name||id}】的地方不满已经升高到 ${p.unrest}%。${g?`现任总督【${g.name}】正在请求中央增援。`:'当地目前由中央直辖，行政力量不足。'} 豪强、旧贵族和失地势力开始串联。`,image:eventImages['地方民变']||eventArt.flood,priority:p.unrest>=82,choices:[{label:'拨款赈抚（-260金）',run:()=>{if(state.treasury>=260){state.treasury-=260;p.unrest=clamp(p.unrest-24);p.stability=clamp(p.stability+12);state.people=clamp(state.people+2)}else addLog('国库不足，安抚力度有限。')}},{label:'调军镇压',run:()=>{const success=state.army+rnd(-15,15)>55;if(success){p.unrest=clamp(p.unrest-28);p.stability=clamp(p.stability+5);state.prestige=clamp(state.prestige+2);state.people=clamp(state.people-2)}else{p.unrest=clamp(p.unrest+10);state.army=clamp(state.army-5);state.people=clamp(state.people-4)}}},{label:'扩大自治',run:()=>{p.autonomy=clamp(p.autonomy+18);p.unrest=clamp(p.unrest-18);p.stability=clamp(p.stability+8);addLog(`你允许【${n?.name||id}】保留更多地方自治，短期冲突下降，但中央税收与控制力会变弱。`)}}]};
}
const __baseChooseAdvancedPower=chooseAdvancedMonthlyEvent;
chooseAdvancedMonthlyEvent=function(){ensurePowerNetwork();const military=militaryMutinyEvent(),province=provinceRebellionEvent();if(military?.priority)return military;if(province?.priority)return province;const base=__baseChooseAdvancedPower();const extras=[military,province].filter(Boolean);if(extras.length&&Math.random()<.48)return extras[rnd(0,extras.length-1)];return base};
const __baseCompleteForeignIntelPower=completeForeignIntel;
completeForeignIntel=function(op){
  __baseCompleteForeignIntelPower(op);ensurePowerNetwork();if(op.mode!=='army')return;const c=nationById(op.target),f=state.foreignIntel[op.target],enemy=state.foreignInfluence[op.target];if(!c||!f||!enemy)return;
  const defense=(enemy.counterIntel||0)+(enemy.deception||0)*.55;const our=intelDetection()+state.intelligence.level*4;const fooled=defense>our&&Math.random()<clamp((defense-our+25)/100,.08,.55);
  if(fooled){const dir=Math.random()<.5?-1:1;const skew=rnd(18,34)/100;f.estimate=Math.max(500,Math.round(c.power*(1+dir*skew)));f.deceived=true;f.confidence=clamp(Math.max(f.confidence||0,rnd(72,91)));const r=state.intelligence.reports.find(x=>x.type==='country'&&x.target===c.id);if(r){r.text=`玄镜司估算【${c.name}】守备约 ${f.estimate.toLocaleString()}。该报告来自多条互相印证的线索，当前置信度较高。`;r.confidence=f.confidence}}
  else if(f.deceived&&state.intelligence.level>=3){f.deceived=false;f.estimate=c.power;f.confidence=clamp(rnd(88,98));addIntelReport({type:'country',target:c.id,title:`反间识破 · ${c.name}`,confidence:f.confidence,text:`复核旧线索后，玄镜司发现此前部分军报曾被对方有意误导。现已重新校准守备估算。`,risk:Math.round(c.power/100)})}
};
const __baseRenderIntelReportsPower=renderIntelReports;
renderIntelReports=function(){
  __baseRenderIntelReportsPower();const box=$('#intelReports');if(!box)return;const reports=state.intelligence.reports.slice(0,12);Array.from(box.children).forEach((card,i)=>{const r=reports[i];if(!r||card.querySelector('[data-send-qilin]'))return;let actions=card.querySelector('.intelReportActions');if(!actions){actions=document.createElement('div');actions.className='intelReportActions';card.appendChild(actions)}const b=document.createElement('button');b.dataset.sendQilin=String(r.id);b.textContent='送麒麟阁会审';b.addEventListener('click',()=>sendIntelReportToQilin(r.id));actions.appendChild(b)})
};
function sendIntelReportToQilin(id){
  const r=state.intelligence.reports.find(x=>String(x.id)===String(id));if(!r)return;const nav=document.querySelector('[data-page="qilin"]');if(nav)nav.click();setTimeout(()=>{const q=$('#qilinQuestion');if(q)q.value=`玄镜司送来密报《${r.title}》：${r.text}。请诸位结合当前国势判断：此报可信度如何，应当如何处置？`;},120);addLog(`你将玄镜司密报《${r.title}》送交麒麟阁会审。`);
}
const __baseAutonomousMinisterPower=autonomousMinisterReply;
autonomousMinisterReply=function(m,msg){
  ensurePowerNetwork();const s=ministerSecret(m.name);const q=String(msg||'');
  if(s&&s.treachery>=72&&s.evidence<40&&/奸臣|谁最需要防备|调查谁|反叛|谋反|玄镜司/.test(q)){
    const rivals=state.ministers.filter(x=>x.name!==m.name&&(x.faction||detectMinisterFaction(x))!==(m.faction||detectMinisterFaction(m))).sort((a,b)=>publicPowerScore(b)-publicPowerScore(a));const rival=rivals[0];if(rival&&Math.random()<.7){rememberNpc(m.name,msg,'intrigue');changeNpcRelation(m.name,1);return styleNpcSentence(npcProfile(m.name,'minister',m),`臣以为，与其把目光放在臣身上，不如多留意【${rival.name}】。此人如今权势不小，又与臣政见不同。臣不是说他一定有异心，只是皇权最忌一家独大。`,'minister')}
  }
  return __baseAutonomousMinisterPower(m,msg);
};
const __baseResolveBattlePower=resolveBattle;
// Victory recording is injected into the original resolver via a lightweight state watcher below.
function detectNewConquests(){
  ensurePowerNetwork();if(!state.powerFlags.ownedSnapshot)state.powerFlags.ownedSnapshot={};
  war.cities.forEach(c=>{const was=!!state.powerFlags.ownedSnapshot[c.id],now=c.owner==='us';if(now&&!was){const l=war.legions?.find(x=>x.loc===c.id&&x.commanderName);if(l)recordLegionVictory(l,c.id);const n=nationById(c.id);if(n&&!state.provinces[c.id])state.provinces[c.id]={governor:null,stability:54,autonomy:28,unrest:18,monthsHeld:0,lastGovernorChange:null}}state.powerFlags.ownedSnapshot[c.id]=now});
}
const __baseUpdatePower=update;
update=function(){ensurePowerNetwork();processPowerMonthly();detectNewConquests();__baseUpdatePower();renderPowerPage()};
/* ===== Imperial command-center UI controller ===== */
const uiPageMeta={
  main:{icon:'👑',eyebrow:'IMPERIAL OVERVIEW',title:'皇帝总览',sub:'统筹今日要务、王朝资源、人才与剧情进展。'},
  war:{icon:'⚔️',eyebrow:'MINISTRY OF WAR',title:'战争与军队',sub:'训练兵种、整备军械、统率军团与发动征战。'},
  city:{icon:'🏯',eyebrow:'IMPERIAL CAPITAL',title:'城镇发展',sub:'经营人口、粮食、繁荣与城市基础设施。'},
  tech:{icon:'✦',eyebrow:'ROYAL ACADEMY',title:'科技树',sub:'研究国家制度、军事与经济技术，塑造长期国力。'},
  court:{icon:'📜',eyebrow:'GRAND COURT',title:'朝堂官职',sub:'举行朝会、听取奏报、任命百官并安排政务。'},
  harem:{icon:'🌸',eyebrow:'INNER PALACE',title:'后宫宗室',sub:'经营后宫关系、皇嗣成长与宫闱风向。'},
  quests:{icon:'◆',eyebrow:'IMPERIAL AGENDA',title:'任务',sub:'追踪主线成长与当月目标，领取阶段奖励。'},
  modifier:{icon:'⚙️',eyebrow:'ASSIST MODE',title:'辅助模式',sub:'用于测试与轻松游玩的单机数值调整功能。'},
  advisors:{icon:'🪶',eyebrow:'ROYAL ADVISORS',title:'大臣问策',sub:'根据人物性格、能力、派系与记忆向不同大臣问策。'},
  qilin:{icon:'麒',eyebrow:'QILIN PAVILION',title:'麒麟阁',sub:'召集核心阁臣御前密议，让不同立场真正碰撞。'},
  intelligence:{icon:'◈',eyebrow:'SECRET SERVICE',title:'玄镜司',sub:'调查朝臣、渗透列国、反间肃谍并积累证据。'},
  power:{icon:'♜',eyebrow:'POWER NETWORK',title:'权力网络',sub:'观察军权、臣权、地方与外邦势力如何牵动皇权。'},
  inbox:{icon:'✉️',eyebrow:'PRIVATE AUDIENCES',title:'人物来信',sub:'查看大臣与妃子的主动来信、情绪与长期记忆。'},
  world:{icon:'🗺️',eyebrow:'WORLD MAP',title:'天下地图',sub:'经营列国关系、调动军团、建立盟约并开疆拓土。'},
  incognito:{icon:'🏯',eyebrow:'IMPERIAL CAPITAL MAP',title:'皇城地图 · 市井探索',sub:'点击皇城舆图进入不同城区：茶楼、书院、官署、东市西市、码头、驿馆与夜市都能触发独立事件。'},
  guide:{icon:'?',eyebrow:'IMPERIAL ARCHIVES',title:'玩法说明',sub:'查阅王朝系统、资源、战争与人物玩法说明。'}
};
function currentUiPage(){return document.querySelector('.navTabs button.active')?.dataset.page || document.querySelector('.gamePage.active')?.id?.replace('page-','') || 'main'}
function navigateUi(page){document.querySelector(`.navTabs [data-page="${page}"]`)?.click()}
function renderPageMasthead(){
  const page=currentUiPage(),m=uiPageMeta[page]||uiPageMeta.main;
  const icon=$('#pageMastheadIcon'),ey=$('#pageEyebrow'),title=$('#pageMastheadTitle'),sub=$('#pageMastheadSub'),right=$('#pageMastheadRight');
  if(icon)icon.textContent=m.icon;if(ey)ey.textContent=m.eyebrow;if(title)title.textContent=m.title;if(sub)sub.textContent=m.sub;
  if(!right)return;
  decorateOffice(page);
  const rem=Math.max(0,state.maxActions-state.actions);
  const msgs=state.npcInbox?.filter(x=>!x.read).length||0;
  right.innerHTML=`<span class="pageStatusPill ${rem<=1?'warn':'good'}">行动 ${rem}/${state.maxActions}</span><span class="pageStatusPill">${months[state.month-1]} · 景元${state.year===1?'元':state.year}年</span>${msgs?`<span class="pageStatusPill warn">未读 ${msgs}</span>`:''}`;
}
function commandAgendaItems(){
  try{
    const plans=(typeof strategicAgenda==='function'?strategicAgenda():state.courtPlans)||[];
    if(plans.length)return plans.slice(0,2).map((p,i)=>({icon:i===0?'壹':'贰',title:p.title||p.pri||'今日要务',text:p.reason||p.text||''}));
  }catch(e){}
  const arr=[];
  if(state.treasury<1800)arr.push({icon:'财',title:'先稳国库',text:'当前财政偏紧，优先减少高消耗行动。'});
  if(state.people<58)arr.push({icon:'民',title:'安抚民心',text:'民心偏低，适合巡查、赈济或减赋。'});
  if(!arr.length)arr.push({icon:'政',title:'稳步经营',text:'国势尚稳，可按当前战略自由布局。'});
  return arr.slice(0,2)
}
function commandRisks(){
  let coup=0,succ=0;
  try{coup=typeof coupRiskData==='function'?(coupRiskData().risk||0):0}catch(e){}
  try{succ=typeof successionRiskData==='function'?(successionRiskData().risk||0):0}catch(e){}
  const intel=state.intelligence?.operations?.length||0;
  const follow=state.followupEvents?.length||state.storyQueue?.length||0;
  return [{k:'皇权风险',v:`${coup}%`,n:coup},{k:'储位风险',v:`${succ}%`,n:succ},{k:'秘密行动',v:`${intel}`,n:intel?45:0},{k:'后续事件',v:`${follow}`,n:follow?35:0}]
}
function ensureCommandDeck(){
  if($('#imperialCommandDeck'))return;
  const hud=$('#persistentHud');if(!hud)return;
  const deck=document.createElement('div');deck.id='imperialCommandDeck';deck.className='imperialCommandDeck';
  deck.innerHTML=`<div class="commandPanel"><div class="commandPanelHead"><b>今日要务</b><small>御前中枢</small></div><div id="imperialAgenda" class="imperialAgenda"></div></div><div class="commandPanel"><div class="commandPanelHead"><b>风险预警</b><small>实时</small></div><div id="imperialRiskGrid" class="riskMiniGrid"></div></div><div class="commandPanel"><div class="commandPanelHead"><b>御前捷径</b><small>快捷入口</small></div><div class="quickCommandGrid"><button class="quickCommand" data-ui-jump="court"><span>📜</span>上朝</button><button class="quickCommand" data-ui-jump="qilin"><span>麒</span>密议</button><button class="quickCommand" data-ui-jump="intelligence"><span>◈</span>情报</button><button class="quickCommand" data-ui-jump="power"><span>♜</span>权力</button><button class="quickCommand" data-ui-jump="world"><span>🗺</span>天下</button><button class="quickCommand" data-ui-jump="incognito"><span>🏯</span>皇城</button><button class="quickCommand" data-ui-jump="quests"><span>◆</span>任务</button></div></div>`;
  hud.insertAdjacentElement('afterend',deck);
  deck.querySelectorAll('[data-ui-jump]').forEach(b=>b.addEventListener('click',()=>navigateUi(b.dataset.uiJump)));
}
function renderCommandDeck(){
  ensureCommandDeck();
  const a=$('#imperialAgenda');if(a)a.innerHTML=commandAgendaItems().map(x=>`<div class="imperialAgendaItem"><i>${x.icon}</i><div><b>${x.title}</b><small>${x.text}</small></div></div>`).join('');
  const r=$('#imperialRiskGrid');if(r)r.innerHTML=commandRisks().map(x=>`<div class="riskMini ${x.n>=65?'high':x.n>=35?'mid':'low'}"><small>${x.k}</small><b>${x.v}</b></div>`).join('');
}
function polishNavLabels(){
  document.querySelectorAll('.navTabs [data-page]').forEach(b=>{b.title=(uiPageMeta[b.dataset.page]?.sub||'').replace(/。$/,'')});
}
function renderImperialUi(){renderPageMasthead();polishNavLabels()}
document.querySelectorAll('.navTabs [data-page]').forEach(b=>b.addEventListener('click',()=>setTimeout(renderImperialUi,0)));
const __uiPolishPrevUpdate=update;
update=function(){__uiPolishPrevUpdate();renderImperialUi()};
/* ===== Capital street, Bao Datting and richer travel ===== */
function ensureStreetLife(){
  if(!state.streetLife)state.streetLife={brokerTrust:28,rumors:[],journal:[],rumorSeq:1,outingKey:null,freeSteps:0,brokerUsesKey:null,brokerUses:0};
  const s=state.streetLife;
  if(!Array.isArray(s.rumors))s.rumors=[];
  if(!Array.isArray(s.journal))s.journal=[];
  if(s.brokerTrust==null)s.brokerTrust=28;
  if(s.rumorSeq==null)s.rumorSeq=1;
}
function streetMonthKey(){return `${state.year}-${state.month}`}
function streetDateText(){return `景元${state.year===1?'元':state.year}年${months[state.month-1]}`}
function streetStepAvailableText(){
  ensureStreetLife();const s=state.streetLife,key=streetMonthKey();
  if(s.outingKey!==key)return '本月首次出宫：消耗1行动';
  if(s.freeSteps>0)return `顺路漫游 ${s.freeSteps} 次`;
  return '再次远行：消耗1行动';
}
function consumeStreetStep(){
  ensureStreetLife();const s=state.streetLife,key=streetMonthKey();
  if(s.outingKey!==key){
    if(state.actions>=state.maxActions){addLog('本月行动力已耗尽，无法出宫。');return false}
    state.actions++;s.outingKey=key;s.freeSteps=2;return true;
  }
  if(s.freeSteps>0){s.freeSteps--;return true}
  if(state.actions>=state.maxActions){addLog('本月行动力已耗尽，无法继续远行。');return false}
  state.actions++;return true;
}
function addTravelJournal(place,title,text,kind='皇城'){
  ensureStreetLife();
  state.streetLife.journal.unshift({id:Date.now()+Math.random(),date:streetDateText(),place,title,text,kind});
  if(state.streetLife.journal.length>24)state.streetLife.journal.length=24;
}
const capitalStreetPlaces=[
  {id:'tea',name:'听雨茶楼',tag:'风闻 / 人脉',desc:'士子、商人、差役和闲散官吏都爱在这里说话。包打听常年占着二楼临窗的位置。',img:'名士拒仕'},
  {id:'market',name:'西市',tag:'商贸 / 异国客',desc:'珠玉、香料、绸布与粮行并列，最容易听见真实物价和外地商旅消息。',img:'丝路贡礼'},
  {id:'academy',name:'崇文书院',tag:'名士 / 科举',desc:'年轻士子争论新政，也可能遇见尚未入朝的真正人才。',img:'科举放榜'},
  {id:'temple',name:'城隍庙',tag:'诉愿 / 民心',desc:'香火之外，也是百姓递诉状、寻公道、说地方冤情的地方。',img:'江南水患'},
  {id:'courier',name:'四方驿馆',tag:'外交 / 密信',desc:'外国使节、地方驿卒和商队领队频繁出入，最容易出现外交偶遇。',img:'外邦来朝'},
  {id:'dock',name:'漕运码头',tag:'粮价 / 走私',desc:'船工、漕帮、粮商、牙人混杂，是看国计民生最直接的地方。',img:'江南丰年'},
  {id:'clinic',name:'仁济医馆',tag:'健康 / 疫情',desc:'从小病到大疫，很多朝廷看不到的变化会先出现在医馆。',img:'名医进京'},
  {id:'night',name:'永安夜市',tag:'奇遇 / 风险',desc:'灯火之后也有暗巷。你可能碰见艺人、江湖客、线人，也可能碰见盯梢的人。',img:'刺客夜袭'}
];
function capitalStreetEvent(place){
  const common={
    tea:[
      {title:'茶楼辩政',text:'几名士子正在争论朝廷近来的税赋与军费，其中一人的观点异常犀利。',img:'名士拒仕',choices:[{label:'坐下旁听',run:()=>{state.talent=clamp(state.talent+2);addLog('你在茶楼旁听士子论政，才学有所增长。')}},{label:'匿名加入争论',run:()=>{state.prestige=clamp(state.prestige+1);state.people=clamp(state.people+1)}}]},
      {title:'差役酒后失言',text:'邻桌差役喝多后抱怨某衙门最近夜夜搬运封箱文书，似乎有事不愿见光。',img:'御史弹劾',choices:[{label:'记下衙门名字',run:()=>{buyStreetRumor('normal',true)}},{label:'让护卫去问清楚',run:()=>{if(typeof auditCourt==='function')auditCourt();else state.prestige=clamp(state.prestige+1)}}]}
    ],
    market:[
      {title:'粮价突然上涨',text:'你发现几家粮铺同日涨价，商户都说“上游来船少了”。这可能只是短缺，也可能有人囤积。',img:'江南丰年',choices:[{label:'暗买粮食稳价（-140金）',run:()=>{if(state.treasury>=140){state.treasury-=140;cityDev.grain+=260;state.people=clamp(state.people+2)}}},{label:'记下几家粮号',run:()=>{scheduleFollowup?.('西市粮价', '数周后，户部发现几家粮号背后竟与地方豪强有资金往来。',1,'street')}}]},
      {title:'胡商带来新货',text:'一支外国商队带来新奇货物，也带来了邻国最近的坊间传闻。',img:'丝路贡礼',choices:[{label:'与领队长谈',run:()=>{state.talent=clamp(state.talent+1);buyStreetRumor('normal',true)}},{label:'只做生意',run:()=>{state.treasury+=rnd(70,160)}}]}
    ],
    academy:[
      {title:'无名策论',text:'书院墙上贴着一篇没有署名的策论，对盐税和军粮提出了很有意思的办法。',img:'科举放榜',choices:[{label:'追问作者',run:()=>{if(Math.random()<.45&&typeof encounterMinister==='function')encounterMinister('你在崇文书院顺藤摸瓜访到了一位贤才');else state.talent=clamp(state.talent+3)}},{label:'抄回宫研究',run:()=>{state.talent=clamp(state.talent+2);tech.points+=1}}]},
      {title:'士子请愿',text:'几名士子认出你不像普通商旅，试探着递来一封关于地方科举舞弊的匿名信。',img:'御史弹劾',choices:[{label:'收下匿名信',run:()=>{buyStreetRumor('secret',true)}},{label:'劝他们走正途',run:()=>{state.prestige=clamp(state.prestige+2)}}]}
    ],
    temple:[
      {title:'庙门诉冤',text:'一位老妇拦住香客诉说田契被豪强夺走，地方衙门却始终不立案。',img:'江南水患',choices:[{label:'暗中派人查办',run:()=>{state.people=clamp(state.people+4);scheduleFollowup?.('庙门诉冤','地方御史查出豪强背后还牵连一名官员。',2,'street')}},{label:'给她盘缠',run:()=>{state.treasury=Math.max(0,state.treasury-60);state.people=clamp(state.people+2)}}]},
      {title:'香客议论新政',text:'你混在人群里听见百姓争论朝廷政策。有人感激，也有人抱怨办事太慢。',img:'祥瑞白鹿',choices:[{label:'继续听',run:()=>state.people=clamp(state.people+2)},{label:'回宫记入今日要务',run:()=>state.talent=clamp(state.talent+1)}]}
    ],
    courier:[
      {title:'驿馆偶遇使臣',text:'一位外国副使没有认出你的身份，竟在酒桌上坦言他们国内对盟约存在分歧。',img:'外邦来朝',choices:[{label:'继续套话',run:()=>buyStreetRumor('secret',true)},{label:'适可而止',run:()=>state.prestige=clamp(state.prestige+1)}]},
      {title:'错递的封函',text:'驿卒慌乱中将一封没有落款的信递到了你的桌上。内容提到“京中有人接应”。',img:'刺客夜袭',choices:[{label:'交玄镜司',run:()=>{if(state.intelligence){state.intelligence.counter=clamp(state.intelligence.counter+4);addLog('玄镜司收下了这封来路可疑的封函。')}}},{label:'原样放回',run:()=>buyStreetRumor('normal',true)}]}
    ],
    dock:[
      {title:'漕船晚到',text:'十几艘漕船比约定迟了三天。船工说是水路问题，牙人却暗示有人故意压船。',img:'江南丰年',choices:[{label:'问漕帮',run:()=>buyStreetRumor('normal',true)},{label:'直接补仓',run:()=>{state.treasury=Math.max(0,state.treasury-120);cityDev.grain+=220}}]},
      {title:'夜卸私货',text:'你看见一艘不起眼的小船趁夜卸货，岸边接货的人却穿着官府制式靴子。',img:'月下宫廊_暗影追兵',choices:[{label:'让护卫尾随',run:()=>buyStreetRumor('secret',true)},{label:'当场截下',run:()=>{state.prestige=clamp(state.prestige+2);state.treasury+=100}}]}
    ],
    clinic:[
      {title:'医馆人满',text:'医馆今日病人突然增多，名医判断未必是大疫，但值得提前留意。',img:'名医进京',choices:[{label:'拨钱备药（-100金）',run:()=>{if(state.treasury>=100){state.treasury-=100;state.people=clamp(state.people+3);state.health=clamp(state.health+1)}}},{label:'请太医院核验',run:()=>scheduleFollowup?.('医馆异动','太医院回报：幸好发现得早，疫病没有扩散。',1,'street')}]},
      {title:'民间名医',text:'坐堂老医谈起疫病、饮水与粮仓，见识并不输太医院。',img:'名医进京',choices:[{label:'请教养生',run:()=>state.health=clamp(state.health+4)},{label:'留下名帖',run:()=>{state.talent=clamp(state.talent+1);state.prestige=clamp(state.prestige+1)}}]}
    ],
    night:[
      {title:'暗巷线人',text:'一个戴斗笠的人拦住你，低声说：“若公子愿出钱，我知道一件京官不想让人知道的事。”',img:'刺客夜袭',choices:[{label:'给钱听完（-90金）',run:()=>{if(state.treasury>=90){state.treasury-=90;buyStreetRumor('secret',true)}}},{label:'让护卫记住此人',run:()=>{state.streetLife.brokerTrust=clamp(state.streetLife.brokerTrust+2)}}]},
      {title:'夜市艺人',text:'杂耍与说书吸引了许多百姓。说书人把最近的朝政改编成故事，台下反应很真实。',img:'宫宴献舞',choices:[{label:'听完一场',run:()=>state.people=clamp(state.people+2)},{label:'赏钱（-40金）',run:()=>{state.treasury=Math.max(0,state.treasury-40);state.prestige=clamp(state.prestige+1)}}]}
    ]
  };
  const arr=common[place.id]||common.tea;return arr[rnd(0,arr.length-1)];
}
function visitCapitalStreet(id){
  const p=capitalStreetPlaces.find(x=>x.id===id);if(!p||!consumeStreetStep())return;
  const e=capitalStreetEvent(p);
  addTravelJournal(p.name,e.title,e.text,'皇城');
  show(e.title,e.text,e.choices,eventImages[e.img]||eventArt.trade);
  addLog(`你微服去了【${p.name}】，遇到了新的市井见闻。`);
  update();
}
function rumorTargetOptions(){
  const opts=[...state.ministers.map(m=>({v:`m:${m.name}`,t:`朝臣 · ${m.name}`})),...worldCountries.filter(c=>c.id!=='dasheng').map(c=>({v:`c:${c.id}`,t:`列国 · ${c.name}`}))];
  return opts;
}
function generateStreetRumor(tier='normal',forcedTarget=null){
  ensureStreetLife();
  let targetType=null,target=null,category='市井',truth=Math.random()<(tier==='secret'?.72:.56),title='',text='';
  if(forcedTarget){
    const [k,...rest]=forcedTarget.split(':');targetType=k==='m'?'minister':'country';target=rest.join(':');
  }else{
    const roll=Math.random();
    if(roll<.4&&state.ministers.length){targetType='minister';target=state.ministers[rnd(0,state.ministers.length-1)].name}
    else if(roll<.72){const cs=worldCountries.filter(c=>c.id!=='dasheng');targetType='country';target=cs[rnd(0,cs.length-1)]?.id}
  }
  if(targetType==='minister'){
    category='朝堂';const m=state.ministers.find(x=>x.name===target);let danger=0;
    try{danger=ministerSecret(target)?.treachery||0}catch(e){}
    const hints=[
      `坊间有人说，【${target}】府上最近夜里车马比白天还多。`,
      `一个做账房的酒客声称，【${target}】门下最近突然多了几处来路不明的产业。`,
      `有差役私下议论，【${target}】与几名同派大臣往来比过去密切得多。`,
      `茶楼里有人替【${target}】说了不少好话，也有人怀疑这是一场刻意造势。`
    ];
    text=hints[rnd(0,hints.length-1)];
    if(truth&&danger>65)text+=` 包打听压低声音补了一句：“这事不像空穴来风。”`;
    title=`关于 ${target} 的风声`;
  }else if(targetType==='country'){
    const c=nationById(target);category='外邦';
    title=`${c?.name||'外邦'} 来的消息`;
    text=[
      `商旅说${c?.name||'外邦'}近来军营里夜间操练明显增多。`,
      `从${c?.name||'外邦'}回来的客商声称，那里的朝臣正在争论是否要调整对我朝的态度。`,
      `驿馆里有人说${c?.name||'外邦'}最近大批采购粮草，但不知是备荒还是备战。`,
      `有传闻称${c?.name||'外邦'}的一位权贵正在私下寻找与我朝接触的渠道。`
    ][rnd(0,3)];
  }else{
    const pool=[
      ['民生','粮行背后的手','有人怀疑西市粮价上涨并非单纯缺货，而是几家大商号在默契抬价。'],
      ['商路','夜里的漕船','漕运码头最近常有船只避开白天验货，夜里才靠岸。'],
      ['奇闻','书院匿名策论','崇文书院连续出现匿名策论，作者似乎非常熟悉朝廷内部运作。'],
      ['民生','南城井水','南城几条街的百姓开始抱怨井水异味，医馆也出现更多腹疾病人。']
    ];
    const x=pool[rnd(0,pool.length-1)];category=x[0];title=x[1];text=x[2];
  }
  const base=tier==='secret'?72:52;
  const claimed=clamp(base+Math.round(state.streetLife.brokerTrust*.22)+rnd(-12,12),28,94);
  return {id:state.streetLife.rumorSeq++,date:streetDateText(),category,title,text,reliability:claimed,tier,targetType,target,truth,verified:false,status:'未核验'};
}
function buyStreetRumor(tier='normal',free=false,target=null){
  ensureStreetLife();
  const cost=tier==='secret'?180:80;
  if(!free){
    if(state.treasury<cost){addLog(`国库不足 ${cost} 金，包打听摇头不肯开口。`);return}
    state.treasury-=cost;
  }
  const r=generateStreetRumor(tier,target);
  state.streetLife.rumors.unshift(r);if(state.streetLife.rumors.length>20)state.streetLife.rumors.length=20;
  state.streetLife.brokerTrust=clamp(state.streetLife.brokerTrust+1,0,100);
  addLog(`包打听卖给你一条【${r.category}】风闻：“${r.title}”。`);
  update();
}
function treatBrokerTea(){
  ensureStreetLife();if(state.treasury<50){addLog('连一壶好茶的钱都不够。');return}
  state.treasury-=50;state.streetLife.brokerTrust=clamp(state.streetLife.brokerTrust+rnd(3,6),0,100);
  addLog('你请包打听吃茶。他嘴上说“无功不受禄”，手却很快把茶盏端了过去。');update();
}
function targetedBrokerRumor(){
  const sel=$('#brokerTargetSelect')?.value;if(!sel)return;
  if(state.treasury<220){addLog('定向打听需要 220 金。');return}
  state.treasury-=220;buyStreetRumor('secret',true,sel);state.streetLife.brokerTrust=clamp(state.streetLife.brokerTrust+2,0,100);update();
}
function verifyStreetRumor(id){
  ensureStreetLife();const r=state.streetLife.rumors.find(x=>String(x.id)===String(id));if(!r||r.verified)return;
  if(r.targetType==='minister'&&typeof startIntelOperation==='function'){
    if(startIntelOperation('minister',r.target,'letters',120,1)){r.verified=true;r.status='玄镜司核验中'}
  }else if(r.targetType==='country'&&typeof startIntelOperation==='function'){
    if(startIntelOperation('country',r.target,'court',140,1)){r.verified=true;r.status='玄镜司核验中'}
  }else{
    if(state.treasury<90){addLog('核验这条市井风闻需要 90 金跑腿费。');return}
    state.treasury-=90;r.verified=true;r.status='已派人核验';
    if(typeof scheduleFollowup==='function')scheduleFollowup('风闻核验',r.truth?`此前关于“${r.title}”的市井风闻被证实确有其事。`:`此前关于“${r.title}”的传闻最终被查明夸大失实。`,1,'street');
    addLog(`你派人继续核验风闻【${r.title}】。`);
  }
  update();
}
function renderStreetStats(){
  const box=$('#streetStats');if(!box)return;ensureStreetLife();
  box.innerHTML=[
    ['出宫安排',streetStepAvailableText()],
    ['包打听信任',`${state.streetLife.brokerTrust}/100`],
    ['未核验风闻',state.streetLife.rumors.filter(r=>!r.verified).length],
    ['游历记录',state.streetLife.journal.length]
  ].map(x=>`<div class="streetStat"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('');
}
function renderCapitalStreet(){
  const box=$('#capitalStreetGrid');if(!box)return;
  box.innerHTML=capitalStreetPlaces.map(p=>`<button class="streetPlace" type="button" data-capital-place="${p.id}" style="--place-img:url('${eventImages[p.img]||eventArt.trade}')"><strong>${p.name}</strong><small>${p.desc}</small><span>${p.tag}</span></button>`).join('');
  document.querySelectorAll('[data-capital-place]').forEach(b=>b.addEventListener('click',()=>visitCapitalStreet(b.dataset.capitalPlace)));
}
function renderBrokerPanel(){
  const trust=$('#brokerTrustLine'),sel=$('#brokerTargetSelect');if(!trust||!sel)return;ensureStreetLife();
  trust.textContent=`熟识度 ${state.streetLife.brokerTrust}/100 · ${state.streetLife.brokerTrust>=75?'他已经把你当成真正的大主顾，密闻质量明显提高。':state.streetLife.brokerTrust>=45?'他开始愿意说一些不在茶楼公开讲的话。':'他还把你当普通有钱客人，真假消息混在一起。'}`;
  sel.innerHTML=rumorTargetOptions().map(o=>`<option value="${o.v}">${o.t}</option>`).join('');
}
function renderStreetRumors(){
  const box=$('#streetRumorList');if(!box)return;ensureStreetLife();
  if(!state.streetLife.rumors.length){box.innerHTML='<div class="rumorCard"><div class="rumorHead"><b>还没有风闻</b></div><p>去听雨茶楼找包打听，或者在市井事件里碰见线人。</p></div>';return}
  box.innerHTML=state.streetLife.rumors.slice(0,10).map(r=>`<div class="rumorCard"><div class="rumorHead"><b>${r.category} · ${r.title}</b><span>${r.date}</span></div><p>${r.text}</p><div class="rumorMeta"><span>包打听自称可信 ${r.reliability}%</span><span>${r.status}</span></div><div class="rumorActions"><button class="${r.verified?'verified':''}" data-verify-rumor="${r.id}" ${r.verified?'disabled':''}>${r.verified?'已交核验':'交玄镜司/派人核验'}</button></div></div>`).join('');
  document.querySelectorAll('[data-verify-rumor]').forEach(b=>b.addEventListener('click',()=>verifyStreetRumor(b.dataset.verifyRumor)));
}
function renderTravelJournal(){
  const box=$('#travelJournal');if(!box)return;ensureStreetLife();
  if(!state.streetLife.journal.length){box.innerHTML='<div class="journalCard"><div class="journalHead"><b>尚无见闻</b></div><p>出宫、地方私访或去列国旅游后，会把重要经历记在这里。</p></div>';return}
  box.innerHTML=state.streetLife.journal.slice(0,10).map(j=>`<div class="journalCard"><div class="journalHead"><b>${j.kind} · ${j.place}</b><span>${j.date}</span></div><p><strong>${j.title}</strong><br>${j.text}</p></div>`).join('');
}
function renderIncognito(){
  ensureStreetLife();renderStreetStats();renderCapitalStreet();renderBrokerPanel();renderStreetRumors();renderTravelJournal();
  const box=$('#visitRegionGrid');if(box){
    box.innerHTML=visitRegions.map(r=>`<button class="visitRegion" data-visit-region="${r.id}"><b>${r.name}</b><small>${r.desc}</small></button>`).join('');
    document.querySelectorAll('[data-visit-region]').forEach(b=>b.addEventListener('click',()=>doIncognitoVisit(b.dataset.visitRegion)));
  }
}
doIncognitoVisit=function(id){
  const r=visitRegions.find(x=>x.id===id);if(!r||!consumeStreetStep())return;
  const regional=[
    {title:`${r.name} · 地方酒肆`,text:`你在${r.name}酒肆中听见商旅与当地人争论今年税赋、粮价和官府作风。`,img:r.img,choices:[{label:'多听一会儿',run:()=>{state.people=clamp(state.people+2);buyStreetRumor('normal',true)}},{label:'找掌柜细问',run:()=>{state.talent=clamp(state.talent+1);state.prestige=clamp(state.prestige+1)}}]},
    {title:`${r.name} · 地方豪强`,text:'一名当地富户主动设宴结交，却暗示希望朝廷对某些税赋“睁一只眼闭一只眼”。',img:'朋党之争',choices:[{label:'婉拒并记下姓名',run:()=>{state.prestige=clamp(state.prestige+2);buyStreetRumor('secret',true)}},{label:'借宴席套话',run:()=>{state.talent=clamp(state.talent+2)}}]},
    {title:`${r.name} · 偶遇行旅`,text:'你与一队长途行商同行半日，从他们口中听到别处正在发生的新鲜事。',img:'丝路贡礼',choices:[{label:'交换消息',run:()=>buyStreetRumor('normal',true)},{label:'照顾商队',run:()=>{state.treasury=Math.max(0,state.treasury-70);state.people=clamp(state.people+2)}}]},
    {title:`${r.name} · 突发小案`,text:'街边忽然起了争执，当地百姓很快围成一圈，双方都说自己有理。',img:'御史弹劾',choices:[{label:'听双方说完',run:()=>{state.talent=clamp(state.talent+1);state.people=clamp(state.people+2)}},{label:'交给当地官府',run:()=>state.prestige=clamp(state.prestige+1)}]}
  ];
  const e=regional[rnd(0,regional.length-1)];
  addTravelJournal(r.name,e.title,e.text,'地方');
  show(e.title,e.text,e.choices,eventImages[e.img]||eventArt.trade);addLog(`你微服私访【${r.name}】，记录了一条地方见闻。`);update();
};
randomTravelEvent=function(c){
  ensureStreetLife();
  const visits=state.worldVisits?.[c.id]||1;
  const pools=[
    {title:`${c.name} · 城中庆典`,text:`你抵达${c.name}时恰逢当地节庆。街上满是乐师、摊贩和外地游客。`,img:'宫宴献舞',choices:[{label:'融入人群',run:()=>{state.health=clamp(state.health+2);state.worldRelations[c.id]=clamp((state.worldRelations[c.id]||c.relation)+2)}},{label:'赏赐艺人（-80金）',run:()=>{state.treasury=Math.max(0,state.treasury-80);state.prestige=clamp(state.prestige+2)}}]},
    {title:`${c.name} · 商会晚宴`,text:`当地商会邀请你以普通贵客身份赴宴。席间有人抱怨关税，也有人希望扩大与大晟的贸易。`,img:'丝路贡礼',choices:[{label:'谈贸易',run:()=>{state.treasury+=rnd(100,220);state.worldRelations[c.id]=clamp((state.worldRelations[c.id]||c.relation)+3)}},{label:'多听少说',run:()=>buyStreetRumor('normal',true,`c:${c.id}`)}]},
    {title:`${c.name} · 外国书院`,text:`你在当地书院听了一场公开辩论，发现他们看待国家、战争和礼法的角度与你熟悉的完全不同。`,img:'名士拒仕',choices:[{label:'参与辩论',run:()=>state.talent=clamp(state.talent+3)},{label:'结识学者',run:()=>{state.worldRelations[c.id]=clamp((state.worldRelations[c.id]||c.relation)+2);scheduleFollowup?.(`${c.name}学者来信`,'你旅行时认识的学者托商队带来一封长信，其中提到了当地新的政治风向。',2,'travel')}}]},
    {title:`${c.name} · 被人盯上`,text:'从驿馆出来后，你发现同一个陌生人连续出现在三个路口。可能是当地官府，也可能是别的势力。',img:'刺客夜袭',choices:[{label:'反跟踪',run:()=>{if(Math.random()<.65){buyStreetRumor('secret',true,`c:${c.id}`);state.prestige=clamp(state.prestige+1)}else state.health=clamp(state.health-3)}},{label:'回到使馆',run:()=>state.health=clamp(state.health+1)}]},
    {title:`${c.name} · 地方民情`,text:`你没有只住在使馆，而是去了普通居民和商贩聚集的街区。这里的人对大晟有截然不同的看法。`,img:'外邦来朝',choices:[{label:'请向导翻译闲谈',run:()=>{state.worldRelations[c.id]=clamp((state.worldRelations[c.id]||c.relation)+3);state.talent=clamp(state.talent+1)}},{label:'记下他们的抱怨',run:()=>buyStreetRumor('normal',true,`c:${c.id}`)}]}
  ];
  const e=pools[rnd(0,pools.length-1)];
  addTravelJournal(c.name,e.title,e.text,'列国');
  if(visits>=3){state.worldRelations[c.id]=clamp((state.worldRelations[c.id]||c.relation)+1);e.text+=` 你已经不是第一次来这里，部分商户和向导开始认得你。`}
  show(e.title,e.text,e.choices,eventImages[e.img]||eventArt.trade);
};
function deepTravelCountry(id){
  const c=worldCountryState(id);if(!c)return;
  if(!spendAction(260))return;
  state.worldVisits[id]=(state.worldVisits[id]||0)+2;
  state.worldRelations[id]=clamp((state.worldRelations[id]||c.relation)+4);
  const routes=[
    {label:'深入市井与商会',run:()=>randomTravelEvent(c)},
    {label:'拜访书院与名士',run:()=>{state.talent=clamp(state.talent+2);randomTravelEvent(c)}},
    {label:'观察驿馆与官署',run:()=>{buyStreetRumor('secret',true,`c:${c.id}`);randomTravelEvent(c)}}
  ];
  addTravelJournal(c.name,'深度游历',`你没有只做礼节性访问，而是安排数日深入${c.name}的城市、商路与人群。`,'列国');
  show(`深度游历 · ${c.name}`,`你决定在${c.name}多停留几日。请选择这次更想深入了解的方向。`,routes,eventImages['外邦来朝']||eventArt.trade);
  update();renderWorldMap();
}
const __streetWorldAction=worldAction;
worldAction=function(type,id){if(type==='deepTravel'){deepTravelCountry(id);return}return __streetWorldAction(type,id)};
const __streetWorldDetail=renderWorldCountryDetail;
renderWorldCountryDetail=function(){
  __streetWorldDetail();
  const c=worldCountryState(selectedWorldCountry),box=$('#worldCountryActions');if(!c||!box||c.id==='dasheng')return;
  if(!box.querySelector('[data-world-action="deepTravel"]')){
    const b=document.createElement('button');b.className='travel';b.dataset.worldAction='deepTravel';b.textContent='深度游历';
    b.addEventListener('click',()=>worldAction('deepTravel',c.id));box.appendChild(b);
  }
};
if($('#brokerTeaBtn'))$('#brokerTeaBtn').addEventListener('click',treatBrokerTea);
if($('#brokerRumorBtn'))$('#brokerRumorBtn').addEventListener('click',()=>buyStreetRumor('normal'));
if($('#brokerSecretBtn'))$('#brokerSecretBtn').addEventListener('click',()=>buyStreetRumor('secret'));
if($('#brokerTargetBtn'))$('#brokerTargetBtn').addEventListener('click',targetedBrokerRumor);
const __streetUpdate=update;
update=function(){ensureStreetLife();__streetUpdate();renderIncognito();};
/* ===== Interactive capital city map ===== */
const capitalDistrictDefs={
  palace:{name:'皇宫',desc:'宫门之内是权力中心。这里连接后宫、麒麟阁、玄镜司与御前召对。',risk:8,contact:'内侍、女官、禁军校尉',event:'palace'},
  ministries:{name:'六部官署',desc:'中书、户部、兵部等官署聚集。奏牍、官员和门生故吏都在这里流动。',risk:22,contact:'主事、书吏、御史',event:'ministries'},
  academy:{name:'崇文书院',desc:'年轻士子、名士与落第举子聚集。最容易听见未来朝堂的声音。',risk:12,contact:'山长、士子、名士',event:'academy'},
  east:{name:'东市',desc:'珠玉、香料、绸缎和外国货最集中，世家管事与豪商出没频繁。',risk:20,contact:'豪商、牙人、世家管事',event:'east'},
  west:{name:'西市',desc:'粮铺、布行、铁铺与普通百业汇聚，是观察物价与民生日常最直接的地方。',risk:16,contact:'粮商、工匠、脚夫',event:'west'},
  temple:{name:'城隍庙',desc:'香火、诉愿、冤情和百姓口碑都在这里交汇。',risk:14,contact:'香客、讼师、里正',event:'temple'},
  noble:{name:'朱雀坊',desc:'勋贵、宗室和高官宅邸集中。表面最体面，背后也最容易形成权贵关系网。',risk:34,contact:'门客、管家、宗室子弟',event:'noble'},
  common:{name:'永宁坊',desc:'普通百姓居住最密集的城区。柴米油盐、租税与差役都会直接反映在这里。',risk:18,contact:'坊正、摊贩、百姓',event:'common'},
  tea:{name:'听雨茶楼',desc:'京城最有名的消息场。包打听、说书人、差役和闲官都可能在这里出现。',risk:24,contact:'包打听、说书人、闲官',event:'tea'},
  clinic:{name:'仁济医馆',desc:'疾病往往比奏报更早出现在医馆。这里也是结识民间名医的地方。',risk:10,contact:'名医、药商、病患家属',event:'clinic'},
  courier:{name:'四方驿馆',desc:'地方驿卒、外国使团和商队在此换马歇脚，是外交情报最密集的地方之一。',risk:31,contact:'驿卒、使臣随从、译官',event:'courier'},
  dock:{name:'漕运码头',desc:'帝都粮食与货物的咽喉。漕帮、私货、仓储与税关都能牵出大案。',risk:29,contact:'漕帮、船工、仓吏',event:'dock'},
  night:{name:'永安夜市',desc:'白天见不到的人，会在夜里出现。江湖客、线人、艺人和暗桩都有可能藏在人群里。',risk:46,contact:'线人、江湖客、暗桩',event:'night'}
};
let activeCapitalDistrict='tea';
function streetOpenPage(page){const b=document.querySelector(`.navTabs button[data-page="${page}"]`);if(b)b.click()}
function ensureCapitalMapState(){ensureStreetLife();if(!state.streetLife.districts)state.streetLife.districts={};Object.keys(capitalDistrictDefs).forEach(id=>{if(!state.streetLife.districts[id])state.streetLife.districts[id]={visits:0,familiarity:0,contacts:0,heat:0,lastEvent:null}})}
function districtState(id){ensureCapitalMapState();return state.streetLife.districts[id]}
function districtLevel(d){return d.familiarity>=75?'熟门熟路':d.familiarity>=45?'颇为熟悉':d.familiarity>=20?'略知门路':'初来乍到'}
function districtContactText(id,d){const def=capitalDistrictDefs[id];if(d.contacts>=4)return `你在这里已有稳定关系网：${def.contact}。有人会主动替你留意异常。`;if(d.contacts>=2)return `你已经认识了一些当地人物，包括${def.contact}。`;if(d.contacts>=1)return '你刚在这里建立第一条人脉。';return '尚未建立可靠关系网。可多来几次，或主动结识当地人物。'}
function renderCapitalMap(){ensureCapitalMapState();document.querySelectorAll('[data-district]').forEach(btn=>{const id=btn.dataset.district,d=districtState(id);btn.dataset.level=`熟悉 ${d.familiarity}%`;btn.classList.toggle('selected',id===activeCapitalDistrict);btn.onclick=()=>{activeCapitalDistrict=id;renderCapitalMap()}});renderDistrictDetail()}
function renderDistrictDetail(){const box=$('#districtDetail');if(!box)return;ensureCapitalMapState();const id=activeCapitalDistrict||'tea',def=capitalDistrictDefs[id],d=districtState(id);box.innerHTML=`<div class="districtDetailTop"><div><h4>${def.name}</h4><p>${def.desc}</p></div><span class="streetSeal">${districtLevel(d)}</span></div><div class="districtStats"><span>到访 ${d.visits} 次</span><span>熟悉度 ${d.familiarity}%</span><span>人脉 ${d.contacts}</span><span>当前风险 ${clamp(def.risk+d.heat)}%</span></div><div class="districtContact">${districtContactText(id,d)}</div><div class="districtActions"><button data-district-action="visit">进入此区</button><button data-district-action="listen">四处听闻</button><button data-district-action="contact">结识人物</button>${d.familiarity>=45?'<button data-district-action="deep">深入暗访</button>':''}</div>`;document.querySelectorAll('[data-district-action]').forEach(b=>b.addEventListener('click',()=>runDistrictAction(id,b.dataset.districtAction)))}
function simpleDistrictEvent(id){
 const def=capitalDistrictDefs[id];
 const pools={
  ministries:[{title:'书吏抱怨',text:'两名书吏小声抱怨某位上官频繁退回账册，似乎在让他们改写数字。',img:'御史弹劾',choices:[{label:'记下此事',run:()=>buyStreetRumor('normal',true)},{label:'去问御史',run:()=>state.prestige=clamp(state.prestige+1)}]}],
  east:[{title:'豪商宴客',text:'东市最大珠宝行正在宴请几位高官府上的管事，送出的礼盒格外厚重。',img:'丝路贡礼',choices:[{label:'让人盯着',run:()=>buyStreetRumor('normal',true)},{label:'只看商情',run:()=>state.treasury+=80}]}],
  west:[{title:'百业行情',text:'粮价、布价和铁器价格同时出现变化，掌柜们对未来几个月的看法并不一致。',img:'江南丰年',choices:[{label:'问粮商',run:()=>{cityDev.grain+=80;state.talent=clamp(state.talent+1)}},{label:'问工匠',run:()=>tech.points+=1}]}],
  noble:[{title:'勋贵车马',text:'几户勋贵今日往来密集，门房却统一说是“家宴”。',img:'朋党之争',choices:[{label:'记下车马',run:()=>buyStreetRumor('secret',true)},{label:'不打草惊蛇',run:()=>state.talent=clamp(state.talent+1)}]}],
  common:[{title:'坊间柴米',text:'你跟着一户普通人走完半日，才发现几项小杂费对他们并不算小。',img:'江南水患',choices:[{label:'减免一项杂费',run:()=>{state.treasury=Math.max(0,state.treasury-90);state.people=clamp(state.people+3)}},{label:'记录问题',run:()=>state.talent=clamp(state.talent+1)}]}]
 };
 if(pools[id])return pools[id][0];
 const place=capitalStreetPlaces.find(p=>p.id===def.event)||capitalStreetPlaces.find(p=>p.id==='tea');return capitalStreetEvent(place)
}
function runDistrictAction(id,action){const def=capitalDistrictDefs[id],d=districtState(id);if(action==='visit'){if(id==='palace'){show('回到宫城','你从皇城烟火中回到宫门之内。接下来可以继续处理朝政、召集麒麟阁或调阅玄镜司密档。',[{label:'去麒麟阁',run:()=>streetOpenPage('qilin')},{label:'去玄镜司',run:()=>streetOpenPage('intelligence')},{label:'稍作休息',run:()=>state.health=clamp(state.health+2)}]);return}if(!consumeStreetStep())return;d.visits++;d.familiarity=clamp(d.familiarity+rnd(7,13));d.heat=clamp(d.heat+rnd(-2,4),0,35);const e=simpleDistrictEvent(id);d.lastEvent=e.title;addTravelJournal(def.name,e.title,e.text,'皇城');show(`${def.name} · ${e.title}`,e.text,e.choices,eventImages[e.img]||eventArt.trade);addLog(`你微服进入【${def.name}】，熟悉度升至 ${d.familiarity}%。`)}if(action==='listen'){if(state.treasury<35){addLog('身上连打赏跑堂和摊贩的碎银都不够。');return}state.treasury-=35;d.familiarity=clamp(d.familiarity+3);buyStreetRumor(d.familiarity>=50?'secret':'normal',true);addLog(`你在【${def.name}】四处听闻，得到一条新的风声。`)}if(action==='contact'){const cost=70+d.contacts*35;if(state.treasury<cost){addLog(`结识当地人物需要约 ${cost} 金打点。`);return}state.treasury-=cost;d.contacts=clamp(d.contacts+1,0,8);d.familiarity=clamp(d.familiarity+6);if(id==='academy'&&Math.random()<.3&&typeof encounterMinister==='function')encounterMinister('你通过崇文书院的人脉结识了一位值得一见的人');else if(id==='courier'&&state.intelligence){state.intelligence.counter=clamp(state.intelligence.counter+2);addLog('驿馆关系网让玄镜司更容易截获外来消息。')}else if(id==='common'){state.people=clamp(state.people+2);addLog('你在民坊结识了几位可靠的坊正和百姓代表。')}else addLog(`你在【${def.name}】建立了新的关系。`)}if(action==='deep'){if(!consumeStreetStep())return;d.visits++;d.familiarity=clamp(d.familiarity+rnd(4,8));d.heat=clamp(d.heat+rnd(2,7),0,40);deepDistrictEvent(id)}update()}
function deepDistrictEvent(id){const d=districtState(id),def=capitalDistrictDefs[id];const events={ministries:{title:'官署夜灯',text:'一间本该落锁的值房深夜仍亮着灯。几名书吏正在重新誊抄一批旧账。',img:'御史弹劾',choices:[{label:'记下值房与姓名',run:()=>{buyStreetRumor('secret',true);d.contacts++}},{label:'直接交玄镜司',run:()=>{if(typeof auditCourt==='function')auditCourt()}}]},noble:{title:'世家私宴',text:'朱雀坊一座宅院今晚同时来了几辆不同府邸的马车。门客称只是诗会，但护卫明显比平日多。',img:'朋党之争',choices:[{label:'让线人查名单',run:()=>buyStreetRumor('secret',true)},{label:'暂不惊动',run:()=>{d.contacts++;if(typeof scheduleFollowup==='function')scheduleFollowup('朱雀坊私宴','你后来拿到了一份当夜赴宴名单，其中几人的政治立场十分耐人寻味。',1,'street')}}]},common:{title:'坊间租税账',text:'永宁坊几户百姓拿出收据，抱怨同一项杂税今年竟被收了两次。',img:'江南水患',choices:[{label:'暗查负责官吏',run:()=>{state.people=clamp(state.people+3);buyStreetRumor('secret',true)}},{label:'先退还多收税款',run:()=>{state.treasury=Math.max(0,state.treasury-100);state.people=clamp(state.people+4)}}]},east:{title:'珍货背后的名字',text:'一件价格惊人的舶来珍品被某位权贵管事买下，付款却走的是商号账。',img:'丝路贡礼',choices:[{label:'查商号账簿',run:()=>buyStreetRumor('secret',true)},{label:'记下权贵府号',run:()=>d.contacts++}]},west:{title:'行会压价',text:'几个大行会似乎正在联手压低工匠收购价，普通小户怨声越来越大。',img:'西域商队',choices:[{label:'召行会问话',run:()=>{state.people=clamp(state.people+3);state.prestige=clamp(state.prestige+1)}},{label:'继续观察',run:()=>{if(typeof scheduleFollowup==='function')scheduleFollowup('西市行会','几个月后，压价行为演变成了一场小规模罢市。',2,'street')}}]},academy:{title:'秘密文社',text:'几名年轻士子夜里另开一间小院，讨论的已经不只是文章，而是朝廷制度本身。',img:'名士拒仕',choices:[{label:'匿名旁听',run:()=>{state.talent=clamp(state.talent+2);buyStreetRumor('normal',true)}},{label:'邀请其中一人入宫',run:()=>{if(typeof encounterMinister==='function')encounterMinister('你从书院秘密文社中召见了一位年轻士子')}}]},temple:{title:'香火钱去向',text:'庙祝抱怨近来有豪强强行插手香火钱分配，还安排自己的人维持庙会秩序。',img:'地方民变',choices:[{label:'查豪强',run:()=>buyStreetRumor('secret',true)},{label:'交地方官处理',run:()=>state.prestige=clamp(state.prestige+1)}]},tea:{title:'包打听的上家',text:'你第一次发现，包打听也不是所有消息都自己知道。他今晚悄悄见了另一个从不露面的中间人。',img:'刺客夜袭',choices:[{label:'装作没看见',run:()=>{state.streetLife.brokerTrust=clamp(state.streetLife.brokerTrust+5)}},{label:'暗中跟上中间人',run:()=>{buyStreetRumor('secret',true);d.heat=clamp(d.heat+8)}}]},clinic:{title:'药材异常',text:'一种原本普通的药材突然断货，药商却不愿解释货去了哪里。',img:'名医进京',choices:[{label:'查药商',run:()=>buyStreetRumor('normal',true)},{label:'从太医院调药',run:()=>{state.treasury=Math.max(0,state.treasury-90);state.people=clamp(state.people+2)}}]},courier:{title:'译官两套说辞',text:'你发现一位译官面对两批不同使者时用了明显不同的措辞，他似乎在故意改变某些外交信息。',img:'外邦来朝',choices:[{label:'交玄镜司查译官',run:()=>{if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+5)}},{label:'亲自核对原文',run:()=>{state.talent=clamp(state.talent+2)}}]},dock:{title:'仓单不见了',text:'码头一批粮食有船、有货、有人，却偏偏找不到对应仓单。',img:'江南丰年',choices:[{label:'扣住这批货',run:()=>{cityDev.grain+=180;state.prestige=clamp(state.prestige+1)}},{label:'顺线查下去',run:()=>buyStreetRumor('secret',true)}]},night:{title:'地下赌局',text:'夜市深处有人带你进入一间看似普通的铺子，里面赌的不是钱，而是“哪位大臣三个月后还在位”。',img:'刺客夜袭',choices:[{label:'听他们押谁',run:()=>buyStreetRumor('secret',true)},{label:'让玄镜司盯上这里',run:()=>{if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+6);d.contacts++}}]}};const e=events[id]||{title:'皇城深巷',text:`你对${def.name}越来越熟，开始看到普通游客永远看不到的一面。`,img:'刺客夜袭',choices:[{label:'继续观察',run:()=>d.contacts++}]};addTravelJournal(def.name,e.title,e.text,'皇城暗访');show(`${def.name} · 深入暗访`,e.text,e.choices,eventImages[e.img]||eventArt.trade)}
const __capitalMapRenderIncognito=renderIncognito;
renderIncognito=function(){__capitalMapRenderIncognito();renderCapitalMap()};
/* ===== Visible capital-map entry ===== */
function focusCapitalMap(){
  const shell=document.querySelector('#page-incognito .capitalMapShell');
  if(shell&&currentUiPage()==='incognito'&&$('#fieldClue')?.hidden&&!reign()?.guide && innerHeight<650) shell.scrollIntoView({behavior:shouldAnimate()?'smooth':'instant',block:'start'});
}
document.querySelectorAll('.navTabs [data-page="incognito"]').forEach(b=>b.addEventListener('click',()=>setTimeout(focusCapitalMap,380)));
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ui-jump="incognito"],[data-dock-page="incognito"]');
  if(b)setTimeout(focusCapitalMap,420);
});
/* ===== Immersive illustrated capital extension ===== */
const capitalResidentDefs={
 palace:{name:'沈内侍',role:'内廷总管',interest:'宫中消息与出入名册',voice:'宫里没有永远的小事，陛下若想查谁，得先看他见过谁。'},
 ministries:{name:'顾怀书',role:'六部书吏',interest:'积压卷宗与失踪账册',voice:'六部每日过手的账，比街上卖的菜还多，偏偏总有些账不肯让人看。'},
 academy:{name:'陆清言',role:'书院先生',interest:'士林与年轻人才',voice:'有才之人未必愿入朝；若朝廷容不下逆耳之言，书院便会替他们守住声音。'},
 east:{name:'沈三娘',role:'东市商行掌柜',interest:'舶来货与商会动向',voice:'世家和商人都讲面子，可账本不会说谎。公子想买的是货，还是消息？'},
 west:{name:'赵六',role:'粮行伙计',interest:'粮价与工匠生计',voice:'西市价钱涨一成，朝里未必有人知道；街上的穷人却是当天就知道。'},
 temple:{name:'无尘道人',role:'庙前解签人',interest:'百姓诉愿与旧案',voice:'人来此地求的是公道，不是签上的吉凶。真正的冤屈，得下山去看。'},
 noble:{name:'裴世安',role:'勋贵府门客',interest:'世家宴饮与派系来往',voice:'朱雀坊的花开得早，消息也传得早。某些请帖，比圣旨还令一些人上心。'},
 common:{name:'何阿婆',role:'永宁坊坊民',interest:'邻里纠纷与基层税役',voice:'我不懂皇帝怎么管天下，只知道有些人一听见官靴声，就忙着把东西收起来。'},
 tea:{name:'包打听',role:'听雨茶楼 · 消息掮客',interest:'官场风闻与民间密报',voice:'客官，您问我这京城里什么最贵？不是真相，是有人不肯让你知道的那一截。'},
 clinic:{name:'谢素问',role:'仁济医馆女医',interest:'药材、疫病与民生',voice:'药材从哪儿来，病人从哪儿来，账上都有蛛丝马迹。可惜病人等不起衙门查完。'},
 courier:{name:'苏译官',role:'四方驿馆译官',interest:'异国使节与密函',voice:'一句话，译得轻些能结盟，译得重些能开战。有些信送到这里时就已经变了味。'},
 dock:{name:'江老六',role:'漕运帮头目',interest:'仓单与走私路线',voice:'漕船来得迟未必是水浅，或许是有人想让它迟。公子可别光看水面。'},
 night:{name:'黑伞客',role:'夜市匿名线人',interest:'暗桩与地下交易',voice:'你要查的事，白天查不出来。夜市的规矩很简单：听完消息就别问人从哪儿来。'}
};
function ensureCapitalResidentMemory(){
 ensureCapitalMapState();
 if(!state.streetLife.residents) state.streetLife.residents={};
 Object.keys(capitalResidentDefs).forEach(id=>{
  if(!state.streetLife.residents[id])state.streetLife.residents[id]={trust:25,lastTalkKey:'',talks:0};
 });
}
function talkCapitalResident(id){
 ensureCapitalResidentMemory();
 const person=capitalResidentDefs[id],mem=state.streetLife.residents[id],def=capitalDistrictDefs[id];
 if(!person)return;
 const once = mem.lastTalkKey===streetMonthKey();
 const greeting=once?'客官又回来了。那我就再说几句，只是今日能帮的忙已经不多。':person.voice;
 show(`${def.name} · ${person.name}`,`${person.role}｜熟识度 ${mem.trust}/100\n\n“${greeting}”\n\n关注：${person.interest}`, [
  {label:'聊聊近来的风向',run:()=>{
    if(!once){mem.lastTalkKey=streetMonthKey();mem.talks++;mem.trust=clamp(mem.trust+2,0,100);buyStreetRumor(mem.trust>=65?'secret':'normal',true);addLog(`你与${person.name}长谈，听到了新的市井线索。`)}
    else addLog(`${person.name}今天已经与你谈过近来的风向。`);
  }},
  {label:'请茶交友（-70金）',run:()=>{
    if(state.treasury<70){addLog('国库不足70金。');return}
    state.treasury-=70;mem.trust=clamp(mem.trust+5,0,100);
    if(mem.trust>=60 && mem.trust-5<60) addLog(`${person.name}开始将你视为值得信赖的老朋友。`);
    else addLog(`你与${person.name}的关系更熟络了。`);
  }},
  {label:'改日再来',run:()=>addLog(`你与${person.name}作别。`)}
 ],eventImages[capitalStreetPlaces.find(p=>p.id===id)?.img||'名士拒仕']||eventArt.trade);
}
const __capitalSceneRenderDistrictDetail=renderDistrictDetail;
renderDistrictDetail=function(){
 __capitalSceneRenderDistrictDetail();
 const root=document.querySelector('#districtDetail');if(!root)return;
 ensureCapitalResidentMemory();
 const id=activeCapitalDistrict||'tea',person=capitalResidentDefs[id],mem=state.streetLife.residents[id];
 if(!person)return;
 const card=document.createElement('div');card.className='capitalResidentCard';
 card.innerHTML=`<div class="capitalResidentTitle">LOCATION CONTACT · 城中相识</div><div class="capitalResidentRow"><div class="capitalResidentSeal">${person.name.charAt(0)}</div><div class="capitalResidentInfo"><b>${person.name}</b><small>${person.role}<br>熟识度 ${mem.trust}/100</small></div></div><button type="button" id="capitalTalkResident">与 ${person.name} 交谈</button>`;
 root.appendChild(card);
 card.querySelector('button').addEventListener('click',()=>talkCapitalResident(id));
 const mapTitle=document.querySelector('#capitalSideFooter');
 if(mapTitle)mapTitle.textContent=`当前区域：${capitalDistrictDefs[id].name}。${mem.trust>=60?'你与本地人物已逐渐建立信任。':'多来此地、认识人物，可以增加获取线索的机会。'}`;
 document.querySelectorAll('.capitalDistrict').forEach(btn=>{
  const d=capitalDistrictDefs[btn.dataset.district];
  if(d){btn.title=`${d.name} · ${d.desc}`;btn.setAttribute('aria-label',`探索${d.name}`)}
 });
};
document.querySelectorAll('[data-capital-shortcut]').forEach(btn=>btn.addEventListener('click',()=>{
 const mode=btn.dataset.capitalShortcut;
 if(mode==='broker'){
  activeCapitalDistrict='tea';renderCapitalMap();
  document.querySelector('#page-incognito .brokerPanel')?.scrollIntoView({behavior:'smooth',block:'center'});
 }else if(mode==='intel') streetOpenPage('intelligence');
 else if(mode==='qilin')streetOpenPage('qilin');
}));
/* ===== Clean capital map labels + index ===== */
const capitalSpotOrder=['palace','ministries','academy','east','west','temple','noble','common','tea','clinic','courier','dock','night'];
const capitalSpotNo={};capitalSpotOrder.forEach((id,i)=>capitalSpotNo[id]=String(i+1));
function ensureCapitalIndexPanel(){
 const side=document.querySelector('#page-incognito .capitalSidePanel');
 if(!side||side.querySelector('.capitalIndexPanel')) return;
 const panel=document.createElement('div');panel.className='capitalIndexPanel';
 panel.innerHTML='<div class="capitalIndexTitle">DISTRICT INDEX · 地点索引</div><div class="capitalIndexGrid" id="capitalIndexGrid"></div>';
 side.appendChild(panel);
}
function renderCapitalIndex(){
 ensureCapitalIndexPanel();
 const grid=document.getElementById('capitalIndexGrid'); if(!grid) return;
 grid.innerHTML='';
 capitalSpotOrder.forEach(id=>{
   const d=capitalDistrictDefs[id]; if(!d) return;
   const btn=document.createElement('button'); btn.type='button'; btn.className='capitalIndexBtn'+(id===activeCapitalDistrict?' active':'');
   btn.innerHTML=`<b>${capitalSpotNo[id]}. ${d.name}</b><small>${d.contact || d.desc.slice(0,12)}</small>`;
   btn.addEventListener('click',()=>{activeCapitalDistrict=id; renderCapitalMap(); renderDistrictDetail(); document.querySelector('#page-incognito .capitalMap')?.scrollIntoView({behavior:'smooth',block:'center'});});
   grid.appendChild(btn);
 });
}
const __cleanRenderCapitalMap = renderCapitalMap;
renderCapitalMap=function(){
 __cleanRenderCapitalMap();
 document.querySelectorAll('#page-incognito .capitalDistrict').forEach(btn=>{
   const id=btn.dataset.district;
   btn.dataset.spot=capitalSpotNo[id]||'•';
   const d=capitalDistrictDefs[id];
   if(d) btn.title=`${capitalSpotNo[id]}. ${d.name}｜${d.desc}`;
 });
 renderCapitalIndex();
};
const __cleanRenderDistrictDetail = renderDistrictDetail;
renderDistrictDetail=function(){
 __cleanRenderDistrictDetail();
 renderCapitalIndex();
};
/* ===== Capital map stable marker labels ===== */
const __mapStableRender=renderCapitalMap;
renderCapitalMap=function(){
 __mapStableRender();
 document.querySelectorAll('#page-incognito .capitalDistrict').forEach(btn=>{
   const id=btn.dataset.district,def=capitalDistrictDefs[id];
   if(!def)return;
   btn.setAttribute('data-map-label',def.name);
   btn.setAttribute('aria-label','前往'+def.name);
   btn.title=def.name+' · '+def.desc;
 });
};
/* ===== 2026-10 narrative upgrade: secret cases / district intros / better cards ===== */
function ensureSecretCaseSystem(){
  ensureStreetLife();
  const s=state.streetLife;
  if(!Array.isArray(s.caseFiles))s.caseFiles=[];
  if(s.caseSeq==null)s.caseSeq=1;
  if(!s.caseTickKey)s.caseTickKey=streetMonthKey();
}
function districtHeroImage(id){
  const names={palace:"Palace",ministries:"Ministry",academy:"Academy",east:"East",west:"West",temple:"Temple",noble:"Noble",common:"Common",tea:"Tea",clinic:"Clinic",courier:"Courier",dock:"Dock",night:"Night"};
  return plates["place"+names[id]] || eventArt.trade;
}
function districtSceneLine(id){
  const lines={
    palace:'金阶肃穆，宫灯与朱墙之间，每一步都离权力更近。',ministries:'奏牍堆积如山，真正危险的，往往藏在最平静的一笔一划里。',academy:'书声朗朗之外，年轻士子的锋芒与野心同样清晰。',east:'香料、珠玉与舶来珍货一齐流动，最热闹的地方也最容易掩住痕迹。',west:'粮价、布价、铁器、木料，百业的冷暖全写在叫卖声里。',temple:'香火之外，百姓更愿把冤情和秘密托付给神像前的低声祈愿。',noble:'车马不绝、门客穿梭，勋贵府门后面从来不只有家宴。',common:'柴米油盐里最能照见国运，也最容易埋着被忽视的火种。',tea:'一盏茶、一段风闻、一句真假难辨的话，往往就是大案的开头。',clinic:'最先出问题的常不是奏折，而是药方、病人和突然紧俏的药材。',courier:'来自四方的使者与密函在这里交错，一字之差便可能牵动边境。',dock:'漕船、仓单与夜色会告诉你，真正的国计民生藏在什么地方。',night:'灯火越盛，暗巷越深；奇遇、线人、赌徒与麻烦总是一起出现。'
  };
  return lines[id]||'这是皇城里极适合发生故事的一角。';
}
function districtIntelTip(id,d){
  const tips={
    tea:'适合打听风闻、铺设线人，并把可疑消息转交玄镜司继续核验。',ministries:'最容易牵扯官署账册、奏疏改写与朝臣往来，是朝廷大案的重要源头。',noble:'勋贵私宴与车马往来最可能引出结党、私兵与权力交易。',courier:'驿馆的外邦使节与译官最容易把宫外风声带进朝廷和边防。',common:'民坊的不满若持续发酵，最终会以奏疏、弹章甚至民变形式回到朝堂。',east:'商会与豪商往来可能牵出官商勾连，甚至撬动国库与兵饷。',west:'百业行情与行会冲突会逐渐反映到税收、工部和民心上。',academy:'书院舆论能够影响科举、言官和后续朝堂辩论。',temple:'庙会、诉愿和香火钱的去向，往往会变成地方官与豪强的证据线。',clinic:'医馆中的病案和药材流向，可能牵出疫病、囤货、走私与赈灾问题。',dock:'仓单和夜运会进一步连接户部、地方粮道与军需。',night:'夜市最适合追踪匿名线人和黑市消息，但风险也更高。',palace:'回宫意味着把宫外线索带回御前，转化成密议、调查和正式处置。'
  };
  return tips[id]||'这里的见闻可能会和宫中的权力网络形成联系。';
}
function caseSourceBadge(r){return r.targetType==='minister'?'朝臣线索':r.targetType==='country'?'外邦线索':(r.category||'市井线索')}
function caseTrailForRumor(r){
  if(r.targetType==='minister')return '市井风闻 → 玄镜司截查 → 朝堂弹章 / 结党大案';
  if(r.targetType==='country')return '街头情报 → 驿馆核实 → 外交 / 边防议案';
  return '民间异动 → 线人核验 → 御前决定是否立案';
}
function ensureCaseFromRumor(r){
  ensureSecretCaseSystem();
  let c=state.streetLife.caseFiles.find(x=>String(x.rumorId)===String(r.id));
  if(!c){
    c={id:state.streetLife.caseSeq++,rumorId:r.id,title:r.title,category:r.category,targetType:r.targetType||'street',target:r.target||'',
       heat:r.reliability||50,stage:r.verified?'玄镜司核验中':'待核验',progress:r.verified?1:0,courtLink:false,readyForCourt:false,
       image:districtHeroImage(r.targetType==='minister'?'ministries':r.targetType==='country'?'courier':'tea'),history:[`${streetDateText()}：包打听提供线索《${r.title}》。`],lastAdvancedKey:streetMonthKey()};
    state.streetLife.caseFiles.unshift(c); if(state.streetLife.caseFiles.length>16)state.streetLife.caseFiles.length=16;
  }
  return c;
}
function markRumorCaseInvestigating(r){
  const c=ensureCaseFromRumor(r); c.stage='玄镜司核验中'; c.progress=Math.max(c.progress,1); c.heat=Math.max(c.heat,r.reliability||0); c.readyForCourt=false;
  c.history.unshift(`${streetDateText()}：已移交玄镜司立案核验。`);
}
function markRumorCaseResolved(r){
  const c=ensureCaseFromRumor(r); c.progress=Math.max(c.progress,2); c.stage=r.truth?'线索坐实':'虚实参半'; c.readyForCourt=!!r.truth && Math.random()<0.35; c.courtLink=c.readyForCourt;
  c.history.unshift(`${streetDateText()}：${r.truth?'线索被证明大体属实。':'传闻被查出夸张失实。'}`);
}
function advanceSecretCaseMonth(){
  ensureSecretCaseSystem();
  const key=streetMonthKey();
  if(state.streetLife.caseTickKey===key)return;
  state.streetLife.caseTickKey=key;
  state.streetLife.caseFiles.forEach(c=>{
    if(c.stage==='玄镜司核验中'){
      c.progress=Math.min(3,(c.progress||1)+1);
      if(c.progress===2){
        c.stage='牵出宫内关联'; c.courtLink=true; c.history.unshift(`${streetDateText()}：玄镜司回报，宫外线索已牵出宫中关联人物。`);
        addTravelJournal('玄镜司','牵出宫中关联',`由“${c.title}”延伸出的线索开始指向宫中与朝臣网络。`,'案牍');
        addLog(`玄镜司回报：由【${c.title}】延伸出的线索开始牵连宫中。`);
      }else if(c.progress>=3){
        c.stage=Math.random()<0.65?'朝廷大案':'密档归案'; c.readyForCourt=c.stage==='朝廷大案';
        c.history.unshift(`${streetDateText()}：案件发展至${c.stage}阶段。`);
        if(c.readyForCourt && typeof scheduleFollowup==='function')scheduleFollowup('朝廷大案','一条原本源自市井的秘闻，经过玄镜司追查，已升级为足以震动朝局的案件。',1,'court');
      }
    }else if(c.stage==='待核验'&&Math.random()<0.18){
      c.history.unshift(`${streetDateText()}：因为迟迟未核验，线索逐渐散失。`);
    }
  });
}
function openCaseFile(id){
  ensureSecretCaseSystem();
  const c=state.streetLife.caseFiles.find(x=>String(x.id)===String(id)); if(!c)return;
  const text=`【卷宗阶段】${c.stage}\n【线索走向】${c.targetType==='minister'?'已关联朝臣与官署记录。':c.targetType==='country'?'可能牵涉驿馆、外交与边防消息。':'仍需进一步判定是否只是民间流言。'}\n【最近记录】${c.history[0]||'暂无'}\n【后续建议】${c.readyForCourt?'可回宫前往麒麟阁或朝堂议事，让它演变成正式处置。':'可继续交由玄镜司追查，或回宫后在麒麟阁讨论。'}`;
  show(`秘闻卷宗 · ${c.title}`,text,[
    {label:'去玄镜司查看',run:()=>streetOpenPage('intelligence')},
    {label:'去麒麟阁商议',run:()=>streetOpenPage('qilin')},
    {label:'记下卷宗',run:()=>addLog(`你翻阅了秘闻卷宗【${c.title}】。`)},
  ],c.image);
}
function ensureStreetCasePanel(){
  const rumorList=document.getElementById('streetRumorList'); if(!rumorList) return;
  if(!document.getElementById('streetCaseBoardWrap')){
    const wrap=document.createElement('div'); wrap.id='streetCaseBoardWrap'; wrap.className='streetCaseBoardWrap';
    wrap.innerHTML='<div class="streetSectionTitle sectionMinor">秘闻牵连图 · 玄镜司线索板</div><div class="streetCaseSummary" id="streetCaseSummary"></div><div id="streetCaseBoard" class="streetCaseBoard"></div>';
    rumorList.parentNode.insertBefore(wrap, rumorList);
  }
}
function renderStreetCaseBoard(){
  ensureStreetCasePanel(); ensureSecretCaseSystem();
  const sum=document.getElementById('streetCaseSummary'), box=document.getElementById('streetCaseBoard'); if(!sum||!box) return;
  const cases=state.streetLife.caseFiles||[];
  const waiting=cases.filter(c=>c.stage==='待核验').length, intel=cases.filter(c=>String(c.stage).includes('玄镜司')).length, court=cases.filter(c=>c.readyForCourt||String(c.stage).includes('朝廷')).length;
  sum.innerHTML=[['秘闻卷宗',cases.length],['待核验',waiting],['玄镜司追查',intel],['牵出朝案',court]].map(x=>`<div class="sumCell"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('');
  if(!cases.length){box.innerHTML='<div class="streetCaseFile"><div><b>暂无线索板</b><small>先去听雨茶楼、夜市或各城区打听风闻，卷宗会自动在这里归档。</small></div></div>';return;}
  box.innerHTML=cases.slice(0,4).map(c=>`<div class="streetCaseFile"><img src="${c.image}" alt="${c.title}"><div><b>${c.title}</b><small>${c.history[0]||''}</small><div class="streetCaseBadges"><span>${c.stage}</span><span>${caseSourceBadge(c)}</span>${c.readyForCourt?'<span>可入朝议案</span>':''}</div></div><button type="button" data-open-case="${c.id}">查看卷宗</button></div>`).join('');
  box.querySelectorAll('[data-open-case]').forEach(b=>b.addEventListener('click',()=>openCaseFile(b.dataset.openCase)));
}
const __enhancedRenderStreetRumors = renderStreetRumors;
renderStreetRumors=function(){
  const box=document.getElementById('streetRumorList'); if(!box) return; ensureStreetLife(); ensureSecretCaseSystem();
  ensureStreetCasePanel();
  if(!state.streetLife.rumors.length){box.innerHTML='<div class="rumorCard"><div class="rumorInner"><div class="rumorBody"><div class="rumorHead"><b>还没有风闻</b></div><p>去听雨茶楼找包打听，或者在市井事件里碰见线人。后续还可以送往玄镜司，逐步牵出更大的案子。</p></div></div></div>'; renderStreetCaseBoard(); return;}
  box.innerHTML=state.streetLife.rumors.slice(0,10).map(r=>{const img=ensureCaseFromRumor(r).image; return `<div class="rumorCard"><div class="rumorInner"><div class="rumorVisual"><img src="${img}" alt="${r.title}"><div class="rumorStamp">${caseSourceBadge(r)}</div></div><div class="rumorBody"><div class="rumorHead"><b>${r.category} · ${r.title}</b><span>${r.date}</span></div><div class="rumorCaseTrail">${caseTrailForRumor(r)}</div><p>${r.text}</p><div class="rumorMeta"><span>包打听自称可信 ${r.reliability}%</span><span>${r.status}</span>${r.tier==='secret'?'<span>密闻</span>':''}</div><div class="rumorActions"><button class="${r.verified?'verified':''}" data-verify-rumor="${r.id}" ${r.verified?'disabled':''}>${r.verified?'已交核验':'交玄镜司 / 派人核验'}</button><button type="button" class="secondary" data-open-rumor-case="${r.id}">查看卷宗</button></div></div></div></div>`}).join('');
  box.querySelectorAll('[data-verify-rumor]').forEach(b=>b.addEventListener('click',()=>verifyStreetRumor(b.dataset.verifyRumor)));
  box.querySelectorAll('[data-open-rumor-case]').forEach(b=>b.addEventListener('click',()=>{const r=state.streetLife.rumors.find(x=>String(x.id)===String(b.dataset.openRumorCase));if(r)openCaseFile(ensureCaseFromRumor(r).id)}));
  renderStreetCaseBoard();
}
const __enhancedVerifyStreetRumor = verifyStreetRumor;
verifyStreetRumor=function(id){
  ensureStreetLife();
  const r=state.streetLife.rumors.find(x=>String(x.id)===String(id)); if(!r||r.verified) return;
  const beforeState=r.status;
  __enhancedVerifyStreetRumor(id);
  if(r.verified && beforeState!==r.status){
    if(r.status.includes('玄镜司')) markRumorCaseInvestigating(r); else markRumorCaseResolved(r);
  }
  renderStreetCaseBoard();
}
function ensureIntelCaseBoard(){
  const stats=document.getElementById('intelStats'); if(!stats) return;
  let wrap=document.getElementById('intelCaseBoardWrap');
  if(!wrap){ wrap=document.createElement('div'); wrap.id='intelCaseBoardWrap'; wrap.className='intelCaseBoardWrap'; stats.insertAdjacentElement('afterend',wrap); }
}
function renderIntelCaseBoard(){
  ensureIntelCaseBoard(); ensureSecretCaseSystem();
  const wrap=document.getElementById('intelCaseBoardWrap'); if(!wrap) return;
  const cases=(state.streetLife.caseFiles||[]).filter(c=>c.progress>=1).slice(0,6);
  wrap.innerHTML='<div class="intelCaseBoardHead"><b>市井转案 · 玄镜司关联卷宗</b><span>由宫外风闻、驿馆消息和坊间线索导入</span></div><div id="intelCaseBoard" class="intelCaseBoard"></div>';
  const box=wrap.querySelector('#intelCaseBoard');
  if(!cases.length){box.innerHTML='<div class="intelCaseCard"><div><b>暂无关联卷宗</b><small>去听雨茶楼、夜市或各城区收集风闻，再把可疑消息交给玄镜司。</small></div><button type="button" data-jump-incognito="1">去收集线索</button></div>'; box.querySelector('[data-jump-incognito]')?.addEventListener('click',()=>streetOpenPage('incognito')); return;}
  box.innerHTML=cases.map(c=>`<div class="intelCaseCard"><div><b>${c.title}</b><small>当前阶段：${c.stage}。${c.readyForCourt?'此案已经具备回宫入朝讨论的分量。':'仍可继续在玄镜司或麒麟阁追踪。'}</small></div><button type="button" data-open-case="${c.id}">查看卷宗</button></div>`).join('');
  box.querySelectorAll('[data-open-case]').forEach(b=>b.addEventListener('click',()=>openCaseFile(b.dataset.openCase)));
}
const __enhancedRenderIntelligencePage = renderIntelligencePage;
renderIntelligencePage=function(){__enhancedRenderIntelligencePage();renderIntelCaseBoard();}
const __enhancedRenderDistrictDetail = renderDistrictDetail;
renderDistrictDetail=function(){
  const box=document.getElementById('districtDetail'); if(!box) return;
  ensureCapitalMapState();
  const id=activeCapitalDistrict||'tea', def=capitalDistrictDefs[id], d=districtState(id), img=districtHeroImage(id), risk=clamp(def.risk+d.heat), level=districtLevel(d);
  const deepBtn=d.familiarity>=45?'<button type="button" data-district-action="deep">深入暗访</button>':'';
  box.innerHTML=`<div class="districtHeroCard"><div class="districtHeroScene" style="background-image:url('${img}')"><div class="districtGlowTag">${def.tag||'皇城区域'}</div><div class="districtHeroContent"><h4>${def.name}</h4><p>${districtSceneLine(id)}</p></div></div><div class="districtHeroBody"><div class="districtStatsFancy"><div><small>到访次数</small><b>${d.visits}</b></div><div><small>熟悉度</small><b>${d.familiarity}%</b></div><div><small>人脉</small><b>${d.contacts}</b></div><div><small>当前风险</small><b>${risk}%</b></div></div><div class="districtIntelStrip">【地点情报】${def.desc}<br>【探索建议】${districtIntelTip(id,d)}<br>【当前关系】${districtContactText(id,d)}</div><div class="districtActionBar"><button type="button" data-district-action="visit">进入此区</button><button type="button" class="alt" data-district-action="listen">四处听闻</button><button type="button" class="alt" data-district-action="contact">结识人物</button>${deepBtn}</div><div class="districtContactCard"><b>地点信息 · ${level}</b><small>在这里停留越久，越容易出现隐藏人脉、后续事件和与宫内相连的案件。宫外得到的线索，可回宫交由玄镜司继续追查。</small></div></div></div>`;
  box.querySelectorAll('[data-district-action]').forEach(b=>b.addEventListener('click',()=>runDistrictAction(id,b.dataset.districtAction)));
  renderCapitalIndex();
}
function ensureStoryModalChrome(){
  const dlg=document.querySelector('#modal .dialog'); if(!dlg) return;
  dlg.classList.add('gameStoryDialog');
  if(!document.getElementById('eventKicker')){const div=document.createElement('div');div.id='eventKicker';div.className='storyKicker';dlg.insertBefore(div,document.getElementById('eventTitle'));}
  if(!document.getElementById('eventMeta')){const div=document.createElement('div');div.id='eventMeta';div.className='storyMeta';document.getElementById('eventText').insertAdjacentElement('afterend',div);}
  if(!dlg.querySelector('.storyClose')){const btn=document.createElement('button');btn.className='storyClose';btn.type='button';btn.textContent='×';btn.addEventListener('click',()=>document.getElementById('modal')?.classList.remove('show'));dlg.appendChild(btn);}
}
const __enhancedShow = show;
show=function(title,text,choices,imageSrc=""){
  ensureStoryModalChrome();
  __enhancedShow(title,text,choices,imageSrc);
  const kicker=document.getElementById('eventKicker'), meta=document.getElementById('eventMeta'), txt=document.getElementById('eventText'), dlg=document.querySelector('#modal .dialog');
  if(kicker)kicker.textContent=(/玄镜司|卷宗|朝廷大案|风闻/.test(title)?'情报事件':/步入|回到宫城|皇城/.test(title)?'地点剧情':'剧情抉择');
  if(meta)meta.innerHTML=`<span>景元${state.year}年${months[state.month-1]}</span><span>${choices.length||1} 项选择</span><span>${/玄镜司|卷宗|风闻/.test(title)?'秘闻 / 调查':/步入/.test(title)?'城区入场':'事件卡'}</span>`;
  if(txt)txt.textContent=String(text);
  if(dlg)dlg.classList.add('gameStoryDialog');
}
document.getElementById('modal')?.addEventListener('click',e=>{if(e.target&&e.target.id==='modal')e.target.classList.remove('show')});
let __districtIntroLock=false;
const __enhancedRunDistrictAction=runDistrictAction;
runDistrictAction=function(id,action){
  if(action==='visit'&&!__districtIntroLock){
    const def=capitalDistrictDefs[id], d=districtState(id), risk=clamp(def.risk+d.heat), introText=`你来到【${def.name}】。${districtSceneLine(id)}\n\n【当前情报】熟悉度 ${d.familiarity}% / 人脉 ${d.contacts} / 风险 ${risk}%\n【可能收获】${districtIntelTip(id,d)}\n\n进入后会正式触发该地点的剧情与插画。`;
    __districtIntroLock=true;
    show(`步入 ${def.name}`,introText,[
      {label:'进入此区',run:()=>{__districtIntroLock=false;__enhancedRunDistrictAction(id,action);}},
      {label:'改去玄镜司',run:()=>{__districtIntroLock=false;streetOpenPage('intelligence');}},
      {label:'暂且记下此地',run:()=>{__districtIntroLock=false;addLog(`你先在地图上记住了【${def.name}】。`);}}
    ],districtHeroImage(id));
    return;
  }
  __districtIntroLock=false;
  __enhancedRunDistrictAction(id,action);
}
const __incognitoRender = renderIncognito;
renderIncognito=function(){advanceSecretCaseMonth();__incognitoRender();renderStreetCaseBoard();}
const __upgradeUpdate = update;
update=function(){advanceSecretCaseMonth();__upgradeUpdate();}
/* ===== 2026-10 advanced cases + court trial ===== */
function ensureGrandCaseSystem(){
  ensureSecretCaseSystem();
  const s=state.streetLife;
  if(!Array.isArray(s.caseFiles))s.caseFiles=[];
  s.caseFiles.forEach(c=>{
    if(c.phase==null)c.phase=c.readyForCourt?'待上朝':'线索初现';
    if(c.evidence==null)c.evidence=c.progress||0;
    if(!Array.isArray(c.branchUsed))c.branchUsed=[];
    if(c.trialState==null)c.trialState='未开审';
    if(c.culprit==null)c.culprit=(c.targetType==='minister'&&c.target)?c.target:(c.category||'涉案人');
    if(c.followChain==null)c.followChain=[];
  });
}
const districtEntryProfiles={
  tea:{kicker:'茶烟入局',mood:'细雨落檐，茶香与闲话一并浮在空气里。二楼临窗的位置最适合看人，也最适合被人看见。',gain:'容易获得风闻、人脉与包打听线索。'},
  academy:{kicker:'书院风声',mood:'墨香、辩声与年轻士子的锋芒交织在一起。你能感觉到，这里每一场争论都可能在几年后回到朝堂。',gain:'容易结识士子、名臣候选与政策舆论线索。'},
  night:{kicker:'夜市暗线',mood:'灯火之下，人潮把一切都挤得很近；而在巷子更深处，真正值钱的消息从不摆在明面。',gain:'容易遭遇高风险高收益事件，获取黑市与匿名线索。'},
  courier:{kicker:'驿馆来风',mood:'各地方言、使节服饰和驿卒脚步声在此交汇。一封晚到的密函，往往比千军万马更先改写局势。',gain:'容易获得外邦情报、外交风闻与边境消息。'},
  ministries:{kicker:'奏牍迷雾',mood:'卷宗堆满案几，墨痕未干，真正危险的往往不是明面上的弹劾，而是被故意遗漏的一行字。',gain:'容易牵出账册、官署、朝臣与大案线索。'},
  noble:{kicker:'勋贵私宴',mood:'朱门深院车马不息，笑声里藏着试探，酒盏后面藏着交易。',gain:'容易发现结党、门客、私宴与权力网络线索。'},
  common:{kicker:'坊间冷暖',mood:'柴米油盐、人情冷暖，百姓的怨与喜都写在最平常的对话里。',gain:'容易发现民生异常、税赋问题与民心变化。'},
  clinic:{kicker:'药香疑云',mood:'药柜、方签与病人的低语构成了另一种朝局。若某味药突然缺失，背后多半不只是医馆自己的事。',gain:'容易牵出疫情、药材、赈灾与走私线索。'},
  dock:{kicker:'江面夜航',mood:'桅杆、仓单、夜火与搬运号子交织在一起。看似普通的一趟船，可能载着国库、军粮，也可能载着秘密。',gain:'容易获得漕运、仓储、军需与走私线索。'}
};
function caseSeverity(c){return Math.max(1,Math.min(5,Math.ceil((c.evidence||0)/2)+(c.targetType==='minister'?1:0)+(c.targetType==='country'?1:0)))}
function casePhaseText(c){return c.verdict?('已结案 · '+c.verdict):c.phase||c.stage||'线索初现'}
function updateCaseDerived(c){
  c.severity=caseSeverity(c);
  if(c.verdict){c.phase='已结案';c.readyForCourt=false;return;}
  if((c.evidence||0)>=7){c.phase='待上朝';c.readyForCourt=true; c.trialState='待御前审理';}
  else if((c.evidence||0)>=5){c.phase='追查完成'; c.readyForCourt=true; c.trialState='待御前审理';}
  else if((c.evidence||0)>=3){c.phase='牵出宫中关联'; c.courtLink=true;}
  else if((c.evidence||0)>=1){c.phase='玄镜司追查中';}
  else c.phase='线索初现';
}
function addCaseHistory(c,msg){c.history.unshift(`${streetDateText()}：${msg}`); if(c.history.length>8)c.history.length=8;}
function ensureCaseFromRumorAdvanced(r){const c=ensureCaseFromRumor(r); ensureGrandCaseSystem(); updateCaseDerived(c); return c;}
function caseActionCost(branch){return {ledger:90,tail:70,letters:110,mole:130}[branch]||80}
function caseBranchLabel(branch){return {ledger:'追查账册',tail:'跟踪线人',letters:'监听书信',mole:'宫中内应'}[branch]||'继续调查'}
function branchOutcomeText(c,branch,good){
  const culprit=c.culprit||'涉案人';
  const map={
    ledger: good?`玄镜司在账册中找到多处异常往来，几笔银钱最终都指向【${culprit}】一系。`:`账册被人提前动过手脚，只能找到零散数字，但仍说明此事并不简单。`,
    tail: good?`线人一路尾随，确认有人在夜里把消息送进了【${culprit}】府邸。`:`线人被甩开了，但仍记下了接头地点与衣着特征。`,
    letters: good?`截获的密函里出现了与【${culprit}】相关的暗语与名单，案件一下子变得更重。`:`信件内容过于隐晦，只能看出有人在刻意遮掩真实往来。`,
    mole: good?`宫中内应递出一张小笺，证明宫内确有人替【${culprit}】递送口风。`:`内应只带回半截情报，但足以证明宫里并非铁板一块。`
  };
  return map[branch]||'调查继续推进。';
}
function investigateCaseBranch(caseId,branch){
  ensureGrandCaseSystem();
  const c=state.streetLife.caseFiles.find(x=>String(x.id)===String(caseId)); if(!c)return;
  if(c.verdict){addLog(`卷宗【${c.title}】已经结案。`); return;}
  if(c.branchUsed.includes(branch)){addLog(`这条线【${caseBranchLabel(branch)}】本轮已经查过了。`); return;}
  const cost=caseActionCost(branch);
  if(state.treasury<cost){addLog(`国库不足，无法安排【${caseBranchLabel(branch)}】。`); return;}
  if(state.actions>=state.maxActions){addLog('本月行动力已耗尽，无法追加调查。'); return;}
  state.treasury-=cost; state.actions++; c.branchUsed.push(branch);
  const gain=(Math.random()<0.58?2:1)+(branch==='mole'?1:0)+(branch==='letters'&&c.targetType==='minister'?1:0);
  c.evidence=(c.evidence||0)+gain; c.progress=Math.max(c.progress||0,c.evidence);
  c.stage='玄镜司追查中'; c.trialState='玄镜司调查进行中';
  c.followChain.push(branch);
  addCaseHistory(c,branchOutcomeText(c,branch,gain>=2));
  updateCaseDerived(c);
  addTravelJournal('玄镜司',caseBranchLabel(branch),`针对“${c.title}”展开了【${caseBranchLabel(branch)}】，当前证据强度 ${c.evidence}。`,'案牍');
  if(c.readyForCourt)addLog(`【${c.title}】已具备上朝审理条件。`); else addLog(`玄镜司推进了卷宗【${c.title}】的${caseBranchLabel(branch)}。`);
  update();
}
function showCourtTrial(caseId){
  ensureGrandCaseSystem();
  const c=state.streetLife.caseFiles.find(x=>String(x.id)===String(caseId)); if(!c)return;
  updateCaseDerived(c);
  const base=`【案件阶段】${casePhaseText(c)}\n【涉案关键】${c.culprit||'待定'}\n【证据强度】${c.evidence||0} / 7\n【追查路径】${(c.followChain||[]).map(caseBranchLabel).join('、')||'尚无'}\n\n【朝议摘要】${c.readyForCourt?'此案已可提上朝廷，御前可决定先弹劾、抄家追赃，或流放其人。':'证据尚不充足，还需要继续交由玄镜司追查。'}`;
  if(!c.readyForCourt){show(`朝议预览 · ${c.title}`,base,[{label:'继续交玄镜司追查',run:()=>streetOpenPage('intelligence')},{label:'暂缓审理',run:()=>addLog(`你决定暂缓处理卷宗【${c.title}】。`)}],c.image);return;}
  show(`御前审理 · ${c.title}`,base,[
    {label:'朝堂弹劾',run:()=>resolveCourtCase(c,'弹劾')},
    {label:'抄家追赃',run:()=>resolveCourtCase(c,'抄家')},
    {label:'流放边地',run:()=>resolveCourtCase(c,'流放')},
    {label:'暂缓审理',run:()=>{c.trialState='押后再议';addLog(`你将【${c.title}】押后再议。`)}}
  ],c.image);
}
function resolveCourtCase(c,verdict){
  c.verdict=verdict; c.trialState='已审结'; updateCaseDerived(c);
  let result='';
  if(verdict==='弹劾'){state.prestige=clamp(state.prestige+3); state.people=clamp(state.people+2); result='你在朝上公开弹劾涉案之人，百官震动，朝局短期内趋于肃正。';}
  else if(verdict==='抄家'){state.treasury+=Math.round(180+40*(c.evidence||0)); state.prestige=clamp(state.prestige+2); result='你下令抄家追赃，查没财物充入国库，朝野一时噤声。';}
  else if(verdict==='流放'){state.prestige=clamp(state.prestige+2); state.army=clamp(state.army+1); result='你将涉案者流放边地，以儆效尤，也借此稳住了一部分军心。';}
  addCaseHistory(c,`御前审理后，案件被裁定为【${verdict}】。`);
  addTravelJournal('朝廷','大案审结',`卷宗“${c.title}”最终被御前裁定为【${verdict}】。${result}`,'朝案');
  addLog(`朝廷大案【${c.title}】已审结：${verdict}。`);
}
function ensureMapCaseArchive(){
  const shell=document.querySelector('#page-incognito .capitalMapShell'); if(!shell)return;
  let wrap=document.getElementById('mapCaseArchive');
  if(!wrap){wrap=document.createElement('div'); wrap.id='mapCaseArchive'; wrap.className='mapCaseArchive'; shell.insertAdjacentElement('afterend',wrap);}
}
function renderMapCaseArchive(){
  ensureMapCaseArchive(); ensureGrandCaseSystem();
  const wrap=document.getElementById('mapCaseArchive'); if(!wrap) return;
  const cases=(state.streetLife.caseFiles||[]).slice(0,4);
  wrap.innerHTML='<div class="mapCaseArchiveHead"><div><b>秘闻案牍 · 宫外风声与朝堂牵连</b><small>这里会显示你最近掌握的秘闻卷宗。宫外风闻可以送入玄镜司调查，最终升级为朝廷大案。</small></div><div class="capitalMapMode">玄镜司连线中</div></div><div class="mapCaseArchiveGrid"><div id="mapCaseList" class="mapCaseList"></div><div class="mapCaseSidebar"><div class="mapCaseTipCard"><b>朝廷大案流程</b><small>真正的大案会经历完整流程，并在后续产生蝴蝶效应。</small><div class="mapCaseTimeline"><div class="step">① 立案：听风闻、买密闻、在城区深入暗访，形成卷宗</div><div class="step">② 追查：玄镜司可用【账册 / 线人 / 书信 / 内应】四条线并行调查</div><div class="step">③ 上朝廷：证据足够后可御前审理，正式升格为朝堂大案</div><div class="step">④ 处置：弹劾 / 抄家 / 流放，不同裁决会影响国库、威望与后续事件</div></div></div><div class="mapCaseTipCard"><b>你现在可以做什么</b><ul><li>在听雨茶楼与夜市打听更危险的消息</li><li>在六部官署、朱雀坊寻找官场或勋贵线索</li><li>把可疑卷宗送去玄镜司继续立案调查</li><li>证据足够时，直接把案子带上朝廷</li></ul></div></div></div>';
  const list=wrap.querySelector('#mapCaseList');
  if(!cases.length){list.innerHTML='<div class="mapCaseItem"><div><b>暂未掌握秘闻卷宗</b><p>目前地图下方还是空的，等你在茶楼、夜市、驿馆或官署找到风闻后，这里就会自动显示案件进展。</p></div></div>'; return;}
  list.innerHTML=cases.map(c=>`<div class="mapCaseItem"><img src="${c.image}" alt="${c.title}"><div><b>${c.title}</b><small>${c.history[0]||'暂无记录'}</small><p>${c.readyForCourt?'此案已经可以上朝廷处理。':'这条线索仍在推进之中，继续调查可以把它升级为朝廷大案。'}</p><div class="mapCaseMeta"><span>${casePhaseText(c)}</span><span>证据 ${c.evidence||0}/7</span><span>等级 ${c.severity||1}</span></div><div class="mapCaseActions"><button type="button" data-map-open-case="${c.id}">查看卷宗</button><button type="button" class="alt" data-map-intel-case="${c.id}">送玄镜司</button>${c.readyForCourt?`<button type="button" data-map-court-case="${c.id}">上朝廷</button>`:''}</div></div></div>`).join('');
  list.querySelectorAll('[data-map-open-case]').forEach(b=>b.addEventListener('click',()=>openCaseFile(b.dataset.mapOpenCase)));
  list.querySelectorAll('[data-map-intel-case]').forEach(b=>b.addEventListener('click',()=>{streetOpenPage('intelligence'); setTimeout(()=>openCaseFile(b.dataset.mapIntelCase),0)}));
  list.querySelectorAll('[data-map-court-case]').forEach(b=>b.addEventListener('click',()=>showCourtTrial(b.dataset.mapCourtCase)));
}
const __prevEnsureCaseFromRumor = ensureCaseFromRumor;
ensureCaseFromRumor=function(r){const c=__prevEnsureCaseFromRumor(r); ensureGrandCaseSystem(); updateCaseDerived(c); return c;}
const __prevMarkInvestigating = markRumorCaseInvestigating;
markRumorCaseInvestigating=function(r){__prevMarkInvestigating(r); const c=ensureCaseFromRumor(r); c.evidence=Math.max(c.evidence||0,1); c.phase='立案追查'; c.trialState='玄镜司调查进行中'; updateCaseDerived(c);}
const __prevMarkResolved = markRumorCaseResolved;
markRumorCaseResolved=function(r){__prevMarkResolved(r); const c=ensureCaseFromRumor(r); c.evidence=Math.max(c.evidence||0,r.truth?3:1); if(r.truth)addCaseHistory(c,'初步核验显示此案并非空穴来风。'); updateCaseDerived(c);}
const __prevOpenCaseFile = openCaseFile;
openCaseFile=function(id){
  ensureGrandCaseSystem();
  const c=state.streetLife.caseFiles.find(x=>String(x.id)===String(id)); if(!c)return; updateCaseDerived(c);
  const text=`【卷宗阶段】${casePhaseText(c)}\n【证据强度】${c.evidence||0} / 7\n【涉案人物】${c.culprit||'待定'}\n【最近记录】${c.history[0]||'暂无'}\n【后续建议】${c.readyForCourt?'可直接上朝廷审理，或先回麒麟阁密议。':'继续交给玄镜司，选择不同调查分支，把它逐步升级成真正的大案。'}`;
  const choices=[
    {label:'去玄镜司查看',run:()=>streetOpenPage('intelligence')},
    {label:'去麒麟阁商议',run:()=>streetOpenPage('qilin')},
    c.readyForCourt?{label:'直接上朝廷',run:()=>showCourtTrial(c.id)}:{label:'继续记档',run:()=>addLog(`你继续保存卷宗【${c.title}】。`)},
  ];
  show(`秘闻卷宗 · ${c.title}`,text,choices,c.image);
}
const __prevRenderIntelCaseBoard = renderIntelCaseBoard;
renderIntelCaseBoard=function(){
  ensureIntelCaseBoard(); ensureGrandCaseSystem();
  const wrap=document.getElementById('intelCaseBoardWrap'); if(!wrap) return;
  const cases=(state.streetLife.caseFiles||[]).filter(c=>(c.evidence||0)>=1 && !c.verdict).slice(0,8);
  wrap.innerHTML='<div class="intelCaseBoardHead"><b>市井转案 · 玄镜司调查中枢</b><span>同一卷宗可从不同分支调查，证据充足后可直接上朝廷</span></div><div id="intelCaseBoard" class="intelCaseBoard"></div>';
  const box=wrap.querySelector('#intelCaseBoard');
  if(!cases.length){box.innerHTML='<div class="intelCaseCard"><div><b>暂无关联卷宗</b><small>先去茶楼、夜市、驿馆等处收集风闻，再把可疑消息交给玄镜司。</small></div><div class="intelCaseFooter"><button type="button" data-jump-incognito="1">去收集线索</button></div></div>'; box.querySelector('[data-jump-incognito]')?.addEventListener('click',()=>streetOpenPage('incognito')); return;}
  box.innerHTML=cases.map(c=>`<div class="intelCaseCard"><div class="intelCaseTop"><div><strong>${c.title}</strong><small>当前阶段：${casePhaseText(c)}。${c.readyForCourt?'证据已经足够，可御前审理。':'继续选择分支调查，逐步锁定真正的涉案链。'}</small><div class="intelEvidence"><span>证据 ${c.evidence||0}/7</span><span>涉案人：${c.culprit||'待定'}</span><span>严重度 ${c.severity||1}</span></div></div></div><div class="intelCaseBranchRow"><button type="button" data-case-branch="${c.id}|ledger">追查账册</button><button type="button" data-case-branch="${c.id}|tail">跟踪线人</button><button type="button" data-case-branch="${c.id}|letters">监听书信</button><button type="button" data-case-branch="${c.id}|mole">宫中内应</button></div><div class="intelCaseFooter"><button type="button" data-open-case="${c.id}">查看卷宗</button>${c.readyForCourt?`<button type="button" data-court-case="${c.id}">上朝廷</button>`:''}</div></div>`).join('');
  box.querySelectorAll('[data-case-branch]').forEach(b=>b.addEventListener('click',()=>{const [id,br]=b.dataset.caseBranch.split('|'); investigateCaseBranch(id,br)}));
  box.querySelectorAll('[data-open-case]').forEach(b=>b.addEventListener('click',()=>openCaseFile(b.dataset.openCase)));
  box.querySelectorAll('[data-court-case]').forEach(b=>b.addEventListener('click',()=>showCourtTrial(b.dataset.courtCase)));
}
function upgradeStoryModalSplit(){
  const dlg=document.querySelector('#modal .dialog'); if(!dlg) return;
  let content=dlg.querySelector('.storyContentCol');
  if(!content){
    content=document.createElement('div'); content.className='storyContentCol';
    const kicker=document.getElementById('eventKicker'), title=document.getElementById('eventTitle'), text=document.getElementById('eventText'), meta=document.getElementById('eventMeta');
    if(kicker) content.appendChild(kicker); if(title) content.appendChild(title); if(text) content.appendChild(text); if(meta) content.appendChild(meta);
    const img=document.getElementById('eventImage'), choices=document.getElementById('choices');
    if(img) img.insertAdjacentElement('afterend',content);
    if(choices) dlg.appendChild(choices);
  }
  const img=document.getElementById('eventImage');
  if(img && img.style.display!=='none' && img.getAttribute('src')) dlg.classList.add('storySplit'); else dlg.classList.remove('storySplit');
}
const __prevShowForSplit = show;
show=function(title,text,choices,imageSrc=""){
  __prevShowForSplit(title,text,choices,imageSrc);
  ensureStoryModalChrome(); upgradeStoryModalSplit();
}
const __prevRunDistrictAction2 = runDistrictAction;
runDistrictAction=function(id,action){
  if(action==='visit'&&!__districtIntroLock){
    const def=capitalDistrictDefs[id], d=districtState(id), risk=clamp(def.risk+d.heat), pf=districtEntryProfiles[id]||{};
    const introText=`${pf.mood||districtSceneLine(id)}\n\n【当前情报】熟悉度 ${d.familiarity}% / 人脉 ${d.contacts} / 风险 ${risk}%\n【区域收益】${pf.gain||districtIntelTip(id,d)}\n【进入提示】不同区域会触发不同的专属事件和后续线索。`;
    __districtIntroLock=true;
    show(`${pf.kicker||'步入'} · ${def.name}`,introText,[
      {label:'进入此区',run:()=>{__districtIntroLock=false;__enhancedRunDistrictAction(id,action);}},
      {label:'改去玄镜司',run:()=>{__districtIntroLock=false;streetOpenPage('intelligence');}},
      {label:'暂且退下',run:()=>{__districtIntroLock=false;addLog(`你暂未进入【${def.name}】。`)}}
    ],districtHeroImage(id));
    return;
  }
  __districtIntroLock=false;
  __prevRunDistrictAction2(id,action);
}
const __prevRenderIncognito2 = renderIncognito;
renderIncognito=function(){advanceSecretCaseMonth(); ensureGrandCaseSystem(); __prevRenderIncognito2(); renderStreetCaseBoard(); renderMapCaseArchive();}
const __prevUpdate2 = update;
update=function(){advanceSecretCaseMonth(); ensureGrandCaseSystem(); __prevUpdate2(); if(document.getElementById('page-incognito')?.classList.contains('active')||document.getElementById('page-incognito')?.style.display!=='none'){renderMapCaseArchive();} renderIntelCaseBoard();}
/* ==== Royal court case-trials V2 ==== */
uiPageMeta.cases={icon:'⚖',eyebrow:'ROYAL COURT · GRAND TRIALS',title:'御前审案',sub:'从市井风闻到玄镜司密档，再到三司会审与御前裁决。'};
let selectedRoyalCaseId=null;
const caseBranchesV2=[
 {code:'ledger',name:'追查账册',desc:'从户部和商号资金往来中核验线索',icon:'📜'},
 {code:'tail',name:'跟踪线人',desc:'沿可疑人物的夜间行踪寻找接头人',icon:'👣'},
 {code:'letters',name:'监听书信',desc:'寻找往来密函与隐藏名单',icon:'✉'},
 {code:'mole',name:'宫中内应',desc:'从宫中名册和内廷耳目寻找联系',icon:'♜'}
];
function royalCaseEsc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function ensureRoyalTrialState(){
 ensureGrandCaseSystem();
 const s=state.streetLife;
 if(!Array.isArray(s.trialAftershocks))s.trialAftershocks=[];
 if(!s.trialLastMonth)s.trialLastMonth=streetMonthKey();
 if(!Array.isArray(s.caseInvestigations))s.caseInvestigations=[];
 s.caseFiles.forEach(c=>{
  if(!Array.isArray(c.evidenceCards))c.evidenceCards=[];
  if(!Array.isArray(c.branchUsed))c.branchUsed=[];
  if(!Array.isArray(c.history))c.history=[];
  if(!Array.isArray(c.followChain))c.followChain=[];
  if(typeof c.evidence!=='number')c.evidence=c.progress||0;
  if(c.verdict)c.readyForCourt=false;
  if(c.rumorId!=null&&!c.evidenceCards.some(x=>x.code==='rumor')){
   c.evidenceCards.unshift({code:'rumor',name:'市井线索',note:'初始来自民间风闻，尚需多个来源核对。',verified:false});
  }
 });
}
function seekRoyalCase(id){
 ensureRoyalTrialState();
 return state.streetLife.caseFiles.find(c=>String(c.id)===String(id));
}
function showRoyalTrial(id){
 ensureRoyalTrialState();
 selectedRoyalCaseId=id||selectedRoyalCaseId||state.streetLife.caseFiles[0]?.id||null;
 streetOpenPage('cases');
 // Older scene-transition logic is asynchronous; render once more after transition.
 setTimeout(()=>renderRoyalTrialsPage(),220);
}
function royalCaseCountStatus(){
 const a=state.streetLife.caseFiles;
 return [a.length,a.filter(x=>!x.verdict&&!x.readyForCourt).length,a.filter(x=>!x.verdict&&x.readyForCourt).length,a.filter(x=>!!x.verdict).length];
}
function royalEvidenceNodes(c){
 const branchOut=caseBranchesV2.map(x=>{
  const running=state.streetLife.caseInvestigations.find(op=>String(op.caseId)===String(c.id)&&op.branch===x.code);
  const done=c.branchUsed.includes(x.code);
  const oldNote=c.evidenceCards.find(v=>v.code===x.code);
  return `<div class="trialEvidenceNode ${done?'done':running?'pending':''}"><span class="dot">${x.icon}</span><b>${x.name}</b><small>${done?(oldNote?.note||'已有调查材料。'):running?`玄镜司行动中，还需 ${running.months} 个月`:'尚未追查：'+x.desc}</small></div>`;
 });
 return `<div class="trialEvidenceTree">${branchOut.join('')}</div>`;
}
function royalHearingOpinions(c){
 const mi=state.ministers||[];
 const finance=mi.slice().sort((a,b)=>advisorAttrs(b).admin-advisorAttrs(a).admin)[0];
 const upright=mi.slice().sort((a,b)=>advisorAttrs(b).integrity-advisorAttrs(a).integrity)[0];
 const military=mi.slice().sort((a,b)=>advisorAttrs(b).strategy-advisorAttrs(a).strategy)[0];
 return [
  {title:`大理寺卿${finance?' · '+finance.name:''}`,text:c.evidence>=6?'账册及证人证言已有一定互证，可考虑正式传唤涉案人。':'孤证难立，若贸然处置，易伤朝廷法度。'},
  {title:`御史台${upright?' · '+upright.name:''}`,text:c.evidence>=5?'此案足以公开讨论，但量刑仍应区别首犯与从犯。':'朝中可以先行核查，不宜因几句风闻就定为罪案。'},
  {title:`麒麟阁${military?' · '+military.name:''}`,text:c.targetType==='minister'?'若涉及朝臣，务必查清其党羽与军权关系，防止株连无辜。':c.targetType==='country'?'此案还可能牵涉外交，判词需兼顾列国关系。':'既要顾及百姓观感，也要防止地方豪强借势。'}
 ];
}
function renderRoyalTrialsPage(){
 const el=document.getElementById('royalCaseList'); if(!el)return;
 ensureRoyalTrialState();
 const cases=state.streetLife.caseFiles;
 const counts=royalCaseCountStatus();
 const stats=document.getElementById('royalCaseStats');
 if(stats)stats.innerHTML=[['全部卷宗',counts[0]],['侦查中',counts[1]],['待会审',counts[2]],['已结案',counts[3]]].map(([lab,n])=>`<div class="trialDashCell"><small>${lab}</small><b>${n}</b></div>`).join('');
 if(!cases.length){el.innerHTML='<div class="casePendingTile">暂无朝廷卷宗。<br>请先去皇城的茶楼或夜市打听消息。</div>';
   ['royalCaseHero','royalEvidenceTree','royalHearing','royalVerdictActions'].forEach(id=>{const e=document.getElementById(id);if(e)e.innerHTML=id==='royalCaseHero'?'<div class="casePendingTile">市井有风声，朝廷才有案卷。<br>先到皇城寻线，再将秘闻送玄镜司核验。<div style="margin-top:13px"><button class="trialNavigate" data-royal-go="incognito">🏯 前往皇城</button></div></div>':''});
   document.querySelector('[data-royal-go]')?.addEventListener('click',()=>streetOpenPage('incognito'));return;}
 if(!cases.some(c=>String(c.id)===String(selectedRoyalCaseId)))selectedRoyalCaseId=cases[0].id;
 el.innerHTML=cases.map(c=>`<button class="trialDocketItem ${String(c.id)===String(selectedRoyalCaseId)?'selected':''}" data-select-royal="${c.id}"><b>${royalCaseEsc(c.title)}</b><small>${royalCaseEsc(c.verdict?'已结案 · '+c.verdict:c.readyForCourt?'可上朝廷':casePhaseText(c))} · ${c.evidence||0}/7 证据</small></button>`).join('');
 el.querySelectorAll('[data-select-royal]').forEach(b=>b.addEventListener('click',()=>{selectedRoyalCaseId=b.dataset.selectRoyal;renderRoyalTrialsPage()}));
 const c=seekRoyalCase(selectedRoyalCaseId);if(!c)return;
 const intro=document.getElementById('royalCaseHero');
 intro.innerHTML=`<div class="trialHero"><img src="${c.image||districtHeroImage('ministries')}" alt="案件场景"><div class="trialHeroCopy"><span class="sub">CONFIDENTIAL ARCHIVE · THE EMPEROR'S EYES ONLY</span><h4>${royalCaseEsc(c.title)}</h4><p>${royalCaseEsc(c.history[0]||'卷宗已经立案，等待更多调查资料。')}</p><div class="trialCaseIndicators"><span>阶段：${royalCaseEsc(c.verdict?'已审结':c.readyForCourt?'待上朝':casePhaseText(c))}</span><span>证据 ${c.evidence||0}/7</span><span>涉及：${royalCaseEsc(c.culprit||'待定')}</span></div></div></div>`;
 document.getElementById('royalEvidenceTree').innerHTML=royalEvidenceNodes(c);
 document.getElementById('royalHearing').innerHTML=`<div class="trialWitnessGrid">${royalHearingOpinions(c).map(x=>`<div class="trialWitness"><b>${royalCaseEsc(x.title)}</b><small>${royalCaseEsc(x.text)}</small></div>`).join('')}</div>`;
 const actions=document.getElementById('royalVerdictActions');
 if(c.verdict){actions.innerHTML=`<div class="trialVerdictBar"><p>【大晟律令 · 判词已存档】最终裁定：<b>${royalCaseEsc(c.verdict)}</b>。后续宫廷与民间反应将按月发展。</p><button class="trialNavigate" data-trial-go="intelligence">去玄镜司查看其余卷宗</button></div>`;}
 else actions.innerHTML=`<div class="trialVerdictBar"><p>${c.readyForCourt?'本案已达到御前会审门槛。弹劾、抄家、流放或赦免都可能引发长期后果，尤其要注意错判风险。':'本案尚缺足够佐证。可以从玄镜司继续调查，也可以暂缓审理，避免草率定罪。'} 四条调查分支均需耗费金钱与行动力，且需要等待月度结案报告。</p><div class="trialVerdictButtons"><button data-trial-go="intelligence">◈ 去玄镜司调查</button><button data-trial-verdict="弹劾" ${c.readyForCourt?'':'disabled'}>朝堂弹劾</button><button data-trial-verdict="抄家" ${c.readyForCourt?'':'disabled'}>抄家追赃</button><button data-trial-verdict="流放" ${c.readyForCourt?'':'disabled'}>流放边地</button><button class="alt" data-trial-verdict="赦免" ${c.readyForCourt?'':'disabled'}>疑罪从宽</button><button class="alt" data-trial-postpone="1">暂缓审理</button></div></div>`;
 actions.querySelectorAll('[data-trial-go]').forEach(b=>b.addEventListener('click',()=>streetOpenPage(b.dataset.trialGo)));
 actions.querySelectorAll('[data-trial-verdict]').forEach(b=>b.addEventListener('click',()=>previewRoyalVerdict(c.id,b.dataset.trialVerdict)));
 actions.querySelectorAll('[data-trial-postpone]').forEach(b=>b.addEventListener('click',()=>{c.trialState='押后再议';addLog(`御前宣布卷宗《${c.title}》暂缓审理。`);renderRoyalTrialsPage()}));
 const entries=(c.history||[]).slice(0,6);
 actions.insertAdjacentHTML('beforeend',`<div class="trialHistory"><h5>📜 卷宗流转记录</h5>${entries.map(h=>`<p>◇ ${royalCaseEsc(h)}</p>`).join('')||'<p>◇ 尚无调查记录</p>'}</div>`);
}
function previewRoyalVerdict(id,verdict){
 const c=seekRoyalCase(id);if(!c||!c.readyForCourt||c.verdict)return;
 const caution=verdict==='赦免'?'若案情严重，贸然宽释也可能损及朝廷威信。':'证据不足时强行定罪可能伤害无辜，也会让朝臣借题发挥。';
 show(`御前定谳 · ${verdict}`,`朝中三司已会同审理《${c.title}》。\n证据强度：${c.evidence}/7；涉案关键：${c.culprit}。\n\n${caution}\n\n此决定将写进史册，并触发后续朝臣、地方和宫闱的连锁反应。`,[
 {label:`朱笔裁定：${verdict}`,run:()=>resolveCourtCase(c,verdict)},
 {label:'收回御笔，继续调查',run:()=>addLog('皇帝决定先收回御笔，暂不定谳。')}
 ],c.image);
}
const __previousRoyalVerdict=resolveCourtCase;
resolveCourtCase=function(c,verdict){
 if(!c||c.verdict||!c.readyForCourt)return;
 ensureRoyalTrialState();
 const rumor=state.streetLife.rumors.find(x=>String(x.id)===String(c.rumorId));
 const truthKnown=rumor?rumor.truth!==false:true;
 const evidence=c.evidence||0;
 const correct=truthKnown || evidence>=8;
 if(verdict==='赦免'){
  c.verdict='疑罪从宽'; c.trialState='已审结'; c.phase='已结案'; c.readyForCourt=false;
  if(truthKnown){state.prestige=clamp(state.prestige-2); state.people=clamp(state.people-1)}
  else {state.prestige=clamp(state.prestige+2);state.people=clamp(state.people+2)}
 }else{
  __previousRoyalVerdict(c,verdict);
  if(!correct){state.prestige=clamp(state.prestige-8);state.people=clamp(state.people-5);addLog(`朝野有人质疑卷宗《${c.title}》判决失当，帝王威望与民心受到冲击。`)}
 }
 c.finalTruth=truthKnown; c.finalEvidence=evidence;
 addCaseHistory(c,`御前判词：${c.verdict}。旧案至此暂结，但余波未止。`);
 if(typeof scheduleFollowup==='function')scheduleFollowup(`${c.title} · 判决余波`,`你作出的【${c.verdict}】判词在民间与朝堂持续引发议论。`,2,'court');
 const which=verdict==='弹劾'?'faction':verdict==='抄家'?'property':verdict==='流放'?'family':'return';
 state.streetLife.trialAftershocks.push({caseId:c.id,name:c.title,verdict,kind:which,months:1+Math.floor(Math.random()*2),step:0,correct});
 state.streetLife.trialAftershocks.push({caseId:c.id,name:c.title,verdict,kind:'palace',months:3+Math.floor(Math.random()*2),step:1,correct});
 addTravelJournal('御前审案','大理寺会审',`御前裁定【${verdict}】：《${c.title}》后续朝局发展仍待观察。`,'朝廷');
 update();
}
function processRoyalAftershocks(){
 ensureRoyalTrialState();
 const s=state.streetLife,key=streetMonthKey();
 if(s.trialLastMonth===key)return;
 s.trialLastMonth=key;
 const due=[],remaining=[];
 s.trialAftershocks.forEach(x=>{x.months--;if(x.months<=0)due.push(x);else remaining.push(x)});
 s.trialAftershocks=remaining;
 due.forEach(x=>{
  const label=x.step===0?`朝堂风向 · ${x.name}`:`宫闱回响 · ${x.name}`;
  if(x.step===0){
    if(x.correct){state.prestige=clamp(state.prestige+2);state.people=clamp(state.people+1);addLog(`大案余波：${x.name}一案审结后，朝堂风纪稍见改善。`)}
    else {state.prestige=clamp(state.prestige-3);state.people=clamp(state.people-2);addLog(`大案余波：${x.name}一案持续遭到质疑，部分官员请求复核。`)}
  }else{
    const c=seekRoyalCase(x.caseId);
    if(x.correct){state.treasury+=80;addLog('旧案影响：新的官吏清查推动了部分亏空归还。')}
    else {state.prestige=clamp(state.prestige-2);addLog('旧案影响：宫里外传来相关人员要求平反的消息。')}
    if(c)addCaseHistory(c,`后续消息：${x.correct?'判决获得更多佐证，朝野议论逐渐平息。':'有人递上复核申诉，风波尚未完全结束。'}`);
  }
  addTravelJournal(x.step===0?'朝堂':'宫中',label,x.correct?'判词影响扩散，但朝中局势尚能稳定。':'旧案引发质疑，部分相关人物开始重新行动。','案后');
 });
}
function royalBranchStart(id,branch){
 ensureRoyalTrialState();
 const c=seekRoyalCase(id);if(!c||c.verdict)return;
 if(c.branchUsed.includes(branch)){addLog('这一条调查线已经完成取证。');return}
 if(state.streetLife.caseInvestigations.some(x=>String(x.caseId)===String(c.id)&&x.branch===branch)){addLog('这条调查线已有密探正在执行。');return}
 const costs={ledger:90,tail:70,letters:110,mole:130};const cost=costs[branch]||80;
 if(state.treasury<cost){addLog(`调查需要 ${cost} 金。`);return}
 if(state.actions>=state.maxActions){addLog('本月行动力已经用完，无法追加调查。');return}
 const intel=state.intelligence||{};
 const maxOps=Math.max(1,2+(intel.level||1));
 if(state.streetLife.caseInvestigations.length+(intel.operations||[]).length>=maxOps){addLog('玄镜司密探行动已经达到上限。');return}
 state.treasury-=cost;state.actions++;
 const months=Math.max(1,2-((intel.level||1)>=3?1:0));
 state.streetLife.caseInvestigations.push({caseId:c.id,branch,months,total:months,created:streetMonthKey()});
 addCaseHistory(c,`玄镜司派出密探进行【${caseBranchLabel(branch)}】，预计 ${months} 个月。`);
 c.stage='玄镜司追查中';
 addLog(`玄镜司展开【${caseBranchLabel(branch)}】，密探将在未来 ${months} 个月回报。`);
 update();
}
function completeRoyalInvestigation(op){
 const c=seekRoyalCase(op.caseId);if(!c||c.verdict)return;
 const r=state.streetLife.rumors.find(x=>String(x.id)===String(c.rumorId));
 const valid=r?r.truth!==false:Math.random()>.25;
 const intelLevel=state.intelligence?.level||1;
 const reliable=Math.random()<.48+intelLevel*.08;
 const points=valid?(reliable?3:2):(reliable?1:2);
 c.evidence=(c.evidence||0)+points;
 c.progress=Math.max(c.progress||0,c.evidence);
 if(!c.branchUsed.includes(op.branch))c.branchUsed.push(op.branch);
 if(!c.followChain.includes(op.branch))c.followChain.push(op.branch);
 c.evidenceCards.push({code:op.branch,name:caseBranchLabel(op.branch),note:valid?`发现了可以进一步交叉核对的${caseBranchLabel(op.branch)}材料。`:`线索看似有异，却可能被人刻意引导；建议多方交叉核实。`,verified:reliable});
 c.stage='玄镜司追查中';
 updateCaseDerived(c);
 addCaseHistory(c,`【${caseBranchLabel(op.branch)}】回报：${valid?'发现了新的材料。':'发现的材料存在矛盾。'}证据强度 ${c.evidence}/7。`);
 if(c.readyForCourt)addLog(`御前密档：卷宗《${c.title}》已具备上朝会审条件！`);
 else addLog(`玄镜司回报《${c.title}》调查取得进展。`);
}
function advanceRoyalInvestigationMonth(){
 ensureRoyalTrialState(); const key=streetMonthKey();
 if(state.streetLife.caseOpsLastMonth===key)return;
 state.streetLife.caseOpsLastMonth=key;
 const done=[];
 state.streetLife.caseInvestigations.forEach(o=>{o.months--;if(o.months<=0)done.push(o)});
 state.streetLife.caseInvestigations=state.streetLife.caseInvestigations.filter(o=>o.months>0);
 done.forEach(completeRoyalInvestigation);
}
const __oldCaseInvestigate=investigateCaseBranch;
investigateCaseBranch=function(id,branch){royalBranchStart(id,branch)};
const __oldShowCourtTrial=showCourtTrial;
showCourtTrial=function(id){showRoyalTrial(id)};
function prependMapCourtButton(){
 const arch=document.getElementById('mapCaseArchive');if(!arch)return;
 arch.querySelectorAll('[data-map-court-case]').forEach(b=>{b.textContent='⚖ 御前审案'});
 let shortcut=arch.querySelector('.mapCourtShortcut');
 if(!shortcut){shortcut=document.createElement('button');shortcut.className='mapCourtShortcut trialNavigate';shortcut.type='button';shortcut.textContent='⚖ 前往御前审案';shortcut.onclick=()=>showRoyalTrial();arch.querySelector('.mapCaseArchiveHead')?.appendChild(shortcut)}
}
const __oldEnsureMapCaseArchive=ensureMapCaseArchive;
ensureMapCaseArchive=function(){
 __oldEnsureMapCaseArchive();
 const wrap=document.getElementById('mapCaseArchive'),shell=document.querySelector('#page-incognito .capitalMapShell'),side=shell?.querySelector('.capitalSidePanel');
 if(wrap&&side&&wrap.parentElement!==shell)shell.insertBefore(wrap,side);
};
const __oldRenderMapArchive=renderMapCaseArchive;
renderMapCaseArchive=function(){__oldRenderMapArchive();prependMapCourtButton()};
const __oldRenderIntelCaseBoardV2=renderIntelCaseBoard;
renderIntelCaseBoard=function(){__oldRenderIntelCaseBoardV2();
 const board=document.getElementById('intelCaseBoard');if(!board)return;
 board.querySelectorAll('[data-court-case]').forEach(b=>b.textContent='⚖ 转御前审案');
 board.querySelectorAll('[data-case-branch]').forEach(b=>{const [id,br]=b.dataset.caseBranch.split('|');const inProgress=state.streetLife.caseInvestigations?.some(x=>String(x.caseId)===String(id)&&x.branch===br);if(inProgress){b.textContent=caseBranchLabel(br)+' · 查办中';b.disabled=true}});
};
const __oldUpdateRoyal=update;
update=function(){
 advanceRoyalInvestigationMonth();
 processRoyalAftershocks();
 __oldUpdateRoyal();
 if(document.getElementById('page-cases')?.classList.contains('active'))renderRoyalTrialsPage();
};
/* Palace arrival vignette.  All images are embedded in the HTML. */
let royalArrivalLock=false;
function ensureRoyalArrivalFilm(){
 let el=document.getElementById('capitalEntryFilm'); if(el)return el;
 el=document.createElement('div');el.id='capitalEntryFilm';el.className='capitalEntryFilm';
 el.innerHTML='<div class="capitalEntryFilmScene" id="capitalEntryFilmScene"></div><div class="capitalEntryFilmCopy"><i>IMPERIAL CAPITAL · JOURNEY</i><b id="capitalEntryFilmName">皇城</b><div class="filmOrnament"></div><p id="capitalEntryFilmText"></p></div>';
 document.body.appendChild(el);return el;
}
const royalArrivalConfig={tea:{tone:'听雨入座 · 茶香渐起'},academy:{tone:'书声渐近 · 墨香透窗'},night:{tone:'入夜巡城 · 灯影摇曳'},courier:{tone:'使节来往 · 驿铃回响'},ministries:{tone:'朱门紧闭 · 奏牍深藏'},noble:{tone:'夜宴初启 · 世家藏锋'},dock:{tone:'江风猎猎 · 漕船归港'},clinic:{tone:'药香缭绕 · 医者问诊'},common:{tone:'坊门渐开 · 市井烟火'},east:{tone:'宝货云集 · 商旅如织'},west:{tone:'粮市人声 · 百业兴衰'},temple:{tone:'钟磬声起 · 百姓诉愿'},palace:{tone:'宫门洞开 · 御阶肃立'}};
function royalEntranceAnimation(id,callback){
 if(!shouldAnimate()){callback();return}
 const film=ensureRoyalArrivalFilm(),p=capitalDistrictDefs[id];
 if(!p){callback();return}
 document.getElementById('capitalEntryFilmScene').style.backgroundImage=`url("${districtHeroImage(id)}")`;
 document.getElementById('capitalEntryFilmName').textContent=p.name;
 document.getElementById('capitalEntryFilmText').textContent=royalArrivalConfig[id]?.tone||districtSceneLine(id);
 film.classList.add('playing');
 const ms=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?180:850;
 setTimeout(()=>{film.classList.remove('playing');setTimeout(callback,120)},ms);
}
const __originalRoyalDistrictAction=runDistrictAction;
runDistrictAction=function(id,action){
 if(action!=='visit')return __originalRoyalDistrictAction(id,action);
 if(royalArrivalLock)return;
 royalArrivalLock=true;
 royalEntranceAnimation(id,()=>{
  royalArrivalLock=false;
  const d=districtState(id),pf=districtEntryProfiles[id]||{};
  const def=capitalDistrictDefs[id];
  show(`${pf.kicker||'皇城见闻'} · ${def.name}`,`${pf.mood||districtSceneLine(id)}\n\n【人物与线索】${districtIntelTip(id,d)}\n【熟悉度】${d.familiarity}% · 人脉 ${d.contacts}\n\n进入后会正式触发此地的随机剧情。`,[
   {label:'继续进入城区',run:()=>setTimeout(()=>__enhancedRunDistrictAction(id,'visit'),140)},
   {label:'玄镜司 · 处理秘闻',run:()=>streetOpenPage('intelligence')},
   {label:'返回地图',run:()=>addLog(`你暂时离开了${def.name}。`)}
  ],districtHeroImage(id));
 });
};
/* ===== final UI wiring: navigation, case forwarding, and rulings ===== */
const royalCasesTab=document.querySelector('.navTabs [data-page="cases"]');
if(royalCasesTab)royalCasesTab.addEventListener('click',()=>setTimeout(renderRoyalTrialsPage,170));
const __preRoyalMapArchive=renderMapCaseArchive;
renderMapCaseArchive=function(){
 __preRoyalMapArchive();
 const arch=document.getElementById('mapCaseArchive'); if(!arch)return;
 arch.querySelectorAll('[data-map-intel-case]').forEach(old=>{
  const b=old.cloneNode(true);old.replaceWith(b);b.textContent='◈ 交玄镜司立案';
  b.addEventListener('click',()=>{
   const c=seekRoyalCase(b.dataset.mapIntelCase);if(!c)return;
   const r=state.streetLife.rumors.find(x=>String(x.id)===String(c.rumorId));
   if(r&&!r.verified){verifyStreetRumor(r.id);if(!r.verified)return;}
   else if(!r&&(c.evidence||0)<1){c.evidence=1;c.progress=1;updateCaseDerived(c);}
   update();
   streetOpenPage('intelligence');
  });
 });
};
/* ===== 三幕连环奇遇：剧情、身份人物、刺客与他国间谍 ===== */
let currentCityEpisode=null;
let cityEpisodeCounter=0;
const cityArcNames={scholar:'名士风骨',lady:'佳人奇缘',assassin:'暗巷刀光',spy:'敌国密探',corruption:'官场疑云',ordinary:'市井余波'};
const districtArcWeights={
 palace:['corruption','scholar','lady','spy','assassin'],
 ministries:['corruption','corruption','scholar','spy','assassin'],
 academy:['scholar','scholar','corruption','lady','spy','ordinary'],
 east:['lady','spy','corruption','scholar','ordinary'],
 west:['ordinary','corruption','assassin','scholar','lady'],
 temple:['lady','ordinary','scholar','corruption','assassin'],
 noble:['corruption','lady','spy','scholar','assassin'],
 common:['ordinary','lady','scholar','corruption','assassin'],
 tea:['scholar','spy','lady','corruption','assassin','ordinary'],
 clinic:['lady','scholar','ordinary','spy','assassin'],
 courier:['spy','spy','scholar','corruption','assassin','lady'],
 dock:['spy','assassin','corruption','ordinary','lady'],
 night:['assassin','assassin','spy','lady','corruption','scholar']
};
function ensureCityEpisodeState(){
 ensureStreetLife();
 if(!Array.isArray(state.streetLife.episodeHistory))state.streetLife.episodeHistory=[];
 if(!state.streetLife.episodeSeq)state.streetLife.episodeSeq=1;
 if(!state.streetLife.episodeStats)state.streetLife.episodeStats={contacts:0,dangers:0,clues:0};
}
function episodePoolCandidate(role,id){
 const pool=role==='minister'?ministerPool:consortPool,own=role==='minister'?state.ministers:state.consorts;
 const available=pool.filter(x=>!own.some(y=>y.name===x.name));
 if(!available.length)return null;
 const ministerPrefer={academy:['诸葛亮','王安石','张良','管仲','张居正'],tea:['狄仁杰','包拯','范仲淹','魏征'],ministries:['包拯','海瑞','张居正','狄仁杰'],courier:['张良','诸葛亮','周瑜'],noble:['司马懿','王猛','萧何'],dock:['戚继光','韩信'],night:['李靖','霍去病']};
 const consortPrefer={tea:['上官婉儿','甄宓','卓文君'],academy:['班婕妤','上官婉儿','卓文君'],clinic:['长孙皇后','卫子夫','马皇后'],temple:['阴丽华','马皇后'],noble:['武则天','杨贵妃','甄宓'],east:['赵飞燕','杨贵妃'],night:['卓文君','甄宓']};
 const names=role==='minister'?(ministerPrefer[id]||[]):(consortPrefer[id]||[]);
 const favored=available.filter(x=>names.includes(x.name));
 const options=favored.length?favored:available;
 return options[rnd(0,options.length-1)];
}
function episodeForeignNation(){
 const list=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id));
 return list.length?list[rnd(0,list.length-1)]:null;
}
function episodeKnownMinister(){return state.ministers.length?state.ministers[rnd(0,state.ministers.length-1)]:null;}
function chooseCityArc(id){
 const items=[...(districtArcWeights[id]||districtArcWeights.tea)];
 const recent=state.streetLife.episodeHistory.filter(x=>x.district===id).slice(0,2).map(x=>x.arc);
 const eligible=items.filter(x=>!(x==='scholar'&&!episodePoolCandidate('minister',id))&&!(x==='lady'&&!episodePoolCandidate('consort',id))&&!(x==='spy'&&!episodeForeignNation()));
 const varied=eligible.filter(x=>!recent.includes(x));
 const list=varied.length?varied:eligible;
 return list.length?list[rnd(0,list.length-1)]:'ordinary';
}
function cityEventLog(text){addLog(text)}
function cityGainStats(key,num){const x=state.streetLife.episodeStats;if(x)x[key]=(x[key]||0)+num;}
function recordCityEpisode(ep,endTitle,narrative){
 ensureCityEpisodeState();
 const entry={id:state.streetLife.episodeSeq++,date:streetDateText(),district:ep.district,place:capitalDistrictDefs[ep.district]?.name||'皇城',arc:ep.arc,arcName:cityArcNames[ep.arc],title:endTitle,result:narrative,choices:[...ep.history],image:ep.image};
 state.streetLife.episodeHistory.unshift(entry);
 if(state.streetLife.episodeHistory.length>24)state.streetLife.episodeHistory.length=24;
 addTravelJournal(entry.place,endTitle,narrative,'连环奇遇');
 cityEventLog(`皇城奇遇【${entry.place} · ${endTitle}】结束：${narrative}`);
 currentCityEpisode=null;
 update();
}
function storyEpisodeScene(ep,phase,title,text,choices,illustration){
 currentCityEpisode=ep;
 const p=`【${phase} / 3 · ${cityArcNames[ep.arc]}】\n${text}`;
 show(`${capitalDistrictDefs[ep.district].name} · ${title}`,p,choices,illustration||ep.image,phase);
}
// 续幕与选项同一轮入队，显示间隔由御前事件队列统一控制。
function episodeChoice(ep,label,fn,next){
 return {label,run:()=>{if(currentCityEpisode!==ep)return;ep.history.push(label);if(fn)fn(ep);if(next)next(ep);}};
}
function episodeBranchReward(ep,type,summary){
 if(type==='talent')state.talent=clamp(state.talent+2);
 if(type==='prestige')state.prestige=clamp(state.prestige+2);
 if(type==='people')state.people=clamp(state.people+3);
 if(type==='health')state.health=clamp(state.health+3);
 cityEventLog(summary);
}
function episodeMakeClue(ep,kind='secret'){
 ensureStreetLife();
 let target=null;
 if(ep.arc==='spy'&&ep.foreign)target='c:'+ep.foreign.id;
 else if(ep.arc==='corruption'&&ep.suspect)target='m:'+ep.suspect.name;
 const r=generateStreetRumor(kind,target);
 if(ep.arc==='spy'&&ep.foreign){r.title=`${ep.foreign.name}密探接头线索`;r.text=`你在${capitalDistrictDefs[ep.district].name}发现疑似${ep.foreign.name}细作的往来暗号。`} 
 else if(ep.arc==='corruption'&&ep.suspect){r.title=`${ep.suspect.name}一系的可疑往来`;r.text=`来自${capitalDistrictDefs[ep.district].name}的商户或账房口供，暗示有人秘密借用官府关系。事实尚待玄镜司核验。`}
 else {r.title=`${capitalDistrictDefs[ep.district].name}新线索`;r.text='一个不起眼的细节与宫中的某份旧卷宗似乎有联系，还不能据此定罪。'}
 r.truth=ep.evidence>0; r.sourceDistrict=ep.district;
 state.streetLife.rumors.unshift(r);state.streetLife.rumors=state.streetLife.rumors.slice(0,20);
 if(typeof ensureCaseFromRumor==='function') ensureCaseFromRumor(r);
 cityGainStats('clues',1); ep.clues.push(r.id);
 cityEventLog(`新增可核验风闻【${r.title}】，已收录在玄镜司线索板。`);
 return r;
}
function episodeRecruit(ep){
 const p=ep.actor;
 if(!p)return;
 const isMinister=ep.arc==='scholar',owned=isMinister?state.ministers:state.consorts,pool=isMinister?ministerPool:consortPool;
 if(owned.some(x=>x.name===p.name)){recordCityEpisode(ep,'故人重逢',`你与${p.name}再次相见，增进了一段交情。`);return;}
 if(isMinister){state.ministers.push(p);if(p.bonus)applyBonus(p.bonus)}
 else {state.consorts.push({...p,favor:Math.max(55,p.favor||55),visits:0});if(p.bonus)applyBonus(p.bonus)}
 cityGainStats('contacts',1);
 try{playSfx('recruit')}catch(_e){}
 recordCityEpisode(ep,isMinister?'贤才入朝':'佳人入宫',`你在${capitalDistrictDefs[ep.district].name}结识的【${p.name}】${isMinister?'接受征召，正式入朝为你效力。':'接受邀请入宫，成为新的人物关系线。'}`);
}
function episodeEnd(ep,title,summary,after){
 if(after)after();
 recordCityEpisode(ep,title,summary);
}
function beginCityEpisode(id){
 ensureCityEpisodeState();
 if(currentCityEpisode){cityEventLog('请先完成眼前的连环剧情。');return}
 const def=capitalDistrictDefs[id],d=districtState(id);if(!def)return;
 if(id!=='palace'&&!consumeStreetStep())return;
 d.visits++;d.familiarity=clamp(d.familiarity+rnd(6,12));
 d.heat=clamp(d.heat+rnd(-2,4),0,40);
 const arc=chooseCityArc(id);
 const ep={id:++cityEpisodeCounter,arc,district:id,history:[],trust:0,evidence:0,safety:0,ambush:0,cover:false,clues:[],actor:null,foreign:null,suspect:null,image:districtHeroImage(id)};
 if(arc==='scholar')ep.actor=episodePoolCandidate('minister',id);
 else if(arc==='lady')ep.actor=episodePoolCandidate('consort',id);
 else if(arc==='spy')ep.foreign=episodeForeignNation();
 else if(arc==='corruption')ep.suspect=episodeKnownMinister();
 addLog(`你在【${def.name}】开始新的连环奇遇：${cityArcNames[arc]}。`);
 update();
 showEpisodeActOne(ep);
}
function showEpisodeActOne(ep){
 const place=capitalDistrictDefs[ep.district]?.name||'皇城';
 let title='',text='',img=ep.image,choices=[];
 switch(ep.arc){
 case 'scholar':{
  const p=ep.actor;title='陌生人的策论';img=p?.portrait||img;
  text=`你走进${place}，见一位气度不俗的旅人在与当地人争论国事。他提出的见解鞭辟入里，却被旁人指责不知天高地厚。有人悄悄告诉你，此人名叫【${p.name}】。此刻他并不知道你是皇帝。`;
  choices=[episodeChoice(ep,'隐藏身份，先听他说完',e=>{e.trust+=2},showEpisodeActTwo),episodeChoice(ep,'出面替他解围',e=>{e.trust+=3;state.prestige=clamp(state.prestige+1)},showEpisodeActTwo),episodeChoice(ep,'以朝廷名义质问他',e=>{e.trust-=2;e.cover=true},showEpisodeActTwo)];break;
 }
 case 'lady':{
  const p=ep.actor;title='隔帘相逢';img=p?.portrait||img;
  text=`在${place}，你注意到一位容貌与气度都颇为出众的女子【${p.name}】。她正帮人处理一件棘手的事，周围却有人质疑她的身份和动机。侍卫低声说，此人出身不俗。`;
  choices=[episodeChoice(ep,'先替她解决眼前麻烦',e=>{e.trust+=3;state.people=clamp(state.people+1)},showEpisodeActTwo),episodeChoice(ep,'在旁观察她如何应对',e=>{e.trust+=1;e.evidence++},showEpisodeActTwo),episodeChoice(ep,'直接亮明皇帝身份',e=>{e.cover=true;e.trust-=1},showEpisodeActTwo)];break;
 }
 case 'assassin':{
  title='刀锋藏于人群';img=eventImages['刺客夜袭']||img;
  text=`${place}忽然传来一声碎瓷脆响。你发现一个身着普通衣衫的陌生人正在缓缓接近你，袖口有寒光一闪。对方显然知道你并非普通游客。`;
  choices=[episodeChoice(ep,'让暗卫悄悄包围目标',e=>{e.safety+=3;e.evidence++},showEpisodeActTwo),episodeChoice(ep,'假装不知，引他继续靠近',e=>{e.safety-=1;e.evidence+=3},showEpisodeActTwo),episodeChoice(ep,'立即带人离开',e=>{e.safety+=2;e.ambush-=1},showEpisodeActTwo)];break;
 }
 case 'spy':{
  title='来自异国的密函';img=eventImages['外邦来朝']||img;
  text=`${place}里，一名口音与本地人不同的旅客正在与人低声交谈。桌上的信封印着一枚不常见的印记，似乎与【${ep.foreign?.name||'外邦'}】有关。随从怀疑此人在秘密寻找朝中接应。`;
  choices=[episodeChoice(ep,'假扮商人套取口风',e=>{e.trust+=2;e.evidence+=1},showEpisodeActTwo),episodeChoice(ep,'让玄镜司暗中追踪',e=>{e.safety+=2;e.evidence+=2},showEpisodeActTwo),episodeChoice(ep,'当场盘查身份',e=>{e.safety+=1;e.trust-=2},showEpisodeActTwo)];break;
 }
 case 'corruption':{
  title='官署之外的旧账';img=eventImages['御史弹劾']||img;
  text=`${place}里有人争执一笔来路不明的银钱。一名书吏声称此事可能与朝中人脉相连，却不敢公开指认。你想起最近朝中正在议论的【${ep.suspect?.name||'某位大臣'}】。这还只是猜疑，并没有证据。`;
  choices=[episodeChoice(ep,'秘密收起账簿，听双方陈述',e=>{e.evidence+=2;e.trust+=1},showEpisodeActTwo),episodeChoice(ep,'保护证人，先查背后资金',e=>{e.evidence+=3;e.safety+=1},showEpisodeActTwo),episodeChoice(ep,'公开传唤有关人员',e=>{e.evidence+=1;e.ambush+=2},showEpisodeActTwo)];break;
 }
 default:{
  title='市井的一封求助信';img=eventImages['江南水患']||img;
  text=`你在${place}遇见一名焦急的居民。他说近日有位外地商人失踪，还欠下数十户人的工钱。有人怀疑他携款逃走，也有人认为他遭到了勒索。`;
  choices=[episodeChoice(ep,'先安抚居民并查账',e=>{e.trust+=2;e.evidence+=2},showEpisodeActTwo),episodeChoice(ep,'亲自去追失踪商人',e=>{e.evidence+=2;e.safety-=1},showEpisodeActTwo),episodeChoice(ep,'命衙门接手',e=>{e.safety+=1;e.trust-=1},showEpisodeActTwo)];
 }
 }
 storyEpisodeScene(ep,1,title,text,choices,img);
}
function showEpisodeActTwo(ep){
 const place=capitalDistrictDefs[ep.district]?.name||'皇城';
 let title='',text='',choices=[],img=ep.image;
 switch(ep.arc){
 case 'scholar':{
  img=ep.actor?.portrait||img;title='一场真正的论政';
  text=ep.trust>=2?`【${ep.actor.name}】见你愿意听不同声音，态度缓和。他拿出一篇未完成的策论，谈到朝政得失，也直言现在的国策并非全无弊病。`:`【${ep.actor.name}】对你的来意仍有所戒心，但还是提出：真正值得信任的朝廷应当容许逆耳之言。`;
  choices=[episodeChoice(ep,'认真讨论政务，邀请他继续说',e=>{e.trust+=3;state.talent=clamp(state.talent+2)},showEpisodeFinal),episodeChoice(ep,'答应替他解决一件地方难事',e=>{e.trust+=2;state.people=clamp(state.people+2);state.treasury=Math.max(0,state.treasury-80)},showEpisodeFinal),episodeChoice(ep,'许以厚禄，希望他立即入朝',e=>{e.trust+=1;e.cover=true},showEpisodeFinal)];break;
 }
 case 'lady':{
  img=ep.actor?.portrait||img;title='她自己的选择';
  text=ep.trust>=2?`【${ep.actor.name}】感谢你愿意帮忙。她坦言自己并不想被当作可以随意安排命运的人；如果要进一步相识，她希望彼此坦诚。`:`【${ep.actor.name}】显得谨慎，反问你是否真正理解她想要什么。她提出先一起查清眼前争议。`;
  choices=[episodeChoice(ep,'尊重她的想法，一起解决问题',e=>{e.trust+=3;state.people=clamp(state.people+1)},showEpisodeFinal),episodeChoice(ep,'聊聊诗书与朝堂，平等相交',e=>{e.trust+=2;state.talent=clamp(state.talent+1)},showEpisodeFinal),episodeChoice(ep,'赠礼示好（100金）',e=>{if(state.treasury>=100){state.treasury-=100;e.trust+=1}else e.trust-=1},showEpisodeFinal)];break;
 }
 case 'assassin':{
  title='桥头伏击';img=eventImages['刺客夜袭']||img;
  text=ep.safety>=2?`暗卫按照你的吩咐分散在${place}周围，刺客察觉不对，忽然转身想逃。你仍有机会抓活口。`:`那人突然暴起，匕首直指你的衣袖。人群惊散，最近的护卫来不及完全挡住攻势。你必须立即决断。`;
  choices=[episodeChoice(ep,'集中护卫反制，设法生擒',e=>{e.safety+=2;e.evidence+=2},showEpisodeFinal),episodeChoice(ep,'亲自追击刺客的同伙',e=>{e.evidence+=3;e.safety-=2},showEpisodeFinal),episodeChoice(ep,'先护送百姓撤离',e=>{e.safety+=1;e.trust+=2;state.people=clamp(state.people+2)},showEpisodeFinal)];break;
 }
 case 'spy':{
  title='驿馆双重身份';img=eventImages['外邦来朝']||img;
  text=`那名旅客把一份名单交给穿官靴的人后便准备离开。信封上隐约出现【${ep.foreign?.name||'外邦'}】的使团印记，但仍不能仅凭这一点断定其为间谍。`;
  choices=[episodeChoice(ep,'让玄镜司截获书信并保留证据',e=>{e.evidence+=3;e.safety+=1},showEpisodeFinal),episodeChoice(ep,'暗中交换假名单，放长线钓大鱼',e=>{e.evidence+=2;e.trust+=1},showEpisodeFinal),episodeChoice(ep,'直接扣押该人',e=>{e.safety+=2;e.evidence+=1;e.ambush+=1},showEpisodeFinal)];break;
 }
 case 'corruption':{
  title='第二本账册';img=eventImages['御史弹劾']||img;
  text=`线索指向了两套不同的账册。一套交给官府，另一套被藏在商号后院。有人听说朝中官员和豪商之间存在秘密分账，但还不清楚是真是假。`;
  choices=[episodeChoice(ep,'对比两本账册，核实资金流向',e=>{e.evidence+=3;e.trust+=1},showEpisodeFinal),episodeChoice(ep,'秘密保护证人并追查党羽',e=>{e.evidence+=2;e.safety+=2},showEpisodeFinal),episodeChoice(ep,'以圣旨公开搜查',e=>{e.evidence+=1;e.ambush+=1;state.prestige=clamp(state.prestige+1)},showEpisodeFinal)];break;
 }
 default:{
  title='真相不止一个';img=eventImages['江南丰年']||img;
  text=`你顺着线索找到了商人的货车，却又发现他留下了一张求救字条。事情可能并不只是简单欠债，背后也许有人趁乱欺压居民。`;
  choices=[episodeChoice(ep,'救出商人并追回工钱',e=>{e.evidence+=2;e.trust+=3;state.people=clamp(state.people+2)},showEpisodeFinal),episodeChoice(ep,'沿着勒索者的脚印追查',e=>{e.evidence+=3;e.safety-=1},showEpisodeFinal),episodeChoice(ep,'召集当地商会解决纠纷',e=>{e.trust+=2;state.treasury+=90},showEpisodeFinal)];
 }
 }
 storyEpisodeScene(ep,2,title,text,choices,img);
}
function showEpisodeFinal(ep){
 let title='',text='',choices=[],img=ep.image;
 switch(ep.arc){
 case 'scholar':{
  const p=ep.actor;img=p?.portrait||img;
  const okay=ep.trust>=4;
  title=okay?'贤才愿为知己':'才子尚有顾虑';
  text=okay?`经过两轮交谈，【${p.name}】已经认可你的胸襟。当他得知你真正的身份时沉吟良久，表示只要能施展抱负，便愿意考虑为朝廷效力。`:`【${p.name}】认可你的部分见解，却仍担忧朝局过于复杂。他愿意留下一篇策论，但尚不愿轻易入朝。`;
  choices=[episodeChoice(ep,okay?'请他入朝任事':'留下书信，日后再访',e=>{},e=>{if(okay)episodeRecruit(e);else episodeEnd(e,'才子暂别',`【${p.name}】留下了策论，表示来日有缘再谈。`,()=>{state.talent=clamp(state.talent+2);if(typeof scheduleFollowup==='function')scheduleFollowup('书院旧约',`${p.name}托人送来新的论政文章，提醒你不忘当日的谈话。`,2,'scholar')})}),episodeChoice(ep,'尊重他的决定，只作朋友',e=>{},e=>episodeEnd(e,'结识名士',`你与【${p.name}】保持友谊，没有强迫他接受官职。`,()=>{state.prestige=clamp(state.prestige+2)}))];break;
 }
 case 'lady':{
  const p=ep.actor;img=p?.portrait||img;
  const willing=ep.trust>=4;
  title=willing?'一段新的缘分':'临别赠言';
  text=willing?`【${p.name}】对你有了更深的了解。你坦白自己的身份后，她并未立即答应什么，只是表示若你愿意尊重她的选择，可以继续商谈未来。`:`【${p.name}】仍希望先保留独立的生活。她谢过你的帮助，也留下了以后可以继续交谈的约定。`;
  choices=[episodeChoice(ep,willing?'邀请她自愿入宫':'约定日后相见',e=>{},e=>{if(willing)episodeRecruit(e);else episodeEnd(e,'惜别佳人',`你尊重【${p.name}】的决定，留下一段未完的缘分。`,()=>{state.people=clamp(state.people+2)})}),episodeChoice(ep,'不急于册封，赠礼结交',e=>{},e=>episodeEnd(e,'结为知己',`你与【${p.name}】约定保持往来，把决定留给未来。`,()=>{state.talent=clamp(state.talent+1);state.prestige=clamp(state.prestige+1)}))];break;
 }
 case 'assassin':{
  img=eventImages['刺客夜袭']||img;
  const success=ep.safety+Math.round(state.army/20)+rnd(-2,2)>=4;
  title=success?'刺客落网':'凶徒遁走';
  if(!success){const hurt=clamp(3+rnd(1,5)-ep.safety,1,12);state.health=clamp(state.health-hurt);cityGainStats('dangers',1);text=`伏击造成混乱，刺客趁夜色脱逃。你受了${hurt}点轻伤。暗卫怀疑背后仍有指使者。`;}
  else{text='护卫终于将刺客逼入死角。对方身上有密信和陌生的出入牌符，可能涉及宫内暗线；但究竟为谁所使仍需调查。';}
  choices=[episodeChoice(ep,'移交玄镜司追查幕后主使',e=>{e.evidence+=2;episodeMakeClue(e,'secret')},e=>episodeEnd(e,'刺客案入卷',success?'刺客已被控制，线索正式交给玄镜司。':'虽然刺客逃脱，你仍保留了可疑证据，玄镜司将继续调查。')),episodeChoice(ep,'先保护随行百姓与宫人',e=>{state.people=clamp(state.people+3);state.prestige=clamp(state.prestige+1)},e=>episodeEnd(e,'险中护民','你优先保护无辜群众，民间传起了赞许之声。'))];break;
 }
 case 'spy':{
  img=eventImages['外邦来朝']||img; title=ep.evidence>=4?'截获敌国暗线':'密探疑云';
  text=ep.evidence>=4?`你掌握了较为扎实的接头记录，线索指向【${ep.foreign?.name||'外邦'}】的使团。但密函仍有可能被人栽赃，需要玄镜司进一步核实。`:`对方察觉风声后消失在人群中。你暂时无法确认其身份，只得到零散的密语、脚印和通行牌。`;
  choices=[episodeChoice(ep,'把书信交给玄镜司核验',e=>{e.evidence+=1;episodeMakeClue(e,'secret')},e=>episodeEnd(e,'边报密卷',`你将涉及【${ep.foreign?.name||'外邦'}】的可疑往来送入玄镜司，不轻易定性。`)),episodeChoice(ep,'谨慎交涉，避免直接冲突',e=>{if(e.foreign){const id=e.foreign.id;state.worldRelations[id]=clamp((state.worldRelations[id]??e.foreign.relation)+2)}},e=>episodeEnd(e,'驿馆外交',`你没有轻易扩大冲突，先维持了与【${ep.foreign?.name||'外邦'}】的外交窗口。`))];break;
 }
 case 'corruption':{
  img=eventImages['御史弹劾']||img;title=ep.evidence>=4?'官商私账浮出水面':'空账疑云';
  text=ep.evidence>=4?`两本账册中的金额确实对不上，并隐约牵到【${ep.suspect?.name||'朝中官员'}】的关系网。此时也有可能有人故意嫁祸，还不能凭传闻定罪。`:'你没能掌握完整凭证，坊间议论却已传开。贸然处置大臣恐怕会引发朝堂震动。';
  choices=[episodeChoice(ep,'保留证据，交玄镜司立案',e=>{e.evidence+=1;episodeMakeClue(e,'secret')},e=>episodeEnd(e,'官场疑案立案','你没有急于定罪，而是让玄镜司进一步追查官商往来与资金流向。')),episodeChoice(ep,'先整顿地方账册与税收',e=>{state.people=clamp(state.people+2);state.prestige=clamp(state.prestige+1)},e=>episodeEnd(e,'整肃账簿','你从制度入手整顿税银，避免证据不足时贸然株连。'))];break;
 }
 default:{
  title=ep.trust>=3?'一封感谢信':'市井余波';img=eventImages['江南丰年']||img;
  text=ep.trust>=3?'失踪商人最终被找到，百姓感谢你听取他们的苦衷。事件背后仍有些细节值得调查。':'经过调查，纠纷暂时平息，但少数当事人仍不肯吐露全部经过。';
  choices=[episodeChoice(ep,'继续追查潜在隐情',e=>episodeMakeClue(e,'normal'),e=>episodeEnd(e,'民间新卷','你把这桩民间纠纷整理成新的案件线索，留给玄镜司核实。')),episodeChoice(ep,'尽力补偿受影响的百姓',e=>{state.people=clamp(state.people+3);state.treasury=Math.max(0,state.treasury-60)},e=>episodeEnd(e,'民间佳话','你以民生为重，百姓开始传颂这次微服见闻。'))];
 }
 }
 storyEpisodeScene(ep,3,title,text,choices,img);
}
function addCityEpisodeArchive(){
 let wrap=document.getElementById('cityStoryArchive');if(wrap)return;
 const anchor=document.querySelector('#page-incognito #mapCaseArchive')||document.querySelector('#page-incognito .capitalMapShell');if(!anchor)return;
 wrap=document.createElement('section');wrap.id='cityStoryArchive';wrap.className='cityStoryArchive';
 wrap.innerHTML='<div class="cityStoryArchiveHead"><div><h3>◆ 皇城奇遇录 · 命运分歧</h3><small>同一城区可遭遇不同人物与案件。三幕剧情中的选择决定结局，途中可能出现名臣、名妃、刺客和他国密探。</small></div><div class="cityStoryStats" id="cityStoryStats"></div></div><div id="cityStoryArchiveGrid" class="cityStoryArchiveGrid"></div>';
 anchor.insertAdjacentElement('afterend',wrap);
}
function renderCityEpisodeArchive(){
 ensureCityEpisodeState();addCityEpisodeArchive();
 const grid=document.getElementById('cityStoryArchiveGrid'),stats=document.getElementById('cityStoryStats');if(!grid||!stats)return;
 const h=state.streetLife.episodeHistory,st=state.streetLife.episodeStats;
 stats.innerHTML=`<span>经历 ${h.length} 次</span><span>重要人物 ${st.contacts||0}</span><span>危险遭遇 ${st.dangers||0}</span><span>新线索 ${st.clues||0}</span>`;
 if(!h.length){grid.innerHTML='<div class="cityStoryEmpty">尚无连环奇遇。点击地图中的一个地点，再选择「进入此区」，即可开始一段会因你的选择而变化的三幕故事。</div>';return;}
 grid.innerHTML=h.slice(0,6).map(x=>`<div class="cityStoryRecord"><img src="${x.image||eventArt.trade}" alt="${x.place}"><div class="cityStoryRecordBody"><b>${x.place} · ${x.title}</b><small>${x.date} · ${x.arcName}</small><p>${x.result}</p></div></div>`).join('');
}
/* Closing a story does not leave the city locked in an unfinished episode. */
document.addEventListener('click',e=>{
 if(!currentCityEpisode)return;
 if(e.target?.matches?.('#modal .storyClose')||e.target?.id==='modal'){
  const ep=currentCityEpisode;
  recordCityEpisode(ep,'中途离开',`你暂时离开了${capitalDistrictDefs[ep.district].name}，这段奇遇并未走到结尾。`);
 }
});
const __cityEpisodeBaseUpdate=update;
update=function(){__cityEpisodeBaseUpdate();if(document.getElementById('page-incognito'))renderCityEpisodeArchive();};
/* Take over only the visit entry path. The existing district actions (listen/contact/deep) remain unchanged. */
const __cityEpisodePreviousDistrictAction=runDistrictAction;
runDistrictAction=function(id,action){
 if(action!=='visit')return __cityEpisodePreviousDistrictAction(id,action);
 if(royalArrivalLock||currentCityEpisode){cityEventLog('请先完成当前皇城剧情。');return;}
 royalArrivalLock=true;
 royalEntranceAnimation(id,()=>{
  royalArrivalLock=false;
  const def=capitalDistrictDefs[id],d=districtState(id),pf=districtEntryProfiles[id]||{};
  if(!def)return;
  show(`${pf.kicker||'皇城见闻'} · ${def.name}`,`${pf.mood||districtSceneLine(id)}\n\n【皇城奇遇】进入后可能接连触发三幕不同剧情。你的不同回答会改变人物态度、危险程度与事件结局。\n【当前熟悉度】${d.familiarity}% · 人脉 ${d.contacts}`, [
   {label:'进入城区，展开今日奇遇',run:()=>beginCityEpisode(id)},
   {label:'先四处听闻',run:()=>{runDistrictAction(id,'listen');}},
   {label:'暂时离开',run:()=>cityEventLog(`你暂时离开了${def.name}。`)}
  ],districtHeroImage(id));
 });
};
/* ===== Navigation can be mouse-dragged / touch-swiped / wheel-scrolled, plus arrow buttons. ===== */
function installScrollableGameNavigation(){
 const nav=document.querySelector('.navTabs');if(!nav || nav.closest('.gameNavShell'))return;
 const shell=document.createElement('div');shell.className='gameNavShell';
 nav.parentNode.insertBefore(shell,nav);shell.appendChild(nav);
 const leftBtn=document.createElement('button');leftBtn.className='gameNavArrow';leftBtn.type='button';leftBtn.dataset.dir='left';leftBtn.setAttribute('aria-label','向左浏览功能');leftBtn.textContent='‹';shell.insertBefore(leftBtn,nav);
 const right=document.createElement('button');right.className='gameNavArrow';right.dataset.dir='right';right.type='button';right.setAttribute('aria-label','向右浏览更多功能');right.textContent='›';shell.appendChild(right);
 const more=document.createElement('span');more.className='gameNavMore';more.textContent='左右滑动 · 更多功能';shell.appendChild(more);
 const left=shell.querySelector('.gameNavArrow[data-dir="left"]');
 function scrollNav(dx){nav.scrollBy({left:dx,behavior:'smooth'});}
 left.addEventListener('click',()=>scrollNav(-Math.max(260,nav.clientWidth*.75)));
 right.addEventListener('click',()=>scrollNav(Math.max(260,nav.clientWidth*.75)));
 function updateArrows(){const max=nav.scrollWidth-nav.clientWidth;left.disabled=max<=2||nav.scrollLeft<=2;right.disabled=max<=2||nav.scrollLeft>=max-2;more.style.display=max>15?'block':'none';}
 nav.addEventListener('scroll',updateArrows,{passive:true});window.addEventListener('resize',updateArrows);
 if(typeof ResizeObserver==='function'){new ResizeObserver(updateArrows).observe(nav)}
 nav.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  const x=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  const max=nav.scrollWidth-nav.clientWidth;
  if(max<=2 || !x)return;
  const next=nav.scrollLeft+x;
  if((x>0&&nav.scrollLeft<max-1)||(x<0&&nav.scrollLeft>1)){
   e.preventDefault();nav.scrollLeft=next;
  }
 },{passive:false});
 let dragging=false,startX=0,startScroll=0,wasDragged=false;
 nav.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  dragging=true;wasDragged=false;startX=e.clientX;startScroll=nav.scrollLeft;
 });
 document.addEventListener('pointermove',e=>{
  if(!dragging)return;
  const delta=e.clientX-startX;
  if(Math.abs(delta)>6){wasDragged=true;nav.classList.add('navDragging');nav.scrollLeft=startScroll-delta;}
 });
 const finishDrag=()=>{if(dragging){dragging=false;nav.classList.remove('navDragging');}};
 document.addEventListener('pointerup',finishDrag);document.addEventListener('pointercancel',finishDrag);
 nav.addEventListener('click',e=>{if(wasDragged){e.preventDefault();e.stopImmediatePropagation();wasDragged=false;}else if(e.target.closest('[data-page]')){setTimeout(()=>{const selected=nav.querySelector('.active');if(selected){const r=selected.getBoundingClientRect(),n=nav.getBoundingClientRect();if(r.right>n.right-50)scrollNav(r.right-n.right+85);else if(r.left<n.left+50)scrollNav(r.left-n.left-85)}},50);}},true);
 nav.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();scrollNav(e.key==='ArrowRight'?240:-240)}});
 setTimeout(updateArrows,120);
}
/* ===== Immediate, prominent 四处听闻 report; the same rumor still goes to the case book. ===== */
function ensureInstantRumorDialog(){
 let overlay=document.getElementById('rumorInstantBackdrop');if(overlay)return overlay;
 overlay=document.createElement('div');overlay.id='rumorInstantBackdrop';overlay.className='rumorInstantBackdrop';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','最新市井风闻');
 overlay.innerHTML=`<div class="rumorInstantCard"><button type="button" class="rumorInstantClose" aria-label="关闭风闻">×</button><div class="rumorInstantArt"><img alt="风闻相关场景"><div class="rumorInstantSeal">民间耳目 · 新获密闻</div></div><div class="rumorInstantBody"><h3 class="rumorInstantTitle"></h3><div class="rumorInstantSubtitle">刚刚从皇城街巷打听到的新消息</div><div class="rumorInstantText"></div><div class="rumorInstantMeta"></div><p class="rumorInstantNote">风闻尚未经证实。可以直接交玄镜司核验，也可以先收入卷宗。</p><div class="rumorInstantActions"><button type="button" class="primary" data-rumor-instant="investigate">交玄镜司核验</button><button type="button" data-rumor-instant="case">查看秘闻卷宗</button><button type="button" data-rumor-instant="keep">收下消息</button></div></div></div>`;
 document.body.appendChild(overlay);
 const close=()=>{overlay.classList.remove('open');};
 overlay.querySelector('.rumorInstantClose').addEventListener('click',close);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close()});
 return overlay;
}
function immediateRumorBrief(r, districtId){
 const overlay=ensureInstantRumorDialog();const def=capitalDistrictDefs[districtId];
 overlay.querySelector('.rumorInstantTitle').textContent=r.title||'新获得的风闻';
 overlay.querySelector('.rumorInstantSubtitle').textContent=`${def?.name||'皇城市井'} · ${r.date||streetDateText()} · ${r.category||'秘闻'}`;
 overlay.querySelector('.rumorInstantText').textContent=r.text||'这条消息尚待进一步核查。';
 const meta=overlay.querySelector('.rumorInstantMeta');meta.replaceChildren();
 [`${r.tier==='secret'?'密闻':'普通风闻'}`,`包打听声称可信 ${r.reliability??'未知'}%`,r.status||'尚未核验'].forEach(v=>{const span=document.createElement('span');span.textContent=v;meta.appendChild(span)});
 overlay.querySelector('.rumorInstantArt img').src=typeof districtHeroImage==='function'?districtHeroImage(districtId):(eventArt.trade||'');
 const action=(kind)=>{
  overlay.classList.remove('open');
  if(kind==='investigate'){
   if(!r.verified)verifyStreetRumor(r.id);
   if(r.verified && typeof streetOpenPage==='function')streetOpenPage('intelligence');
   else if(!r.verified)immediateRumorFailure('暂时无法派出密探，可能是金钱、行动力或调查名额不足。风闻已保存。');
  }else if(kind==='case'){
   if(typeof ensureCaseFromRumor==='function'&&typeof openCaseFile==='function')openCaseFile(ensureCaseFromRumor(r).id);
   else document.getElementById('streetRumorList')?.scrollIntoView({behavior:'smooth'});
  }
 };
 overlay.querySelectorAll('[data-rumor-instant]').forEach(btn=>{btn.onclick=()=>action(btn.dataset.rumorInstant)});
 // A normal story choice closes its parent modal after calling the action; show this after that finishes.
 setTimeout(()=>overlay.classList.add('open'),90);
}
function immediateRumorFailure(message){
 const notice=document.createElement('div');notice.className='instantMiniNotice';notice.textContent=message;document.body.appendChild(notice);
 setTimeout(()=>notice.remove(),2100);
}
const __hearOnceOldDistrictAction=runDistrictAction;
runDistrictAction=function(id,action){
 if(action!=='listen')return __hearOnceOldDistrictAction(id,action);
 ensureStreetLife();const beforeId=state.streetLife.rumors[0]?.id, money=state.treasury;
 __hearOnceOldDistrictAction(id,action);
 const newest=state.streetLife.rumors[0];
 if(newest && newest.id!==beforeId){immediateRumorBrief(newest,id)}
 else if(money<35){immediateRumorFailure('打听消息至少需要35金，请先准备一些银两。')}
 else {immediateRumorFailure('暂时没有打听到新的风闻，可以稍后再来。')}
};
installScrollableGameNavigation();
/* ===== Sequential imperial events: queue instead of overwritten popups ===== */
let pendingImperialEvents=[];
let activeImperialEvent=null;
let eventQueueResolved=0;
let eventQueueTotal=0;
let queueAdvanceTimer=null;
let spawnedChoices=null;
const originalShowBeforeQueue=show;
function imperialEventDate(){
  const d=ensureDailyPulse();
  const day=Number(d.day)||1;
  return `景元${state.year===1?'元':state.year}年${months[state.month-1]} · ${dayNames[day]||`第${day}日`}`;
}
function imperialQueueMeta(){
  const root=document.getElementById('modal');
  if(!root)return;
  root.classList.toggle('eventQueueActive',!!activeImperialEvent);
  const dlg=root.querySelector('.dialog');if(!dlg)return;
  let banner=dlg.querySelector('.eventQueueBanner');
  if(!activeImperialEvent){if(banner)banner.remove();return}
  if(!banner){banner=document.createElement('div');banner.className='eventQueueBanner';}
  const target=dlg.querySelector('.storyContentCol')||dlg;
  if(target.firstChild!==banner)target.insertBefore(banner,target.firstChild);
  banner.replaceChildren();
  const date=document.createElement('span');date.className='eventQueueDate';date.textContent=`${activeImperialEvent.date||imperialEventDate()} · 待处理事件`;
  const count=document.createElement('span');count.className='eventQueueCount';
  count.textContent=`第 ${eventQueueResolved+1} / ${Math.max(eventQueueTotal,eventQueueResolved+1)} 件`;
  const progress=document.createElement('span');progress.className='eventQueueProgress';
  const fill=document.createElement('i');fill.style.width=`${(eventQueueResolved/Math.max(1,eventQueueTotal))*100}%`;
  progress.appendChild(fill);banner.append(date,count,progress);
}
function presentNextImperialEvent(){
  if(activeImperialEvent||!pendingImperialEvents.length)return;
  const task=pendingImperialEvents.shift();activeImperialEvent=task;
  const before=resourceSnapshot();
  const choices=(Array.isArray(task.choices)&&task.choices.length?task.choices:[{label:'朕已知晓',run:()=>{}}]).map(opt=>({
    label:opt.label,disabled:opt.disabled,
    run:()=>{
      spawnedChoices=[];
      try{if(typeof opt.run==='function')opt.run();recordChanges(before)}
      catch(err){console.error('Event decision failed',err);setToast('事件未能完成，请在存读档中检查进度。')}
      finally{
        if(state.dailyPulse){
          if(!Array.isArray(state.dailyPulse.decisions))state.dailyPulse.decisions=[];
          state.dailyPulse.decisions.unshift({date:task.date||imperialEventDate(),title:task.title,decision:opt.label});
          state.dailyPulse.decisions=state.dailyPulse.decisions.slice(0,30);
        }
        eventQueueResolved++;
        pendingImperialEvents.unshift(...spawnedChoices);
        spawnedChoices=null;
        activeImperialEvent=null;
        if(queueAdvanceTimer)clearTimeout(queueAdvanceTimer);
        queueAdvanceTimer=setTimeout(()=>{
          queueAdvanceTimer=null;
          if(!pendingImperialEvents.length){eventQueueResolved=0;eventQueueTotal=0;imperialQueueMeta();queueSettled()}
          else{presentNextImperialEvent()}
        },160);
      }
    }
  }));
  task.imageSrc=illustrate(task);
  originalShowBeforeQueue(task.title,task.text,choices,task.imageSrc);
  styleEdict(task);
  imperialQueueMeta();
}
show=function(title,text,choices,imageSrc='',episodePhase=0){
  if(!activeImperialEvent&&!pendingImperialEvents.length){eventQueueResolved=0;eventQueueTotal=0}
  const task={title,text,choices,imageSrc,date:imperialEventDate()};
  const queue=spawnedChoices||pendingImperialEvents;
  if(episodePhase)queue.unshift(task);
  else queue.push(task);
  eventQueueTotal=Math.max(eventQueueTotal,eventQueueResolved+pendingImperialEvents.length+(spawnedChoices?.length||0)+(activeImperialEvent?1:0));
  if(!activeImperialEvent&&!queueAdvanceTimer)presentNextImperialEvent();
  else if(activeImperialEvent)imperialQueueMeta();
};
const imperialModal=document.getElementById('modal');
if(imperialModal){
  imperialModal.addEventListener('click',e=>{
    if(activeImperialEvent&&(e.target===imperialModal||e.target.closest('.storyClose'))){
      e.stopImmediatePropagation();e.preventDefault();
    }
  },true);
  document.addEventListener('keydown',e=>{
    if(activeImperialEvent&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault()}
  },true);
}
function ensureDailyPulse(){
  if(!state.dailyPulse||typeof state.dailyPulse!=='object')state.dailyPulse={};
  const p=state.dailyPulse;
  const monthKey=`${state.year}-${state.month}`;
  if(p.monthKey!==monthKey){p.monthKey=monthKey;p.day=1;p.lastActions=0;p.dispatchedDays=[];}
  if(!Array.isArray(p.dispatchedDays))p.dispatchedDays=[];
  if(!Array.isArray(p.decisions))p.decisions=[];
  if(p.day==null)p.day=1;
  if(p.lastActions==null)p.lastActions=state.actions;
  return p;
}
function dayEventCandidates(){
  const candidates=[
   {
    title:'宫门急奏 · 京畿民情',image:'江南水患',
    text:'京兆府来报，近日市井粮价微涨。有人请求朝廷平抑物价，也有商户说这只是商路暂时不畅。',
    choices:[
      {label:'拨银120，平抑粮价',run:()=>{state.treasury=Math.max(0,state.treasury-120);state.people=clamp(state.people+3);addLog('你批准平抑粮价，京畿民心上升。')}},
      {label:'命户部先查粮行',run:()=>{state.prestige=clamp(state.prestige+1);if(typeof buyStreetRumor==='function')buyStreetRumor('normal',true);addLog('你命户部与玄镜司关注粮行风声。')}},
      {label:'暂缓，继续观察',run:()=>{state.people=clamp(state.people-1);addLog('你暂缓干预京畿粮价。')}}]
   },
   {
    title:'朝臣奏对 · 一封密折',image:'御史弹劾',
    text:'一位言官私下递上密折，称某个府衙账册有疑点，但尚无直接证据。你要如何安排？',
    choices:[
      {get label(){return state.actions<state.maxActions&&state.treasury>=intelCost(220)?'转交玄镜司核查｜1 行动　国库 -'+intelCost(220):'密折留案，来日再查｜威望 +1'},run:()=>{if(state.actions<state.maxActions&&state.treasury>=intelCost(220)){auditCourt()}else{state.prestige=clamp(state.prestige+1);addLog('你批示玄镜司留意此事，待有资源时展开调查。')}}},
      {label:'召见言官了解情况',run:()=>{state.talent=clamp(state.talent+1);state.prestige=clamp(state.prestige+1);addLog('言官向你详细说明了可疑细节。')}},
      {label:'暂存密折，不贸然定罪',run:()=>{state.people=clamp(state.people+1);addLog('你决定谨慎处理，避免因传闻冤枉朝臣。')}}]
   },
   {
    title:'后宫来报 · 一场小争执',image:'宫宴献舞',
    text:'内侍呈报，宫中两名侍女因赏赐分配发生争执，事情虽然不大，却被许多人暗中议论。',
    choices:[
      {label:'命女官公正查处',run:()=>{state.prestige=clamp(state.prestige+1);state.people=clamp(state.people+1);addLog('宫中重新明确赏赐制度，争议逐渐平息。')}},
      {label:'赐银安抚众人（-80金）',run:()=>{state.treasury=Math.max(0,state.treasury-80);state.health=clamp(state.health+1);addLog('宫人得赏，宫中气氛略有好转。')}},
      {label:'先听她们各自说法',run:()=>{state.talent=clamp(state.talent+1);addLog('你发现这场争执背后还有人故意挑拨。')}}]
   },
   {
    title:'边关驿报 · 外邦商队',image:'外邦来朝',
    text:'边关有一支陌生商队请求进入我朝贸易。守将担心队伍中藏着探子，商人却说他们只是避雨而来。',
    choices:[
      {label:'查验文牒后准入',run:()=>{state.treasury+=90;state.prestige=clamp(state.prestige+1);addLog('商队接受了严格检查，贸易仍得以继续。')}},
      {label:'请玄镜司暗中盯梢',run:()=>{if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+3);state.army=clamp(state.army+1);addLog('你命人跟踪商队行迹。')}},
      {label:'拒绝入境',run:()=>{state.army=clamp(state.army+2);state.treasury=Math.max(0,state.treasury-50);addLog('边关戒备提高，但商路收益有所下降。')}}]
   },
   {
    title:'市井奇闻 · 寻访名士',image:'名士拒仕',
    text:'京师茶楼里有人传言，一位不愿入仕的名士近日来到城中。你是否派人结交？',
    choices:[
      {label:'以礼相待，尝试延揽',run:()=>{if(Math.random()<.43)encounterMinister('你派近臣以礼相访');else{state.talent=clamp(state.talent+1);addLog('名士虽未入朝，仍与你交换了不少治国见解。')}}},
      {label:'先请包打听查明身份',run:()=>{if(typeof buyStreetRumor==='function')buyStreetRumor('normal',true);state.talent=clamp(state.talent+1)}},
      {label:'不强求',run:()=>{state.prestige=clamp(state.prestige+1);addLog('你选择尊重名士的去留。')}}]
   },
   {
    title:'巡夜密报 · 可疑黑影',image:'刺客夜袭',
    text:'御林军夜间巡查，发现宫墙边有数道可疑身影。对方尚未闯入，但似乎在观察宫门守备。',
    choices:[
      {label:'增派禁军暗守',run:()=>{state.treasury=Math.max(0,state.treasury-90);state.army=clamp(state.army+2);addLog('宫门增加了暗哨，外人难以轻易靠近。')}},
      {label:'命人跟踪线索',run:()=>{if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+4);state.prestige=clamp(state.prestige+1);addLog('你命暗卫跟踪，试图查明可疑身影来历。')}},
      {label:'让禁军先驱散他们',run:()=>{state.army=clamp(state.army+1);addLog('禁军驱散可疑人员，但暂未查出背后主使。')}}]
   }
  ];
  if(state.treasury<1300)candidates.unshift({
    title:'户部急奏 · 府库紧张',image:'江南丰年',
    text:`户部清点库银，发现国库仅余 ${state.treasury} 金。诸臣对先税、先商还是节俭各持己见。`,
    choices:[{label:'整顿商税（+140金）',run:()=>{state.treasury+=140;state.people=clamp(state.people-1);addLog('商税整顿使国库有所恢复。')}},{label:'节用府库',run:()=>{state.treasury+=80;state.prestige=clamp(state.prestige+1);addLog('你率先削减内廷开销。')}},{label:'先顾民生',run:()=>{state.people=clamp(state.people+2);addLog('你决定暂不加重民间税负。')}}]
  });
  return candidates;
}
function dailyDispatch(count=2){
  const pool=variedPetitions(); const picked=[];
  for(let i=0;i<Math.min(count,pool.length);i++){
    const ix=Math.floor(Math.random()*pool.length);picked.push(pool.splice(ix,1)[0]);
  }
  picked.forEach(presentPetition);
}
function syncDailyEvents(){
  const p=ensureDailyPulse();const old=p.lastActions;
  if(state.actions>old){p.day=Math.min(30,(p.day||1)+(state.actions-old));p.lastActions=state.actions;}
  else if(state.actions<old){p.lastActions=state.actions;}
  const marker=document.getElementById('courtDayMarker');
  if(marker)marker.textContent=`政务日 · ${dayNames[p.day]||`第${p.day}日`}`;
  const key=`${state.year}-${state.month}-${p.day}`;
  // 漫游里先记录取证和行动，返回朝政后才呈送奏折，避免遮住对话和阻塞自动存档。
  if(document.getElementById('walk')?.open)return;
  if(!p.dispatchedDays.includes(key)){
    p.dispatchedDays.push(key);
    dispatchReignDay(p);
  }
}
function renderDailyEventDigest(){
 const box=document.getElementById('dailyEventDigest'); if(!box)return;
 const p=ensureDailyPulse();
 const recent=p.decisions.slice(0,3);
 const count=pendingImperialEvents.length+(activeImperialEvent?1:0);
 box.innerHTML=`<div class="dailyDigestHeader"><b>✦ 今日事件簿</b><span>${count?`待处理 ${count} 件 · 依次呈现`:'已处理完当前待办'}</span></div>`+
 (recent.length?`<div class="dailyDigestItems">${recent.map(e=>`<div><strong>${e.title}</strong><small>${e.decision}</small></div>`).join('')}</div>`:'<div class="dailyDigestEmpty">本日事件的选择与处理结果会留在这里，每个事件都会等你作出决定后才进入下一个。</div>');
}
const originalUpdateBeforeDaily=update;
update=function(){
  originalUpdateBeforeDaily();
  syncDailyEvents();
  renderDailyEventDigest();
};
/* ===== Living world v1: persistent arcs, autonomous NPCs, counterintel, court-harem ties, dynamic city ===== */
function lwSafe(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function lwSerial(){return (state.year-1)*12+state.month}
function lwDate(){return `景元${state.year===1?'元':state.year}年${months[state.month-1]}`}
function lwShuffleHash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function ensureLivingWorld(){
 if(!state.livingWorld||typeof state.livingWorld!=='object')state.livingWorld={};
 const w=state.livingWorld;
 if(!Array.isArray(w.arcs))w.arcs=[];
 if(!Array.isArray(w.annals))w.annals=[];
 if(!Array.isArray(w.spyClaims))w.spyClaims=[];
 if(!w.npcs)w.npcs={};
 if(!w.familyLinks)w.familyLinks={};
 if(!w.city)w.city={phase:'白日',lastDay:'',locations:{},news:[]};
 if(!Array.isArray(w.city.news))w.city.news=[];
 if(!w.city.locations||typeof w.city.locations!=='object')w.city.locations={};
 if(!w.city.phase)w.city.phase='白日';
 if(!w.seq)w.seq=1;
 if(!w.lastMonth)w.lastMonth=lwSerial();
 for(const m of state.ministers){if(!w.npcs[m.name])w.npcs[m.name]={role:'minister',attitude:'观望',intent:'勤理政务',network:lwShuffleHash(m.name)%46+20,diary:[]};}
 for(const c of state.consorts){if(!w.npcs[c.name])w.npcs[c.name]={role:'consort',attitude:'平和',intent:'修养生息',network:lwShuffleHash(c.name)%42+18,diary:[]};}
 return w;
}
function lwRecord(title,text,topic='世情'){const w=ensureLivingWorld();w.annals.unshift({date:lwDate(),title,text,topic});w.annals=w.annals.slice(0,36)}
function lwBookNpc(name,entry){const n=ensureLivingWorld().npcs[name];if(!n)return;n.diary.unshift(`${lwDate()} · ${entry}`);n.diary=n.diary.slice(0,8);const mem=npcMem(name);if(!mem.lifeEvents)mem.lifeEvents=[];mem.lifeEvents.unshift(`${lwDate()} ${entry}`);mem.lifeEvents=mem.lifeEvents.slice(0,10)}
function lwLinkForConsort(c){const w=ensureLivingWorld();if(!w.familyLinks[c.name]){const ms=state.ministers;if(!ms.length)return null;const idx=lwShuffleHash(c.name+':family')%ms.length;w.familyLinks[c.name]={name:ms[idx].name,type:['母族旧识','同乡门第','外家门客'][lwShuffleHash(c.name)%3],influence:22+lwShuffleHash(c.name)%35,favor:25,dispute:0};}const link=w.familyLinks[c.name];if(!state.ministers.some(m=>m.name===link.name)){const alt=state.ministers[0];if(alt)link.name=alt.name;else return null}return link}
function lwCreateSpyClaim(trigger='foreign'){
 const w=ensureLivingWorld();const nations=worldCountries.filter(c=>c.id!=='dasheng'&&!nationControlled(c.id));
 const c=nations.length?nations[lwShuffleHash(w.seq+':spy:'+lwSerial())%nations.length]:null;
 const m=state.ministers.length?state.ministers[lwShuffleHash(w.seq+':minister:'+lwSerial())%state.ministers.length]:null;
 const source=['驿馆译官','茶楼密探','玄镜司旧线人','边市商贩','禁中耳目'][lwShuffleHash(w.seq+':source')%5];
 const isForeign=trigger==='foreign' || !m;
 const title=isForeign?`${c?.name||'外邦'}使团密谋的传言`:`关于${m?.name||'朝臣'}的秘密指控`;
 const secret=(!isForeign&&m)?state.ministerSecrets?.[m.name]:null;
 const trueChance=isForeign?(c&&((state.worldRelations?.[c.id]??c.relation)<38)?.67:.38):(secret?clamp((secret.treachery+secret.foreignTies)/2,15,85)/100:.36);
 const claim={id:w.seq++,title,source,category:isForeign?'外邦':'朝堂',target:isForeign?(c?.id||''):m.name,targetType:isForeign?'country':'minister',
  truth:Math.random()<trueChance,confidence:35+rnd(0,36),status:'未核实',risk:rnd(28,77),detail:isForeign?'有人声称驿馆里有人在秘密接触京师官员，意图搅乱盟约。':'有人声称某位大臣暗通外部势力，但消息链中有多次转述。',
  created:lwSerial()};
 w.spyClaims.unshift(claim);w.spyClaims=w.spyClaims.slice(0,12);
 lwRecord('疑似假情报',`一条关于【${title}】的线索由${source}送来，真伪待查。`,'情报');
 return claim;
}
function lwReviewSpy(id){
 const w=ensureLivingWorld(),c=w.spyClaims.find(x=>String(x.id)===String(id));if(!c||c.status!=='未核实')return;
 if(state.treasury<135||state.actions>=state.maxActions){addLog('密令复核需要135金与1点行动力。');return}
 state.treasury-=135;state.actions++;
 const power=(state.intelligence?.level||1)*9+(state.intelligence?.counter||20)*.25;
 const decisive=Math.random()*100<clamp(52+power,58,94);
 c.status=decisive?(c.truth?'证实大体属实':'查明伪造'):'证据不足';
 c.confidence=decisive?clamp(c.confidence+36):clamp(c.confidence+9);
 if(c.status==='证实大体属实'){
   if(c.targetType==='minister'){
     const sec=state.ministerSecrets?.[c.target];if(sec)sec.evidence=clamp((sec.evidence||0)+8);
   }else if(c.target){const f=state.foreignIntel?.[c.target];if(f)f.courtPenetration=clamp((f.courtPenetration||0)+5)}
   if(typeof buyStreetRumor==='function')buyStreetRumor('secret',true,c.targetType==='minister'?`m:${c.target}`:`c:${c.target}`);
 }else if(c.status==='查明伪造'){
   state.prestige=clamp(state.prestige+2);if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+6);
 }
 lwRecord('谍报复核',`【${c.title}】的复核结果：${c.status}。`,'情报');
 show('玄镜司密报 · 真假难辨',`密探重新核对了【${c.title}】的证人、书信和中间商。\n\n复核结论：【${c.status}】。${c.status==='查明伪造'?'这可能是敌国故意投喂给皇帝的错误消息。':'仍需谨慎区分线索与罪证。'}`,[{label:'归档密报',run:()=>addLog(`你收下了这份谍报复核结论。`)}],eventImages['外邦来朝']||eventArt.trade);
 update();
}
function lwCounterPlot(){
 if(state.treasury<175||state.actions>=state.maxActions){addLog('布置反间需175金及1点行动力。');return}
 state.treasury-=175;state.actions++;if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+14);
 const w=ensureLivingWorld();const unresolved=w.spyClaims.filter(x=>x.status==='未核实');
 const falseClaims=unresolved.filter(c=>!c.truth);
 if(falseClaims.length&&Math.random()<.58){const c=falseClaims[0];c.status='查明伪造';c.confidence=clamp(c.confidence+20);lwRecord('反间奏效',`玄镜司布置回马枪，识破了【${c.title}】中的迷惑线索。`,'情报')}
 else lwRecord('反间部署','玄镜司加派双线耳目，反间能力有所提高。','情报');
 addLog('你布置反间网络，降低了敌国投喂假消息的风险。');update();
}
function lwProtectWitness(){
 if(state.treasury<120||state.actions>=state.maxActions){addLog('保护证人需要120金及1点行动力。');return}
 state.treasury-=120;state.actions++;if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+6);
 const cases=state.streetLife?.caseFiles?.filter(x=>!x.verdict) ||[];const c=cases[0];
 if(c){c.evidence=(c.evidence||0)+1; if(Array.isArray(c.history))c.history.unshift(`${lwDate()}：玄镜司保护了关键证人，证词得以保全。`);if(typeof updateCaseDerived==='function')updateCaseDerived(c)}
 lwRecord('秘密护证',c?`卷宗【${c.title}】关键证人暂获保护。`:'京师多条敏感线人的身份得到遮护。','情报');update();
}
function lwNewArc(ep){
 const w=ensureLivingWorld();if(w.arcs.filter(a=>!a.done).length>=2)return;
 const kind=ep?.arc==='spy'||ep?.arc==='assassin'?'espionage':(ep?.arc==='lady'?'family':'corruption');
 const origin=capitalDistrictDefs[ep.district]?.name||'皇城';
 const name=kind==='espionage'?'京师夜雨密牒':kind==='family'?'宫门花宴疑云':'漕运暗账奇案';
 const newest=state.ministers[lwShuffleHash(w.seq+':arc')%Math.max(1,state.ministers.length)]?.name||'不明京官';
 w.arcs.unshift({id:w.seq++,title:name,kind,origin,stage:0,due:lwSerial()+1,proof:0,heat:0,trust:1,actor:newest,done:false,history:[`${lwDate()}：${origin}的一次奇遇留下了未解线索。`]});
 lwRecord('故事伏笔',`【${name}】的线索从${origin}延伸至宫中；来月可能有新发展。`,'剧情');
}
function lwArcText(a){
 const name=a.actor;
 if(a.stage===0)return `你在${a.origin}获得的零碎线索，竟被宫中一封没有署名的密信重新提起。写信的人暗示：${a.kind==='espionage'?'有外邦势力正秘密接触朝臣':a.kind==='family'?'一次后宫宴会可能牵涉外朝门第':'几笔漕运账目不翼而飞'}。卷宗里出现了【${name}】的名字，但证据尚不充分。`;
 if(a.stage===1)return `一个自称知情的证人现身，却被另一批人抢先盯上。玄镜司发现有人在故意误导调查。你之前留下的线索强度为${a.proof}，行动暴露风险为${a.heat}。`;
 return `这条从${a.origin}延续数月的案件终于出现突破。线人留下半封往来信，麒麟阁内对【${name}】的嫌疑争执不休。你必须选择如何收束这场风波。`;
}
function lwNextArc(id,choice){
 const w=ensureLivingWorld(),a=w.arcs.find(x=>x.id===id);if(!a||a.done)return;
 if(choice==='verify'){a.proof+=2;a.trust+=1;a.history.unshift(`${lwDate()}：你坚持多方交叉核验。`)}
 if(choice==='raid'){a.proof+=1;a.heat+=2;a.history.unshift(`${lwDate()}：你采取强硬行动，局面趋于紧张。`)}
 if(choice==='wait'){a.heat=Math.max(0,a.heat-1);a.history.unshift(`${lwDate()}：你暂缓惊动嫌疑人。`)}
 if(choice==='protect'){a.trust+=2;a.proof+=1;a.history.unshift(`${lwDate()}：证人被安排暗卫保护。`)}
 if(choice==='mislead'){a.heat+=2;a.proof+=2;a.history.unshift(`${lwDate()}：你借用反间计制造了诱敌机会。`)}
 if(choice==='convict'||choice==='pardon'||choice==='secret'){
   let ending='';
   if(choice==='convict'){
     if(a.proof>=3){ending='证据链完备，朝臣与外邦的秘密往来被揭露。';state.prestige=clamp(state.prestige+5);state.people=clamp(state.people+2)}
     else {ending='证据不足却贸然定罪，引发朝中争议。';state.prestige=clamp(state.prestige-4);state.people=clamp(state.people-3)}
   } else if(choice==='pardon'){ending='你选择宽赦并公开核查经过，平息眼前纷争，但线索仍有疑点。';state.people=clamp(state.people+3)}
   else {ending='玄镜司将涉案渠道暂时保留为暗线，你获得了新的反间机会。';if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+8);state.prestige=clamp(state.prestige+1)}
   a.history.unshift(`${lwDate()}：【结局】${ending}`);a.ending=ending;a.done=true;
   lwRecord(`${a.title} · 结局`,ending,'剧情');
   if(typeof scheduleFollowup==='function')scheduleFollowup(a.title+'余波',choice==='convict'?'数月后，京师议论仍未完全平息，部分党羽开始试探朝廷态度。':choice==='pardon'?'先前的宽宥让一些人物心存感激，也有人怀疑你未尽查清。':'那条保留下来的暗线再次送来消息，或许以后还能派上用场。',2,'court');
   addLog(`持续剧情【${a.title}】已达成结局。`);update();return;
 }
 a.stage++;a.due=lwSerial()+1;lwRecord(`${a.title} · 线索推进`,a.history[0],'剧情');update();
}
function lwPresentArc(a){
 const text=lwArcText(a);
 const choices=a.stage<2?[
  {label:'让玄镜司多方核验',run:()=>lwNextArc(a.id,'verify')},
  {label:'先发制人，秘密搜查',run:()=>lwNextArc(a.id,'raid')},
  {label:a.stage===1?'保护关键证人':'暂不惊动，继续观察',run:()=>lwNextArc(a.id,a.stage===1?'protect':'wait')}
 ]:[{label:'御前公开处置',run:()=>lwNextArc(a.id,'convict')},{label:'暂缓定罪、公开复核',run:()=>lwNextArc(a.id,'pardon')},{label:'留作玄镜司反间暗线',run:()=>lwNextArc(a.id,'secret')}];
 a.due=lwSerial()+999; // avoid duplicate presentation during nested update until decision
 show(`持续剧情 · ${a.title}`,lwArcText(a),choices,eventImages[a.kind==='espionage'?'刺客夜袭':a.kind==='family'?'宫宴献舞':'御史弹劾']||eventArt.trade);
}
function lwAutonomousMonth(){
 const w=ensureLivingWorld();
 const ms=[...state.ministers],cs=[...state.consorts];
 if(ms.length){
  const m=ms[lwShuffleHash(lwSerial()+':minister')%ms.length];const n=w.npcs[m.name],sec=state.ministerSecrets?.[m.name];
  const a=advisorAttrs(m),reputation=advisorReliability(m),roll=Math.random();
  if(roll<.27){n.intent='私下拜访同僚';n.network=clamp(n.network+3);m.factionSupport=clamp((m.factionSupport||50)+2);lwBookNpc(m.name,'与同僚私下交往，朝中支持略有提升。')}
  else if(roll<.55){n.intent='主动整理奏章';state.talent=clamp(state.talent+1);changeNpcRelation(m.name,1);lwBookNpc(m.name,'主动整理政务，向皇帝呈交建议。')}
  else if(roll<.78){n.intent='走访民间';state.people=clamp(state.people+1);lwBookNpc(m.name,'离开官署访察百姓，带回民情。')}
  else {n.intent='研究军事与边防';state.army=clamp(state.army+1);lwBookNpc(m.name,'与将校研讨边防部署。')}
  if(sec&&sec.treachery>=72&&Math.random()<.35){n.attitude='心怀戒备';sec.treachery=clamp(sec.treachery+2);n.network=clamp(n.network+3);lwBookNpc(m.name,'近期交往日益隐秘，但朝中尚无直接罪证。')}
  else n.attitude=reputation>=75?'受人信赖':reputation<=47?'需要观察':'朝堂活跃';
  if(Math.random()<.55){const msg=`臣近日${n.intent}，在京中听见几条新议论。${state.treasury<1200?'国库紧张，还请陛下优先处置财政。':'臣希望陛下记得，重要决定不只在一朝一夕。'}`;wRecordNpcMail(m.name,'minister',msg,n.attitude)}
 }
 if(cs.length){
  const c=cs[lwShuffleHash(lwSerial()+':consort')%cs.length],n=w.npcs[c.name],link=lwLinkForConsort(c);
  if(link){const tense=(c.jealousy||0)>55;link.influence=clamp(link.influence+(tense?2:1),5,100);link.dispute=clamp(link.dispute+(tense?2:-1),0,100);
   const m=state.ministers.find(x=>x.name===link.name);if(m && tense)m.factionSupport=clamp((m.factionSupport||50)+1);
   n.intent=tense?'暗中探听后宫消息':'与旧识通信';lwBookNpc(c.name,`${n.intent}，外家旧识${link.name}在朝堂上的影响略有变化。`);
   if(Math.random()<.58)wRecordNpcMail(c.name,'consort',`臣妾最近与${link.type}${link.name}那边有些往来。${tense?'宫里流言不少，臣妾希望陛下不要只听一面之词。':'若有一日朝廷需要帮忙打听风向，臣妾愿尽一份心。'}`,(tense?'忧心':'平静'));
  }
 }
 if(cs.length&&Math.random()<.26){const c=cs[lwShuffleHash(w.seq+':courtlink')%cs.length],link=lwLinkForConsort(c);if(link && link.influence>38){
   const m=state.ministers.find(x=>x.name===link.name);
   show('后宫与朝堂 · 门第请托',`宫中传来风声：【${c.name}】的${link.type}【${link.name}】与一些门客往来日密。有人请求皇帝出面照拂，也有人提醒此举可能让外廷议论。`,[
    {label:'按能力办事，不徇私情',run:()=>{state.prestige=clamp(state.prestige+2);link.dispute=clamp(link.dispute-8);lwRecord('外家请托','你要求宫廷与朝堂各守分寸。','宫闱')}},
    {label:'略施恩惠，照顾旧识',run:()=>{if(m)m.factionSupport=clamp((m.factionSupport||50)+7);c.favor=clamp((c.favor||50)+6);link.influence=clamp(link.influence+8);link.dispute=clamp(link.dispute+8);lwRecord('外家请托','你予以照拂，但引起其他门第议论。','宫闱')}},
    {label:'让玄镜司暗查私党',run:()=>{link.influence=clamp(link.influence-7);link.dispute=clamp(link.dispute+3);if(state.intelligence)state.intelligence.counter=clamp(state.intelligence.counter+4);lwRecord('外家请托','你选择暗查而非立即定罪。','宫闱')}}
   ],eventImages['宫宴献舞']||eventArt.trade);
  }}
}
function wRecordNpcMail(name,role,text,mood){if(!Array.isArray(state.npcInbox))state.npcInbox=[];state.npcInbox.unshift({id:Date.now()+Math.random(),name,role,text,mood,read:false,time:lwDate()});state.npcInbox=state.npcInbox.slice(0,35)}
function lwTickMonth(){
 const w=ensureLivingWorld(),s=lwSerial();if(w.lastMonth===s)return;
 w.lastMonth=s;
 lwAutonomousMonth();
 const due=w.arcs.filter(a=>!a.done&&a.due<=s);if(due.length)lwPresentArc(due[0]);
 if(Math.random()<.42 && w.spyClaims.filter(x=>x.status==='未核实').length<5){const tip=lwCreateSpyClaim(Math.random()<.6?'foreign':'minister'); if(Math.random()<.6)show('玄镜司急报 · 来源不明',`密探送来一条关于【${tip.title}】的消息。\n\n消息来源：${tip.source}。\n\n这是一条尚未证实的线索，敌国也可能在投喂假消息。`,[{label:'收入玄镜司密档',run:()=>addLog('你命玄镜司保存线索，待核验后再处置。')},{label:'令密探交叉复核',run:()=>lwReviewSpy(tip.id)}],eventImages['外邦来朝']||eventArt.trade)}
}
function lwCityDay(){
 const w=ensureLivingWorld(),p=state.dailyPulse||{},day=p.day||1,key=`${state.year}-${state.month}-${day}-${w.city.phase}`;
 if(w.city.lastDay===key)return; w.city.lastDay=key;
 const districts=Object.keys(capitalResidentDefs||{});
 const all=Object.keys(capitalDistrictDefs);
 const sourceByNight=['tea','night','courier','dock','noble'],sourceByDay=['tea','academy','east','west','clinic','ministries','dock'];
 for(const home of districts){const keyName=capitalResidentDefs[home].name,seed=lwShuffleHash(key+keyName);const wander=seed%10<4;
  const favorites=w.city.phase==='入夜'?sourceByNight:sourceByDay;
  w.city.locations[home]=wander?favorites[seed%favorites.length]:home;
 }
 const notable=districts.filter(id=>w.city.locations[id]!==id).slice(0,4).map(id=>`${capitalResidentDefs[id].name}今${w.city.phase==='入夜'?'夜':'日'}去了${capitalDistrictDefs[w.city.locations[id]]?.name||'街上'}`);
 w.city.news=notable.length?notable:['京中坊市如常，部分线人暗中走动。'];
}
function lwToggleCityPhase(){const w=ensureLivingWorld();w.city.phase=w.city.phase==='白日'?'入夜':'白日';w.city.lastDay='';lwCityDay();lwRecord('皇城时辰',`你调整了行程，准备在${w.city.phase}探索皇城。`,'皇城');update()}
function lwSpeakWithResident(home){
 const w=ensureLivingWorld(),dest=w.city.locations[home]||home;if(dest!==home && activeCapitalDistrict===home){
   show('城中人物 · 外出未归',`你原本想拜访【${capitalResidentDefs[home].name}】，却被告知他此刻去了【${capitalDistrictDefs[dest]?.name||'城中'}】。\n\n你可以在皇城地图上前往那处地点，也可以等下一个政务日再来。`,[{label:`前往${capitalDistrictDefs[dest]?.name||'其所在处'}`,run:()=>{activeCapitalDistrict=dest;renderCapitalMap();renderDistrictDetail()}},{label:'改日再来',run:()=>{}}],districtHeroImage(home));
   return;
 }
 talkCapitalResident(home);
}
function lwRenderDistrictPeople(){
 const root=document.getElementById('districtDetail');if(!root)return; const w=ensureLivingWorld(),id=activeCapitalDistrict;
 let ex=root.querySelector('.livingPeopleCard');if(ex)ex.remove();
 ex=document.createElement('div');ex.className='livingPeopleCard';
 const visitors=Object.keys(w.city.locations).filter(home=>w.city.locations[home]===id&&home!==id);
 const home=capitalResidentDefs[id],homeAway=home&&(w.city.locations[id]!==id);
 ex.innerHTML=`<div class="livingSmallHead">◈ ${w.city.phase}人物行踪</div><div class="livingPeopleIntro">${homeAway?`${lwSafe(home.name)}今日去了${lwSafe(capitalDistrictDefs[w.city.locations[id]]?.name||'别处')}。`:(home?`${lwSafe(home.name)}今日在本区。`:'')}</div>`+
  (visitors.map(h=>`<button type="button" data-lw-talk="${lwSafe(h)}">拜访来客：${lwSafe(capitalResidentDefs[h].name)} · ${lwSafe(capitalResidentDefs[h].role)}</button>`).join('')||'<small>目前没有其他熟识人物来访。</small>');
 root.appendChild(ex);
 ex.querySelectorAll('[data-lw-talk]').forEach(b=>b.addEventListener('click',()=>talkCapitalResident(b.dataset.lwTalk)));
 const baseBtn=root.querySelector('#capitalTalkResident');if(baseBtn&&homeAway){baseBtn.textContent='人物外出 · 查看行踪';baseBtn.disabled=false;baseBtn.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();lwSpeakWithResident(id)},true);}
}
function lwRenderCityBoard(){const w=ensureLivingWorld();const anchor=document.getElementById('streetStats');if(!anchor)return;
 let box=document.getElementById('lwCityDayboard');if(!box){box=document.createElement('div');box.id='lwCityDayboard';box.className='livingCityBoard';anchor.insertAdjacentElement('afterend',box)}
 box.innerHTML=`<div><b>◈ 皇城风物 · ${w.city.phase}</b><small>人物会随政务日与昼夜变换行踪；也可以追访他们目前所在的城区。</small></div><div class="livingCityActions"><button type="button" id="lwToggleCity">${w.city.phase==='白日'?'切换入夜':'切换白日'}</button></div><div class="livingCityNews">${w.city.news.slice(0,4).map(v=>`<span>${lwSafe(v)}</span>`).join('')}</div>`;
 box.querySelector('#lwToggleCity').addEventListener('click',lwToggleCityPhase);
}
function lwRenderMainWorld(){
 const w=ensureLivingWorld();let root=document.getElementById('lwMainBoard');if(!root){const main=document.getElementById('page-main');if(!main)return;root=document.createElement('section');root.className='panel livingMainBoard';root.id='lwMainBoard';main.appendChild(root)}
 const latest=w.arcs.find(a=>!a.done),ann=w.annals.slice(0,3);
 root.innerHTML=`<div class="livingPanelHeader"><div><small>WORLD IN MOTION</small><h3>✦ 朝野世情 · 活着的天下</h3></div><button data-lw-jump="chronicle">查看世情档案 →</button></div><div class="livingMiniGrid"><div><b>${w.arcs.filter(a=>!a.done).length}</b><small>发展中的长篇剧情</small></div><div><b>${state.ministers.length+state.consorts.length}</b><small>具有独立行动的宫廷人物</small></div><div><b>${w.spyClaims.filter(x=>x.status==='未核实').length}</b><small>等待查证的可疑谍报</small></div><div><b>${w.city.phase}</b><small>皇城时段</small></div></div><div class="livingStoryTicker">${latest?`<b>正在发展：${lwSafe(latest.title)}</b><small>${lwSafe(latest.origin)}留下线索，${lwSafe(latest.history[0]||'')}。</small>`:'<b>当前暂无进行中的长篇剧情</b><small>在皇城完成连续奇遇后，可能触发跨越数月的新篇章。</small>'}</div><div class="livingRecent">${ann.map(a=>`<span>${lwSafe(a.date)} · ${lwSafe(a.title)}</span>`).join('')||'<span>人间烟火与朝堂风云，都会逐渐留下记录。</span>'}</div>`;
 root.querySelector('[data-lw-jump]')?.addEventListener('click',()=>streetOpenPage('chronicle'));
}
function lwRenderSpyDesk(){
 const intel=document.getElementById('page-intelligence');if(!intel)return;
 let root=intel.querySelector('#lwSpyDesk');if(!root){root=document.createElement('section');root.id='lwSpyDesk';root.className='livingSpyDesk';const stats=intel.querySelector('#intelStats');(stats||intel.querySelector('.panel'))?.insertAdjacentElement('afterend',root)}
 const w=ensureLivingWorld();
 root.innerHTML=`<div class="livingPanelHeader"><div><small>COUNTER INTELLIGENCE</small><h3>◆ 假情报与双面线人</h3><p>所有举报都只是线索，真实与伪造都可能存在。不要在证据不足时直接处置朝臣。</p></div><div class="livingBtnRow"><button id="lwCounter">布置反间 · 175金</button><button id="lwWitness">保护证人 · 120金</button></div></div><div class="livingSpyClaims">${w.spyClaims.slice(0,5).map(c=>`<article><div><b>${lwSafe(c.title)}</b><small>${lwSafe(c.source)} · ${lwSafe(c.category)} · ${lwSafe(c.status)}</small></div><p>${lwSafe(c.detail)}</p><div class="livingClaimFoot"><span>来源自称可信 ${c.confidence}% · ${c.status==='未核实'?'未核验':c.status}</span>${c.status==='未核实'?`<button data-lw-review="${c.id}">交叉复核 · 135金</button>`:''}</div></article>`).join('')||'<article><b>暂无可疑谍报</b><p>每月有概率出现新线索，也可先在皇城打听密闻。</p></article>'}</div>`;
 root.querySelector('#lwCounter')?.addEventListener('click',lwCounterPlot);root.querySelector('#lwWitness')?.addEventListener('click',lwProtectWitness);
 root.querySelectorAll('[data-lw-review]').forEach(b=>b.addEventListener('click',()=>lwReviewSpy(b.dataset.lwReview)));
}
function lwComfortConsort(name){const c=getConsort(name);if(!c)return;if(state.treasury<90){addLog('安抚宫廷需90金。');return}
 state.treasury-=90;c.jealousy=clamp((c.jealousy||0)-12);c.favor=clamp((c.favor||50)+3);const link=lwLinkForConsort(c);if(link)link.dispute=clamp(link.dispute-12);lwRecord('安抚后宫',`你亲自安抚了${c.name}，暂时缓和宫廷与外家的嫌隙。`,'宫闱');update()}
function lwBalanceFamily(name){const c=getConsort(name),link=c&&lwLinkForConsort(c);if(!link)return;
 link.influence=clamp(link.influence-9);link.dispute=clamp(link.dispute+4);state.prestige=clamp(state.prestige+1);
 const m=state.ministers.find(x=>x.name===link.name);if(m)m.factionSupport=clamp((m.factionSupport||50)-4);
 lwRecord('制衡门第',`你限制了${c.name}所关联的${link.type}${link.name}的额外请托。`,'宫闱');update();}
function lwRenderFamilyBoard(){
 const page=document.getElementById('page-harem');if(!page)return;
 let root=page.querySelector('#lwFamilyNetwork');if(!root){root=document.createElement('section');root.id='lwFamilyNetwork';root.className='panel livingFamilyBoard';page.appendChild(root)}
 const w=ensureLivingWorld();
 root.innerHTML=`<div class="livingPanelHeader"><div><small>PALACE & COURT</small><h3>❖ 后宫与外廷门第关系</h3><p>这是本局虚构建立的世交网络，并非真实历史亲属关系。恩宠、争宠与储位会改变朝堂支持。</p></div></div><div class="livingFamilyGrid">${state.consorts.map(c=>{const link=lwLinkForConsort(c);return `<article><div class="livingFamilyName"><b>${lwSafe(c.name)}</b><span>宠爱 ${c.favor||50} · 醋意 ${c.jealousy||0}</span></div><div class="livingFamilyLine">${link?`${lwSafe(link.type)} · 【${lwSafe(link.name)}】`:'尚无朝堂旧识'}</div><div class="livingBar"><i style="width:${link?.influence||0}%"></i></div><small>门第影响 ${link?.influence||0} · 流言 ${link?.dispute||0}</small><div class="livingBtnRow"><button data-lw-comfort="${lwSafe(c.name)}">安抚宫廷 · 90金</button><button data-lw-balance="${lwSafe(c.name)}">制衡外家</button></div></article>`}).join('')}</div>`;
 root.querySelectorAll('[data-lw-comfort]').forEach(b=>b.addEventListener('click',()=>lwComfortConsort(b.dataset.lwComfort)));
 root.querySelectorAll('[data-lw-balance]').forEach(b=>b.addEventListener('click',()=>lwBalanceFamily(b.dataset.lwBalance)));
}
function lwRenderChronicle(){
 const root=document.getElementById('lwChronicleContent');if(!root)return;const w=ensureLivingWorld();
 const active=w.arcs.filter(a=>!a.done),old=w.arcs.filter(a=>a.done);
 const tales=`<section><div class="livingPanelHeader"><div><small>BUTTERFLY NARRATIVES</small><h3>连续故事 · 命运回响</h3></div><div class="livingBtnRow"><span>${active.length} 条故事发展中</span><button id="lwSeekPlot">派人寻找新线索 · 60金</button></div></div><div class="livingTimeline">${[...active,...old].slice(0,9).map(a=>`<article><div class="livingPhase">${a.done?'结局已定':`第 ${Math.min(a.stage+1,3)} / 3 章`}</div><b>${lwSafe(a.title)}</b><p>${lwSafe(a.history[0]||'')} ${a.done?lwSafe(a.ending||''):''}</p><small>起点：${lwSafe(a.origin)} · 调查线索 ${a.proof} · 行动风险 ${a.heat}</small></article>`).join('')||'<article><b>暂无持续剧情</b><p>在皇城完成连环奇遇后，有机会开启跨越数月的后续事件。</p></article>'}</div></section>`;
 const people=`<section><div class="livingPanelHeader"><div><small>UNSCRIPTED LIVES</small><h3>朝堂与宫闱 · 自主人物</h3></div><span>行动随月份变化</span></div><div class="livingPeopleGrid">${[...state.ministers,...state.consorts].slice(0,18).map(p=>{const n=w.npcs[p.name];return `<article><b>${lwSafe(p.name)}</b><span>${n.role==='minister'?'朝臣':'后宫'} · ${lwSafe(n.attitude)}</span><p>${lwSafe(n.intent)}；最近动向：${lwSafe(n.diary[0]||'暂无明显动向')}</p></article>`}).join('')}</div></section>`;
 const records=`<section><div class="livingPanelHeader"><div><small>ROYAL ANNALS</small><h3>天下年鉴</h3></div></div><div class="livingAnnals">${w.annals.slice(0,16).map(a=>`<article><small>${lwSafe(a.date)} · ${lwSafe(a.topic)}</small><b>${lwSafe(a.title)}</b><p>${lwSafe(a.text)}</p></article>`).join('')||'<article>重要事件的后续与人物动向，会逐月记录于此。</article>'}</div></section>`;
 root.innerHTML=tales+people+records;root.querySelector('#lwSeekPlot')?.addEventListener('click',lwSeekPlot);
}
function lwSeekPlot(){const w=ensureLivingWorld();if(w.arcs.filter(a=>!a.done).length>=2){addLog('眼下已有两条持续调查，先处理现有线索。');return}if(state.treasury<60||state.actions>=state.maxActions){addLog('寻找线索需60金和1点行动力。');return}state.treasury-=60;state.actions++;lwNewArc({district:'tea',arc:Math.random()<.5?'spy':'ordinary'});addLog('暗访人员搜集了一条持续剧情线索，预计下月送达后续消息。');update()}
const __lwPriorChooseCityArc=chooseCityArc;
chooseCityArc=function(id){
 const w=ensureLivingWorld();
 if(w.city.phase==='入夜'&&['night','dock','tea','courier','noble'].includes(id)&&Math.random()<.55)return Math.random()<.56?'spy':'assassin';
 if(w.city.phase==='白日'&&['academy','temple','east','clinic','tea'].includes(id)&&Math.random()<.33){
   if(episodePoolCandidate('minister',id))return 'scholar';
   if(episodePoolCandidate('consort',id))return 'lady';
 }
 return __lwPriorChooseCityArc(id);
};
const __lwPriorMinisterChat=autonomousMinisterReply;
autonomousMinisterReply=function(m,msg){
 const ans=__lwPriorMinisterChat(m,msg); const event=npcMem(m.name).lifeEvents?.[0];
 if(event && /最近|忙什么|在做|经历|上次/.test(msg))return ans+` 臣最近还曾${event.replace(/^.*?· /,'')}这件事臣记得清楚。`;
 return ans;
};
const __lwPriorConsortChat=autonomousConsortReply;
autonomousConsortReply=function(c,msg){
 const ans=__lwPriorConsortChat(c,msg),event=npcMem(c.name).lifeEvents?.[0],link=lwLinkForConsort(c);
 if(/外家|家族|亲戚|朝臣关系/.test(msg)&&link)return ans+` 说到宫外关系，臣妾在本局与【${link.name}】有一层${link.type}的联系，只盼陛下公允相待。`;
 if(event&&/最近|忙什么|在做|经历|上次/.test(msg))return ans+` 近来臣妾还曾${event.replace(/^.*?· /,'')}`;
 return ans;
};
const __lwPriorRecordCityEpisode=recordCityEpisode;
recordCityEpisode=function(ep,title,narrative){__lwPriorRecordCityEpisode(ep,title,narrative);if(ensureLivingWorld().arcs.filter(a=>!a.done).length===0 || Math.random()<.4)lwNewArc(ep);}
const __lwPriorRenderDistrictDetail=renderDistrictDetail;
renderDistrictDetail=function(){__lwPriorRenderDistrictDetail();lwRenderDistrictPeople()};
const __lwPriorRenderIncognito=renderIncognito;
renderIncognito=function(){__lwPriorRenderIncognito();lwRenderCityBoard();lwRenderDistrictPeople()};
const __lwDailySync=syncDailyEvents;
syncDailyEvents=function(){if(!document.getElementById('startOverlay')?.classList.contains('hidden'))return;__lwDailySync()};
const __lwPriorUpdate=update;
update=function(){
 ensureLivingWorld();lwTickMonth();
 __lwPriorUpdate();
 lwCityDay();
 lwRenderMainWorld();lwRenderSpyDesk();lwRenderFamilyBoard();lwRenderChronicle();lwRenderCityBoard();lwRenderDistrictPeople();
};

