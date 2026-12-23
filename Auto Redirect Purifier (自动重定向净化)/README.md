# Auto Redirect Purifier（自动重定向净化）

> [返回脚本合集总目录](../README.md) · 安装：[GreasyFork 573126](https://greasyfork.org/zh-TW/scripts/573126)

自动无缝跳过外部链接的重定向提示页与二次确认步骤，净化拦截页面、还原最纯净的原始链接，告别「即将离开本站」等繁琐确认，也兼容 `meta refresh` 跳转。`@grant none`，占用极低。

## 支持平台

Google、YouTube、Steam、Gitee、腾讯云开发者社区、知乎、掘金、CSDN、简书、微博、LeetCode、QQ 邮箱、QQ 客户端、开源中国、百度贴吧、豆瓣、Pixiv、语雀、金山文档、Facebook、Instagram、Telegram、Twitter、Bilibili、今日头条等 20 余个平台，并兼容 `meta refresh` 跳转。

## 安装

1. 安装油猴扩展（Tampermonkey / Violentmonkey / ScriptCat）。
2. 安装本仓库的 [`auto-redirect-purifier.user.js`](./auto-redirect-purifier.user.js)，或前往 [GreasyFork 573126](https://greasyfork.org/zh-TW/scripts/573126) 安装以获取自动更新。
3. 点击任意受支持的外部跳转链接即可自动直达目标页。

## 原理

脚本在 `document-start` 阶段读取当前重定向中间页的 URL 与页面参数，按平台规则提取原始目标地址，并在确认安全后直接完成跳转；不上传任何数据，也不需要额外授权（`@grant none`）。

## 许可与署名

[MIT](./LICENSE) © LBCN
