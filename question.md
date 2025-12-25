<!--
 * @Author: shane.he
 * @Date: 2025-12-18 14:16:21
 * @LastEditTime: 2025-12-24 13:58:15
 * @Description: 
-->
1. 如何暴露定义的 $ld 到全局

## content.js:暴露不出去
import injectUrl from './inject.js?script';

console.log('injectUrl', injectUrl);

const script = document.createElement('script');
script.src = injectUrl;
script.onload = function() {
    // this.remove();
};
(document.head || document.documentElement).appendChild(script);

console.log('Console Loader content script loaded');

## 解决：script.src = injectUrl; -> script.src = chrome.runtime.getURL(injectUrl);


2. 如遇到域名网址，fetch 时，会遇到跨域问题，需要通过 background 转发

## 解决：
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('📨 收到消息:', request);
    if (request.type === 'CONSOLE_LOADER_FETCH_REQUEST') {
        fetch(request.url)
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                return response.text();
            })
            .then(data => sendResponse(data))
            .catch(error => sendResponse(error));
        return true; // 异步响应
    }

   console.log('📨 收到消息:', request);
  sendResponse({ received: true });
  return true; // 保持消息通道开放
});

3. 但是在其他文件中无法获取到 chrome.runtime？

## 解决：
    通过window.postMessage相互传递