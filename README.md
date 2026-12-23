# LBCN 油猴脚本合集

统一收录 **LBCN** 开发维护的油猴（Tampermonkey / Violentmonkey / ScriptCat）用户脚本。每个子目录对应一个独立脚本，仓库内只保留可直接安装的 `.user.js` 成品与说明文档，不附带开发源码。

## 项目一览

| 项目 | 简介 | 当前版本 | 安装脚本 | 详细说明 |
| --- | --- | --- | --- | --- |
| [12306余票全信息增强](<./12306余票及查询/README.md>) | 12306 余票查询页增强：局属、车型车号、席位图鉴、票价折扣 | 1.2.7.3 | [12306余票全信息增强.user.js](<./12306余票及查询/dist/12306余票全信息增强.user.js>) | [README](<./12306余票及查询/README.md>) |
| [小红书视频下载助手](<./小红书视频下载助手/README.md>) | 首页弹窗内直接保存小红书视频，支持 4K/2K/1080P/720P 多画质 | 1.2.2 | [xhs-video-downloader.user.js](<./小红书视频下载助手/dist/xhs-video-downloader.user.js>) | [README](<./小红书视频下载助手/README.md>) |
| [Seeyon OA Optimizer（自用版）](<./Seeyon OA Optimizer (自用版)/README.md>) | 致远协同办公系统效能优化与多账号管理 | 1.8.7.0 | [seeyon-oa-optimizer.user.js](<./Seeyon OA Optimizer (自用版)/seeyon-oa-optimizer.user.js>) | [README](<./Seeyon OA Optimizer (自用版)/README.md>) |
| [Auto Redirect Purifier（自动重定向净化）](<./Auto Redirect Purifier (自动重定向净化)/README.md>) | 自动跳过外链重定向中间页与二次确认，还原原始链接 | 3.4 | [auto-redirect-purifier.user.js](<./Auto Redirect Purifier (自动重定向净化)/auto-redirect-purifier.user.js>) | [README](<./Auto Redirect Purifier (自动重定向净化)/README.md>) |
| [Edge 扩展直装助手](<./EDGE扩展-开放可用/README.md>) | 在 Edge 加载项详情页提供通用 CRX 下载入口，便于 Vivaldi 等浏览器安装 | 1.3.0 | [edge-addon-direct-installer.user.js](<./EDGE扩展-开放可用/edge-addon-direct-installer.user.js>) | [README](<./EDGE扩展-开放可用/README.md>) |

## 各项目简介

### 1. [12306余票全信息增强](<./12306余票及查询/README.md>)

在 12306 余票查询页以左侧独立信息面板和悬停浮窗展示车次局属、车型车号、席位图鉴与票价折扣，数据复用 12306 官方接口，不上传任何个人数据。发布页：[GreasyFork 596275](https://greasyfork.org/zh-CN/scripts/596275) · 第三方署名：[NOTICE.md](<./12306余票及查询/NOTICE.md>)。

### 2. [小红书视频下载助手](<./小红书视频下载助手/README.md>)

在小红书首页推荐弹窗、瀑布流或帖子页自动识别正在播放的笔记，左下角悬浮球展开即可选择 4K / 2K / 1080P / 720P 画质并保存视频。发布页：[GreasyFork 596284](https://greasyfork.org/zh-CN/scripts/596284) · 致谢与声明：[NOTICE.md](<./小红书视频下载助手/NOTICE.md>)。

### 3. [Seeyon OA Optimizer（自用版）](<./Seeyon OA Optimizer (自用版)/README.md>)

面向私有化部署的致远协同办公系统（A8-V5 / A8+ / A8-N / V8.x~V9.x），提供按域名隔离的多账号管理、登录自动化、界面与交互优化、0ms 网页缓存及左下角贴边悬浮控制台。

### 4. [Auto Redirect Purifier（自动重定向净化）](<./Auto Redirect Purifier (自动重定向净化)/README.md>)

自动无缝跳过 Google、YouTube、Steam、知乎、CSDN、微博等 20 余个平台的外部链接重定向提示页与二次确认步骤，也兼容 `meta refresh` 跳转，`@grant none`。发布页：[GreasyFork 573126](https://greasyfork.org/zh-TW/scripts/573126)。

### 5. [Edge 扩展直装助手](<./EDGE扩展-开放可用/README.md>)

把 Edge 加载项商店详情页的「与你的浏览器不兼容」替换为可用的 CRX 下载入口，方便在 Vivaldi 等 Chromium 内核浏览器中通过拖放安装通用扩展。

## 安装说明（通用）

适用于本合集全部脚本：

1. 安装脚本管理器：[Tampermonkey](https://www.tampermonkey.net/) / Violentmonkey / ScriptCat。
2. 选择安装方式：
   - **推荐（自动更新）**：从上方「各项目简介」中的 GreasyFork 发布页安装，脚本随 GreasyFork 检查周期自动更新。
   - **直接安装**：点击「项目一览」中的 `.user.js` 链接，按脚本管理器提示导入安装。
3. 打开对应目标网站即可生效。各脚本的生效站点、开关入口与专属用法见各自 `README.md`。

## 仓库结构与开发说明（通用）

- 每个项目目录仅收录可直接安装的 `.user.js` 成品与项目文档（`README.md`、`NOTICE.md`、`LICENSE`）。
- `src/`、`build.js`、`bump.js`、`package.json`、`test/`、`.meta.js` 等开发过程文件**不随本仓库分发**；本地保留完整构建工程，改源码后重新构建再发布成品。
- 说明文档分工：本文件负责通用安装、结构、合规与许可；各项目 `README.md` 只介绍该项目特有的功能与特性；第三方代码与思路致谢见对应 `NOTICE.md`。

## 合规与免责声明（通用）

- 全部脚本仅供**个人学习与研究**，请勿用于批量抓取、商业分发或任何侵犯平台与创作者权益的行为。
- 视频、图文等内容版权归原作者与平台所有，下载后的内容请勿二次传播。
- 使用本脚本产生的任何后果由使用者自行承担。

## 许可与署名（通用）

- 许可：[MIT License](./LICENSE)
- 署名：**LBCN**（所有脚本 `@author` 与许可证版权均已统一）
