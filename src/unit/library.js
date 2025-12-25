/*
 * @Author: shane.he
 * @Date: 2025-12-18 18:54:47
 * @LastEditTime: 2025-12-25 16:20:46
 * @Description: 
 */
import { CODE_TYPE } from './enum.js'


/**
 * @description: 加载库
 * @param {*} name
 * @param {*} options
 * @return {*}
 */
export const loadLibrary = async (name, options) => {
  const params = {
    ...options
  }

  return new Promise((resolve) => {
  try {
    if (typeof name === 'string' && name.startsWith('http')) {
        params.type = CODE_TYPE.LINK;
      } else if (typeof name === 'string' && !name.startsWith('http')) {
        params.type = CODE_TYPE.PARAM;
      } else {
        throw new Error('name must be a string or url');
      }

      window.postMessage({
        type: 'window_message_type_library',
        data: {
          name,
          options: params
        } 
      }, '*');

    window.addEventListener('message', (event) => {
      if (event.data.type === 'window_message_type_library_response') {
        const res = event.data.data
       resolve(res);
      }
    });

  } catch (error) {
    console.log(error);
    resolve({
      success: false,
      error
    })
  }
  })
   
};


/**
 * @description: 获取所有库
 * @return {*}
 */
export const getLibraryAll = async () => {
  
   return new Promise((resolve) => {

    window.postMessage({
        type: 'window_message_type_get_library_all',
      }, '*');

    window.addEventListener('message', (event) => {
      if (event.data.type === 'window_message_type_get_library_all_response') {
        const res = event.data.data
        resolve(res);
      }
    });

    
   
   })
}

/**
 * @description: 删除库
 * @param {*} name
 * @return {*}
 */
export const removeLibrary = async (name) => {
  return new Promise((resolve) => {
    window.postMessage({
      type: 'window_message_type_remove_library',
      data: {
        name
      }
    }, '*');
    window.addEventListener('message', (event) => {
      if (event.data.type === 'window_message_type_remove_library_response') {
        const res = event.data.data
       resolve(res);
      }
    });
  })
   
 }


/**
 * @description: 清空库
 * @param {*} indexDB
 * @return {*}
 */
export const clearLibrary = async (indexDB) => {
  return new Promise((resolve) => {
    window.postMessage({
      type: 'window_message_type_clear_library',
    }, '*');
    window.addEventListener('message', (event) => {
      if (event.data.type === 'window_message_type_clear_library_response') {
        const res = event.data.data
       resolve(res);
      }
    });
  })
 
}

    /**
     * @description: 删除库
     * @param {*} indexDB
     * @return {*}
     */
  export const dropLibrary = async () => {
    return new Promise((resolve) => {
      window.postMessage({
        type: 'window_message_type_drop_library',
      }, '*');
      window.addEventListener('message', (event) => {
        if (event.data.type === 'window_message_type_drop_library_response') {
          const res = event.data.data
         resolve(res);
        }
      });
    })
 
}


    