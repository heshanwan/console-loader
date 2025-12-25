/*
 * @Author: shane.he
 * @Date: 2025-12-18 11:24:06
 * @LastEditTime: 2025-12-18 19:30:02
 * @Description: 
 */
 // CDN 源配置
  export const CDN_SOURCES = {
    unpkg: (name, version) => `https://unpkg.com/${name}${version ? '@' + version : ''}`,
    jsdelivr: (name, version) => `https://cdn.jsdelivr.net/npm/${name}${version ? '@' + version : ''}`,
    cdnjs: (name, version, fileName) => {
      return `https://cdnjs.cloudflare.com/ajax/libs/${name}/${version ? version : ''}/${fileName}`;
    },
    bootcdn: (name, version, fileName) => {
      return `https://cdn.bootcdn.net/ajax/libs/${name}/${version ? version : ''}/${fileName}`;
    }
  };

export const INDEXDB_CONFIG = {
    dataBaseName: '$console_loader',
    version: 1,
    store: 'library'
}

// 代码类型
export const CODE_TYPE = {
    LINK: 'link',
    BLOCK: 'block',
    PARAM: 'param'
}

// chrome 消息类型
export const CHROME_MESSAGE_TYPE = {
    CHROME_MESSAGE_TYPE_EXECUTE_CODE: 'CHROME_MESSAGE_TYPE_EXECUTE_CODE',
    CHROME_MESSAGE_TYPE_GET_LIBRARY_ALL: 'CHROME_MESSAGE_TYPE_GET_LIBRARY_ALL',
    CHROME_MESSAGE_TYPE_REMOVE_DATA: 'CHROME_MESSAGE_TYPE_REMOVE_DATA',
    CHROME_MESSAGE_TYPE_CLEAR_LIBRARY: 'CHROME_MESSAGE_TYPE_CLEAR_LIBRARY',
    CHROME_MESSAGE_TYPE_DROP_LIBRARY: 'CHROME_MESSAGE_TYPE_DROP_LIBRARY'
}
