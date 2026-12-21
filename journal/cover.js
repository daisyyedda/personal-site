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
  // 17 kg，十七点萤火。留出标题和签名所在的位置。
  const lights = [
    [5, 31], [14, 18], [8, 48], [20, 74], [12, 84], [23, 56],
    [29, 9], [32, 87], [41, 69], [60, 18], [65, 83], [75, 12],
    [81, 47], [89, 78], [93, 38], [96, 63], [84, 90],
  ]
  return `<div class="folio" role="region" aria-label="主页">
 <div class="fireflies" aria-hidden="true">
 ${lights.map(([x,y], i) => `<i style="left:${x}%;top:${y}%;--delay:-${i * 1.7}s;--period:${8 + i % 5}s"></i>`).join("")}
 </div>
 <div class="flyleaf">
  <a href="#r/me" class="autograph" aria-label="Daisy Ye 的签名，读《我》">
   <svg viewBox="8 20 329 147" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path stroke-width="2.8" d="M14.6 48 Q23 51 29 78 M21 48 C27 44 37 45 39.6 54 C42 63 37 71 29.7 79.4 Q44 67.5 59.9 53.5"/>
    <path stroke-width="2.8" d="M64 54 Q59 58 78 56 C91 54.8 110 51 115.5 46 Q116.5 42.5 103.6 37"/>
    <path fill="currentColor" stroke="none" d="M102 37 Q102 35 105 36 Q110 78 106 140 L105.9 160 Q104 163 102.2 160 Q107 64 102 37Z"/>
    <path stroke-width="2.8" d="M130.4 43 C135.3 38.2 143.7 41.7 143.1 52 C143.2 60.6 131.4 70.3 133.2 74.7 C135 78.2 144.6 76.3 146.2 79.9 C148.4 84.7 138.3 94.5 142.2 98.3 Q144.6 100.8 153.8 98.4 L142 110.4 Q155.3 99 161.5 82 L173.2 59.8"/>
    <path stroke-width="2.8" d="M176.4 48.3 C175.8 39.7 183.7 40.2 186.5 45.8 C190.8 56.3 178 74 162.5 92 Q181 80.3 199.4 61.6 C200.9 60.2 196.8 56 194.4 42"/>
    <path stroke-width="3.55" d="M192.8 26 Q192.4 65 193.3 96 C193.5 111 199.7 116 213 110.3 C229.9 103.9 272.6 69.4 286.7 56.1 Q296.7 47 297.4 42.6"/>
    <path fill="currentColor" stroke="none" d="M328 91.7 Q329 83.5 330.3 84.9 Q331.7 89.3 330.6 92Z"/>
    <path fill="currentColor" stroke="none" d="M147 136 Q202 125 279 128 Q228 129 149 139 Q145 140 147 136Z"/>
   </svg>
  </a>
 </div>
 <div class="case">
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
