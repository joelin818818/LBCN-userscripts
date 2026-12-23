# 12306余票全信息增强

> [返回脚本合集总目录](../README.md) · 安装：[GreasyFork](https://greasyfork.org/zh-CN/scripts/596275)（自动更新） · [GitHub 仓库](https://github.com/joelin818818/LBCN-userscripts)

在 12306 余票查询页增强展示：**车次局属、车型、席位图鉴、票价折扣**（左侧独立信息面板 + 悬停行高亮）。所有功能默认开启，无设置面板。

功能整合自 [galaxy-sea/12306-seat-viewer](https://github.com/galaxy-sea/12306-seat-viewer)；数据接口复用 12306 官方接口。第三方署名见 [NOTICE.md](./NOTICE.md)。

## 功能

| 功能 | 说明 | 数据来源 |
| --- | --- | --- |
| 局属 | 左侧信息面板的「局属」行显示路局（如「成都局」）；悬停浮窗内显示完整路局名（如「中国铁路成都局集团有限公司」） | 12306 官方接口 |
| 车型 | 左侧信息面板「车型」行显示官方车型（如 `CR400BF-S`，蓝色）+ 中文类别（和谐号/复兴号）；无数据显示灰色 `—` | 12306 官方接口 |
| 席位图鉴 | 悬停车次行，右侧停靠浮窗展示各席别座位实拍图（多图完整展示，不滚动截断） | 12306 官方接口 |
| 票价 / 折扣 | 各席别余票格下方显示票价并标注折扣（如 `¥553 8.5`） | 12306 页面解析 |
| 行高亮 | 悬停车次行时整行淡蓝高亮，便于与左侧面板对照 | 本地样式 |

## 安装

- 安装油猴扩展（Tampermonkey / Violentmonkey）。
- **推荐**：在 [GreasyFork](https://greasyfork.org/zh-CN/scripts/596275) 安装，可自动更新。
- 或：直接安装本仓库的 [`dist/12306余票全信息增强.user.js`](./dist/12306余票全信息增强.user.js)。
- 打开 [12306 余票查询页](https://kyfw.12306.cn/otn/leftTicket/init) 生效。

脚本仅向 `kyfw.12306.cn`（同域官方接口）发起请求，不上传任何个人数据。

## 更新

脚本通过 GreasyFork 自动更新，已安装用户随扩展检查周期获得新版本；源码与发布记录统一收录于 [LBCN-userscripts](https://github.com/joelin818818/LBCN-userscripts)。

## 说明

本仓库仅发布构建后的成品 `.user.js`，`src/` 与 `package.json` 等开发工程文件不随仓库分发。

## 许可与署名

[MIT](./LICENSE) © LBCN
