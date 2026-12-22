const siteTitle = document.title
const $ = (q) => document.querySelector(q),
  main = $("#main"),
  panel = $("#panel")
const { images, arts, articles: posts } = book
const byID = Object.fromEntries(posts.map((post, i) => [post.id, { ...post, i }]))
const art = Object.fromEntries(arts.map((a) => [a[0], a]))
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

function load(k) {
  try {
    return localStorage.getItem("pure-" + k)
  } catch {
    return null
  }
}
function save(k, v) {
  try {
    localStorage.setItem("pure-" + k, v)
  } catch {}
}
let lastRead = byID[load("read")]?.id
let route = "",
  current = "",
  mode = "",
  jump = ""
const anchors = {
  talk: "Zootopia",
  volunteer: "Squirrel",
  neon: "Grass",
  holiday: "Judy",
  summerstories: "Squirrel",
  train: "Bird",
  happy: "Rose",
  move: "Bird",
}
const photos = {
  lake: "蓝天下，站在粉色湖边抬起手",
  roses: "木桌前，侧脸与一束红玫瑰",
  hands: "相握的手，白色针织袖口",
  summerstories2: "多伦多 · The Woman in Cabin 10",
  summerstories3: "苏州 · 黄昏的光",
  summerstories4: "上海 · 车窗",
  summerstories5: "滑铁卢 · 走廊",
  summerstories6: "波士顿 · Harvard Bridge",
  summerstories7: "旧金山 · 金门大桥",
  volunteer0: "San Jose · 树荫",
  volunteer1: "分装核桃",
  volunteer2: "Santa Clara · 午餐",
}
function artFor(p) {
  const k = anchors[p.id]
  return k && images[k] ? k : p.img
}
function scene(p) {
  let k = anchors[p.id]
  return k && images[k] && ["neon", "holiday"].includes(p.id) ? k : p.img
}
function pic(k, caption, lazy = false) {
  return `<img ${lazy ? 'loading="lazy"' : ""} style="aspect-ratio:${book.sizes[k].join("/")}" alt="${caption}" src="${images[k]}">`
}
// Keep highlighting for bookmarked links from the retired photo collection.
const memories = [
  ["summerstories3", "苏州", "2020 夏", "summerstories", "这个夏天没那么有意思。", "夏天", "sun"],
  [
    "summerstories4",
    "上海",
    "2021 夏",
    "summerstories",
    "是啊，因为梦想。|那么，18岁的我，梦想又是什么呢？",
    "梦想",
    "rail",
  ],
  [
    "summerstories2",
    "多伦多",
    "2019 夏",
    "summerstories",
    "17岁的夏天我的梦想是本科读文科，|研究生考法学院。||维护正义，拯救世界，保卫和平。",
    "17岁",
    "paper",
  ],
  [
    "summerstories5",
    "滑铁卢",
    "2022 夏",
    "present",
    "新生活很好。||我也不再怀念滑铁卢。",
    "滑铁卢",
    "water",
  ],
  [
    "Bird",
    "给我最爱的人",
    "2024.05.10",
    "mom",
    "妈妈在客厅买了个晾衣架，|所以被褥和外套都有太阳的香味。",
    "太阳的香味",
    "paper",
  ],
  [
    "summerstories7",
    "旧金山",
    "2024 夏",
    "train",
    "不知道下次回来是什么时候了。|也不知道属于我的未来在哪里。",
    "未来",
    "portrait",
  ],
  [
    "Deer",
    "鹿 · 叶 · 蝶",
    "2023.03.31",
    "soft",
    "现在的我可能更像一只|在花丛里漫无目的飞舞的蝴蝶。",
    "蝴蝶",
    "paper",
  ],
]
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const paths = {
  all: ["全部", Object.keys(byID)],
  love: ["纽扣", ["birth21", "lifeinaday2", "facts", "boat"]],
  work: [
    "工牌",
    [
      "lifeinaday",
      "me",
      "summerstories",
      "volunteer",
      "genderfluidity",
      "train",
      "talk",
      "third",
      "chase",
      "happy",
      "present",
      "soft",
      "career",
      "blessed",
      "move",
    ],
  ],
  kin: ["屋檐", ["birth21", "summerstories", "dad", "mom", "home", "holiday"]],
  self: [
    "蝴蝶",
    [
      "me",
      "birth21",
      "summerstories",
      "genderfluidity",
      "third",
      "chase",
      "soft",
      "holiday",
      "neon",
      "happy",
      "present",
      "move",
    ],
  ],
}
const sketchThemes = {
  Judy: ["self"],
  Grass: ["self"],
  Rose: ["love", "self"],
  Deer: ["self"],
  Zootopia: ["work", "self"],
  Squirrel: ["kin"],
  Beso: ["love"],
  Heart: ["love"],
  Bird: ["kin"],
  Poquito: ["love"],
}
const clusters = [
  ["Rose", "Zootopia", "Deer", "Squirrel"],
  ["Beso"],
  ["Heart"],
  ["Bird"],
  ["Poquito"],
  ["Grass"],
  ["Judy"],
]
const traces = {
  ice: [
    "冰淇淋",
    [
      [
        "summerstories",
        "2019",
        "多伦多，十七岁",
        "去楼下gelato shop购入一个triple scoop。",
        "triple scoop",
      ],
      [
        "lifeinaday",
        "2022",
        "梦里的微波炉",
        "The ice cream was cold so I suggested to heat it up using the microwave.",
        "ice cream",
      ],
      [
        "lifeinaday2",
        "2024",
        "滑铁卢，梦里的 7:48 PM",
        "All of a sudden, a guy who was playing basketball nearby ran into me and said he could save my legs by making me consume tons of ice cream bars.",
        "ice cream bars",
      ],
    ],
  ],
  coffee: [
    "咖啡",
    [
      [
        "summerstories",
        "2019",
        "十七岁写的十四行诗",
        "Ice americano diluted with countless dusty kisses.",
        "Ice americano",
      ],
      ["birth21", "2023", "滑铁卢的夏天", "一口咖啡一口水，夏天就这么不知不觉地过去了。", "咖啡"],
      [
        "lifeinaday2",
        "2024",
        "工作间隙",
        "Sipping ice americano during a break from work, grabbing snacks as I wandered through the park, visiting the bridge for the thousandth time...",
        "ice americano",
      ],
      [
        "facts",
        "2025",
        "第一次约会",
        "Well, I thought I was cute and attractive too, so I directly asked him to grab coffee.",
        "coffee",
      ],
      [
        "present",
        "2025",
        "温哥华，新朋友",
        "We grabbed coffee, spent quality time together, and talked for hours, yet I still felt our minds were far from each other (not to be interpreted in a bad way).",
        "coffee",
      ],
    ],
  ],
  luggage: [
    "行李箱",
    [
      ["move", "2017", "第一次独自搬家", "我拖着30kg的行李失足从楼梯上摔了下来", "30kg"],
      [
        "home",
        "2024",
        "离家前的最后一晚",
        "在家的最后一晚，爸爸妈妈把我原本八分满的行李箱塞得满满的，原本17kg的行李箱直接超重。",
        "17kg",
      ],
      ["happy", "2025", "多伦多", "除了几件行李，什么都不带走。", "行李"],
      ["move", "2026", "第十六次", "从2017年到现在一共搬了16次家", "16次"],
    ],
  ],
  snow: [
    "雪",
    [
      [
        "birth21",
        "2023",
        "滑铁卢",
        "冬天的小城白雪皑皑，相比起细密的雨夹雪，我还是更喜欢白茫茫的大雪，只因它纯粹得更彻底。",
        "大雪",
      ],
      [
        "boat",
        "2025",
        "一个没有一起散步的冬天",
        "可雪下着的时候，我们不在一起，雪停了，也没有。",
        "雪停了",
      ],
    ],
  ],
  night: [
    "醒来",
    [
      ["lifeinaday", "2022", "菠萝冰淇淋", "I woke up.", "woke up"],
      ["lifeinaday2", "2024", "一直等到日落", "I woke up.", "woke up"],
      ["boat", "2025", "日全食", "昨天晚上又做梦了。梦到和你去看日全食。", "日全食"],
      ["third", "2025", "午睡，十八点二十二分", "i wish i never need to wake up", "wake up"],
    ],
  ],
  summer: [
    "七个夏天",
    [
      ["summerstories", "2018", "杭州", "美国梦在这个夏天在我心中被点燃。", "美国梦"],
      [
        "summerstories",
        "2019",
        "多伦多",
        "17岁的夏天我的梦想是本科读文科，研究生考法学院。",
        "法学院",
      ],
      ["summerstories", "2020", "苏州", "所以我很喜欢拍夕阳，和夕阳余晖下的自己。", "夕阳"],
      ["summerstories", "2021", "上海", "那么，18岁的我，梦想又是什么呢？", "梦想"],
      ["summerstories", "2022", "滑铁卢", "一切都很新奇。", "新奇"],
      [
        "summerstories",
        "2023",
        "波士顿",
        "我租了辆自行车，骑行Charles River，跟在大学生屁股后面混进MIT教学楼参观。",
        "Charles River",
      ],
      ["summerstories", "2024", "旧金山", "七年前的美国梦，在七年后小小地实现。", "七年后"],
    ],
  ],
}
const chrono = Object.values(byID).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
const glimpses = {
  lifeinaday: "The ice cream was cold so I suggested to heat it up using the microwave.",
  summerstories: "人生可能不会有很多个七年，但每只萤火虫都有属于自己的夏天。",
  me: "大概率是预备码农，但更热爱文科领域。",
  dad: "还记得2008年的夏天，我沉迷于读《大头儿子小头爸爸》丛书。",
  career: "找老板和找对象其实很像，两个人能合拍就已经很好了。",
  happy: "除了几件行李，什么都不带走。",
  third: "翻翻两年前的照片，\n\n我依旧清楚地记得每一张的context。",
  train: "不知道下次回来是什么时候了。也不知道属于我的未来在哪里。",
  blessed: "He’s honestly way too nice.",
}
const perspectives = {
  love: {
    birth21: "过去这一年胖了很多，把2021年底因为失恋掉的那些肉全长回来了。",
    boat: "可雪下着的时候，我们不在一起，雪停了，也没有。",
  },
  kin: {
    birth21: "爸爸妈妈常说，身体健康是1，其他东西都是跟在后面的0。",
    summerstories: "妈妈安慰我说，这就是这座城市的魅力。大家如此艰难也想要留下来，因为梦想。",
    mom: "每次看到妈妈年轻时的照片，我都会忍不住鼻头一酸。",
    dad: "爸爸便会每周带我去市图书馆借书，然后和我一起读。",
    holiday: "小时候倒还挺喜欢逢年过节串门走亲戚的。",
    home: "意料之中的是，回家后我就开始和爸爸妈妈吵架。",
  },
  work: {
    lifeinaday:
      "During the morning meeting, my camera was accidentally on, thus me with the posture of lying in couch and listening got captured and presented in front of my colleagues (including my supervisor probably).",
    summerstories: "第一次实习，在上海嘉华中心。",
    me: "可惜，此刻坐着码字的我被工作与找工作带来的痛苦所吞噬。",
    volunteer:
      "会主动递话给我，会问我在加拿大的生活，会夸我代码写得快，也不会老聊“院子里种什么”这类我完全插不上话的话题。",
    genderfluidity: "Typically, I would not volunteer to be the leader in group projects.",
    chase: "工作早有了，但这三个Offer根本没法让我开心起来。",
    third: "醒来的时候发现slack有九条未读。",
    happy: "上班的第一周，我问了每一个同事下班做什么。",
    soft: "说回松弛感，我对待现在的工作的方式，也可谓是把这一品质贯彻得淋漓尽致。",
    present:
      "Vancouver is quite lovely, in the sense that its people are kind, and the city isn't dominated by software engineers.",
    move: "im accountable for my own life",
  },
  self: {
    me: "学什么都还行，但没有超级擅长的。",
    summerstories: "那么，18岁的我，梦想又是什么呢？",
    birth21: "学着正视自己，接受自己，欣赏自己。",
    happy: "幸福是合法的，追求合法的权利并不可耻。",
    genderfluidity: "我不会让自己的行为受到性别的限制。",
  },
}
const scenes = {
  2017: ["summerstories4", "move", "回想起9年前第一次独自搬家的画面"],
  2018: ["summerstories6", "summerstories", "美国梦在这个夏天在我心中被点燃。"],
  2019: ["summerstories2", "summerstories", "这个夏天爱上了写诗。"],
  2020: ["summerstories3", "summerstories", "所以我很喜欢拍夕阳，|和夕阳余晖下的自己。"],
  2021: ["summerstories4", "summerstories", "那么，18岁的我，|梦想又是什么呢？"],
  2022: ["summerstories3", "summerstories", "这个夏天没那么有意思。"],
  2023: ["summerstories6", "birth21", "一口咖啡一口水，|夏天就这么不知不觉地过去了。"],
  2024: ["summerstories7", "summerstories", "走着走着，夏天过半了。"],
  2025: ["summerstories5", "present", "新生活很好。|我也不再怀念滑铁卢。"],
  2026: ["summerstories4", "move", "从2017年到现在|一共搬了16次家"],
}
const topics = {
  love: ["hands", "boat", "如果生活是一件白衬衫的话，|它就是领子最上面的那颗纽扣。"],
  kin: [
    "roses",
    "home",
    "在家的最后一晚，|爸爸妈妈把我原本八分满的行李箱|塞得满满的，|原本17kg的行李箱直接超重。",
  ],
  work: ["summerstories4", "train", "火车到站了。|我的学生时代也即将结束了。"],
  self: ["lake", "soft", "现在的我可能更像一只|在花丛里漫无目的飞舞的蝴蝶。"],
  ice: [
    "summerstories2",
    "summerstories",
    "可把我高兴坏了。|去楼下gelato shop购入一个triple scoop。",
  ],
  night: ["summerstories4", "third", "到了该睡觉的点又失眠了。"],
  snow: ["summerstories5", "boat", "可雪下着的时候，我们不在一起，|雪停了，也没有。"],
  luggage: ["summerstories4", "home", "原本17kg的行李箱直接超重。"],
  coffee: ["summerstories6", "birth21", "一口咖啡一口水，|夏天就这么不知不觉地过去了。"],
}
const yearsPhotos = {
  2019: "summerstories2",
  2020: "summerstories3",
  2021: "summerstories4",
  2022: "summerstories5",
  2023: "summerstories6",
  2024: "summerstories7",
}
const artNote = { Rose: "三月到四月", Beso: "六月", Heart: "十一月", Bird: "五月", Poquito: "八月" }
let track = "all",
  chapter = "",
  backpath = "#house",
  backText = "时间线"
const shortURL = (k) => (k === "all" ? "#house" : "#thread/" + k)
const linksFor = (id) =>
  Object.entries(traces).filter(([key, [title, parts]]) => parts.some((r) => r[0] === id))
const chapterScene = (y) =>
  track === "summer"
    ? [
        yearsPhotos[y] || "summerstories6",
        "summerstories",
        traces.summer[1].find((m) => m[1] === y)[3],
      ]
    : topics[track] || scenes[y]
const threadLink = (key, label) =>
  `<a class="thread" href="#thread/${key}">${label || traces[key][0]}${label ? "" : `<sup>${traces[key][1].length}</sup>`}</a>`
const marginalia = {
  ice: "十七岁买了三球。后来两次，都在梦里。",
  coffee: "写进十四行诗的那杯，是冰美式。",
  luggage: "十七公斤，还没算上妈妈塞的东西。",
  snow: "说好要一起踩的那场雪。",
  night: "有两篇日记，最后一句都是 I woke up.",
  summer: "从杭州到旧金山，七年。",
}
function threadMenu() {
  dialog(
    `<div class="motifs">${Object.entries(traces)
      .map(
        ([key, [name]]) =>
          `<a href="#thread/${key}">${littleObject(reprises[key][0])}<strong>${name}</strong><span>${marginalia[key]}</span></a>`,
      )
      .join("")}</div>`,
    "又见",
  )
}
function drawing(keys) {
  const first = keys[0]
  const poem = {
    Grass: ["neon", byID.neon.quote],
    Judy: ["holiday", byID.holiday.quote],
    Bird: ["mom", "妈妈在客厅买了个晾衣架，所以被褥和外套都有太阳的香味。"],
    Beso: ["facts", "I’m always falling in love—yes, present tense."],
    Poquito: ["boat", "只能想起在日全食来临的那一刻，我们挤在一群小朋友里拥吻。"],
    Heart: [
      "lifeinaday2",
      "He read at double my pace, but always paused, waiting for me to catch up.",
    ],
  }[first]
  const pair =
    poem && keys.length === 1
      ? `<a class="beside" href="#r/${poem[0]}/art-${first}"><p>${poem[1]}</p><small>《${byID[poem[0]].title}》<br>${byID[poem[0]].date}</small></a>`
      : ""
  return `<div class="moment artbreak"><div class="when">${keys.length > 1 ? artNote[first] || "春天" : art[first][2].length === 7 ? Number(art[first][2].slice(5)) + "月" : art[first][2].slice(5).replace(".", " / ")}　 ·　圆珠笔</div><div class="sketches ${keys.length === 1 ? "solo" : ""}">${keys.map((k) => `<button data-img="${k}" title="${art[k][1]}">${pic(k, art[k][1], true)}<small>${art[k][1]}</small></button>`).join("")}${pair}</div></div>`
}
function moment(p) {
  const fragment = perspectives[track]?.[p.id]
  const note = fragment || glimpses[p.id] || p.quote
  let echoes = linksFor(p.id)
  const thumb = {
    summerstories: "summerstories3",
    volunteer: "volunteer1",
    train: "summerstories4",
    chase: "summerstories5",
    present: "summerstories6",
    me: "summerstories2",
    happy: "summerstories4",
  }[p.id]
  return `<div class="moment story" data-id="${p.id}"><a href="#r/${p.id}${fragment ? "/view-" + track : ""}">
 <div class="when"><span class="smallYear">${p.date.slice(0, 4)} / </span>${p.date.slice(5).replace(".", " / ")}${p.id === "home" ? "　 ·　写于 2024.05.29" : ""}</div>
 ${thumb ? `<div class="snapshot">${pic(thumb, photos[thumb], true)}</div>` : ""}
 <h2>${p.title}</h2><p class="${/^[A-Za-z]/.test(note) ? "english" : ""}">${esc(note)}</p></a>
 ${echoes.length ? `<div class="threads">${echoes.map(([k]) => threadLink(k, p.id === "lifeinaday" && k === "ice" ? "三次冰淇淋" : null)).join("")}</div>` : ""}</div>`
}
function backToTop() {
  const target = $(".sections [aria-current]") || $("header .homeLink")
  target?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, left: 0, behavior: reduced.matches ? "instant" : "smooth" })
}
function timeline(k = "all") {
  track = Object.hasOwn(paths, k) || Object.hasOwn(traces, k) ? k : "all"
  chapter = ""
  yearTarget = null
  const special = Object.hasOwn(traces, track)
  const walk = Object.hasOwn(walks, track) ? walks[track] : null
  const records = []
  if (special) {
    traces[track][1].forEach(r => records.push([r[1], r]))
  } else if (walk) {
    for (const p of chrono) if (paths[track][1].includes(p.id)) records.push([p.date, p])
  } else {
    const included = paths[track][1]
    chrono.forEach((p) => {
      if (included.includes(p.id)) records.push([p.date, moment(p)])
    })
    clusters.forEach((group) => {
      const keys = group.filter(
        (a) => images[a] && (track === "all" || sketchThemes[a].includes(track)),
      )
      if (keys.length) records.push([art[keys[0]][2], drawing(keys)])
    })
    records.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  }
  const years = [...new Set(records.map(([d]) => d.slice(0, 4)))]
  let previous = ""
  main.innerHTML = `<div class="journey" ${special ? 'data-walk="echo"' : walk ? `data-walk="${track}"` : ""}>
 <aside class="album">
 <div class="fireflies" aria-hidden="true">${[[7,37],[14,65],[37,13],[44,79],[89,22],[92,60],[84,81],[6,74],[69,8],[33,86],[56,76]].map(([x, y], i) => `<i style="left:${x}%;top:${y}%;--delay:-${i*1.7}s;--period:${9+i%5}s"></i>`).join("")}</div>
 <button type="button" id="backdrop" onclick="enlargePhoto(this.dataset.photo)"></button>
 ${walk ? `<a class="charm" href="#r/${topics[track][1]}/quote-${years[0]}" aria-label="${walk.charm[1]}，读《${byID[topics[track][1]].title}》"><img src="assets/objects/${walk.charm[0]}.webp" alt=""></a>` : special ? `<button type="button" class="charm" aria-label="又见，切换线索" onclick="threadMenu()">${littleObject(reprises[track][0])}</button>` : `<svg class="swallow" viewBox="0 0 148 22" aria-hidden="true" fill="currentColor">
   <path d="M0 12l51-.55v1.1zm148 0-51-.55v1.1z"/>
   <path d="M58 15l11-4Q64 5 61 1q11 4 15 8 4-4 8-2l6-1-6 3q-1 3-7 4-3 5-12 8l6-8-12 5 7-5z"/>
 </svg>`}
 <div id="inscription"></div>
 <div class="railYears">${years.map((y) => `<button data-year="${y}" onclick="goYear(this.dataset.year)">${y}</button>`).join("")}</div></aside>
 <section class="journal"><nav class="sections">
 ${Object.entries(paths)
   .map(
     ([key, [name]]) =>
       `<a href="${shortURL(key)}" ${track === key ? 'aria-current="page"' : ""}>${name}</a>`,
   )
   .join("")}
 <button onclick="threadMenu()" class="traceMenu" aria-haspopup="dialog" ${special ? 'aria-current="page"' : ""}>又见</button>
 <a class="glass" aria-label="搜索随笔" href="#read">${littleObject('lens')}</a>
 </nav>
 <div class="smallYears">${years.map((y) => `<button data-year="${y}" onclick="goYear(this.dataset.year)">${y}</button>`).join("")}</div>
 ${special ? echoMap(track, traces[track]) : walk ? walkMap(track, records.map(([, p]) => p)) : `<div class="spine">
 ${records
   .map(([date, html]) => {
     let year = date.slice(0, 4)
     let heading = previous !== year ? `<h2 class="yearMark" data-mark="${year}">${year}</h2>` : ""
     previous = year
     return heading + html
   })
   .join("")}
 </div>`}
 <div class="lastLine"><a href="#cover">主页</a><a href="#art">画册</a><button onclick="backToTop()">回到开头 ↑</button></div>
 </section></div>`
  syncYears()
}
let yearTarget
function goYear(y) {
  let m = $('[data-mark="' + y + '"]')
  if (!m) return
  const above =
    (innerWidth <= 900 ? $("header").offsetHeight : 0) +
    $(".sections").offsetHeight +
    $(".smallYears").offsetHeight +
    12
  const isWalk = !!$(".starWalk")
  const top = !isWalk && m === $("[data-mark]")
    ? $(".journey").offsetTop
    : scrollY + m.getBoundingClientRect().top - above
  if (isWalk) {
    // On a short route multiple years fit in the last viewport. Light up the one selected.
    yearTarget = {year: y, top: Math.max(0, Math.min(top, document.documentElement.scrollHeight - innerHeight))}
    m.querySelector(".treasure").focus({preventScroll: true})
  }
  scrollTo({top, behavior: reduced.matches ? "instant" : "smooth"})
  syncYears()
}
function syncYears() {
  if (!document.body.classList.contains("timeline") || !$(".journey")) return
  document.body.classList.toggle("scrolled", scrollY > 12)
  const marks = [...document.querySelectorAll("[data-mark]")]
  $(".smallYears").classList.toggle(
    "inView",
    scrollY >= $(".album").offsetHeight - $("header").offsetHeight - 1,
  )
  if (yearTarget) {
    if (Math.abs(scrollY - yearTarget.top) < 2) yearTarget.arrived = true
    else if (yearTarget.arrived) yearTarget = null
  }
  const y = yearTarget?.arrived ? yearTarget.year : (
    scrollY <= 0
      ? marks[0]
      : marks
          .filter(
            (m) =>
              m.getBoundingClientRect().top < innerHeight * 0.38 ||
              (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2),
          )
          .pop() || marks[0]
  ).dataset.mark
  if (chapter === y) return
  chapter = y
  document
    .querySelectorAll("[data-year]")
    .forEach((b) => b.setAttribute("aria-current", String(b.dataset.year === y)))
  if (innerWidth <= 900 && $("#backdrop").dataset.photo && scrollY > 50) return
  const [photo, id, line] = chapterScene(y)
  const frame = $("#backdrop")
  if (frame.dataset.photo !== photo) {
    const [width, height] = book.sizes[photo]
    frame.style.setProperty("--ratio", width / height)
    frame.setAttribute("aria-label", "放大照片，" + photos[photo])
    frame.innerHTML = pic(photo, photos[photo]) + (Object.hasOwn(walks, track) ? '<span class="peek" aria-hidden="true"></span>' : "")
    frame.dataset.photo = photo
  }
  $("#inscription").innerHTML =
    `<a href="#r/${id}/quote-${y}" title="《${byID[id].title}》">${esc(line).replaceAll("|", "<br>")}</a>`
}
addEventListener("scroll", syncYears, { passive: true })
addEventListener("resize", syncYears)
function contextQuote(p, frame) {
  const [k, i] = String(frame || "").split("-")
  if (k === "scene" && Object.hasOwn(walks, i)) return walkQuote(i, p)
  if (k === "view" && Object.hasOwn(perspectives, i)) return perspectives[i][p.id]
  if (k === "art" && Object.hasOwn(art, i)) return p.quote
  if (
    k === "quote" &&
    Object.hasOwn(scenes, i) &&
    (track !== "summer" || traces.summer[1].some((row) => row[1] === i))
  ) {
    const [photo, id, text] = chapterScene(i)
    if (p.id === id) return text.replaceAll("|", "")
  }
  if (Object.hasOwn(traces, k) && /^\d+$/.test(i)) {
    const part = traces[k][1][+i]
    if (part && p.id === part[0]) return part[3]
  }
  return null
}
function exits(p) {
  const queue = Object.hasOwn(paths, track)
    ? chrono.filter((q) => paths[track][1].includes(q.id))
    : chrono
  const index = queue.indexOf(p)
  const subset = index === -1 ? chrono : queue
  const i = subset.indexOf(p)
  return `<div class="outro">${[subset[i - 1], subset[i + 1]].map((q, j) => (q ? `<a href="#r/${q.id}"><small>${j ? "下一篇" : "上一篇"}　${q.date}</small><em>${q.title}</em></a>` : "<span></span>")).join("")}</div>`
}
function spread(p) {
  let k = scene(p),
    name = art[k]?.[1] || photos[k]
  main.innerHTML = `<section class="wrap"><div class="spread"><div><div class="tag">${p.date}</div>
 <blockquote>${esc(p.quote)}</blockquote><a class="lin" href="#r/${p.id}">《${p.title}》</a></div>
 <button class="print" data-img="${k}">${pic(k, name)}<small>${name}</small></button></div>
 ${exits(p)}</section>`
}

function threadStep(frame) {
  const [k, n] = String(frame || "").split("-")
  if (!Object.hasOwn(traces, k) || !/^\d+$/.test(n) || !traces[k][1][n]) return ""
  const [title, parts] = traces[k]
  const at = Number(n)
  return `<aside class="threadStep"><a href="#thread/${k}">${title}　 ${at + 1} / ${parts.length}</a>
 ${[at - 1, at + 1]
   .filter((i) => parts[i])
   .map((i) => `<a href="#r/${parts[i][0]}/${k}-${i}">${parts[i][1]}　${parts[i][2]}</a>`)
   .join("")}</aside>`
}
function read(p, frame) {
  const entry = /^[0-6]$/.test(frame) ? memories[frame] : null
  const passage = entry && entry[3] === p.id
  const focusText = contextQuote(p, frame)
  const linkedDrawing = frame === "scene-" + track && walks[track]?.stops[p.id]?.[2]
  const k = linkedDrawing || artFor(p),
    other = byID[art[k].slice(4).find((id) => id !== p.id)]
  let used = false
  const content = p.body
    .split(/\n\s*\n/)
    .map((t) => {
      if (/^!/.test(t)) {
        let f = t.slice(1)
        return `<button class="photo" data-img="${f}">${pic(f, photos[f], true)}</button>`
      }
      if (/^(===|---)/.test(t)) return "<hr>"
      if (t.startsWith("#")) return `<h2>${esc(t.slice(1))}</h2>`
      let str = esc(t)
      if (focusText && t.includes(focusText))
        str = str.replace(esc(focusText), "<mark>" + esc(focusText) + "</mark>")
      if (passage && entry[4].split("|").some((l) => l && t.includes(l))) {
        let exact = entry[4].replaceAll("|", "")
        if (t.includes(exact)) str = str.replace(exact, "<mark>" + exact + "</mark>")
        else
          for (const line of entry[4].split("|").filter(Boolean))
            if (t.includes(line)) str = str.replace(line, "<mark>" + line + "</mark>")
      }
      if (!used && str.includes(p.word)) {
        str = str.replace(
          p.word,
          `<button class="word" data-img="${k}" aria-label="${p.word}，看画 · ${art[k][1]}">${p.word}</button>`,
        )
        used = true
      }
      return `<p${p.id === "volunteer" && /^(当天的San Jose|我们在分装核桃|中午聚餐)/.test(t) ? ' class="photoCaption"' : p.id === "lifeinaday2" && ["Summer seemed", "Sipping ice", "The neighbourhood", "2024.07.16", "I woke up."].some((prefix) => t.startsWith(prefix)) ? ' class="dream"' : ""}>${str}</p>${str.includes("<mark>") ? threadStep(frame) : ""}`
    })
    .join("")
  main.innerHTML = `<section><article><a class="tag" href="#read">随笔　 /　${p.date}</a><h1>${p.title}</h1>
<div class="by"><span>叶纯</span><span>${p.note}</span></div>
${content}
${
  linksFor(p.id).length
    ? `<div class="threads">${linksFor(p.id)
        .map(([k]) => threadLink(k))
        .join("")}</div>`
    : ""
}
<aside class="echo"><button data-img="${k}">${pic(k, art[k][1], true)}<small>${art[k][1]}　${art[k][2]}</small></button><a href="#r/${other.id}"><span class="tag">${other.date}</span><blockquote>${esc(other.quote)}</blockquote><strong>《${other.title}》</strong></a></aside>
<a href="${backpath}" class="lin readBack">回到${backText}</a></article><div class="wrap">${exits(p)}</div></section>`
}
function libraryHead(icon, title, extra) {
  return `<aside class="desk">
    <div class="crest">${littleObject(icon)}<i class="glintStar" aria-hidden="true"></i></div>
    <h1>${title}</h1>${extra}
  </aside>`
}

function highlight(text, query) {
  const pos = text.toLowerCase().indexOf(query)
  if (!query || pos < 0) return esc(text)
  return esc(text.slice(0, pos)) + "<mark>" + esc(text.slice(pos, pos+query.length)) + "</mark>" + esc(text.slice(pos+query.length))
}

function list() {
  const head = libraryHead("lens", "搜索随笔", `
    <label class="find"><input type="search" aria-label="搜索随笔" placeholder="篇名、日期、线索或一句话" autocomplete="off">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg>
    </label>
    <div class="tally" role="status"></div>
    ${lastRead ? `<a class="resume" href="#r/${lastRead}">上次读到《${esc(byID[lastRead].title)}》</a>` : ""}`)
  main.innerHTML = `<div class="library lookup">${head}<section id="entries" aria-label="随笔"></section></div>`
  const all = [...chrono].reverse()
  function filter(value) {
    const q = value.trim().toLowerCase()
    const matching = q && Object.entries(traces).find(([, [name]]) => name.includes(q))
    const [motif, [name, passages]] = matching || ["", ["", []]]
    const hits = all.filter(p => [p.title,p.date,p.note,p.body].some(text => text?.toLowerCase().includes(q))
      || passages.some(row => row[0] === p.id))
    $(".tally").textContent = hits.length + " 篇"
    const related = motif ? `<a class="related" href="#thread/${motif}">又见 · ${name}　${passages[0][1]} — ${passages.at(-1)[1]}</a>` : ""
    $("#entries").innerHTML = related + hits.map(p => {
      const at = q ? p.body.toLowerCase().indexOf(q) : -1
      const passage = passages.find(row => row[0] === p.id)
      const excerpt = passage ? name + "　·　" + passage[3] : at < 0
        ? (q && p.note?.toLowerCase().includes(q) ? p.note : p.quote)
        : (at > 14 ? "…" : "") + p.body.slice(Math.max(0, at-14), at + q.length + 90)
      const stamp = passage ? reprises[motif][0] : Object.values(walks).map(w => w.stops[p.id]?.[0]).find(Boolean) || "book"
      return `<a class="index" href="#r/${p.id}">${littleObject(stamp)}
        <div><time>${highlight(p.date,q)}</time><h3>${highlight(p.title,q)}</h3>
        <p>${highlight(excerpt,q)}</p></div></a>`
    }).join("") || '<p class="empty">没找到这句话。试试「夏天」或「妈妈」。</p>'
  }
  filter(jump)
  const input = $(".find input")
  input.value = jump
  input.oninput = e => {
    jump = e.target.value
    filter(jump)
    if (scrollY) window.scrollTo(0,0)
  }
}

const orderedDrawings = () => arts.filter(a => images[a[0]]).sort((a,b) => b[2].localeCompare(a[2]))
function gallery() {
  const drawings = orderedDrawings()
  const years = [...new Set(drawings.map(a => a[2].slice(0,4)))]
  const head = libraryHead("pen", "画册", `<div class="inkYears">${years.map(y => `<button data-ink="${y}">${y}</button>`).join("")}</div>`)
  main.innerHTML = `<div class="library sketchbook">${head}
    <ol class="starWalk gallery" aria-label="圆珠笔画">${drawings.map(([key,title,date], i) =>
      `<li class="waypoint" data-painted="${date.slice(0,4)}" style="${stepStyle(i)}">
        ${i < drawings.length-1 ? filament("art", i) : ""}
        <button class="treasure tile" data-img="${key}" aria-label="放大《${esc(title)}》，${date}">
          <span class="stillLife">${pic(key,title,i>2)}<i class="glintStar" aria-hidden="true"></i></span>
          <time>${date}</time><h3>${esc(title)}</h3>
        </button>
      </li>`).join("")}</ol></div>`
  for (const btn of document.querySelectorAll("[data-ink]")) {
    btn.onclick = () => {
      const row = $('[data-painted="' + btn.dataset.ink + '"]')
      row.querySelector("button").focus({preventScroll:true})
      row.scrollIntoView({block:"start", behavior: reduced.matches ? "instant" : "smooth"})
    }
  }
}
const homeLink = $("header .homeLink")
const dialogHome = homeLink.outerHTML
function dialog(html, label = "画廊") {
  panel.innerHTML =
    `<div class="row dialogNav">${dialogHome}<div class="tag">${label}</div><button class="close" aria-label="关闭" onclick="panel.close()">×</button></div>` +
    html
  panel.setAttribute("aria-label", label)
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector(".close").focus({ preventScroll: true })
}
function enlargePhoto(k) {
  panel.innerHTML = `<button type="button" class="photoView" aria-label="关闭大图" onclick="panel.close()">
    ${pic(k, photos[k])}
    <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path d="M5 5L19 19M19 5L5 19"/>
    </svg>
  </button>`
  panel.setAttribute("aria-label", photos[k])
  panel.showModal()
}
function detail(k) {
  if (!images[k]) return
  let a = art[k],
    label = a ? a[1] : photos[k],
    available = orderedDrawings(),
    i = available.indexOf(a)

  dialog(
    `<img src="${images[k]}" class="full" onclick="this.classList.toggle('big')" alt="${label}"><h2>${label}</h2>${
      a
        ? `<p>${a[3]}</p><div class="artlinks">${a
            .slice(4)
            .filter((x) => x !== current)
            .map((id) => `<a class="lin" href="#r/${id}">${byID[id].title}</a>`)
            .join("")}</div>`
        : ""
    }
 <div class="row bottom"><button class="lin" onclick="panel.close()">合上</button>${a ? `<button class="lin" data-img="${available[(i + available.length - 1) % available.length][0]}">上一张</button><button class="lin" data-img="${available[(i + 1) % available.length][0]}">下一张</button>` : ""}</div>`,
    a ? "圆珠笔　 /　" + a[2] : "摄影",
  )
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-img]")
  if (b) detail(b.dataset.img)
  if (e.target.closest("a") && panel.open) panel.close()
  if (
    e.target === panel &&
    (e.clientX < panel.offsetLeft || e.clientX > panel.offsetLeft + panel.offsetWidth)
  )
    panel.close()
})

$("#about").onclick = () =>
  dialog(
    `<p>“几个月之前的我：热爱音乐，热爱弹琴，热爱绘画，热爱写作，热爱读书，热爱表演……热爱与艺术有关的一切。”</p><a class="lin" href="#r/me">《我》　2023.10.14</a>
<p>文字、画与照片来自叶纯的公众号「纯儿的小屋」和个人网站。文章里的日期为发表或记录时间。</p>
<p>封面的行李箱、时间线的窗景和小物件是 AI 生成的插画，画册里收录的是叶纯的手绘原作。</p>
<p>部分文字按截图整理，配图有所删节。两篇无题随笔暂用内容命名。配乐只保留曲名，页面的环境音为合成音。</p>`,
    siteTitle,
  )
let ac = null,
  gain
const sound = $("#sound")
sound.innerHTML = [9, 19, 28, 13, 22, 10]
  .map((n, i) => `<b style="--n:${n}px;--d:-${i * 0.41}s"></b>`)
  .join("") + musicMoon("journal")
function chime() {
  if (!ac || !sound.classList.contains("on")) return
  let now = ac.currentTime
  ;[293.66, 440, 587.33].forEach((v, i) => {
    let a = ac.createOscillator(),
      g = ac.createGain(),
      t = now + i * 0.22
    a.frequency.value = v
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.045, t + 0.035)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2)
    a.connect(g)
    g.connect(gain)
    a.start(t)
    a.stop(t + 2.22)
  })
}
function syncSound() {
  const on = sound.classList.contains("on")
  for (const button of [sound, $(".folio .moon")]) {
    if (!button) continue
    button.title = on ? "关闭环境音" : "开启环境音"
    button.setAttribute("aria-label", button.title)
    button.setAttribute("aria-pressed", String(on))
  }
}
async function toggleSound() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)()
    gain = ac.createGain()
    gain.gain.value = 0
    gain.connect(ac.destination)
    let n = ac.sampleRate * 6,
      b = ac.createBuffer(1, n, ac.sampleRate),
      d = b.getChannelData(0),
      w = 0
    for (let i = 0; i < n; i++) {
      w = 0.985 * w + (Math.random() - 0.5) * 0.039
      d[i] = w * (0.62 - 0.35 * Math.cos((i * 6.283) / n))
    }
    let s = ac.createBufferSource()
    s.buffer = b
    s.loop = true
    s.connect(gain)
    s.start()
  }
  await ac.resume()
  let on = sound.classList.toggle("on")
  gain.gain.setTargetAtTime(on ? 0.45 : 0, ac.currentTime, 0.12)
  syncSound()
  chime()
}
sound.onclick = toggleSound
function update() {
  let max = document.documentElement.scrollHeight - innerHeight
  $("#progress").style.width = (mode === "r" && max > 0 ? (100 * scrollY) / max : 0) + "%"
}
let pos = Object.create(null)
if ("scrollRestoration" in history) history.scrollRestoration = "manual"
addEventListener(
  "scroll",
  () => {
    pos[route] = scrollY
    update()
  },
  { passive: true },
)
function render() {
  if (route) pos[route] = scrollY
  if (panel.open) panel.close()
  $(".passing")?.remove()
  const leaf = $("#main .folio")
  route = location.hash.slice(1) || "cover"
  const showAgain = route === "again"
  if (showAgain) {
    history.replaceState(null, "", "#house")
    route = "house"
  }
  let [v, id] = route.split("/"),
    p = byID[id]
  if (!Object.hasOwn(byID, id)) p = null
  if (
    !["cover", "house", "thread", "map", "read", "art", "w", "r"].includes(v) ||
    ((v === "r" || v === "w") && !p)
  )
    v = "house"
  mode = v
  current = p?.id || ""
  if (v !== "w" && v !== "r") {
    p = null
    current = ""
  }
  const isTimeline = ["house", "map", "thread"].includes(v)
  if (leaf?.dataset.stage === "open" && isTimeline && !reduced.matches) stepThrough(leaf)
  const onShelf = v === "read" || v === "art"
  document.body.className = isTimeline ? "timeline" : onShelf ? "shelf" : v === "cover" ? "cover" : ""
  $('meta[name="theme-color"]').content = isTimeline || onShelf ? "#1a1b3c" : v === "cover" ? "#faf6eb" : "#faf8f7"
  if (v === "cover") {
    track = "all"
    backpath = "#cover"
    backText = "主页"
    main.innerHTML = frontispiece()
    enterRoom($(".folio"))
    $(".folio .moon").onclick = toggleSound
    syncSound()
  } else if (isTimeline) {
    timeline(v === "thread" ? id : "all")
    backpath = shortURL(track)
    backText = track === "all" ? "全部" : `「${(traces[track] || paths[track])[0]}」`
  } else if (v === "read") {
    backpath = "#read"
    backText = "搜索"
  } else if (v === "art") {
    backpath = "#art"
    backText = "画册"
  }
  // Preserve the trail even when a reader follows a shared article URL.
  const motif = route.split("/")[2]?.match(/^([a-z]+)-(\d+)$/)
  if (v === "r" && motif && Object.hasOwn(traces, motif[1]) && traces[motif[1]][1][+motif[2]]?.[0] === id) {
    track = motif[1]
    backpath = shortURL(track)
    backText = "「" + traces[track][0] + "」"
  }
  const sceneKey = route.split("/")[2]?.match(/^scene-(love|work|kin|self)$/)?.[1]
  if (v === "r" && sceneKey && paths[sceneKey][1].includes(id)) {
    track = sceneKey
    backpath = shortURL(track)
    backText = "「" + paths[track][0] + "」"
  }
  // Remember the source per history entry, since one essay can appear on several paths.
  const reading = v === "r" || v === "w"
  if (reading) {
    const from = history.state?.journalReturn
    if (from?.article === route) {
      ;({ track, backpath, backText } = from)
      pos[backpath.slice(1)] = from.top
      if (backpath === "#read") jump = from.query
    } else {
      const top = pos[backpath.slice(1)] || 0
      const query = backpath === "#read" ? jump : ""
      history.replaceState({ ...history.state, journalReturn: { article: route, track, backpath, backText, top, query } }, "")
    }
  }
  homeLink.setAttribute("href", reading ? backpath : "#cover")
  homeLink.querySelector("span").textContent = reading ? "返回" : "主页"
  homeLink.setAttribute("aria-label", reading ? "返回" + backText : "回到主页")
  $("#backTrack").href = onShelf ? "#house" : shortURL(track)
  $("#backTrack").textContent = onShelf || track === "all" ? "全部" : (traces[track] || paths[track])[0]
  document
    .querySelectorAll(".links a")
    .forEach((a, i) => a.classList.toggle("on", v === "art" && a.hash === "#art"))
  document.title = p ? `${p.title}｜${siteTitle}` : siteTitle
  if (v === "read") {
    list()
    if (innerWidth > 900) $("input").focus({ preventScroll: true })
  } else if (v === "art") gallery()
  else if (v === "w") spread(p)
  else if (v === "r") {
    lastRead = p.id
    save("read", p.id)
    read(p, route.split("/")[2])
  }
  window.scrollTo(0, v === "cover" || (leaf && isTimeline) ? 0 : pos[route] || 0)
  if (v === "r" && $("article mark") && pos[route] === undefined)
    $("article mark").scrollIntoView({ block: "center" })
  update()
  syncYears()
  startWalk()
  if (showAgain) threadMenu()
}
addEventListener("hashchange", render)
render()
