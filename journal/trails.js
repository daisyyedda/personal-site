// 每行依次是物件文件名、物件名、手绘作品和原文定位句。省略定位句时沿用原来的主题摘录。
const walks = {
  love: {
    charm: ["button", "白衬衫的第一颗纽扣"],
    stops: {
      birth21: ["cake", "生日蛋糕", "Rose"],
      lifeinaday2: ["book", "两个人读的同一本书", "Heart"],
      facts: ["coffee", "两杯咖啡", "Beso", "Well, I thought I was cute and attractive too, so I directly asked him to grab coffee."],
      boat: ["eclipse", "日全食", "Poquito", "只能想起在日全食来临的那一刻，我们挤在一群小朋友里拥吻。"],
    },
  },
  work: {
    charm: ["badge", "最后一天的工牌"],
    stops: {
      lifeinaday: ["laptop", "忘记关的摄像头"],
      me: ["type", "打字机"],
      summerstories: ["jar", "夏天的萤火虫"],
      volunteer: ["walnuts", "分装的核桃", "Squirrel", "我们在分装核桃"],
      genderfluidity: ["masks", "两副面具", "Zootopia"],
      train: ["train", "最后一趟 Caltrain", null, "火车到站了。我的学生时代也即将结束了。"],
      talk: ["mic", "讲台上的麦克风"],
      chase: ["letters", "三份 Offer"],
      third: ["alarm", "醒来时的闹钟", null, "定了7:19，7:20，7:21，7:29，7:30，7:31 六个闹钟。"],
      happy: ["umbrella", "多伦多的雨", null, "今年的初夏的雨水也尤为充足，充足到我恍惚间以为自己回到了江南水乡。"],
      present: ["mountain", "温哥华的山"],
      soft: ["apple", "咬了一口的苹果", null, "不会再不好意思在对方说话的时候边吃苹果边看他了"],
      career: ["compass", "工作的方向"],
      blessed: ["phone", "同事的鼓励"],
      move: ["box", "第十六次搬家"],
    },
  },
  kin: {
    charm: ["roof", "家里的灯"],
    stops: {
      birth21: ["cake", "生日的叮嘱"],
      summerstories: ["phone", "上海深夜，妈妈的声音"],
      dad: ["library", "市图书馆的书", "Squirrel"],
      mom: ["linen", "客厅里的晾衣架", "Bird", "妈妈在客厅买了个晾衣架，所以被褥和外套都有太阳的香味。"],
      holiday: ["lantern", "新年的灯笼"],
      home: ["case", "超重的行李箱", null, "原本17kg的行李箱直接超重。"],
    },
  },
  self: {
    charm: ["wings", "一只蝴蝶"],
    stops: {
      me: ["type", "写下第一篇文章的打字机", null, "热爱音乐，热爱弹琴，热爱绘画，热爱写作，热爱读书，热爱表演……热爱与艺术有关的一切。"],
      birth21: ["coffee", "黑咖啡", "Rose", "一口咖啡一口水，夏天就这么不知不觉地过去了。"],
      summerstories: ["jar", "萤火虫", null, "人生可能不会有很多个七年，但每只萤火虫都有属于自己的夏天。"],
      genderfluidity: ["masks", "话剧里的角色", "Zootopia", "我还想起了我曾参与的话剧表演"],
      neon: ["pen", "蓝色圆珠笔", "Grass"],
      chase: ["cap", "毕业的方向", null, "我是一名滑铁卢大学大五的学生，本月底毕业。"],
      third: ["camera", "两年前的照片", null, "翻翻两年前的照片，"],
      happy: ["train", "离开多伦多"],
      present: ["mountain", "温哥华的一次徒步", null, "go on a hike (once)"],
      soft: ["wings", "花丛里的蝴蝶", "Deer", "现在的我可能更像一只在花丛里漫无目的飞舞的蝴蝶。"],
      holiday: ["tree", "平安夜", "Judy", "今年的平安夜，订了家一直想去的餐厅。"],
      move: ["boat", "六座城市", null, "掰手指一算 一共在六个城市生活过"],
    },
  },
}

function walkQuote(key, p) {
  const line = walks[key].stops[p.id]?.[3] || perspectives[key]?.[p.id] || p.quote
  return p.body.includes(line) ? line : null
}

// The same curve is used for the dash, the glow and the moving point of light.
// Each segment ends exactly at the next object, even after a resize.
function filament(key, i) {
  const curve = [
    "M0 0 C88 -8 12 106 100 100",
    "M0 0 C72 7 25 86 100 100",
    "M0 0 C102 14 -2 83 100 100",
    "M0 0 C66 -4 41 115 100 100",
  ][i % 4]
  const line = (cls) => '<path class="' + cls + '" d="' + curve + '" vector-effect="non-scaling-stroke"/>'
  return `<svg class="filament" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none">
    ${line("wire")}${line("stitches")}
    ${key === "work" ? line("sleepers") : ""}
    <path class="sparkTrail" pathLength="100" d="${curve}"/>
  </svg>`
}

const littleObject = name => `<img class="trinket" src="assets/objects/${name}.webp" alt="">`
// First object opens a motif. The remaining objects follow its dated passages in traces.
const reprises = {
  ice: ["ice", "ice", "alarm", "eclipse"],
  coffee: ["americano", "pen", "americano", "laptop", "coffee", "mountain"],
  luggage: ["case", "case", "roof", "train", "box"],
  snow: ["snow", "snow", "umbrella"],
  night: ["alarm", "ice", "book", "eclipse", "alarm"],
  summer: ["jar", "jar", "library", "camera", "badge", "cap", "compass", "wings"],
}

function stepStyle(i) {
  const positions = [23, 76, 25, 77, 22, 75]
  const x = positions[i % positions.length], next = positions[(i+1) % positions.length]
  return `--x:${x}%;--run:${Math.abs(next-x)}%;--lag:-${i*1.63}s;--tilt:${i%2 ? 6 : -6}deg`
}

function echoMap(key, [name, rows]) {
  return `<h1 class="echoTitle">${name}</h1>
    <ol class="starWalk echoes" aria-label="${name}">${rows.map(([id, year, caption, sentence, word], i) =>
      `<li class="episode waypoint" ${rows[i-1]?.[1] === year ? "" : 'data-mark="' + year + '"'} style="${stepStyle(i)}">
        ${i < rows.length-1 ? filament(key,i) : ""}
        <a class="treasure" href="#r/${id}/${key}-${i}">
          <span class="stillLife">${littleObject(reprises[key][i+1] || reprises[key][0])}<i class="glintStar" aria-hidden="true"></i></span>
          <time>${year}</time><h2>${esc(caption)}</h2>
          <p>${esc(sentence).replace(esc(word), "<u>" + esc(word) + "</u>")}</p>
          <small>《${esc(byID[id].title)}》</small>
        </a>
      </li>`).join("")}</ol>`
}

function walkMap(key, entries) {
  const stops = walks[key].stops
  const items = entries.map((p, i) => {
    const [object, label, sketch] = stops[p.id] || ["book", p.title]
    const year = p.date.slice(0, 4)
    const first = entries[i-1]?.date.slice(0, 4) !== year
    const alt = sketch && images[sketch] ? art[sketch][1] : ""
    const url = "#r/" + p.id + "/scene-" + key
    return `<li class="story waypoint${alt ? " withArt" : ""}" data-id="${p.id}" ${first ? 'data-mark="' + year + '"' : ""}
        style="${stepStyle(i)}">
      ${i < entries.length-1 ? filament(key, i) : ""}
      <a class="treasure" href="${url}" aria-describedby="excerpt-${p.id}" aria-label="${label}，读《${esc(p.title)}》，${p.date}">
        <span class="stillLife">
          ${alt ? '<img class="drawingLeaf" src="'+images[sketch]+'" alt="'+alt+'" loading="lazy">' : ""}
          <img class="relic" src="assets/objects/${object}.webp" alt="${label}" ${i>2?'loading="lazy"':""}>
          <i class="glintStar" aria-hidden="true"></i>
        </span>
        <time datetime="${p.date.replaceAll('.', '-')}">${p.date.replaceAll(".", " · ")}</time>
        <h2>${esc(p.title)}</h2>
        <p hidden id="excerpt-${p.id}">${esc(walkQuote(key,p) || p.quote)}</p>
      </a>
      ${alt ? `<button class="study" data-img="${sketch}" aria-label="放大手绘《${alt}》" title="${alt}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="M15 15L21 21M7 10H13M10 7V13"/>
        </svg></button>` : ""}
    </li>`
  })
  return `<ol class="starWalk" aria-label="${paths[key][0]}，按日期读随笔">${items.join("")}</ol>`
}

let watchWalk
function startWalk() {
  watchWalk?.disconnect()
  if (!$(".starWalk")) return
  for (const link of document.querySelectorAll(".story .treasure")) {
    const peek = () => {
      if (innerWidth <= 900) return
      const line = $("#backdrop .peek")
      line.textContent = link.querySelector("p").textContent
      line.classList.add("shown")
    }
    const hide = () => $("#backdrop .peek")?.classList.remove("shown")
    link.onpointerenter = e => { if (e.pointerType !== "touch") peek() }
    link.onpointerleave = hide
    link.onfocus = peek
    link.onblur = hide
  }
  if (reduced.matches || !window.IntersectionObserver) return
  watchWalk = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle("nearby", e.isIntersecting)
  }, {rootMargin: "0px 0px -5% 0px"})
  document.querySelectorAll(".waypoint").forEach(el => watchWalk.observe(el))
}
