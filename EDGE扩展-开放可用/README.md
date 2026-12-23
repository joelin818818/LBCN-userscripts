# Edge 扩展直装助手 (Edge Add-on Direct Installer)

> [返回脚本合集总目录](../README.md) · 安装：[edge-addon-direct-installer.user.js](./edge-addon-direct-installer.user.js)

Edge 加载项商店里的扩展绝大多数就是通用 Chromium 扩展，但在非 Edge 的 Chrome 内核浏览器里打开详情页时，「获取」按钮会显示「与你的浏览器不兼容」而不可用。

本脚本把详情页「与你的浏览器不兼容」那行红字替换成可用的 CRX 下载入口（「获取（通用版）」按钮），位置就在原生「获取」按钮下方。不上传任何数据。

## 安装扩展（Vivaldi）

1. 安装 Tampermonkey / Violentmonkey / ScriptCat。
2. 安装本目录的 `edge-addon-direct-installer.user.js`。
3. 打开任意 Edge 加载项详情页，例如 [购物党自动比价工具](https://microsoftedge.microsoft.com/addons/detail/%E8%B4%AD%E7%89%A9%E5%85%9A%E8%87%AA%E5%8A%A8%E6%AF%94%E4%BB%B7%E5%B7%A5%E5%85%B7ai%E7%9C%8B%E5%B7%AE%E8%AF%84%E5%92%8C%E5%95%86%E5%93%81%E5%AF%B9%E6%AF%94/pngicgippofneelinabebobnkpmdiphn)。
4. 点「获取」按钮下方的「获取（通用版）」下载 CRX。
5. 按 `Ctrl+Shift+E` 打开 Vivaldi 扩展页，开启右上角「开发者模式」。
6. 把下载好的 `.crx` 文件从文件管理器拖进扩展页，弹出「添加扩展程序?」确认框后点确认。

这就是原生安装确认框——Vivaldi 保留了 CRX 拖放安装通道，不需要解压成文件夹。

## 为什么商店里的「获取」不能直接点

商店的「获取 / 添加到 Chrome」弹的是浏览器白名单源才能调用的原生安装框；第三方页面（包括油猴脚本所在的页面）调不到这个接口，所以脚本只能提供 CRX 文件，由 Vivaldi 自己的拖放安装通道来弹框。

## 原理

脚本从详情页 URL 读取 32 位扩展 ID，拼出 Edge 官方更新服务的 CRX 下载地址：

```
https://edge.microsoft.com/extensionwebstorebase/v1/crx?response=redirect&prodversion=120.0.0.0&acceptformat=crx2,crx3&x=id%3D<ID>%26installsource%3Dondemand%26uc
```

该地址由 Edge 扩展更新服务返回真实 CRX（302 跳微软 CDN，Content-Type 为 `application/x-chrome-extension`）。脚本只生成这个链接，不代替浏览器安装。

## 说明

- 在 Edge 浏览器中脚本自动不生效（原生「获取」按钮可用）。
- 若你的浏览器不支持拖放 CRX 安装（如较新的 Chrome），可把 CRX 改名为 `.zip` 解压后用「加载已解压的扩展程序」安装。
- 扩展能否正常工作取决于它自身是否依赖 Edge 专有 API；绝大多数通用扩展没问题。
- [MIT](./LICENSE) · LBCN
