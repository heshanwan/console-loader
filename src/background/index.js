/*
 * @Author: shane.he
 * @Date: 2025-12-17 16:44:03
 * @LastEditTime: 2025-12-25 15:30:33
 * @Description: 
 */
import { conoleLoaderMsg } from './msg';
import { getFetchUrl } from './common.js';
import { loadLibrary, getLibraryAll, removeLibrary, clearLibrary, dropLibrary } from './library.js'
import { CHROME_MESSAGE_TYPE } from './enum.js'





chrome.runtime.onInstalled.addListener((details) => {
    conoleLoaderMsg("Console Loader installed");
    conoleLoaderMsg('感谢安装 Console Loader！');
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    conoleLoaderMsg('收到消息:', request.type);
    (async () => {
        switch (request.type) {
            // 执行代码
            case CHROME_MESSAGE_TYPE.CHROME_MESSAGE_TYPE_EXECUTE_CODE:
                const { name, options } = request.data;
                const res = await loadLibrary(name, options);
                sendResponse({ success: res.success, error: res.error?.message || '', data: res?.data || '' });
                break;
            // 获取所有库资源
            case CHROME_MESSAGE_TYPE.CHROME_MESSAGE_TYPE_GET_LIBRARY_ALL:
                const libraryList = await getLibraryAll();
                sendResponse({ success: libraryList.success, data: libraryList.data, error: libraryList?.error?.message || ''});
                break;
            // 删除库中数据
            case CHROME_MESSAGE_TYPE.CHROME_MESSAGE_TYPE_REMOVE_DATA:
                const { name: library } = request.data;
                const result = await removeLibrary(library);
               sendResponse({ success: result.success, error: result.error?.message || '', data: result?.data || '' });
                break;
            // 清空库中数据
            case CHROME_MESSAGE_TYPE.CHROME_MESSAGE_TYPE_CLEAR_LIBRARY:
                const res2 = await clearLibrary();
               sendResponse({ success: res2.success, error: res2.error, data: res2?.data || '' });
                break;
            // 删除库中数据
            case CHROME_MESSAGE_TYPE.CHROME_MESSAGE_TYPE_DROP_LIBRARY:
                const res3 = await dropLibrary();
                sendResponse({ success: res3.success, error: res3.error, data: res3?.data || '' });
                break;
        }
    })();

  return true; // 保持消息通道开放
});







// 浏览器启动时的初始化逻辑
conoleLoaderMsg('插件初始化完成，准备就绪~~');