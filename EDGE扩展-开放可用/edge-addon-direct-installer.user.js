// ==UserScript==
// @name         Edge Add-on Direct Installer (Edge 扩展直装助手)
// @namespace    http://tampermonkey.net/
// @version      1.3.1
// @description  Edge 加载项商店的扩展多为通用 Chromium 扩展。把详情页「与你的浏览器不兼容」替换为可用的 CRX 下载入口，下载后拖进 Vivaldi 扩展页即可弹出原生安装确认框。
// @author       LBCN
// @license      MIT
// @match        https://microsoftedge.microsoft.com/addons/detail/*
// @grant        none
// @run-at       document-idle
// @homepageURL  https://github.com/joelin818818/LBCN-userscripts/tree/main/EDGE%E6%89%A9%E5%B1%95-%E5%BC%80%E6%94%BE%E5%8F%AF%E7%94%A8
// @supportURL   https://github.com/joelin818818/LBCN-userscripts/issues
// ==/UserScript==

(function () {
    'use strict';

    if (/Edg\//.test(navigator.userAgent)) return;

    const id = location.pathname.split('/').filter(Boolean).pop();
    if (!/^[a-p]{32}$/.test(id)) return;

    const crxUrl = 'https://edge.microsoft.com/extensionwebstorebase/v1/crx'
        + '?response=redirect&prodversion=120.0.0.0&acceptformat=crx2,crx3'
        + '&x=id%3D' + id + '%26installsource%3Dondemand%26uc';

    const css = document.createElement('style');
    css.textContent = `
        #ead-inline { margin:6px 0 0; }
        #ead-inline a { display:inline-block; padding:8px 18px; border-radius:6px;
            background:#0f6cbd; color:#fff; font-size:14px; font-weight:600; text-decoration:none; }
        #ead-inline a:hover { background:#0b5596; }
        #ead-inline .ead-tip { margin-top:6px; font-size:12px; line-height:1.5; color:#666; }
    `;
    document.head.appendChild(css);

    function findNotice() {
        let found = null;
        for (const el of document.querySelectorAll('span,div,p,li,button,a')) {
            if ((el.textContent || '').includes('与你的浏览器不兼容') && (!found || found.contains(el))) {
                found = el;
            }
        }
        return found;
    }

    function apply() {
        const notice = findNotice();
        if (!notice) return;
        notice.style.display = 'none';
        if (document.getElementById('ead-inline')) return;
        const box = document.createElement('div');
        box.id = 'ead-inline';
        box.innerHTML = `
            <a href="${crxUrl}" download="edge-addon-${id}.crx" target="_blank" rel="noopener">获取（通用版）</a>
            <div class="ead-tip">下载后按 Ctrl+Shift+E 打开扩展页，开启开发者模式，把 CRX 拖进页面安装。</div>
        `;
        notice.parentNode.insertBefore(box, notice.nextSibling);
    }

    let pending = false;
    const schedule = () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            apply();
        });
    };
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    schedule();
})();
