# 专辑评论页美化执行标准（试点版）

> **状态更新（2026-12-06）**：本标准已于试点通过后全量执行完毕，52 篇专辑评论页全部接入 `assets/review.css`（提交 `4826f3d`）。下文保留为可复用的施工手册；「推广」一节里的 51 篇已全部完成，不必再执行。
>
> 面向执行模型：MiniMax M3.1。本标准是机械流程，**不要做任何设计判断**，照做即可。
> 试点范围只有一篇：`coltrane-dakar-full.html`。

---

## 0. 硬约束

1. 只允许改动两个文件：`assets/review.css`（新建或校验）和 `coltrane-dakar-full.html`。
2. **不许改** `assets/site.css`、`assets/home.css`、`assets/home.js`、`assets/site.js`、`index.html`、任何艺人页、任何专题页。
3. **不许改** `coltrane-dakar-full.html` 里的内联 `<style>` 内容、HTML 正文、任何文字。整页只允许出现 2 行改动。
4. 不加 JavaScript。不加图片。不加字体文件。
5. **不要 commit，不要 push。** 改完把结果报告给人，由人决定是否发布。
6. 文件编码必须是 **UTF-8 无 BOM**，换行必须是 **LF**。用文件写入工具写，不要用 PowerShell 的 `Set-Content`（会加 BOM 并改成 CRLF）。
7. 命令一律用 `git -C "C:\git\jazz-album-review" ...`，不要 `cd`（会被安全策略拦截）。
8. Shell 是 PowerShell 5.1：不支持 `&&` 和 `||`，用分号或分行。

---

## 1. 前置检查（全部通过才继续，任何一条不过就停下报告）

```powershell
$root = "C:\git\jazz-album-review"
$page = "$root\coltrane-dakar-full.html"
$t = [IO.File]::ReadAllText($page, [Text.Encoding]::UTF8)
Write-Output ("body=" + ([regex]::Matches($t, '<body>')).Count)
Write-Output ("style=" + ([regex]::Matches($t, '</style>')).Count)
Write-Output ("reviewlink=" + ([regex]::Matches($t, 'assets/review\.css')).Count)
git -C $root status --short
```

必须得到：

- `body=1` —— 整页只有一个 `<body>`，后面要做整串替换。
- `style=1` —— 整页只有一个 `</style>`。
- `reviewlink=0` —— 本页还没接过美化层，没重复。
- `git status --short` 里**没有** `coltrane-dakar-full.html`（工作区干净）。

---

## 2. 步骤一：写 `assets/review.css`

新建文件 `C:\git\jazz-album-review\assets\review.css`，内容**逐字照抄**下面这段，一个字符都不许增删改（注释也照抄）：

```css
/* ============================================================
   Jazz Album Review · 专辑评论页专用样式
   仅供 *-full.html 专辑评论页引用；全部规则作用域限定在 body.review 之下，
   不影响首页、艺人页与专题页。
   只使用各页内联 <style> 已定义的 CSS 变量，不新增颜色与字体。
   ============================================================ */

/* 顶栏是 sticky 的，锚点跳转时给区块留出余量，避免标题被顶栏盖住 */
.review .sec{scroll-margin-top:76px}

/* 选中文字用强调色的淡底 */
.review ::selection{background:var(--accent-soft);color:var(--text)}

/* ── 头部氛围光 ───────────────────────── */
.review header{position:relative;isolation:isolate;padding:64px 0 38px}
.review header::before{
  content:"";position:absolute;z-index:-1;pointer-events:none;
  inset:-90px -40px auto -40px;height:420px;
  background:
    radial-gradient(680px 360px at 82% 0%, color-mix(in srgb,var(--accent) 16%,transparent), transparent 66%),
    radial-gradient(520px 320px at 8% -8%, color-mix(in srgb,#7aa2e8 10%,transparent), transparent 64%);
}
/* 窄屏 .wrap 左右内边距是 20px，装饰层同步收到 -20px，避免撑出横向滚动条 */
@media(max-width:820px){
  .review header{padding:48px 0 30px}
  .review header::before{inset:-70px -20px auto -20px;height:340px}
}
.review .kicker{display:inline-flex;align-items:center;gap:12px;margin-bottom:24px}
.review .kicker::before{content:"";width:28px;height:2px;border-radius:2px;background:var(--accent)}
.review .chips li{padding:8px 13px;font-size:12px}
.review hr.rule{margin:44px 0 0}

/* ── 区块标题 ─────────────────────────── */
.review .sec{margin-top:68px}
.review .sec-h{font-size:12.5px;margin:0 0 26px}
.review .sec-h .no{
  font-size:13px;letter-spacing:.08em;
  padding:5px 9px;border-radius:6px;background:var(--accent-soft);
}

/* ── 目录 ─────────────────────────────── */
.review .toc li{padding:13px 12px;margin:0 -12px;border-radius:9px;transition:background .15s}
.review .toc li:hover{background:var(--card2)}

/* ── 专辑档案 ─────────────────────────── */
.review .archive{
  border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden;
}
.review .archive dt{padding:14px 18px 14px 22px}
.review .archive dd{padding:14px 22px 14px 0}
.review .archive dt:last-of-type,.review .archive dd:last-of-type{border-bottom:0}
@media(max-width:640px){
  .review .archive dt{padding:14px 20px 2px}
  .review .archive dd{padding:2px 20px 14px}
}

/* ── 曲目表 ───────────────────────────── */
.review .tracks{
  border-collapse:separate;border-spacing:0;
  border:1px solid var(--line);border-radius:14px;background:var(--card);
}
/* 只给首列加左内边距、末列加右内边距；中间各列沿用内联样式的 14px */
.review .tracks th:first-child,.review .tracks td:first-child{padding-left:22px}
.review .tracks th:last-child,.review .tracks td:last-child{padding-right:22px}
.review .tracks thead th{background:var(--card2);padding-top:13px;padding-bottom:13px}
.review .tracks thead th:first-child{border-top-left-radius:13px}
.review .tracks thead th:last-child{border-top-right-radius:13px}
.review .tracks tbody tr{transition:background .15s}
.review .tracks tbody tr:hover{background:var(--card2)}
.review .tracks tbody tr:last-child td{border-bottom:0}
.review .tracks tbody tr:last-child td:first-child{border-bottom-left-radius:13px}
.review .tracks tbody tr:last-child td:last-child{border-bottom-right-radius:13px}

/* ── 对照正文 ─────────────────────────── */
.review .pair{padding:36px 0}
.review .en-col{font-size:17px;line-height:1.8}
.review .zh-col{padding:20px 24px;border-radius:0 10px 10px 0}
.review .en-col p + p,.review .zh-col p + p{margin-top:14px}
@media(max-width:900px){.review .pair{padding:28px 0}}

/* ── 译注 ─────────────────────────────── */
.review .notes li{padding:22px 14px;margin:0 -14px;border-radius:10px;transition:background .15s}
.review .notes li:hover{background:var(--card2)}

/* ── 资料来源 ─────────────────────────── */
.review .src li{padding:11px 12px;margin:0 -12px;border-radius:8px;transition:background .15s}
.review .src li:hover{background:var(--card2)}

/* ── 页脚 ─────────────────────────────── */
.review footer{position:relative;margin-top:72px;padding-top:30px;border-top:0}
.review footer::before{
  content:"";position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--line2) 18%,var(--line2) 82%,transparent);
}

/* ── 键盘焦点 ─────────────────────────── */
.review a:focus-visible,.review button:focus-visible{
  outline:2px solid var(--accent);outline-offset:3px;border-radius:6px;
}
```

写完立刻校验指纹，**必须完全相等**：

```powershell
$p = "C:\git\jazz-album-review\assets\review.css"
(Get-FileHash $p -Algorithm SHA256).Hash
$b = [IO.File]::ReadAllBytes($p)
Write-Output ("bytes=" + $b.Length + " lines=" + ([IO.File]::ReadAllLines($p)).Count)
Write-Output ("bom=" + ($b[0] -eq 0xEF -and $b[1] -eq 0xBB))
Write-Output ("crlf=" + ([regex]::Matches([Text.Encoding]::UTF8.GetString($b), "`r`n")).Count)
```

期望：

- 哈希 = `DC2D8D66DBE66128ED393296B07A94C6BD111893130ABB45DBD44C9556EAB403`
- `bytes=5349 lines=99`
- `bom=False`
- `crlf=0`

哈希不等就说明抄错了，**不要继续**，回去重写这个文件。

---

## 3. 步骤二：改 `coltrane-dakar-full.html` 两处

用文件编辑工具做下面**两处整串替换**。每一处都要求「被替换的串在整页只出现 1 次」（前置检查已确认）。

**替换 1**

- 找：`<body>`
- 换成：`<body class="review">`

**替换 2**

- 找：`</style>`
- 换成：`</style>` 换行 `<link rel="stylesheet" href="assets/review.css">`

替换 2 之后的效果必须是这四行，顺序不能变：

```html
</style>
<link rel="stylesheet" href="assets/review.css">
</head>
<body class="review">
```

注意：`<link>` 必须放在内联 `</style>` 的**后面**。放前面会让内联样式覆盖美化层，页面看起来没变化。

---

## 4. 步骤三：验收（每条都要跑，输出不对就回滚并报告）

```powershell
$root = "C:\git\jazz-album-review"
git -C $root diff --numstat -- coltrane-dakar-full.html
git -C $root status --short
$t = [IO.File]::ReadAllText("$root\coltrane-dakar-full.html", [Text.Encoding]::UTF8)
Write-Output ("bodyclass=" + ([regex]::Matches($t, '<body class="review">')).Count)
Write-Output ("link=" + ([regex]::Matches($t, '<link rel="stylesheet" href="assets/review\.css">')).Count)
Write-Output ("plainbody=" + ([regex]::Matches($t, '<body>')).Count)
```

必须得到：

- `2	1	coltrane-dakar-full.html` —— 2 行插入、1 行删除。**多一行都算失败。**
- `status --short` 只有两项：` M coltrane-dakar-full.html` 和 `?? assets/review.css`。出现第三个文件就算失败。
- `bodyclass=1`
- `link=1`
- `plainbody=0`

目视检查（可选，交给人看）：打开 `coltrane-dakar-full.html`，确认①页头右上角有一层很淡的暖色光晕；②目录每行鼠标悬停会变色；③「专辑档案」和「曲目」都变成了带圆角的白/深色卡片；④切到亮色主题后以上效果仍在、且没有横向滚动条。

---

## 5. 禁止事项清单

- 不许改内联 `<style>` 里的任何一条规则。
- 不许给 `body` 之外的元素加 class，不许动 HTML 结构。
- 不许把 `<link>` 放进 `<body>` 里，也不许放进内联 `<style>` 之前。
- 不许在 `review.css` 里写 `!important`、写死颜色（必须用 `var(--...)`）、引入新字体。
- 不许顺手格式化、顺手修错别字、顺手改标题。**只做这两处替换。**
- 不许 `git add` / `git commit` / `git push`。
- 不许删文件（`Remove-Item` 会被拦截，也不要绕路删）。

---

## 6. 回滚

任何一步验收不过，执行下面两条把页面还原，然后报告失败原因：

```powershell
git -C "C:\git\jazz-album-review" checkout -- coltrane-dakar-full.html
```

`assets/review.css` 如果哈希不对，重写它即可，不用删。

---

## 7. 报告格式

做完后只回这四行，不要写长篇说明：

```
review.css 哈希：<实际值>（是否等于期望值）
页面 diff：<git diff --numstat 的实际输出>
status：<git status --short 的实际输出>
结论：成功 / 失败（失败写清哪一条验收没过）
```

---

## 附：以后推广到其余评论页

`assets/review.css` **只写一次**，之后每页只做「第 3 节的两处替换」+「第 4 节的验收」（把命令里的文件名换掉即可）。

排除这三类文件，不要碰：

- `miles-centennial-full.html`（专题页，骨架不同）
- 所有 `*-bilingual.html`（专题页）
- `index.html`、五个艺人页/其他页（`coltrane.html` `miles-davis.html` `monk.html` `evans.html` `others.html`）

其余 51 篇 `*-full.html` 结构一致：整页只有一个 `<body>`、一个 `</style>`、一个 `<table class="tracks">`、一个 `<dl class="archive">`、一个 `<ul class="notes">`、一个 `<ul class="src">`，内联样式里的 CSS 变量名与试点页完全相同（`--font-en` `--font-zh` `--bg` `--bg2` `--card` `--card2` `--text` `--muted` `--faint` `--line` `--line2` `--accent` `--accent-soft`），所以 `review.css` 对它们同样安全。
