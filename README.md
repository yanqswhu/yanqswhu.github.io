# Qingsong Yan 个人主页

双击 `index.html` 即可预览。无需安装依赖或编译。保留 GitHub Pages 原有发布目录和 CNAME。

- 首页简介、联系方式在 `index.html`。
- 在 `assets/news.js` 复制一段完整的 `<article>…</article>`，修改日期和正文，放到列表开头。首页自动取前三条，News 页显示全部。
- 论文只在 `assets/publications.js` 中维护。复制一个对象，填写唯一的 id、年份 year、标题 title、作者 authors 和出版信息 venue。可选的 featured 是首页排序，1 排第一，省略就只在论文页展示。列表自动按年份倒序，作者名 Qingsong Yan 和颜青松自动加粗。
- 浏览器刷新后会直接读取上面两个数据文件。首页与列表页中注释之间的 HTML 是静态副本，请不要手改。

## 发布前同步

在仓库目录运行 `node _tools/sync.cjs`。无需安装 npm 包。这条命令会刷新无 JavaScript 时显示的静态副本、动态详情页、论文结构化数据、搜索和分享标签、sitemap.xml 和 feed.xml，不会提交或上传。域名取自 CNAME。动态按日期生成独立页面，同一天的内容请放在一条里。删除动态后，如需一并下线旧链接，请检查对应的 news/YYYYMMDD 目录。

分享预览图是 `assets/img/share.png`，尺寸 1200 × 630。更新域名或职位后记得核对图中文字。颜色和布局在 assets/site.css，主题与搜索在 assets/site.js。头像使用 assets/img/prof_pic-480.webp。

## 首页论文配图

在 assets/publications.js 的 figures 中按论文 id 配置配图。没有配图的精选论文会显示纯文字。两图切换时，panel 和 controls 里的 button 顺序要一一对应，第二张图使用 hidden。多图并排可以参考 CF-NeRF。图片保存在 assets/results，图号链接指向原论文 PDF 的对应页。

- [RA-NeRF，图 4](https://arxiv.org/pdf/2506.15242#page=5) 使用 ra-render 和 ra-poses。原始渲染图在 PDF 中旋转了 90 度，site.css 的 .ra .panel:first-child img 复现了这个方向。
- [SphereFusion，图 10](https://arxiv.org/pdf/2502.05859#page=13) 使用 sphere-depth 和 sphere-photo。
- [CF-NeRF，图 4](https://arxiv.org/pdf/2312.08760#page=5) 使用 cf-reference、cf-nerfmm 和 cf-render。
- [Rethinking Disparity，图 5](https://arxiv.org/pdf/2211.16905#page=6) 使用 disp-clouds。

## 动画与字体

在 assets/knot.js 的 forms 数组里调整造型顺序。knot 是三叶结，shell 是波纹球，mobius 是莫比乌斯带，torus 是环面，klein 是克莱因瓶，initials 是 QY。每段停留 2.6 秒、过渡 3 秒。离开首屏时暂停。开启系统减少动态效果后，默认静止，可点播放。

字体和授权文件保存在 assets/fonts。Space Grotesk、Inter、IBM Plex Mono 使用拉丁字形，Noto Sans SC 仅包含当前论文目录使用的汉字，新字由系统字体补齐。
