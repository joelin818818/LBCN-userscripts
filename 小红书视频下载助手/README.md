# 小红书视频下载助手（油猴脚本）

> [返回脚本合集总目录](../README.md) · 安装：[GreasyFork 596284](https://greasyfork.org/zh-CN/scripts/596284)

小红书视频一键下载：在首页推荐弹窗里直接保存视频，**不用再点开帖子链接**；自动识别正在播放的那一条，支持 **4K / 2K / 1080P / 720P** 多画质选择。左下角一个悬浮球，鼠标移上去就展开成下载窗口。

> 致敬并参考原作者 **徐鹏飞** 的脚本逻辑：https://greasyfork.org/zh-CN/scripts/561227

---

## 功能

- 多画质选择：自动解析笔记的全部视频流（H.264 / H.265 / AV1），按清晰度降序排列
- 全场景匹配：首页瀑布流、推荐弹窗浮层、独立帖子页均可识别
- 精准定位：优先使用页面状态的 `currentNoteId`，配合 URL / DOM / 封面指纹 / 标题多级回退，避免串帖
- 极简界面：左下角悬浮球，鼠标移上去即展开为画质窗口，显示当前笔记标题
- 顺手的交互：图标与窗口共用左下角同一锚点，展开时图标「变形」为窗口、两者之间没有空隙；
  鼠标离开窗口 1 秒后才自动收回成圆形图标，移动慢一点也不会闪退
- 下载保底：`GM_download` 失败时自动降级为浏览器原生下载，并复制直链到剪贴板
- 标题自动作为文件名，自动过滤非法字符

## 安装

1. 安装脚本管理器：Tampermonkey / Violentmonkey / ScriptCat。
2. 打开本仓库的 [`dist/xhs-video-downloader.user.js`](./dist/xhs-video-downloader.user.js)，或前往 [GreasyFork 596284](https://greasyfork.org/zh-CN/scripts/596284) 安装以获取自动更新。
3. 访问 `https://www.xiaohongshu.com/`，左下角出现红色悬浮球即可使用。

## 工作原理

```
页面请求 /api/sns/web/v1/feed
        │
        ▼
   probe: 在页面真实 window（unsafeWindow）上监听 fetch / XHR
        │  关键字预过滤 master_url -> JSON.parse -> 深度收集全部笔记
        ▼
   store: 按 noteId 建池（不再「只记最后一条」，杜绝串帖）
        │
        ▼
   matcher: currentNoteId > URL > DOM 祖先 > 封面指纹 > 标题 > 兜底
        │
        ▼
   quality: 解析全部编码与分辨率的直链 -> 按清晰度排序
        │
        ▼
   ui: 悬浮球 + 画质菜单 -> downloader
```

## 更新日志

### v1.2.2

- 当前发布版本（详见脚本头部 `@version`）。

### v1.2.0（交互优化）

- **修复：鼠标经过图标与弹窗之间的空隙导致弹窗消失**
  旧实现靠 CSS `:hover` 展开，弹窗定位在图标上方 12px，鼠标穿过空隙时不再悬停于容器，
  弹窗立刻消失，只有手速够快才点得到菜单。
- **改进：图标变形为窗口**
  窗口与图标改用同一个左下角锚点，展开时图标淡出收缩、窗口从该锚点长出
  （`transform-origin: 0 100%` + `scale`），视觉上就是图标放大成窗口，中途没有任何空隙。
- **改进：移出 1 秒后再收起**
  鼠标离开窗口 1 秒后才收回成圆形图标，中途移回窗口（哪怕只是经过）会立即取消收起；
  点击窗口以外的区域、或点击画质开始下载时立即收起。
- **改进**：提示条层级提升，避免被展开的窗口遮挡。

### v1.1.0（工程化重构 + 修复）

- **修复：SPA 内切换笔记后无法识别视频**
  接口返回的是 snake_case（`note_card` / `master_url` / `backup_urls` / `note_id`），旧实现只认 camelCase
  （`noteCard` / `masterUrl` / `backupUrl` / `noteId`），导致首页弹窗场景全部解析失败，
  只有 SSR 直出的帖子页（`__INITIAL_STATE__` 为 camelCase）才能读到。现统一走字段兼容读取。
- **修复：探针被 CSP 拦截**
  旧实现用 `document.createElement('script')` 注入内联脚本，遇到严格 CSP 直接失效。
  现改为在页面真实 `window`（`unsafeWindow`）上劫持 `fetch` / `XMLHttpRequest`。
- **修复：串帖**
  旧实现深度扫描时「找到一条就 return」，只会保留第一条笔记；且只记「最后捕获的视频」。
  现改为收集全部笔记建池，并按 `currentNoteId` 等信号精确命中。
- **修复：浮层场景挑错视频元素**
  浮层打开时首页卡片视频仍在 DOM 中且面积更大，现优先在浮层容器内查找视频。
- **改进**：URL 补协议与 `\u002F` 还原、按 URL 去重、编码不再写死（遍历 stream 全部编码）
- **改进**：按钮状态机（未检测 / 可下载 / 下载中带百分比）、显示当前笔记标题、低置信度提醒
- **改进**：新增「复制直链」「重新检测」，下载失败自动降级并复制直链
- **工程**：源码拆分为 8 个模块，`build.js` 一键构建，版本号集中在 `package.json`

### v1.0.2

- 初始版本：4K / 2K / 1080P 多画质选择，左下角悬浮按钮

## 说明

本仓库仅发布构建后的成品 `.user.js`，`src/`、`build.js`、`test/`、`package.json` 等开发工程文件不随仓库分发。

## 免责声明

本脚本仅供个人学习研究使用，请勿用于批量抓取或商业用途。
视频版权归原作者与平台所有，下载内容请勿二次传播。详见 [NOTICE.md](./NOTICE.md)。

## License

[MIT](./LICENSE) © LBCN
