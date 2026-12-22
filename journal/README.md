# 叶纯的手记

打开这个文件夹里的 `index.html`，改完文件保存，再刷新浏览器。所有图片和字体都在 `assets/`，无需安装 npm 依赖。

如果浏览器限制本地文件加载，在本目录运行以下命令，打开 <http://127.0.0.1:3000/>。按 Ctrl+C 结束。

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Windows 可以用 `py -m http.server 3000 --bind 127.0.0.1`。

## 从哪里改起

| 想改的地方 | 打开文件 | 搜索 |
| --- | --- | --- |
| 窗户入口、手写批注、点击区域 | `cover.js` | `frontispiece`、`notes`、`进入博客` |
| 太阳光、封面大小、进入动画 | `cover.css` | `.sunlight`、`--span`、`@keyframes through` |
| 文章、日期、画名 | `content.js` | 文章标题或画名 |
| 栏目名和归类 | `app.js` | `const paths` |
| 时间线摘录、不同主题下的句子、重复意象 | `app.js` | `glimpses`、`perspectives`、`traces` |
| 正文字号、时间线、手机排版 | `styles.css` | `article`、`.spine`、`@media` |
| 网页标题和导航 | `index.html` | `<title>`、`<header>` |

改正文时保留两端的反引号，段落之间空一行。原文中能点开画的词要与 `word` 保持一致。日期用 `YYYY.MM.DD`。部分摘录单独选在 `app.js`，改掉原句时也检查对应的摘录。换图片时同步核对 `content.js` 末尾的 `images` 路径与 `sizes` 宽高。

直接预览时可在地址末尾加 `#cover`、`#house`、`#art`、`#read`，分别打开主页、时间线、画册和搜索。

这是一个独立静态站点。用 Git 检出时只需要修改 `journal/`。本地修改和 Git 提交都不会自动同步到当前的 ChatGPT Sites 网站。

### 四条主题时间线

- 直接打开 `#thread/love`、`#thread/work`、`#thread/kin`、`#thread/self`，分别对应纽扣、工牌、屋檐和蝴蝶。
- 在 `app.js` 的 `paths` 里把文章 ID 加进对应栏目。每条线会按文章日期自动排序。
- 在 `trails.js` 的 `walks` 下配置对应栏目的 `stops`。每篇的数组依次填物件文件名（不含 .webp）、中文名、可选画作 ID、可选原文定位句。定位句请复制同一段内连续的原文。没有单独设置物件的文章会用打开的书。
- 物件放在 `assets/objects/`。手绘原图仍取自 `content.js`。颜色、轨迹、动效和手机排版在 `trails.css`。

### 又见、画册和搜索随笔

- 用 `#again` 打开「又见」。每条线索的原文和日期在 `app.js` 的 `traces` 里。`trails.js` 的 `reprises` 依次指定菜单插画和每一段的小物件。搜索也能直接找到这些中文线索。
- 画册按 `content.js` 中的创作日期从新到旧排列。画作详情里的前后翻页和画册顺序一致。
- 画册、搜索和弹窗的夜景样式放在 `trails.css`。更新静态文件后，在 `index.html` 中递增资源地址的版本号。更换手写字体后也更新 `cover.css` 里的字体版本号。
