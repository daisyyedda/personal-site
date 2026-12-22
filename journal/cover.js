// The two halves meet at the rear hinge. The front artwork spans the seam.
function bedroom() {
  return `<div class="bedroom">
    <div class="room-camera" aria-hidden="true">
      <div class="room-wall"></div>
      <div class="trunk">
        <div class="floor-shadow"></div>
        <div class="tray"></div>
        <div class="end left"></div><div class="end right"></div>
        <div class="front">
          <svg class="paper-tag" viewBox="0 0 118 124">
            <path d="M23 43Q-5 -7 14 3Q29 6 23 43" fill="none" stroke="#e6ae66" stroke-width="3"/>
            <g transform="rotate(-22 30 40)">
              <path d="M12 51L21 32H39L63 44V106H5V51Z" fill="#ffdda1" stroke="#9a643e"/>
              <circle cx="26" cy="40" r="4" fill="#663e28" stroke="#ce984a"/>
              <path d="M8 58H60M8 77H60M8 96H60" stroke="#a1795a" opacity=".35"/>
              <text x="11" y="83" fill="#232457" font-size="24" font-family="Pen, cursive">17 kg</text>
            </g>
          </svg>
        </div>
        <div class="hinge">
          <div class="lining"></div><div class="leather"></div>
          <div class="end left"></div><div class="end right"></div>
          <div class="front"></div>
        </div>
      </div>
    </div>
    <button type="button" class="approach" aria-label="走近行李箱">
      <span class="glint" aria-hidden="true"></span>
      <span class="room-hint">走近看看</span>
    </button>
    <a class="read-now" href="#house">随笔 <span aria-hidden="true">↗</span></a>
  </div>
  <button type="button" class="room-back">← 房间</button>`
}

function enterRoom(leaf) {
  const approach = leaf.querySelector(".approach")
  const back = leaf.querySelector(".room-back")
  const room = leaf.querySelector(".bedroom")
  const inside = leaf.querySelector(".case")
  let reveal

  function show(stage) {
    clearTimeout(reveal)
    const open = stage === "open"
    const near = stage === "near"
    leaf.dataset.stage = stage
    inside.inert = !open
    room.inert = open || stage === "opening"
    approach.setAttribute("aria-label", near ? "打开行李箱" : "走近行李箱")
    approach.querySelector(".room-hint").textContent = near ? "打开" : "走近看看"
    if (stage === "opening") {
      reveal = setTimeout(() => {
        if (leaf.isConnected) show("open")
      }, 1580)
    } else if (open) {
      inside.querySelector(".portal").focus({ preventScroll: true })
    } else {
      approach.focus({ preventScroll: true })
    }
  }
  approach.onclick = () => {
    if (leaf.dataset.stage === "room") show("near")
    else if (leaf.dataset.stage === "near") show(reduced.matches ? "open" : "opening")
  }
  back.onclick = () => show("room")
  room.onclick = (event) => {
    if (event.target === room && leaf.dataset.stage === "near") show("room")
  }
  leaf.onkeydown = (event) => {
    if (event.key === "Escape" && !panel.open) show("room")
  }
}

// 封面。notes 里每一行是一条批注，依次指定栏目、桌面和手机坐标、文字角度、两条曲线和落点。
function frontispiece() {
  const hint = `<span class="tapHint" aria-hidden="true">
    <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-linecap="round">
      <path fill="#fff1cb" stroke-width="1.55" d="M19 3C12 -1 2 4 2 13C2 21 10 26 18 23C26 20 26 8 20 4Q16 1 11 3"/>
      <path stroke-width="2" d="M7.7 13.4Q13 12.7 18.6 13M13.2 7.6Q12.6 13 13.4 18.5"/>
    </svg>
  </span>`
  const notes = [
    [
      "kin",
      -2,
      24,
      23,
      -15,
      -6,
      "M14 142 Q74 128 98 161 C124 198 75 192 102 171 Q121 157 195 186",
      "M213 -62 Q122 -53 127 57 Q127 141 195 186",
      195,
      186,
    ],
    [
      "work",
      102,
      61,
      80,
      117,
      4,
      "M902 374 C832 390 850 346 863 353 S825 389 702 292",
      "M740 687 Q882 655 834 490 Q811 416 702 292",
      702,
      292,
    ],
    [
      "love",
      -2,
      70,
      22,
      117,
      4,
      "M14 429 Q108 457 145 419 C236 312 281 384 262 377 Q223 364 315 337 Q415 314 473 257",
      "M199 685 C64 610 64 438 115 388 C209 302 284 385 266 374 Q227 347 320 331 Q415 314 473 257",
      473,
      257,
    ],
    [
      "self",
      102,
      21,
      78,
      -15,
      -5,
      "M902 128 C835 155 778 20 766 90 C759 135 813 71 707 101",
      "M718 -62 C870 -18 789 83 780 48 C770 15 741 94 707 101",
      707,
      101,
    ],
  ]
  // 17 kg，十七点萤火。留出标题所在的位置。
  const lights = [
    [5, 31], [14, 18], [8, 48], [20, 74], [12, 84], [23, 56],
    [29, 9], [32, 87], [41, 69], [60, 18], [65, 83], [75, 12],
    [81, 47], [89, 78], [93, 38], [96, 63], [84, 90],
  ]
  return `<div class="folio" role="region" aria-label="纯儿的小屋" data-stage="room">
 ${bedroom()}
 <button class="moon" type="button" aria-label="开启环境音" aria-pressed="false">
  <span class="orbit" aria-hidden="true">
   <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0Q9 7 16 8Q9 9 8 16Q7 9 0 8Q7 7 8 0"/></svg>
  </span>
  <svg class="note" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
   <path d="M8 17Q8 10 7 6L20 2Q19.5 9 21 15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M8 6L20 2L20 5L8 8.5Z"/>
   <ellipse cx="5" cy="18" rx="4" ry="2.7" transform="rotate(-23 5 18)"/>
   <ellipse cx="18" cy="15" rx="4" ry="2.7" transform="rotate(-23 18 15)"/>
  </svg>
 </button>
 <div class="fireflies" aria-hidden="true">
 ${lights.map(([x,y], i) => `<i style="left:${x}%;top:${y}%;--delay:-${i * 1.7}s;--period:${8 + i % 5}s"></i>`).join("")}
 </div>
 <div class="case" inert>
 <svg class="keepsake" viewBox="0 0 1536 1024" role="img" aria-label="暮色里的圆珠笔画，17 kg 的行李箱里是一间洒满夕阳的卧室">
  <defs>
   <clipPath id="suitcase-silhouette">
    <path d="M194 508 L251 137 Q259 75 310 66 L377 52 473 42 478 31 483 31 491 14 539 13 545 31 561 32 565 38
      Q763 26 1005 20 L1006 15 1013 14 1019 0 1066 0 1076 13 1087 14 1090 20
      L1167 17 1206 27 Q1250 51 1252 101 L1244 357 Q1252 435 1294 493
      L1407 643 Q1417 658 1407 684 L1391 822 Q1387 855 1353 860 L1023 891
      1054 948 983 976 941 896 372 937 Q322 933 307 900 L224 712 216 555 209 558Z"/>
    <path d="M1073 986 L1087 977 1087 973 1102 967 1142 955 1145 956 1402 890
      Q1404 885 1415 883 L1493 868 Q1504 867 1504 886 L1498 893 1424 921 1416 920
      1152 986 1148 988 1108 997 1103 991 1089 992 1086 988Z"/>
   </clipPath>
  </defs>
  <image href="${images.house}" width="1536" height="1024" clip-path="url(#suitcase-silhouette)"/>
 </svg>
 <svg class="ink" aria-hidden="true" viewBox="0 0 921 614">${notes.map(([key, x, y, mx, my, t, d, m, cx, cy]) => `<g class="${key === "love" ? "stitch" : ""}"><path pathLength="1" class="wide" d="${d}"/><path pathLength="1" class="narrow" d="${m}"/><circle cx="${cx}" cy="${cy}" r="3.5"/></g>`).join("")}</svg>
 ${notes.map(([k, x, y, mx, my, t]) => `<a class="caption" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--tilt:${t}deg" href="${shortURL(k)}">${paths[k][0]}</a>`).join("")}
 <a class="portal" href="#house" aria-label="进入纯儿的小屋，浏览全部随笔" title="纯儿的小屋">
  <span class="sunlight" aria-hidden="true"></span>
  <span class="invitation">纯儿的小屋<svg viewBox="0 0 144 53" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M110 7C73 -3 4 4 3 27S88 56 125 41S133 4 62 5"/></svg></span>
  <svg class="trail" viewBox="0 0 76 110" preserveAspectRatio="none" aria-hidden="true"><path d="M3 2C7 37 65 38 62 16C58 0 12 31 21 62Q24 79 39 106M24 96L39 106 41 88"/></svg>
 </a>
 <a class="touch bird" style="--x:45%;--y:37%;--w:7%;--h:7%" href="#r/mom" title="妈妈不要变老" aria-label="窗台上的鸟，读《妈妈不要变老》">${hint}</a>
 <button class="touch picture" style="--x:73%;--y:18%;--w:9%;--h:16%" data-img="Deer" aria-label="看原画《鹿 · 叶 · 蝶》" title="鹿 · 叶 · 蝶">${hint}</button>
 <a class="touch luggagePin" style="--x:65%;--y:90%;--w:9%;--h:10%" href="#thread/luggage" title="17 kg" aria-label="17 kg，读行李箱的故事">${hint}</a>
 <a class="penLink" href="#art" aria-label="打开画册">
  <span class="touch pen" style="--x:83.7%;--y:90.8%;--w:29%;--h:8%;rotate:-14deg;transform-origin:0 0">${hint}</span>
  <span class="caption" style="--x:50%;--y:104.5%;--mx:50%;--my:121%;--tilt:-4deg">画册</span>
  <svg class="ink" aria-hidden="true" viewBox="0 0 921 614">
    <g class="wide">
     <path class="catch" d="M515 642 C551 663 599 633 579 628 C555 622 585 677 635 596"/>
     <path pathLength="1" d="M515 642 C551 663 599 633 579 628 C555 622 585 677 635 596"/>
     <circle cx="635" cy="596" r="3.5"/>
    </g>
    <g class="narrow">
     <path class="catch" d="M557 743 C641 743 636 681 608 705 C579 731 665 715 635 600"/>
     <path pathLength="1" d="M557 743 C641 743 636 681 608 705 C579 731 665 715 635 600"/>
     <circle cx="635" cy="600" r="3.5"/>
    </g>
  </svg>
 </a>
 </div>
 </div>`
}
function stepThrough(leaf) {
  // Reparenting the cover restarts CSS animations. Start the zoom at the current pose.
  const suitcase = leaf.querySelector(".case")
  suitcase.style.setProperty("--departure", getComputedStyle(suitcase).transform || "none")
  leaf.inert = true
  leaf.setAttribute("aria-hidden", "true")
  leaf.classList.add("passing")
  document.body.append(leaf)
  const finish = () => leaf.remove()
  leaf.addEventListener("animationend", (e) => {
    if (e.target === leaf && e.animationName === "expose") finish()
  })
  setTimeout(finish, 1150)
}
