// 修改正文时保留反引号和段落间的空行。文章按 date 自动排序。
// img 与画作 ID 对应，word 是正文中可以点开画作的原文。
const articles = [
  {
    id: "home",
    title: "离家前的最后一晚",
    date: "2026.02.25",
    img: "Bird",
    quote: "原本17kg的行李箱直接超重。",
    next: "",
    alt: "move",
    altLine: "",
    word: "妈妈的漂亮衣服",
    note: "写于 2024.05.29",
    body: `意料之中的是，回家后我就开始和爸爸妈妈吵架。当时我只盼望着假期快点结束，这样就没人管我了。

意料之外的是，我没想到磨合期大约需要一个月。当我们磨合得差不多，相处变得融洽时，我也该走了。

在家的倒数第二天，爸爸妈妈为我准备了一大堆他们认为我需要带过去的东西：空调被、护膝、红双喜乒乓球、我觊觎已久的妈妈的漂亮衣服、新的护肤品…

在家的最后一天，妈妈买了我随口一说的这个月最喜欢的甜品，还有很多我爱吃的水果，以及平时总抱怨不让我吃的垃圾食品。

在家的最后一晚，爸爸妈妈把我原本八分满的行李箱塞得满满的，原本17kg的行李箱直接超重。

在这种时刻总是感到很惭愧，惭愧自己没有再早一点把更多的爱和耐心分给他们。

最近一直在努力与一些过去的情感做了断，内心常常感到撕裂般的疼痛。好在还有这份无条件的爱能给我温暖。

越长大越不善于表达，不知道为什么今晚会一股脑织出这么多裹脚布。

更不知道下次回家会是哪年哪月，只希望无论我何时回来，爸爸妈妈都能永远健康快乐。

今夜注定无眠。

于
2024.05.29

---

其实，在人生每一个比较脆弱的时刻，往往都是我过去写下的文字，给我最大的力量。
这是我写作的初心，也是我继续写下去最大的动力。`,
  },
  {
    id: "mom",
    title: "妈妈不要变老",
    date: "2025.05.10",
    img: "Bird",
    quote: "妈妈在客厅买了个晾衣架，所以被褥和外套都有太阳的香味。",
    next: "",
    alt: "present",
    altLine: "",
    word: "爸爸",
    note: "画作与文章相隔一年",
    body: `爸妈是大学同班同学，专业是交通运输管理，2000年毕业。回看他们当年的毕业照，四十多人的班级，包括我妈在内一共就五个女生。照片里，我妈和我爸站得特别远，妈妈留着一头干练的短发，穿着简单大气的灰色吊带裙，俨然有一副巾帼不让须眉的气质。

每次看到妈妈年轻时的照片，我都会忍不住鼻头一酸。二十多年前的妈妈，一定是个有心气有能量的女性，一定有除了我爸以外的追求者，一定也和现阶段的我一样，觉得自己无所不能吧。每当感到迷惘痛苦的时候，都会幻想着自己能和二十多年前的妈妈对话，听听她的想法。

有时候很难相信，正是这样骄傲的妈妈，会选择在毕业之后和爸爸结婚，并在一年后生下我。对一个普通家庭来说，孩子的到来不仅意味着大量时间和金钱的投入，更意味着莫大的责任。爸妈都觉得既然选择了当父母，就应该尽自己所能给到孩子最好的一切。回想这过去二十多年，他俩一心投入到了我身上。物质，教育，陪伴，一样不落。

但小时候的我并没有那么喜欢妈妈，因为觉得她很凶。

小学低年级的时候我很容易粗心，那会每次考试考不好回家都会挨骂。每次卷子一发下来我就开始发愁，发愁到肚子疼，无心听课，满脑子都在想该怎么和她解释我作文又偏题了。

她还让我学古筝。虽然这是我自己挑的乐器，但幼儿园的小孩子又能懂什么呢？准备考十级的那个暑假，我基本每天都要练三个小时的琴。那会是真的觉得很痛苦，所以有一天我骗她弹完今日份quota了，但其实并没有。至今我都不知道他们是怎么发现我撒谎的，我只记得那天被骂了好几个小时，他们还在家门上贴了一张“规章制度”来约束我。

我是长大后才开始慢慢理解妈妈的。准确来说，年龄越大就越了解自己，而了解自己的过程也是理解妈妈当年教育方针的过程。妈妈其实很懂我啊。知道我性子是吃硬不吃软，所以选择对症下药。她其实也没有管我管很多年，但管的每一件事都相当正确。大概从小学中高年级起，一直到本科毕业，我都再没有在考试中粗心过，作文也不会写偏题了。这些都得益于妈妈当时的严厉，也都是受益一身的好习惯。

严厉之外的妈妈是个很会生活的人。她太会生活了，太会照顾我了。这些和她还有爸爸一起生活的岁月让我变得有些娇生惯养。小学我觉得食堂不好吃，妈妈就开始研究烘焙。一直到现在我都不爱吃外面卖的各类蛋糕和饼干，因为他们的用料都没有妈妈的好。一直到现在我都能吃得出商家宣传的“100%动物奶油”里有没有掺杂10%的植物奶油，只因妈妈用的烘焙材料永远是最上等的。

妈妈在学习以外的方面太溺爱我了。高中的时候我和她说我生活的不快乐，她立刻跑过来陪读。那会是我高中最快乐的一段时光。每天早上醒来都会有她做好的早餐和掀开着盖子在散热的lunch box，每天放学回家都会有她买的我爱吃的零食和香喷喷的饭菜。地是可以自己变干净的，床是可以自己铺好的，贴身衣物是可以自己进入洗衣机的。妈妈在客厅买了个晾衣架，所以被褥和外套都有太阳的香味。

有一年的夏天我没回国，留在这上一些数学补习班。那天下晚课回来的时候路过酒吧，碰到了很可怕的事情。还记得当时吓到直接跑进停车场附近的银行，一边抽泣一边给妈妈打电话，说我好害怕好害怕。半夜回到家，妈妈抱着我也哭了，那是我第一次看到她因为我不听话以外的原因哭。妈妈一边抽泣，一边说我要是有个三长两短她该怎么办。

有时候一个人生活惯了，会觉得自己好像真的长大了，是个能担责任的成年人了。有时候却又觉得自己只是能生存罢了，没有妈妈在，我永远做不到自己照顾好自己。

有时候会觉得很愧疚，感觉自己brought her more trouble than happiness。有时候却又觉得很幸福，幸福自己有这样一位负责任的母亲。

今天是国内的母亲节，早上妈妈和我说，我就是她最好的礼物。

妈妈也是我这辈子获得的最好最好的礼物。

希望妈妈永远都不要变老。希望妈妈可以每天都幸福。希望妈妈永远是我的妈妈。

最后，妈妈，我最漂亮的妈妈，再次祝你母亲节快乐。`,
  },
  {
    id: "dad",
    title: "我的父亲",
    date: "2024.08.19",
    img: "Squirrel",
    quote: "果然，写到最后是无法把爸妈的故事完全分开来的。不过也好，本来就是一家人。",
    next: "",
    alt: "summerstories",
    altLine: "",
    word: "西瓜泳池",
    note: "朝花夕拾",
    body: `读者您好，最近打算开设一个名为“朝花夕拾”的新栏目，写一写成长道路上那些对我意义深远的人们。此篇文章，也是首篇，我想讲讲我的父亲，一个很特别的人。

不过“父亲”这个称谓太书面了，略显生分，也就只能在标题用用。平时我喊他“爸爸”，接下来就称他为“我爸”好了。

我爸出生于新中国改革开放那年的九月。因为奶奶在给他登户口时弄错了他的出生日期，所以谁也不记得他的具体生日是哪天。每年我们都是找一个大概的日子凑合过过。自打我记事起，他的脸便是圆圆方方的，鼻子上顶着一副黑边框架，人不高，皮肤白里透红，笑起来眼睛会眯成一条缝，一副和蔼可亲的模样。

别看上面的描述是第一人称，其实相当客观。小时候每次去外面吃饭，别的小朋友们都会争着抢着要和我爸玩。想必他们也觉得我爸脾气很好吧！哼！

也正是因为我爸脾气太好了，导致他从没拥有过很多中国家庭里属于父亲的那份威严。相反，我老是欺负他。知道他怕痒，我就故意用毛绒绒的围巾“攻击”他的脖子；知道他大人不记小人过，我有时候还会乱闹脾气。现在想想，真是怪不好意思的。

回想起小时候的每个暑假，爸妈从未缺席。虽然他俩工作都很忙，但是因为坚信隔代带小孩不是一个很负责任的举动，在我的成长道路上，他们尽量任何环节都亲力亲为。小时候我很喜欢看书，当时还没有智能手机，都是拿着图书卡去市图书馆借，三周内要归还。还记得2008年的夏天，我沉迷于读《大头儿子小头爸爸》丛书。那时我才在中班，还不能认全书上的所有字。爸爸便会每周带我去市图书馆借书，然后和我一起读。碰到生词的时候，他会和我一起查字典，还会过几分钟再次抽查，帮助我记忆。当我读得入迷不想被他打扰的时候，他便会在旁边捣鼓西瓜。把西瓜对半切开，一部分的果肉掏空压成西瓜汁，在旁边用小刀雕出栏杆和台阶，这样一个西瓜泳池便做出来了。

没错，我爸是个心灵手巧的男人（不要脸地说，这优点我遗传到了）。从幼儿园到初中，基本所有的手工作业都是让他帮着一起做的。每学期我获得的“巧手娃娃”的奖状，其实更应该颁给他。画画、绘本、手工、物理化学小实验... 真没有他做不出来的东西。

这样一想，我爸在教育孩子这方面还确实是有一套自己的学问。幼儿园的时候，我很不招老师喜欢。可能是因为别的小朋友爸妈给老师送礼，而我爸妈没送。也可能是因为我不会表现自己，还喜欢“顶嘴”。反正，有好几次我都因为这事不想去幼儿园，而我爸对此却是一副云淡风轻的样子。听完我抱怨，他只是买来了中国地图的拼图，和一堆课外书籍。每天吃完晚饭，他不是带着我玩拼图，就是带着我读书。不知不觉，我积累了很多很多的课外知识。有一天上课的时候，幼儿园老师问了一个地理知识，全班只有我会。于是，坐在最后一排从不发言的我，第一次怯生生地举起了手。那是老师第一次表扬我，也是第一次注意到我，我幼小的心灵像是吃了蜜一般甜，回家立刻给爸爸炫耀。我爸却并没有直接表扬我，只是用他一贯云淡风轻又语重心长的语气告诉我：“叶纯，不需要管那么多别人的想法，做一个优秀的人就好了。”

是啊。做一个优秀的人就好了。就是这一句简短的话，我一直记到现在。

从小到大，爸妈一直都很尊重也很信任我。他们从来不会因为我年纪小就不和我认真说话。在很多孩子都很懵懂的年纪，我就已经可以参与家庭大决策的讨论了。他们从来不会刻意和我隐瞒什么，因为觉得没有意义。小学六年级的时候，他们完全把初中择校的主动权放到我手上，相信我自己有判断能力。初中住宿不让带手机，他们就会在每周五接我的时候把手机给我，我想玩多久他们都不会管。甚至在决定是否出国的问题上，我也拥有最终决策权。

一直以来都很自由。他们从不会过度干涉我的决定，只是告诉我要对自己的选择负责任。

更让我心怀感激的是，爸妈一直教我做一个善良，有大爱，有责任心的人，并认为这些品质比世俗意义上的成功要重要得多。

果然，写到最后是无法把爸妈的故事完全分开来的。不过也好，本来就是一家人。

其实还有太多太多可以写的，但鉴于字数已经够多了，就留到下次吧。爸，虽然不知道你觉得我写的怎么样，也不知道你还记不记得这些情节，但还是希望你能喜欢这篇文章。

最后，提前祝你46周岁生日快乐。`,
  },
  {
    id: "me",
    title: "我",
    date: "2023.10.14",
    img: "Deer",
    quote: "亲爱的朋友，展[公众号文章]悦。",
    next: "",
    alt: "chase",
    altLine: "",
    word: "热爱绘画",
    note: "",
    body: `亲爱的朋友，展[公众号文章]悦。

前阵子改版了一下个人网站，添加了一个博客页面。这两天经朋友一提醒，我才想起来微信公众平台有个更好的编辑器。由于2017年注册的公众号因太久没登录被自动注销了，我只得注册一个新号。

#为什么取名为“纯儿的小屋”？

这是一个十几年前爸爸妈妈给取的可爱名字。
我觉得含义很贴切，就用了。

#我是谁？

文理兼修的本科生。

学什么都还行，但没有超级擅长的。

大概率是预备码农，但更热爱文科领域。

几个月之前的我：热爱音乐，热爱弹琴，热爱绘画，热爱写作，热爱读书，热爱表演……热爱与艺术有关的一切。

可惜，此刻坐着码字的我被工作与找工作带来的痛苦所吞噬。无疑，我俨然是一位无趣的成年人了。

---

感谢你能看到这里，未来我会不定期更新的，也会把个人网站上的随笔陆陆续续的搬运到这里。

大概就是这样，现在这个无聊的成年人要去忙活了。我们下次见。`,
  },
  {
    id: "birth21",
    title: "写给21岁的自己",
    date: "2023.11.23",
    img: "Rose",
    quote: "一口咖啡一口水，夏天就这么不知不觉地过去了。",
    next: "",
    alt: "boat",
    altLine: "",
    word: "黑咖啡",
    note: "配乐记载　张国荣《共同渡过》",
    body: `叶纯你好，再过几天就是你的21周岁生日了。过去这一年你过得如何？幸福吗？充实吗？有没有改掉熬夜的坏习惯，有没有听妈妈的话注意身体，有没有吃腻了索然无味的quesadilla。

365天过得很快，时间好似指缝中的水，不知不觉地流走了。

这一年我的记忆变得特别差，不知道是因为熬夜过多还是摄入的信息过于繁杂。我太害怕忘记了，害怕忘记每一件重要的小事。于是我想要把此刻内心的想法都记录下来，以免记忆随着时间的流逝被时光之水慢慢冲淡。

我的笔风很坚硬（比我的大拇指还坚硬），奈何他们传述的又确是我内心最柔软的感情。挺矛盾的，但我恰好喜欢这种碰撞感。

#城

这一年的滑铁卢雨水充足。

在这座小小的城市度过了一整个春夏秋冬，我对它的观感也从觉得它怡人变成了无趣。冬天的小城白雪皑皑，相比起细密的雨夹雪，我还是更喜欢白茫茫的大雪，只因它纯粹得更彻底。20岁的寒冬，每天都被困在空旷的房间里上班，写一些并不是很有意义的代码。休息的时候喜欢透过玻璃看外边，只觉得凄凉，忍不住抱怨。但转念一想，每个人都是一座孤独的岛屿，也就释怀了。

自古逢秋悲寂寥，小城的秋天也的确是略萧瑟。红枫在风中摇曳，是一抹亮眼的色彩。2022的秋天过得无悲无喜，学校，家，另一个学校。三点一线的日子，周末和朋友出去吃饭逛超市，倒也算得上惬意。

当然了，最宜人的莫过于转瞬即逝的夏天与不曾存在过的春天。过去的这个夏天很潮湿。可惜我每天都带伞，不然一定是能数清下了多少场雨的。没有感觉到一丝丝的炙热，只因每天都泡在学校里，从太阳升起前待到夜幕低垂，一口一口呷着淡如水的黑咖啡。

一口咖啡一口水，夏天就这么不知不觉地过去了。

#路

这一年的路比往年的更坎坷。

小时候总觉得成功有捷径可以走，长大了才发现，一分耕耘一分收获已经是最幸运的结果了。20岁的我很幼稚，也有着一些完全没有必要的完美主义/强迫症。喜欢在一些小事情上为难自己，吹毛求疵，活得拧巴而痛苦。

每个阶段的自己都天真的觉得，忙完这一阵子我就快乐了，达到这个目标我就快乐了，结果却往往事与愿违。欲望是个无底洞，每次到达一个阶段性里程碑时，想要的只会更多。来年，希望能学着正视自己的欲望，不要把它们看得太沉重，毕竟人生只是一场场打怪升级的游戏罢了。

我很清楚，下一年的路也不会很好走。一帆风顺也不是我想要的，它会在一定程度上削弱生命的真实感。所以呢，我只希望自己能努力的活好当下的每一天，别老把快乐寄托在未来的某一个虚拟的东西上，更别寄托在某一个人身上。做到内心富足不是一件容易的事情，需要一生的修行。

有些坡，只能一个人爬。有些路，只能一个人走。

#我

这一年的我长了很多肥肉，痘痘，和闭口。

人的自律总是很有限。过去这一年胖了很多，把2021年底因为失恋掉的那些肉全长回来了。学习压力一大就无法吃得很健康，更别说去健身房锻炼了。熬夜赶工是常事，吃糖油混合物是常事，内耗过度是常事。原本肤如凝脂的我不可避免的长了一脸痘痘，导致化完妆人还是显得有点邋遢。

一直都很羡慕生活过得很规律的朋友们。三餐按时吃，睡眠规律，读书锻炼，休闲也不耽误。叶纯啊，请你少紧盯成绩单上的某一个数字，把自己生活的方方面面过好，才是真正的优秀。爸爸妈妈常说，身体健康是1，其他东西都是跟在后面的0。希望来年不只是嘴上应和，也能付诸一些实际行动。

20岁的我还有些许的三观不正。总是希望自己可以表现得很优雅，只因觉得拼命的样子很狼狈。来年，我会努力做一个真诚的人，对他人真诚，更对自己真诚。

21岁的目标之一：学着正视自己，接受自己，欣赏自己。

叶纯，在我心里还是小小孩的叶纯，

希望来年的你少熬夜，多喝热水，少内耗，多运动，多晒太阳。

希望来年的你能找到学习工作和生活的平衡点，多看书，多写作。

希望来年的你能多多帮助他人，保护环境，做个有大爱的人。

希望来年的你能努力学着放下，接受自己。

其实，我想说的还有很多。奈何不知从何说起。

那就提前祝你21岁生日快乐吧。

一定要幸福。`,
  },
  {
    id: "summerstories",
    title: "七个夏天的故事",
    date: "2024.07.02",
    img: "summerstories3",
    quote: "走着走着，夏天过半了。",
    next: "",
    alt: "train",
    altLine: "",
    word: "triple scoop",
    note: "杭州 · 多伦多 · 苏州 · 上海 · 滑铁卢 · 波士顿 · 旧金山",
    body: `人生可能不会有很多个七年，但每只萤火虫都有属于自己的夏天。

#壹捌｜杭州

第一次做 Capstone Project。

我们组选的主题是我当时最感兴趣的北美一代移民和他们小孩的代沟（深受《喜福会》这本书的影响）。一周的峰会，认识了太多太多很棒的人。从比特币讨论到全球化，从敞亮的图书馆讨论到凌晨4am的宿舍小板凳。

第一次发现自己如此渺小，第一次发现主动性如此重要。

美国梦在这个夏天在我心中被点燃。

此后的我又去了很多不同的地方，结识了更多不一样的人，却再也没有经历过这样的夏天。

#壹玖｜多伦多

这个夏天爱上了写诗。

一直都想好好学英语，终于在这个夏天付出了实质的努力。刚好十二年级英语有一章是学习诗歌，很对我的胃口。这不得趁热打铁好好写。

听起来很荒唐，但我确实是在读了很多很多篇haiku后写出了以下这首Shakespeare Sonnet。

当时全班只有两个人得了一百分，其中一个是我。比本地人的分数还高，可把我高兴坏了。去楼下gelato shop购入一个triple scoop。

17岁的夏天我的梦想是本科读文科，研究生考法学院。

维护正义，拯救世界，保卫和平。

Raddled Hair Clip

Beige line paper pierced by black hair clip,
Rubbed into a ball, torn into pieces.
Breeze stroking those blank memos and they all flip,
Ice americano diluted with countless dusty kisses.

Messy desktop with formulas jotted down, as if I do care,
Dictionary an antique, it’s Mandarin who made me puzzled.
Brownie crumbs scattered warning obese figure to be aware.
Things are running ahead, no way to be synchronized.

I glanced at the waste bin resting at dank corner,
It is more like a paper made garbage palace.
Beige color, dark blue lines parallel in order,
Atramentous oily little thing murder them right in place.

Beige line paper pierced by black hair clip,
Shivering fingers never controllable, no reason for unstoppable rip.

这个夏天还爱上了看悬疑小说。真的很好看，就是半夜容易做噩梦。

!summerstories2

#贰零｜苏州

疫情大爆发。很幸运地买到了大使馆包机的机票。回家上网课了。

这个夏天没那么有意思。半个月都在酒店隔离，剩下的时间似乎就是在国内吃吃喝喝，见见亲人朋友，学学data analytics tools（当时还没转码）。

一直以为过几个月就会回学校，所以很珍惜在国内的每一天。

令人感到心情愉悦的是，房间窗外的风景总是旖旎。

所以我很喜欢拍夕阳，和夕阳余晖下的自己。

!summerstories3

#贰壹｜上海

第一次实习，在上海嘉华中心。

每天都很累，压力也很大。下班看着门外的人来人往，大多行色匆匆，不知道他们在这座城市是否有个家。

有一天深夜，路过连卡佛旁边的小饭馆，看见好多在扒拉盒饭的打工人。同为打工人的我一秒共情，直接在街边哭出声来。

妈妈安慰我说，这就是这座城市的魅力。大家如此艰难也想要留下来，因为梦想。

是啊，因为梦想。

那么，18岁的我，梦想又是什么呢？

!summerstories4

#贰贰｜滑铁卢

原来这就是我的大学（们）!

转码之后的第一个学期。恢复线下之后的第一个学期。一切都很新奇。

没有很努力地学习，也没有很过人的聪明才智，所以也没有取得很好的学习成果。

总的来说这个夏天略显痛苦和拧巴，没有太多值得回忆的。

!summerstories5

#贰叁｜波士顿

波士顿的午后。我租了辆自行车，骑行Charles River，跟在大学生屁股后面混进MIT教学楼参观。

善良的路人帮我拍到了LinkedIn头像，心情大好，故作诗一首：

As I cycled across the river, the sun’s golden rays, at a slanted angle, brought forth a dazzling spectacle to behold. Ripples looked like iridescent fish scales,  enchanting yet gratifying.

As a gentle breeze brushed against my cheeks, I was devoured by surrealism. The muse within me spoke:

devour it

swallow it

wallowing in it

As reality barged in, I shall bid farewell to the departing flight

o night

o night

o night

!summerstories6

#贰肆｜旧金山

七年前的美国梦，在七年后小小地实现。

虽然随着年岁的增长，快乐的阈值已经变得很高，但平心而论，这个夏天算是很精彩的了。每个周末都试图去见新的朋友，走不一样的街区，做不一样的事情。

旧金山很冷啊。虽然每天都是阳光灿烂，但风蹭到皮肤的刹那还是冰冰凉。

每天走着上班，走得很轻松，因为是下坡路。

每天走着下班，走得很吃力，因为是上坡路。

走着走着，夏天过半了。

而萤火虫，此时此刻好像也在某处休息。

可能她飞累了吧。

!summerstories7`,
  },
  {
    id: "lifeinaday",
    title: "浮生一日",
    date: "2022.04.12",
    img: "Squirrel",
    quote: "The ice cream was cold so I suggested to heat it up using the microwave.",
    next: "",
    alt: "third",
    altLine: "",
    word: "pineapple ice cream",
    note: "旧站加页 · 文末日期",
    body: `I was feeling fatigued for the entire day.

During the morning meeting, my camera was accidentally on, thus me with the posture of lying in couch and listening got captured and presented in front of my colleagues (including my supervisor probably). I thought about apologizing, but then I hesitated and ended up not doing that cuz it might make people think about that awkward scene again.

I emailed my completed academic waste aka work report to my supervisor at 9:13am, and received no response as of now. Hopefully he can get back to me before the long weekend.

Went to bed at around 9pm, and was waken up by a scam call from China at 5:46am. I thus slept for 9 hours-ish, and dreamt a lot.

2022.04.12

============================================

Veronica and I went to Maryann's place again. Her boyfriend aka Jiarong was there too.

When we got in, Jiarong poured Veronica a bottle of something, to Veronica but not to me.

Veronica greeted Jiarong gently and thanked him. I was awkwardly standing beside, pretending to be blind as if this would make the mini drama not including me as the main character.

Maryann and her roommate went out to get food for dinner. They are craving seafood yet they are allergic to it.

I was sitting on their couch, watching those down-to-earth actors in the TV shows. Light beams from LEDs are illuminating the entire chambre, making me want to sleep.

They came back and went to the kitchen to cook. Jiarong, Veronica and I then went out to get food as well.

We got a pineapple ice cream (the one with ice cream inside of a real pineapple, was popular on social media once a while ago).

Jiarong drove us back. The ice cream was cold so I suggested to heat it up using the microwave.

Veronica agreed and she put the pineapple into the microwave, closed the door, and set the timer to I-don’t-remember-how-many minutes.

She then left and went to somewhere (not sure where but she's out of my sight).

I was standing there feeling infuriated for no reason until I realized that the heating is still on and the juice and pulps of the pineapple are splashing out of the microwave.

I was terrified.

No one was there.

After a moment of contemplation, I decided to be the heroic character who saves the scene so I pulled the plug out of the power extension cord and carried the microwave with me and started running.

BOOMMM

The glass-made portion of the microwave door, all of a sudden, crashed into splinters.

I was bleeding.

The chambre is in hollow quietude.

Where is Veronica? Where is Jiarong?

She isn't there.

He isn't there.

============================================

I woke up.`,
  },
  {
    id: "lifeinaday2",
    title: "浮生一日（2）",
    date: "2024.07.20",
    img: "Heart",
    quote: "He read at double my pace, but always paused, waiting for me to catch up.",
    next: "",
    alt: "third",
    altLine: "",
    word: "waiting for me",
    note: "写于 2024.07.16 · 配乐记载　Westlife《Flying Without Wings》",
    body: `Summer seemed never to begin, yet the days stretched endlessly long, far too long.

Sipping ice americano during a break from work, grabbing snacks as I wandered through the park, visiting the bridge for the thousandth time... These moments would eventually manifest themselves as memory fragments, nestled deep within my mind.

The neighbourhood I live in is way too chaotic. It was hard for me to fall asleep at night, especially when the ambulances kept scouring.

2024.07.16

========================================

Summer had passed, yet the river still sparkled excessively when the sun glanced at it.

On my flight home, I was drafting a letter to a profoundly special person in my life. He was an arts-sci hybrid, new-wave yet old school, his inner child was outward bound. He mattered lots to me once a while. During those nights, we would delve into Karl Marx's The Process of Production of Capital. He read at double my pace, but always paused, waiting for me to catch up.

Lost in thoughts of how to begin the letter, the plane landed unexpectedly, and I got kicked out from the airport. And by saying kick out, I mean physically—EJECTED by an obese, bearded man, around 300 pounds, who kicked me out with his left leg.

The next second, I closed my eyes, and got teleported.

When I reopened my eyes, I was back in Waterloo.

Everything got revamped. The building where I once lived now stood in a quaint village. Thankfully, a shuttle bus was provided for commuting. As I got onto the bus, I encountered an old friend; our greetings were awkward. Fortunately, he got off the next minute.

As soon as I got off, my legs began to melt and I couldn't walk anymore. Yet the tiny neighborhood had a strict rule: I had to get back before sunset, otherwise the whole city would turn into a post-apocalyptic wasteland.

What could I do? I checked my phone; it was 7:48 PM, the sun was about to go down, yet my legs kept melting and I couldn’t move at all.

All of a sudden, a guy who was playing basketball nearby ran into me and said he could save my legs by making me consume tons of ice cream bars.

He told me to wait there and he would run to a nearby convenience store to get those and save my life.

I didn't want to count on this, but I had no other options.

So I kept waiting.

My legs melted up to my knees.

My shoulders started melting too.

He still didn't come back.

Maybe he forgot to come back.

Maybe he was just slow.

Maybe he had more urgent stuff to do.

Maybe.

========================================

I woke up.`,
  },
  {
    id: "boat",
    title: "一叶扁舟",
    date: "2025.04.01",
    img: "Poquito",
    quote: "只能想起在日全食来临的那一刻，我们挤在一群小朋友里拥吻。",
    next: "",
    alt: "neon",
    altLine: "",
    word: "拥吻",
    note: "",
    body: `昨天晚上又做梦了。梦到和你去看日全食。这其实是真实发生过的故事，但又好像只是一场梦。我还记得我们在回程的路上大吵了一架，过去太久了，久到我完全不记得吵架的内容。

只能想起在日全食来临的那一刻，我们挤在一群小朋友里拥吻。

感情是个很矛盾的东西。如果生活是一件白衬衫的话，它就是领子最上面的那颗纽扣。扣上了觉得脖子勒的慌，不扣又觉得哪里都不对。

我对你的感情也很复杂。随着时间的推移，爱早已消退，恨，好像也没有那么恨了。太了解你了，了解你的喜怒哀乐，了解你的饮食爱好，了解你的微表情都是代表着什么情绪，了解你有10双一模一样的黑袜子。永远能猜到你下一句话要说什么。

不知道你是谁，但好像不管你是谁，在吵架，怨恨，痛苦，落泪，到最后你退出我的世界后，我都只会记得你的好。

也是因为怨恨太累啦。积极的情绪才能带给人能量。

有时候觉得自己是向阳而生的小雏菊，可以带着你和我一起进行光合作用。可我时常忘了，你紫外线过敏。

我很喜欢散步，可仔细想了想，我居然从来没有和你在我们共同的校园里散过步。明明说好了一起crush the snow，说了一整个冬天。

可雪下着的时候，我们不在一起，雪停了，也没有。

这几年的冬天都不短。

而今年的尤为漫长。`,
  },
  {
    id: "facts",
    title: "Facts vs. Feelings",
    date: "2025.03.21",
    img: "Beso",
    quote: "I’m always falling in love—yes, present tense.",
    next: "",
    alt: "career",
    altLine: "",
    word: "vibe",
    note: "",
    body: `Feeling itself, to me, is something that’s up in the air, so I chose to become someone who's fact-oriented. Over the past few years, I've been dedicatedly maintaining my own internal “fact database”. Anywhere, anytime, I’d be able to pull out all the data entries to make analyses and/or judgments should necessary.

It is contradictory in the sense that, even though I can barely “feel” my inner peace of mind, I still consider myself as someone who is emotionally intense. I’m always falling in love—yes, present tense. I’m always giving out love and hoping to be reciprocated.

It is also contradictory in the sense that, even though I feverishly devote myself to love, the primary reason of me committing to a relationship is because I believe he and I together would form a better entity.

I thought I’d be living like this until my mid-20s—until lots of turning points barged into my life, questioning whether this mode of living is sustainable.

Long story short, I went on a date with someone I deemed highly attractive based on the current knowledge base of my database. Well, I thought I was cute and attractive too, so I directly asked him to grab coffee. He upgraded that to an official dinner date. We talked, we ate, we grabbed boba. I thought everything went well—except for the one thing that was going wrong: this so-called “vibe”.

People in North America talk about vibes too much. I personally don’t give a sh*t, yet sometimes I’m still forced to adapt to how most people interact in social settings. Going back to the date—I barely laughed that night. Neither did he. I felt alright, as I literally didn’t care about the vibes!!

And I boldly assumed he didn’t care either—until the sentence “we didn’t vibe” was coldly thrown onto my face, harsh like a piece of gash. I was devastated, whining to my friend about this unpleasant encounter and pulled an all nighter.

Quite unexpectedly, she questioned why I would even ask someone out again if I didn’t laugh on the first date. Not gonna lie, her words led to a plethora of contemplation. I started asking myself whether I should take better care of my mental health by exploring what happiness really means—and focus more on "feeling" itself.

My friend was right, and so are lots of Canadians who live under their umbrellas of vibes. After that giant mental shift, everything became so much more crystal clear. Relationships became straightforward—as the only thing I need to do is exhibit the true version of myself (of course being nice is part of that too). I started valuing less the social norms and conventions. I spend more time with those who bring me happiness and less with those who cause me trouble; I say almost anything I wished just to make sure my points came across; I kissed and hugged someone because I wanted to...

My life suddenly became easier, and I still can’t believe how different I am now compared to a few months ago. And yes, I dumped my fact database—entirely, thinking about building an open-source project now.

WOWWW.

Man, it’s so hard to put all these words together, but here I am. Thanks for reading. I gotta go sleep now.`,
  },
  {
    id: "present",
    title: "Present as a Present",
    date: "2025.08.05",
    img: "Rose",
    quote: "新生活很好。\n\n我也不再怀念滑铁卢。",
    next: "",
    alt: "holiday",
    altLine: "",
    word: "summer",
    note: "温哥华",
    body: `I spent the past few weeks either reminiscing about the past or looking into future prospects, striving to find a beam of light out of nowhere.

What I failed to recognize was the importance of the present, as well as appreciating what one has at the moment.

Also realized how toxic avoidance could be, as life would keep throwing you into the same dilemmas until you've shown that you could push through.

---

It's been more than a month since I moved to Vancouver, so I thought it's probably a good time to sit down and write a few words.

How would I describe the city in one word? Outdoor, outdoors, outdoorsy...? Vancouver overall feels like a huge outdoorsy hub, and people are more wholesome than I could have envisioned. Over the past few weeks, I was fortunate enough to get to know some locals, go on a hike (once), and explore the city in general.

I've met so many friends that I would never have had the opportunity to meet elsewhere. People who grew up on the west coast are so different from me. We grabbed coffee, spent quality time together, and talked for hours, yet I still felt our minds were far from each other (not to be interpreted in a bad way).

Vancouver is quite lovely, in the sense that its people are kind, and the city isn't dominated by software engineers. A more relaxing, free-flowing lifestyle seems to be the one most people embrace.

Richmond has the best seafood. As someone who is a big fan of shrimp and fish, those restaurants have served my stomach well. Courtesy to some lovely people, who were nice enough to drive me around and offer to be my tour guides. In British Columbia, you can't live without a car, yet driving isn't part of my skill set.

Burnaby's such a retirement place. Apart from the gigantic shopping mall opened in 1986, there's nothing else in particular for a city girl to explore. Working from home allows me to take a walk to the mall every morning, and I keep bumping into some elderly folks (guess we share the same habit lol).

The weather's quite gloomy today, and the rain would last for at least three days. Quite a few locals have told me that the pleasant summer is a tradeoff for how gloomy the autumn and winter can get, and advised me to stay prepared.

At least I’ve gotten the most out of the summer, and I’m gradually getting used to this new stage of life. The present is a present, and life overall is also a present, isn’t it? I’m thankful to life for throwing me into this whole new city, and I guess I’m finally ready to embark on something here.

---

最近终于意识到，每个阶段都有每个阶段的使命。

新生活很好。

我也不再怀念滑铁卢。`,
  },
  {
    id: "happy",
    title: "幸福是合法的",
    date: "2025.05.31",
    img: "summerstories4",
    quote: "我想，我愿意为自己的选择买单。\n\n再见，多伦多。",
    next: "",
    alt: "move",
    altLine: "",
    word: "火车",
    note: "多伦多",
    body: `今年的初夏尤其冷。新闻上说，这是多伦多自1967年来最冷的五月下旬。

今年的初夏的雨水也尤为充足，充足到我恍惚间以为自己回到了江南水乡。最近每天都是这样，上午的天气还过得去，下午就开始阴雨连绵。透过办公室的玻璃窗看，乌云厚重到好似要把半座城市压倒，几列火车锈迹斑斑，怕是抵不住强风的侵袭。

我把日子过得比天气还有规律。一份普普通通的工作占据了生活的重心。每天在一模一样的时间起床，吃一模一样的早餐，化一模一样的妆，甚至在地铁站碰到的人都一模一样。走着一模一样的路，去一模一样的工位，干着虽然不是一模一样，却也大同小异的活。

明明两三个月前还坐在教室里，下了课和朋友们聊天。晚课下课都10点了，我却还能神采奕奕的说着自己对未来的规划。明明两三个月前还有很多作业和演讲要完成，考试想考个好成绩。每天的工作量都很大，我却还能做到满怀热情的迎接每一个明天。

谁都知道梦想是个很奢侈的东西，可我本以为现实也不会这么痛苦的。

上班的第一周，我问了每一个同事下班做什么。A说他回家就躺在沙发上看电视，看到困了就睡觉；B说他回家就直接睡到11pm，醒来打三小时游戏再继续睡觉；C说他到家一般都很晚了，也该洗洗睡了。当大家问我下班做什么时，说实在的，我也答不上来。状态好的时候，可以干一点自己的事情；状态不好的时候，只想往床上一倒。

唯一不变的是，无数个辗转反侧的夜晚，我都会闭上眼睛回顾当天，然后感叹自己又浪费了一天的生命。

很多人都会宽慰我，亦或是劝我妥协。他们说，时间本就是用来浪费的。但我一直不赞同这句话。浪费的意思是不恰当的使用。如果每天都能做自己想做的，或者是在自己的价值体系里有意义的事情，那时间就是被充分利用的。何来浪费之言？

我不开心的主要原因是因为每天做的事都不是a good use of my time.

而这样的生活状态不是我想要的。

前几周我还会拼命忍住眼泪，告诉自己，我可能只是不习惯吧。不习惯离开学校的生活，不习惯每天的工作都不在自己的掌控中。从开会的时间，到工作的进度，到选择工作的权利，很多事情都会被外界因素所干扰，每天高度集中的时间被严重挤压。

这两周想得比较明白了。没有什么是比每一天的幸福更重要的。幸福是合法的，追求合法的权利并不可耻。即便现在没有满意的工作，没有合适的项目，身边也没几个同频的朋友，我也应该用手上现有的东西精心打造属于自己的生活。

我想，千万不能把自己困住了。只要把格局和眼界打开，一定会发现身边处处都是灵感。

我想，是时候换个地方生活了。把一切的枷锁，成见，烦恼都留在这里。除了几件行李，什么都不带走。

我想，去一个更孤独的地方也挺好。在那里，我可以经营好属于自己的小家，做自己想做的事情，不用说不爱说的话，不用impress任何人。

可能我没有准备好，但又有谁是准备好的呢？

本也就不是什么高风险的决定，只是在没有什么可失去的年纪，追求一些合法的幸福罢了。

一句我经常挂在嘴边的话是，每个人想要的都不一样。

我想，我愿意为自己的选择买单。

再见，多伦多。`,
  },
  {
    id: "train",
    title: "最后一次坐 Caltrain",
    date: "2024.08.24",
    img: "summerstories6",
    quote: "火车到站了。我的学生时代也即将结束了。",
    next: "",
    alt: "talk",
    altLine: "",
    word: "餐厅",
    note: "随笔 · 标题暂拟",
    body: `最后一次坐Caltrain从SF去Palo Alto。

因为今天是我实习的最后一天，所以整个team都来了—— VP, senior director, director, manager... 大家一致请我选餐厅。我笑了笑，说去个我没去过的地方就好。

于是，又到了一周一次的我和十一个男人吃午饭的环节。他们笑着说team的diversity不够，我说那你们可得多给我递递话。VP听罢便开始给我抛问题，这一抛，也把我的兴致给抛起来了。通常不多话的我，这次也破例在餐桌上讲了几个故事。

饭后我便匆匆离开，因为还要回SF还电脑。一个人坐在回程的火车上，眼泪止不住的流。小时候几乎不哭，不知为何近一年来频频落泪，可能是在还小时候的债吧。

我很喜欢坐Caltrain，看着窗外经过的一个又一个城市和参差不齐的山峦，觉得这个世界好大好大。

不知道下次回来是什么时候了。也不知道属于我的未来在哪里。

---

火车到站了。我的学生时代也即将结束了。`,
  },
  {
    id: "volunteer",
    title: "关于湾区义工活动",
    date: "2024.07.18",
    img: "volunteer0",
    quote: "那天的阳光也很好，心情放松。回程路上pm开车，和他一点不熟，但我坐在副驾睡得很香。",
    next: "",
    alt: "boat",
    altLine: "",
    word: "核桃",
    note: "San Jose",
    body: `上周五没上班，跟组里的人一起去做义工了。这在我们公司叫VTO（volunteer time off），当作正常工作时间，还挺人性化的。

义工地点在旧金山南部50英里开外的圣荷西（San Jose）。说起这座城市，一开始我并不知道它正确的读音，就想当然地按英语读法读，也没有任何人纠正我。直到听到同事们说起它，才发现大家都把Jose读作“Hoh-zay”，我才感到困惑：这不是西班牙语的José吗？（三毛男朋友的名字lol）。回家上网一查，原来这座城市是1777年由墨西哥人建立的，当时叫“El Pueblo de San José de Guadalupe”。Pueblo翻译成英文是city/town，José翻译成英文是Joseph，所以San Jose其实也可以被称为San Joseph。

真好，瞬间更喜欢这座城市了。José和Joseph分别是我一直很喜欢的西语和英语男生名，而且它们拼写也差不多。不像我的西语名Margarita和英语名Daisy，完全没有联系。

!volunteer0

当天的San Jose阳光明媚

我们去的地方是当地的The Salvation Army。The Salvation Army是一个国际基督教组织，于1865年创立。它提供社会服务和人道援助，包括灾难救援、为homeless提供庇护、为饥饿者提供食物等等。在Google上搜的时候，发现Google把它分类为soup kitchen。又是个完全没听过的名词，立马上网查阅。维基百科的解释是"A soup kitchen, food kitchen, or meal center is a place where food is offered to the hungry usually for no price, or sometimes at below-market price (such as coin donations)"。就是给有需要的人免费发放食物的中心，害，直接说meal center不就好了嘛。

所以当天的义工活动也就是准备食物了。干了各式各样的活，切水果，分装坚果/玉米片，组装meal bag等等。过程单调且枯燥，好在可以边干活边和同事闲聊，让时间过得比较快。为了节省开支，零食基本全都是临期的，水果也是买的次品，经常会出现完全腐烂的。最让我惊讶的是，cream cheese居然是已经过期三个月的。我很好奇如果这些人吃了出事了谁负责，毕竟我也没看到有人签waiver。

!volunteer1

我们在分装核桃

义工活动结束后就跟着组去Santa Clara聚餐了。团队里没有一个女生，但这次碰到的大家都真的很好。会主动递话给我，会问我在加拿大的生活，会夸我代码写得快，也不会老聊“院子里种什么”这类我完全插不上话的话题。

!volunteer2

中午聚餐，每次team lunch的食物都很棒

那天的阳光也很好，心情放松。回程路上pm开车，和他一点不熟，但我坐在副驾睡得很香。

合影之我看起来比senior VP严肃

吃午饭的地方在AMD总部对面`,
  },
  {
    id: "blessed",
    title: "I feel blessed",
    date: "2026.04.08",
    img: "Bird",
    quote:
      "I am crying in bed rn, as I've never expected a colleague to be this kind 😭😭 世上还是好人多",
    next: "",
    alt: "mom",
    altLine: "",
    word: "manager",
    note: "",
    body: `I had a one-on-one technical discussion this afternoon with a Chinese guy on my previous team, and he explicitly told me that he thinks I should be promoted. He even told my former manager, who's also his manager, that I deserve a promotion. He also said he suggested my former manager to speak highly of me in front of my new manager more often, because he was worried that my new manager had only joined the company recently and might not be fully aware of how much I’ve contributed.

Recently, we’ve run into so many different deployment issues, and I’ve been the one stepping up to deal with all of them. He told me directly that it wasn’t my fault at all, that the mistakes were made by other teams (I agree lol), and that I need to learn to protect myself and keep track of all the evidences in the future.

During our project meeting today, he even said in front of a lot of colleagues that it was unreasonable for me to be handling so much work by myself. He’s honestly way too nice. He probably didn’t even realize that I often praise him in front of his manager too, but when I praise him, it’s because I genuinely think he’s such a good person. 😭 He also told me that my promotion case would need recommendation paragraphs from people that I've worked with, and that when the time comes, I can just go to him and he’ll do everything he can to help me.

I am crying in bed rn, as I've never expected a colleague to be this kind 😭😭 世上还是好人多`,
  },
  {
    id: "career",
    title: "毕业第一份工作，我只看这四点",
    date: "2026.02.09",
    img: "Zootopia",
    quote: "找老板和找对象其实很像，两个人能合拍就已经很好了。",
    next: "",
    alt: "facts",
    altLine: "",
    word: "合拍",
    note: "",
    body: `从去年五月到现在，我经历了搬家，工作，辞职，搬家，工作，换老板，换老板，试图跳槽，放弃跳槽，试图升职，升职失败。经历了这一系列事情之后，我的心态有了挺大的转变，也对自己适合什么样的工作和生活有了新的看法。

经常会在各大论坛上看到大家讨论，如何判断一份工作是不是好工作。全职大半年的我，打算从一个北美程序员小白的角度，来回答一下这个问题。

我个人认为，对于一个刚正式步入职场的程序员来说，判断一份工作是否值得长呆，主要看以下四点：

#1. money

不是看你工资多高，而是看你的组有没有钱。当然，这两者通常也是正向关系。

一个好的组，必须是一个有足够资金的组。留住人才需要钱，开发新的项目需要钱，宣传团队的成果需要钱，员工福利也需要钱。

所以，进入公司一段时间之后，需要多留意一下团队过去两三年的项目含金量，老板其他直系下属的升职状况，以及团队的跳槽率。

我们公司是有匿名问卷来问这些问题的（我猜其他的大公司也有），可以按照老板的名字来查看该团队成员的回答/打分。

#2. technical complexity & business logic

在程序员职业发展的初期，getting your hands dirty毋庸置疑是最重要的一点。因此，一份好的工作必须有足够的业务复杂度+技术复杂度。在AI盛行的时代，工作也必须得有一些AI做不了的东西，才能在可预见的未来依旧拥有job security。

很多人都说NG应该去产品组，而不是去较难做出成绩的infra组。对此我持保留态度。infra的学习曲线确实很陡峭，但工作前两年的产出没那么重要，更重要的是为之后的职业生涯夯实基础。

有相当一部分码农不喜欢商业逻辑，不喜欢开会，只喜欢自己一个人静静写代码。这一点我不太赞同。技术逻辑源自商业逻辑，NG应该努力去理解the business problems you are trying to solve。

你得明白自己写的每一行代码是为了什么，公司的mission & vision是什么，才能在职场中更好地发展。不要抗拒开会，也不要鄙视business logic，这些都是提升沟通能力并与同事建立关系的好机会。

毕竟，能在职场里混得如鱼得水的往往都是people person（除非你是技术小天才）。

#3. impact

第二点满足，并不代表你干的活就一定有impact。

听起来是不是很矛盾？但corporate似乎就是这样。有时候员工干得又努力又开心，最后却发现项目launch不了。可能是因为组里资金不够了（第一点），也可能是老板的老板的老板的（此处省略n个老板）老板在政治斗争中失败了。

好在这种情况并不太常见。大多数时候，你还是可以比较清楚地了解到项目的影响力的。不能只听老板的一言之辞，毕竟画大饼谁不会呢？

项目的影响力，往往会直接影响这个组在公司的地位；而你个人在项目中的影响力，则会直接影响你的升职。

所以NG在干活的时候，一定要keep an eye out on what’s happening，并且多take ownership。

#4. manager

前面三点都是和公司+工作内容有关的，最后一点就来说说老板好了。

大家都知道一个好老板有多重要，我也不想啰嗦，今天主要想讲讲老板一些特质的利弊。

老板脾气好性格软，固然会让ta显得更平易近人，但同时做事难免会有些优柔寡断。

老板不怎么懂技术，会给你更多的吹牛空间，但当你碰到真正的问题时，他可能都无法理解问题是什么。

老板新加入公司的话，你甚至可以帮助他onboard，以此earn trust，但同时这样fresh的人也很难保护ta的下属。

老板比较在乎WLB的话，员工一般也不会太卷，但这样的组很难在短时间内做出成绩。

没有人是完美的。找老板和找对象其实很像，两个人能合拍就已经很好了。对于NG来说，最重要的是知道自己想要什么，并且establish your boundary early on。

---

综上所述，如果一份工作这四点都满足，那我会认为这是一份值得长待的好工作。

当然，我还只是一位职场小白，肯定有很多思考不够完善的地方。大家如果有不同的看法，也欢迎在评论区交流。`,
  },
  {
    id: "genderfluidity",
    title: "性别流动性是永恒的话题",
    date: "2024.08.04",
    img: "Zootopia",
    quote: "思考本身也是流动性的，因此，我依旧在探索的道路上前行。",
    next: "",
    alt: "me",
    altLine: "",
    word: "话剧表演",
    note: "原稿 2022.03.31 · 润色 2023.09.17",
    body: `（搬运一篇之前写的文章来打个好头，接下来计划陆陆续续写一系列关于女性的文章。P.S.：似乎微信公众号的关注度不高，难道我每篇文章都需要靠亲友转发来挣阅读量吗？ 🙁）

原稿摘自我和一位朋友2022年3月31日的聊天记录。此稿是2023年9月17日润色后的版本。

#故事的开头

在我大一下学期的必修商科课中，我们有一个跨越整个学期的商赛项目。该项目旨在让我们运用在大一学到的金融、会计、市场营销和人力资源知识来模拟创业过程。
 

I was placed in a team with four "self-identified" males, each of whom, regrettably, demonstrated a lack of work ethic. Typically, I would not volunteer to be the leader in group projects. I would only do so when no one else in the group is willing or is capable of steering the team to success.
 

As anticipated, I took on the leadership role, adopting a somewhat autocratic style to ensure progress and maintain momentum. (I led all our group meetings and discussions, assigned work to them, and pushed them to meet the deadlines...)
 

At the end of that term, while giving each other peer evaluations, all of them praised me as a "born leader" (which is apparently not the truth), and I still remembered that at our final meeting, they joked around and said that, had it not been for my physical appearance and voice, they would not have been able to discern my gender based on my leadership style and manner of communication alone. In other words, the substance of my communication and actions did not conform to traditional notions of femininity.
 

他们的这最后一段评价引发了我的思考。

#记忆回溯

于是乎，记忆把我带回了初中时代。我想起了我当时最喜欢的民国时期的人物向警予，她最受人称赞的品质是“巾帼气概”。我还想起了我曾参与的话剧表演，其中很多时候我都是扮演男性角色。当我扮演男性时，我并不觉得言语表达有任何不适，相反，我觉得非常自在。
 

这引发了我对性别流动性的思考。

#社会层面

说了那么多铺垫，终于扣题了。
 

首先，我回顾了自己曾经做过的事情，表达过的观点和阐明过的立场（都是我认为正确或得到社会认可的）。其次，我在脑海里整理了一些伟人事迹，亦或是我身边人的一些令我敬佩的行为。我发现，大多数时候，这些行为本身并没有性别倾向。
 

我进一步认识到，其中相当一部分行为实际上是“反性别倾向”的。这里的“反性别倾向”指的是：根据对性别的世俗定义和刻板印象，超过50%的人会倾向于将这种行为归类为与个体出生性别不一致的性别。

#个人层面

思忖完社会层面的东西，难免又是要把想法缩小，回归到自己本身的。
 

省去连篇累牍的内心独白，我的结论可以归纳为以下几点：

• 从生物学的角度出发：我的生物性别是女性。

• 从社会身份的角度出发：我在填写性别时会选择“女性”，而人们也会用“她/she/her/hers”来称呼我。

• 从社会行为学的角度出发：我不会让自己的行为受到性别的限制。不论是出于社会责任感还是自我意愿的所为，如果按照言语和行为的本身来判定性别的话，那我会把自己的性别视为流动的。

• 从自我成长的角度出发：在进行深度的自我反思和人生规划时，我同样的，不会让性别成为一个需要考虑的因素，更不会让它成为一个障碍。

#故事的最后

思考本身也是流动性的，因此，我依旧在探索的道路上前行。
 

感谢你能读到这里，大致就是这样了。`,
  },
  {
    id: "talk",
    title: "最后一场演讲",
    date: "2025.03.24",
    img: "summerstories5",
    quote: "这学期演讲多到想吐，但当讲完最后一场的时候还是顿感怅然若失....",
    next: "",
    alt: "chase",
    altLine: "",
    word: "演讲",
    note: "图片随笔 · 标题暂拟",
    body: `这学期演讲多到想吐，但当讲完最后一场的时候还是顿感怅然若失....

不知道下次站在讲台上演讲是什么时候了，但我希望自己今后不论从事什么行业、对未来又有什么大大小小的期待，都不要忘记今天的这份热情。`,
  },
  {
    id: "third",
    title: "浮生一日（3）",
    date: "2025.04.23",
    img: "Heart",
    quote: "定两组是为了给自己一种赖床的错觉，\n\n以此提高生活幸福感。",
    next: "",
    alt: "neon",
    altLine: "",
    word: "两年前的照片",
    note: "记录于 2025.03.27 · 重发",
    body: `2025.03.27

（原来那篇被我误删了，所以重新发一下。

#07:31

起床了。

定了7:19，7:20，7:21，7:29，7:30，7:31 六个闹钟。

连续的三个是为了确保我能准时起床，

定两组是为了给自己一种赖床的错觉，

以此提高生活幸福感。

#10:27

急匆匆地赶回家开会，

在开始的前15min被通知会议取消。

#11:54

有点烦躁，

编了个理由把下午的会翘掉了。

#15:15

有点烦躁，

摄入了一些垃圾食品。

#15:58

有点烦躁，

买了一些很不必要的东西来哄自己开心。

#16:22

有点烦躁，

躺上床准备睡觉，

并定了18:19，18:20，18:21三个闹钟。

没定两组是因为午睡本来就是额外补充的睡眠，

所以不应该再给自己更多的心理安慰了。

#18:22

醒了。

醒来的时候发现slack有九条未读。

且基本每条都是在ping我。

那一刻，

i wish i never need to wake up

#22:37

上完了本科的最后一节晚课。

白女老教授说她的儿子25岁了还和她一起住。

她付所有的房租。儿子还开她的车。

这怎么和网上说的不一样呢？

#00:47

到了该睡觉的点又失眠了。

翻翻两年前的照片，

我依旧清楚地记得每一张的context。

那会儿每天都朝气蓬勃，

现在却是疲惫..疲惫..长胖..疲惫的循环。

不知道是哪些事情导致的，

但也无所谓啦。

只是发现自己已经习惯流着泪生活了。`,
  },
  {
    id: "chase",
    title: "被带跑的人生",
    date: "2025.04.07",
    img: "Deer",
    quote: "该如何找到自己真正热爱的事情呢？这可能是我一生的课题。",
    next: "",
    alt: "soft",
    altLine: "",
    word: "艺术和文学",
    note: "",
    body: `（我原本是用英文写的，这篇是后来自己翻译成中文的。因为懒得改语序，所以读起来可能有点别扭。）

我是一名滑铁卢大学大五的学生，本月底毕业。

过去这五年仿佛弹指一挥间。大学是在疫情中开始的。我高中是在安省普通公校读的OSSD，大多数课程都太简单了，根本没学（当时也没有考虑读STEM）。上大学前，因为怕被同学们虐得太惨，只得开始临时抱佛脚。没想到的是，我竟然取得了不错的成绩。那段时间，我对一切新知识都有着很强的探索欲。对CS一无所知的我觉得Racket实在是太美妙了，数学一直很一般的我觉得线代的证明写得很鼓舞人心。Bus/Econ也非常有趣，而它们也为我夯实了商科基础。

我似乎从来都不知道自己真正想要什么。在大二结束时，我提交了一份Math转CS的申请。和大多数人不同的是，这并不是因为我喜欢CS或程序员的薪水，而是因为我看到身边聪明的人都在转。我想我也应该做同样的事情。（可能会有朋友读到这里，想要质问我之前热爱CS的言论，我都记得，但那些都不是真的，是一些我自我洗脑的说法。）

转CS之后发生了很多很多事情。学校恢复线下课，我也搬回了加拿大。那个学期我的成绩急剧下降，因为我低估了在这些CS课中取得好成绩所需要付出的努力。找工作也很令人头疼。CS/BBA一共就五个Co-op，那会我只剩下三个了。一切从零开始，我不知道该怎么办，只知道我要在毕业前去美国。

于是我开始了近乎疯狂的学习模式。每个学期都上六节主课，并花很多很多精力找工作。大四那年，我如愿以偿去了湾区大厂工作。对于我这样的CS小白来说真的很不错吧，当时还是挺开心的。

做完这些事情之后，我看到有人在做Research，于是我也开始做。看到有人发Paper，我便也努力去找人带我发。出于同样的原因，不是因为我喜欢，而是因为我看到聪明的人在做这些，我想我可能也应该做同样的事情。

我现在5B了，考完最后的期末考试，大学生活就结束了。工作早有了，但这三个Offer根本没法让我开心起来。似乎已经没有什么事情能让我感到兴奋了。我知道大多数人的生活本就该是这样平平淡淡的，可我永远都无法接受自己只是个普通人的事实。

我成绩还看得过去，也做了好几段Research，所以Master/PhD/工作都可以成为我的选择，但我内心深处却不想做这三件事。听起来可能很诙谐，但我认为CS并非是一个适合我的领域，而且我也并不觉得自己能在Tech行业干很多年。比起STEM来说，我真的更爱艺术和文学，但在过去的两三年里，我并没有花太多时间去做这些事情……

回头看来，虽然我完成了自己设定的所有目标，但真的没有什么事情能让我开心了。拿到一个offer后，我只会觉得那是自己应得的。做成任何事情，我都觉得凭借自己的努力，那只是水到渠成罢了。还记得十二年级的暑假，我在Coursera自学了HTML/CSS/JavaScript，当时人生中第一次launch localhost，觉得振奋人心。还记得2020年12月，当我用mutual recursion做出了Racket作业时，激动得一晚上没睡，甚至坚定地认为CS是我想要探索的领域。

而现在，早已习惯于学习新语言的我，每天都在绞尽脑汁地想该如何去做一些“又困难又酷”的事情。我希望自己比finance bro更能present，比tech nerd更能grind。我每天听着tech talk，想着how I can make an impact。

这真的挺累的，可偏偏我又受不了没有目标的感觉。

该如何找到自己真正热爱的事情呢？这可能是我一生的课题。`,
  },
  {
    id: "neon",
    title: "霓虹灯",
    date: "2025.04.02",
    img: "Rose",
    quote: "也许明天一切都会好了！我会去公园的某个角落，用一支圆珠笔勾勒出眼中的旖旎。",
    next: "",
    alt: "lifeinaday2",
    altLine: "",
    word: "圆珠笔",
    note: "配乐记载　孙燕姿《同类》",
    body: `这个世界复杂的让我不知道该怎样活着。

难过的时候，时常会想到卧轨的诗人们，只因我总是能从他们的文字里读出令人窒息的痛苦。我想，他们也曾很努力地想要好好活着吧。拼尽全力，只为从死寂的日子里扒拉出一丝生机。

难过的时候，时而也会记起多伦多或者是上海的环形高速公路，那些个我在车里困到昏昏沉沉的夜晚，一盏盏五颜六色的霓虹灯尤为刺眼，让我无法入眠。

青春期的每一个夜晚我都会泪着憧憬明天。可如今，我却常常感觉世界上没有任何值得我憧憬的事情了。

这个社会的每一条生存法则都宛如解线性代数题。对我这种数学一般的人来说，一切都抽象得让人发晕。有时候其实并不是很清楚自己在做什么，但却麻木的进行着计算，不敢停歇。

海子说，从明天起，做一个幸福的人。

如果今天充斥着痛苦，而明天就有可能获得幸福的话，那为何我不能把今天当成明天来活？

也许明天一切都会好了！我会穿一条漂亮的裙子，把我乌黑的长发梳得又直又亮。

也许明天一切都会好了！我会去公园的某个角落，用一支圆珠笔勾勒出眼中的旖旎。

也许明天一切都会好了！我会深深拥抱我爱的人们，告诉他们我其实一直都很胆小。

也许明天是属于我的乌托邦。

也许明天我会彻彻底底的醒来。

也许——

也许……

也许我将不再拥有明天。`,
  },
  {
    id: "soft",
    title: "不用力地活着",
    date: "2025.11.01",
    img: "Deer",
    quote: "现在的我可能更像一只在花丛里漫无目的飞舞的蝴蝶。",
    next: "",
    alt: "chase",
    altLine: "",
    word: "蝴蝶",
    note: "",
    body: `我从小到大都是个挺紧绷的人，一直坚信“松弛感”是个从妈妈肚子里带出来的东西，后天很难通过刻意练习获得。

小学一年级时，我就会为语数英那一场场大大小小的考试紧张。考试前一晚紧张，发卷子之前紧张，报成绩之前更紧张。大家都说太容易紧张的人不适合应试教育，但我偏偏最擅长的就是考试。也许是因为，只有在答卷的那四十分钟里，我的心情才是平稳的。

随着年龄增长，需要面对的事情越来越多，我也慢慢意识到，紧绷/用力/完美主义这些特质不但不利于我的个人成长，还容易引起不必要的内耗。初中，高中，大学，我不知道考了多少场试，开了多少场会，也不知道给自己打了多少支安慰剂。可直到交完本科的最后一张卷，我都没觉得自己的紧张情绪比十几年前有任何改善。

那时对自己多少有点无语，但鉴于成绩一直不错，也就作罢了。

不只是考试，我的用力几乎渗透进了生活的方方面面。以前喜欢穿很贴身的衣服，买了好几件不同颜色的Lululemon二号define，好几条不同材质的最小号皮带，只是为了约束自己，改善体态。以前开一些重要的会前甚至会写稿子，只是为了确保自己说的每一句话，每一个词，都是最最恰当的。之前见一些通过“向上社交”认识的前辈前，也会提前思考聊天的内容，以及如何用最自然的方式让对方欣赏我。

之前还以为自己会用这个状态过到至少三十岁呢。

直到我毕业，进入亚马逊工作。那里的同事大多不到三十岁，大家每天都一起吃午饭开玩笑，氛围很是和谐。因为我那阵子身体不太好，所以基本没什么额外的精力去思考每个人在想什么，只能在聊天的时候做到友好沟通并顺其自然。结果发现，我整个人都轻松了不少，不会再不好意思在对方说话的时候边吃苹果边看他了，不会再不好意思调侃对方下班打太多游戏了，也不会再不好意思拍拍对方的肩膀让他来我工位帮忙了…

嗯。好像是更松弛了？这些行为没那么优雅，但着实是舒展。你说大家会因此对我印象不好吗？那估计也不会。

自那以后，我仿佛被打通了任督二脉，再也回不到当初绷紧一根弦却还需要故作松弛的拧巴状态了。

后来的后来，因为实在看不惯除了天使同事外的许多事情，我毅然决然地选择离职（离职的故事也颇有意思，打算在我把这件事忘记之前写篇公众号记录下来），并搬到了一个更松弛的城市生活。

现在的日子平淡如水。过去的完美主义导致我经常得陇望蜀地生活，想着改变命运，拯救世界，却从未想过关注自己最深层次的感受。如果说在亚马逊的我是一只涅槃重生的小鹰的话，现在的我可能更像一只在花丛里漫无目的飞舞的蝴蝶。在法语里，蝴蝶叫papillon，用中文读起来像“芭比龙”。

粉色芭比和桀骜不驯的龙，刚好是我最喜欢的两样东西。

扯远了。说回松弛感，我对待现在的工作的方式，也可谓是把这一品质贯彻得淋漓尽致。每天开会都很放松，不会提前思考自己应该说什么，不会因为对方的职级很高就不敢提出异议，不会因为怕耽误大家的时间就不敢发表很多观点，不会因为老板半夜@我就立刻爬起来工作。当然了，如果升职加薪是我最重要的目标，那这些行为可能会成为通向成功的绊脚石。但鉴于我更在乎的是每一天的感受，这就再合适不过。

我坚信生活是由一个个锚点支撑起来的。锚点越多，核心越稳。

而锚点是可以自己定义的。于我而言，它可以是一种新的生活状态，一个新的生活环境，亦或是一种新的爱好，挑战，甚至良好的生活习惯。

我也不知道自己的这种状态能维持多久，不知道做这些我并不热爱的工作能做多久，更不知道自己该如何重新去拾起那些我曾视若珍宝的东西。但就这样吧！瞻前顾后并不能给我带来什么，还是踏踏实实过好每一天比较重要。接下来，我打算在某论坛分享一些我觉得有意思的东西，希望可以督促自己多阅读，多产出，更希望可以启发到有缘的陌生人。

也打算不定期的给自己一些有趣的小挑战。即便失败了，也把挑战当作一次练习。

今天的挑战是：写一篇不用一个英文单词的公众号。

看样子，我成功了。`,
  },
  {
    id: "holiday",
    title: "热闹之外",
    date: "2025.12.01",
    img: "Zootopia",
    quote: "旅游也好，学习也好，改简历也好，画画也好，哪怕一个人躺着发呆也好。",
    next: "",
    alt: "boat",
    altLine: "",
    word: "画画也好",
    note: "",
    body: `说实话，我并没有很喜欢热闹。

小时候倒还挺喜欢逢年过节串门走亲戚的。但现在回想起来，我可能只是单纯喜欢放寒假出去玩的感觉。毕竟自从稍微长大之后，过春节带给我的所有正面情绪，几乎都被淹没在一片嘈杂中了。

高中寄宿在白人家庭，有幸体验了地道的感恩节和圣诞节。裹满gravy和土豆泥的火鸡腿，蘸着蔓越莓果酱的火鸡内脏，圣诞树下堆得满满当当的礼物，Christmas crackers，eggnog…… 那些小时候只在电影里见过的节日场景，都一一在现实中向我展示。

那时的我并不是很在意自己是否喜欢热闹，只是一味的沉浸在文化带来的冲击与熏陶里。

上大学之后，身边已经很少有人会认真庆祝圣诞节了。我反而很开心，因为这意味着我终于可以在假日里做任何自己想做的事情了。旅游也好，学习也好，改简历也好，画画也好，哪怕一个人躺着发呆也好。大家各自忙着自己的生活，没有人会想着安排我。

真正让我头疼的，是中国新年。

作为一个土生土长的中国人，我会为自己懒得庆祝新年的行为莫名感到愧疚。明明没人责怪我，我却总觉得被一层无形的道德压力压制着。过去两三年的除夕，明明我已经忙得晕头转向，却还是要约朋友们吃火锅，还特意买了大红色的毛衣（一年就穿那么一次）。

我常常在想啊，节日固然美好，但它不该成为一种束缚，更不是一个任务。

生活不需要那么多的迎合。

所以接下来的每一个节日，我决定一切按照自己的意愿来。

今年的平安夜，订了家一直想去的餐厅。刚好那会朋友visit我，我俩可以一起去。

今年的跨年夜，买好了去Victoria的船票，准备在岛上看一场烟花。

中国新年要到二月底。如果那会能顺利出境的话，我将自己一个人开去西雅图。可能会找朋友碰个面，也可能会和同事吃个饭，也可能就自己一个人。

如果说22岁的我只是单纯喜静，那23岁的我，则是真正学会了享受孤独。我也第一次明白，其实每一种活法都算数。如果喜欢热闹，那主动寻求陪伴也无可厚非。如果更享受独处，那一个人呆着也同样值得被理解。重要的从来不是选择哪种方式，而是不被期待所绑架。对我来说，最近除了stress issue需要被seriously address一下，其他的事情，都可以慢慢来。

（真希望自己能少写点矫揉造作的东西。tbh，我该写写tech blog。也许下次可以试着班门弄斧一下。`,
  },
  {
    id: "move",
    title: "2026.09.30",
    date: "2026.09.30",
    img: "summerstories3",
    quote: "从2017年到现在一共搬了16次家",
    next: "",
    alt: "dad",
    altLine: "",
    word: "30kg",
    note: "",
    body: `从2017年到现在一共搬了16次家
这15个月说长不长
却已经是过去十年里我住得最久的地方
掰手指一算 一共在六个城市生活过
没有一个让我产生了想要settle的念头

日子一天一天地过去
智商却怎么也回不到大学时期
physically 23, mentally 33

回想起9年前第一次独自搬家的画面
我拖着30kg的行李失足从楼梯上摔了下来
当时的homestay站在楼上冷眼旁观

所以你问我想回到过去吗
我觉得… 还是别了吧😅
虽然这两年干啥啥不行
但至少生活还算是握在自己手里的
im accountable for my own life`,
  },
]

// arts 依次是画作 ID、名称、日期、备注和两篇关联文章的 ID。
const book = {
  articles,
  arts: [
    ["Judy", "Judy & Blossom", "2025.12.25", "圣诞节，蓝色圆珠笔。", "holiday", "boat"],
    ["Grass", "Touch some grass", "2025.04", "蓝色圆珠笔，横线本。", "neon", "soft"],
    ["Bird", "给我最爱的人", "2024.05.10", "在母亲节到来的前一天画给妈妈。", "mom", "home"],
    ["Deer", "鹿 · 叶 · 蝶", "2023.03.31", "鹿角上停着一只蝴蝶。", "soft", "chase"],
    [
      "Poquito",
      "Poquito a Poquito",
      "2024.08.01",
      "Love is a blessing and a curse.",
      "boat",
      "lifeinaday2",
    ],
    ["Squirrel", "松鼠（贪吃版）", "2023.04.10", "捧在手心里的那颗花生。", "volunteer", "dad"],
    [
      "Heart",
      "被割疼的心",
      "2023.11.27",
      "Please... please, embrace my bleeding heart, just as the dark sky embraces all those shining stars.",
      "lifeinaday2",
      "third",
    ],
    ["Beso", "羁绊", "2023.06.26", "期盼春天过了头，只剩下潮湿，羁绊，和无厘头。", "facts", "boat"],
    ["Rose", "滴水玫瑰", "2023.03.28", "窗外又开始下雨了。", "birth21", "present"],
    [
      "Zootopia",
      "疯狂动物城",
      "2023.03.30",
      "同一本画册里的两位搭档。",
      "genderfluidity",
      "career",
    ],
  ],
  images: {
    lake: "assets/lake.jpg",
    roses: "assets/roses-close.jpg",
    hands: "assets/hands.jpg",
    Beso: "assets/Beso.jpg",
    Bird: "assets/Bird.jpg",
    Deer: "assets/Deer.jpg",
    Heart: "assets/Heart.jpg",
    Poquito: "assets/Poquito.jpg",
    Rose: "assets/Rose.jpg",
    Squirrel: "assets/Squirrel.jpg",
    Zootopia: "assets/Zootopia.jpg",
    summerstories2: "assets/summerstories2.jpg",
    summerstories3: "assets/summerstories3.jpg",
    summerstories4: "assets/summerstories4.jpg",
    summerstories5: "assets/summerstories5.jpg",
    summerstories6: "assets/summerstories6.jpg",
    summerstories7: "assets/summerstories7.jpg",
    volunteer0: "assets/volunteer0.jpg",
    volunteer1: "assets/volunteer1.jpg",
    volunteer2: "assets/volunteer2.jpg",
    Judy: "assets/Judy.jpg",
    Grass: "assets/Grass.jpg",
    house: "assets/house.jpg",
  },
  sizes: {
    lake: [1357, 2048],
    roses: [1536, 2048],
    hands: [2048, 1867],
    Beso: [1155, 1540],
    Bird: [1540, 1236],
    Deer: [1155, 1540],
    Heart: [1155, 1540],
    Poquito: [1155, 1540],
    Rose: [1155, 1540],
    Squirrel: [1155, 1540],
    Zootopia: [1540, 1155],
    summerstories2: [1540, 1540],
    summerstories3: [1540, 1155],
    summerstories4: [1540, 1540],
    summerstories5: [1155, 1540],
    summerstories6: [1155, 1540],
    summerstories7: [1021, 1540],
    volunteer0: [1155, 1540],
    volunteer1: [1540, 1155],
    volunteer2: [1155, 1540],
    Judy: [1536, 2048],
    Grass: [1536, 2048],
    house: [1536, 1024],
  },
}
