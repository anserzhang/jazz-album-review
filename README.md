# jazz-album-review

爵士专辑评论专题站：英文乐评原文照录 + 中文对照，配专辑档案、曲目表、译者注解与资料来源。

## 站点结构

```
index.html                              专题首页：特别专题 + 艺人索引 + 体例说明
├── coltrane.html                       艺人页 · John Coltrane
│   ├── coltrane-centennial-bilingual.html   特别专题：百年纪念注解集（排在年表之前）
│   ├── coltrane-eternal-bilingual.html      特别专题：Qobuz 编辑专题「The Eternal John Coltrane」
│   ├── coltrane-als-seattle-full.html      2021（录音 1965-10-02，西雅图现场）
│   ├── coltrane-olatunji-full.html          2001（录音 1967）
│   ├── coltrane-africa-brass-full.html      1995（录音 1961）
│   ├── coltrane-live-at-birdland-full.html   1964（1 月发行，录音 1963-10-08 Birdland）
│   ├── coltrane-expression-full.html        1967
│   ├── coltrane-ascension-full.html         1966
│   ├── coltrane-meditations-full.html       1966
│   ├── coltrane-love-supreme-full.html      1965
│   ├── coltrane-bahia-full.html             1965
│   ├── coltrane-sound-full.html             1964
│   ├── coltrane-crescent-full.html          1964
│   ├── coltrane-black-pearls-full.html      1964（录音 1958）
│   ├── coltrane-ballads-full.html           1963
│   ├── coltrane-hartman-full.html           1963
│   ├── coltrane-dakar-full.html             1963（11 月发行，录音 1957-04）
│   ├── coltrane-live-village-vanguard-full.html  1962（2 月发行，录音 1961-11 Village Vanguard）
│   ├── coltrane-plays-the-blues-full.html   1962（7 月发行，录音 1960-10-24）
│   ├── coltrane-standard-full.html          1962
│   ├── coltrane-lushlife-full.html          1961
│   ├── coltrane-jazz-full.html              1961
│   ├── coltrane-mft-full.html               1961
│   ├── coltrane-giant-steps-full.html       1960
│   ├── coltrane-blue-train-full.html        1958
│   └── coltrane-coltrane-1957-full.html     1957
├── miles-davis.html                    艺人页 · Miles Davis
│   ├── miles-centennial-full.html          特别专题：百年纪念注解集（排在年表之前）
│   ├── miles-tutu-full.html               1986（离开 Columbia 后的第一张 Warner）
│   ├── miles-live-evil-full.html          1971
│   ├── miles-isw-full.html                1969
│   ├── miles-my-funny-valentine-full.html  1965（2 月 12 日录音，5 月发行）
│   ├── miles-monk-newport-full.html       1964（拼装碟，1963 那半场蒙克领衔）
│   ├── miles-sos-full.html                1960（录音 1959–60）
│   ├── miles-kob-full.html                1959
│   ├── miles-mjg-full.html                1959（录音 1954-12-24，AllMusic 标 1959）
│   ├── miles-milestones-full.html          1958
│   ├── miles-ram-full.html                 1957
│   ├── miles-botc-full.html                1957（录音 1949–50）
│   └── miles-ahead-full.html               1957（10 月 21 日发行，录音 1957-05 至 08）
├── monk.html                           艺人页 · Thelonious Monk
│   ├── monk-underground-full.html           1968
│   ├── monk-snc-full.html                  1967
│   ├── monk-dream-full.html                1963
│   ├── monk-coltrane-full.html             1961（柯川客席）
│   ├── monk-in-orbit-full.html             1958（Clark Terry 领衔，蒙克客串）
│   ├── monk-bc-full.html                   1957
│   ├── monk-themselves-full.html           1957（末曲柯川与 Wilbur Ware 客串）
│   ├── mulligan-meets-monk-full.html       1957（与 Gerry Mulligan 合录）
│   ├── monk-duke-ellington-full.html       1955（12 月发行）
│   └── monk-7053-full.html                 1954（Prestige 7053，两场录音拼成一张）
├── evans.html                          艺人页 · Bill Evans
│   ├── evans-alone-full.html              1970（录音 1968-09/10）
│   ├── evans-montreux-full.html           1968（录音 1968-06-15，蒙特勒爵士音乐节）
│   ├── evans-empathy-full.html            1962（录音 1962-08-14）
│   ├── evans-vanguard-full.html           1961（录音 1961-06-25）
│   └── evans-portrait-in-jazz-full.html    1960（录音 1959）
├── others.html                         其他页 · 其他领奏者（不在四位主线）
│   ├── simone-i-put-a-spell-on-you-full.html  1965（Nina Simone）
│   ├── guaraldi-charlie-brown-christmas-full.html  1965（Vince Guaraldi）
│   ├── getz-gilberto-full.html            1964（Stan Getz & João Gilberto）
│   ├── mingus-black-saint-full.html       1963（Charles Mingus）
│   ├── burrell-bjc-full.html              1963（Kenny Burrell）
│   ├── adderley-kwim-full.html            1962（Cannonball Adderley）
│   ├── blakey-big-beat-full.html          1960（Art Blakey）
│   ├── blakey-moanin-full.html             1959（Art Blakey，1 月发行，录音 1958-10-30）
│   ├── mingus-ah-um-full.html              1959（Charles Mingus，10 月发行，录音 1959-05）
│   ├── brubeck-timeout-full.html          1959（Dave Brubeck）
│   ├── adderley-se-full.html              1958（Cannonball Adderley）
│   └── silver-jazz-messengers-full.html   1956（Horace Silver & the Jazz Messengers）
└── beyond-jazz.html                    爵士之外 · 非爵士唱片（古典、摇滚、流行、民谣等）
    ├── sakamoto-playing-the-piano.html  2009（坂本龍一 / Ryuichi Sakamoto）
    ├── sakamoto-bricolages.html        2006（坂本龍一 / Ryuichi Sakamoto）
    └── sakamoto-chasm.html             2004（坂本龍一 / Ryuichi Sakamoto）
assets/site.css                         站点共用样式（与专辑页同一套设计令牌）
assets/home.css + assets/home.js        首页专用美化层（规则锁在 body.home 之下）
assets/review.css                       专辑评论页美化层（规则锁在 body.review 之下）
assets/site.js                          主题切换脚本
```

共 4 位艺人（另有「其他领奏」与「爵士之外」两页）、66 篇专辑评论（63 篇爵士 + 3 篇爵士之外）、3 篇特别专题。直接双击 `index.html` 即可浏览，无需服务器。

## 发布

线上地址：**https://anserzhang.github.io/jazz-album-review/**

GitHub Pages 设置为「Deploy from a branch」= `main` / `/ (root)`，**每次 push 自动重新构建**，无需手动操作。改完内容后：

```bash
git add -A && git commit -m "..." && git push origin main
```

约 30–60 秒后线上自动更新。公网路径与仓库内结构一一对应，例如
`https://anserzhang.github.io/jazz-album-review/coltrane.html`。

## 约定

- **排序**：专辑页按**发行**年份从新到旧，同一年内按发行日先后排（早的在前）。录音日期另列，方便对照。合辑与档案类按其发行年份计，所以会排在录音更早的正编之前。
- **特别专题**：周年、纪念、跨代合作等不进年表，单开一块，排在专辑年表之前。
- **归类**：按**领奏者**算。领奏是蒙克、柯川客席，则归蒙克页，不进柯川年表；《马利根遇上蒙克》是蒙克与 Mulligan 并列署名的合录，归蒙克页；《Miles & Monk at Newport》是两位主线艺人并列署名的拼装碟，按封面署名在前者（戴维斯）归页，不重复进蒙克页。《轨道之上》(In Orbit) 领奏是翼号手 Clark Terry、蒙克只是客串，因本站暂无 Terry 的艺人页，仍列在蒙克页并注明是例外。
- **其他页**：领奏者不在四位主线上的专辑不单独开艺人页，统一收在 `others.html`，条目按「**发行年份 领奏 专辑名**」列出，排序与其他年表一致（发行年份从新到旧）。首页对应一张「Others」卡片。
- **爵士之外**：非爵士唱片（古典、摇滚、流行、民谣等）不进 `others.html`，统一收在 `beyond-jazz.html`，条目同样按「**发行年份 艺人 专辑名**」列出、发行年份从新到旧；与爵士交界的类型（波萨诺瓦、灵魂乐、融合爵士等）仍按既有口径归爵士，留在原艺人页或「其他领奏」页。首页对应最后一行整行跨栏的「Beyond Jazz」卡片。该页的评论页面可保留原独立排版（三篇 `sakamoto-*.html` 即如此），只需补上站内顶栏入口、页脚返回链接、favicon 与共享主题键 `mavis-theme`。
- **专辑页骨架**固定六段：目录 → 专辑档案 → 曲目 → 对照正文 → 译注 → 资料来源。特别专题另有自己的骨架（人物档案 / 编年表）。
- **主题**：全站统一用 `mavis-theme` 键（百年纪念页兼容旧的 `coltrane-theme`），偏好存浏览器本地。
- **图标**：`favicon.svg` 全站各页都引（标签页/书签栏真正显示的图标）；标题里不放 emoji，顶栏站名前也不加——favicon 即站点标识。
- **样式分层**：`assets/site.css` 是全站共用底座（各艺人页与首页都引）；`assets/home.css` + `assets/home.js` 是首页专用的美化层，规则一律锁在 `body.home` 之下；`assets/review.css` 是专辑评论页专用的美化层，规则一律锁在 `body.review` 之下。**不改动 `site.css` 就不影响其他页面**。首页已按这套做过一轮视觉升级（数字条、专题栅格、艺人卡跨栏、滚动淡入）；63 篇爵士专辑评论页已全量接入 `review.css`（页头氛围光、区块序号底色、专辑档案与曲目卡片化、目录/译注/来源悬停态），艺人页与专题页尚未套用；`miles-my-funny-valentine-full.html` 另在页内保留一条窄屏曲目表固定布局的补丁（共享 `review.css` 未改动），爵士之外的三篇（`sakamoto-*.html`）保留原独立排版，不引 `review.css`。
- **免责声明**：`index.html` 的免责声明段落建站后**不再逐篇增补**。新稿只更新正文、计数与目录，免责一个字都不动。
- **上线验证**：push 之后**不做**逐页线上比对。只在本地跑一遍校验（断链、标签闭合、计数一致、年份序、译名残留、标记口径），通过即算完成。

## 新增一篇专辑评论

1. 照 `coltrane-*-full.html` 做一份 `xxx-full.html`，保持六段骨架。
2. 接入美化层：`<body>` 改成 `<body class="review">`，并在页内联 `</style>` 之后加一行 `<link rel="stylesheet" href="assets/review.css">`（必须放在内联 style 之后，否则会被内联样式压住）。若稿件自带内联的 `.review` 美化层，删掉那段、同样改成引用共享表，保持全站单一来源。
3. 补好页头与顶栏：`<link rel="icon" href="favicon.svg" type="image/svg+xml">`、顶栏 `<a class="tb-mark" href="index.html">…</a>` 加 `<a class="tb-crumb" href="coltrane.html">John Coltrane</a>`，以及对应的 `.tb-mark` / `.tb-crumb` 样式。
4. 在对应艺人页的 `<ol class="albums">` 里按年份插到正确位置；领奏者不在四位主线上的，进 `others.html` 的 `<ul class="others-list">`，条目写成「发行年份 领奏 专辑名」；非爵士唱片进 `beyond-jazz.html` 的 `<ul class="others-list">`，条目写成「发行年份 艺人 专辑名」。
5. 在 `index.html` 该艺人的 `<ul class="a-list">` 里加一行，并更新首页计数与免责声明里的作者名单；非爵士唱片则在 `index.html` 的 Beyond Jazz 卡片 `<ul class="a-list">` 里加一行（替换掉「暂无条目」占位），并同步更新卡片的 `<span class="a-count">`、`beyond-jazz.html` 与首页的计数。
6. 换新艺人：复制 `miles-davis.html` 改名，再去 `index.html` 加一张艺人卡片。
