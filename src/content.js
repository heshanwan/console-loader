



import injectUrl from './inject.js?script';



const script = document.createElement('script');
script.setAttribute('type', 'text/javascript');
// 解决乱码问题
script.charset = 'utf-8';
script.src = chrome.runtime.getURL(injectUrl);
script.onload = function() {
    this.remove();
};
(document.head || document.documentElement)?.appendChild(script);

console.log('✅ Console Loader content script 加载完成');

// 由于只有content.js可以访问chrome.runtime，所以这里使用content.js作为中介，通过postMessage与inject.js进行通信
window.addEventListener('message', (event) => {
    switch (event.data.type) {
        // 加载资源执行代码
        case 'window_message_type_library':
              chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_EXECUTE_CODE',
                data: event.data.data
            }, (response) => {
                window.postMessage({
                    type: 'window_message_type_library_response',
                    data: response
                }, '*');
            })
            break;
         // 加载资源执行代码
        case 'window_message_type_get_library_all':
              chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_GET_LIBRARY_ALL',
            }, (response) => {
                window.postMessage({
                    type: 'window_message_type_get_library_all_response',
                    data: response
                }, '*');
            })
         break;
        // 删除库数据
        case 'window_message_type_remove_library':
              chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_REMOVE_DATA',
                data: event.data.data
            }, (response) => {
                window.postMessage({
                    type: 'window_message_type_remove_library_response',
                    data: response
                }, '*');
            })
            break;
        // 清空库
        case 'window_message_type_clear_library':
              chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_CLEAR_LIBRARY',
            }, (response) => {
                window.postMessage({
                    type: 'window_message_type_clear_library_response',
                    data: response
                }, '*');
            })
            break;
        // 删除库
        case 'window_message_type_drop_library':
              chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_DROP_LIBRARY',
            }, (response) => {
                window.postMessage({
                    type: 'window_message_type_drop_library_response',
                    data: response
                }, '*');
            })
            break;
    
       
    }
})
