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
  return `<div class="folio" role="region" aria-label="主页">
 <div class="flyleaf"><a href="#r/me" class="autograph" aria-label="Daisy Ye，读《我》">Daisy Ye<svg viewBox="0 0 114 12" aria-hidden="true"><path d="M3 9 Q26 2 91 3 Q98 4 44 7 Q30 8 111 6"/></svg></a></div>
 <div class="case">
 ${pic("house", "横线本上的圆珠笔插画，敞开的行李箱里是一间洒满夕阳的卧室")}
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
