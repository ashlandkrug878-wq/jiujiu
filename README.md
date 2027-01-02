# 啾啾岛

[品牌素材与使用规范](./品牌/README.md) · [打开品牌看板](https://ashlandkrug878-wq.github.io/jiujiu/#brand)

啾啾的角色介绍、小岛场景与插画档案。纯静态站点，可直接部署到 GitHub Pages。

**第一章　品牌战略**　[1.1 品牌定位](https://ashlandkrug878-wq.github.io/jiujiu/#brand-positioning) · [1.2 品牌文案](https://ashlandkrug878-wq.github.io/jiujiu/#brand-copy) · [1.3 品牌人格](https://ashlandkrug878-wq.github.io/jiujiu/#brand-personality) · [3.1 世界观](https://ashlandkrug878-wq.github.io/jiujiu/#brand-worldview)

**啾啾岛，你的第二记忆。** 替你记住生活里的细节，在你用得上的时候递回来。　[品牌定位单页 PDF](./品牌/啾啾岛_品牌定位_你的第二记忆.pdf)

**第五章 品牌体验系统**　[5.1 上岛指引](https://ashlandkrug878-wq.github.io/jiujiu/#brand-onboarding) · [流程与设计说明](./品牌/上岛指引/README.md) · [实装素材](https://ashlandkrug878-wq.github.io/jiujiu/品牌/上岛指引/#materials) · [离线包](./品牌/上岛指引/Jotbird-5.1.zip)

**5.2 收到第一封信**　[初见信原版定稿](./品牌/初见信/README.md) · [翻阅 12 封原信](https://ashlandkrug878-wq.github.io/jiujiu/品牌/初见信/) · [看板选信](https://ashlandkrug878-wq.github.io/jiujiu/#brand-letters) · [离线包](./品牌/初见信/Jotbird-5.2.zip)

**第四章 UI 设计系统**　[Codex 开发前必读](./品牌/UI设计系统/啾啾岛_4.6_Codex开发前必读_简明规范.md) · [定稿目录和验收图](./品牌/UI设计系统/README.md) · [看板入口](https://ashlandkrug878-wq.github.io/jiujiu/#brand-ui-final)

**4.3.1 天气图标体系**　[定稿规范](./品牌/UI设计系统/4.3_图标体系/4.3.1_天气图标体系/README.md) · [看板分图下载](https://ashlandkrug878-wq.github.io/jiujiu/#brand-weather) · [交互预览](https://ashlandkrug878-wq.github.io/jiujiu/品牌/UI设计系统/4.3_图标体系/4.3.1_天气图标体系/) · [素材包](https://ashlandkrug878-wq.github.io/jiujiu/品牌/UI设计系统/4.3_图标体系/4.3.1_天气图标体系/Jotbird-4.3.1.zip)

**啾啾造型**　[六视图](https://ashlandkrug878-wq.github.io/jiujiu/#post-views) · [招牌动作](https://ashlandkrug878-wq.github.io/jiujiu/#post-actions) · [彩色标志、头像与 App 图标](./品牌/README.md) · [角色标准图卡与头像规范](./品牌/啾啾岛_角色标准图卡与头像规范_确认版.md)

**2027-01-01 上岛插画**　[码头招手](https://ashlandkrug878-wq.github.io/jiujiu/#live-onboard-onboard-post-jj) · [给明信片分类](https://ashlandkrug878-wq.github.io/jiujiu/#style-A03) · [东北雪景](https://ashlandkrug878-wq.github.io/jiujiu/#live-travel-daqu_dongbei) · [华东水乡](https://ashlandkrug878-wq.github.io/jiujiu/#live-travel-daqu_huadong)。四张场景按新版六视图更新。旧站画册及历史截图保留原貌，运行图供下版使用。

## 内容
- 角色介绍与多视角形象
- 饭馆、书屋、影院、账房四处场景
- 六大插画系列，按系列筛选与搜索
- 大图浏览、键盘切换与 WebP 下载
- 四封可以轮换的啾啾来信

## 素材与更新
图片位于 `assets/`；`assets.json` 记录标题、分类、尺寸和原素材文件名。网页使用优化的 WebP 副本，不替代设计源文件。

新增图片后，在 `assets.json` 添加一项，字段为 `id`（唯一数字）、`title`、`category`、`src`、`width`、`height`、`source`。现有分类需与 `app.js` 的 `categories` 对应。站点不含账号、在线写入或浏览器本地上传。

GitHub Pages 使用 `main` 分支的根目录，无需构建步骤。`.nojekyll` 禁用 Jekyll。

角色素材与插画版权归原权利人所有。此仓库公开访问不代表授予商业使用许可。
