import {conoleLoaderMsg} from './msg.js';
/**
 * @description: 获取 URL 内容
 * @param {*} url
 * @return {*}
 */
export const getFetchUrl =  async url => {
  try {
    conoleLoaderMsg('🔄 Background 开始 fetch:' + url);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    const text = await response.text();
    return text;
    
  } catch (error) {
    conoleLoaderMsg('❌ Fetch 失败:' + error, false);
    return null;
  }
}

/**
 * @description: 根据数据，判断资源是否存在
 * @param {*} data
 * @return {*}
 */
export const isExistLibrary = (data, name) => {
    return data && data.length > 0 && data.find((item) => item.name == name || item.url.includes(name));
}

/**
 * @description: 格式化 URL
 * @param {*} url
 * @return {*}
 */
export const fomartUrl = (url) => {
    try {
        return new URL(url);
    } catch (error) {
        return null;
    }
}



/**
 * 获取当前活动标签页
 */
export const getCurrentTab = async function () {
  const [tab] = await chrome.tabs.query({ 
    active: true, 
    lastFocusedWindow: true 
  });
  return tab;
}



/**
 * 在当前标签页执行代码
 */
export const executeCodeInTab = async function (code) {
  try {
    const tab = await getCurrentTab();
    if (!tab) {
      throw new Error('无法获取当前标签页');
    }
    
    conoleLoaderMsg('向标签页注入代码:' + tab.id);
    
    // 使用 chrome.scripting.executeScript (Manifest V3) 
    // ⭐ 重要：在页面的主世界执行（不是隔离环境）
    // manifest.json中权限必须加上 permissions: [
    //   "tabs",
    //   "scripting"
    // ]
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: async (codeToExecute) => {
        // 这个函数在页面环境中执行
        try {
          // 方法 1: 使用 eval（如果页面 CSP 允许）
         eval(codeToExecute);
         console.log('[$ld]: ✅ 代码通过 eval 执行成功');
        } catch (evalError) {
          try {
               const script = document.createElement('script');
               // 关键：使用 textContent 而不是 src
               script.textContent = codeToExecute;
               // 添加到页面
               (document.head || document.documentElement).appendChild(script);
               // 立即删除（代码已执行）
               script.remove();
                console.log('[$ld]: ✅ 代码通过 script 标签执行成功');
            } catch (error) {
                console.log('[$ld]: ❌ 代码通过 script 标签执行失败:', error, false);
            }
        }
      },
      args: [code],
      world: 'MAIN' // ⭐ 重要：在页面的主世界执行（不是隔离环境）
    });
    
    conoleLoaderMsg('代码执行结果:' + results);
    
    return true;
    
  } catch (error) {
    conoleLoaderMsg('执行代码失败:' + error, false);
    throw error;
  }
}