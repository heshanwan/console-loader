/*
 * @Author: shane.he
 * @Date: 2025-12-18 18:54:47
 * @LastEditTime: 2025-12-25 15:40:41
 * @Description: 
 */
import { CDN_SOURCES, CODE_TYPE } from './enum.js'
import IndexDB from './indexdb.js';
import { conoleLoaderMsg } from './msg.js';
import { getFetchUrl, isExistLibrary, executeCodeInTab, fomartUrl} from './common.js';

export const getCode = async (indexDB, library, url) => {
   try {
      const res = await getLibraryAll(indexDB);
      console.log('libraryValueList', res);
      const findCode = isExistLibrary(res.data, library);
      console.log('findCode', findCode);
      conoleLoaderMsg(`🚀 Console Loader ${library} 正在加载中...`);
    let code, cached;
     if (findCode) {
         code = findCode.code;
         cached = true;
         conoleLoaderMsg(`🚀 Console Loader ${library} 在缓存中找到，直接执行`);
       
     } else {
      code = await getFetchUrl(url);
     }
     return {
      code,
      cached
     }
   } catch (error) {
    return {
      code: null,
      cached: false
    }
   }
}

/**
 * @description: 加载库
 * @param {*} indexDB
 * @param {*} library
 * @param {*} options
 * @return {*}
 */
export const loadLibrary = async (library, options) => {
    const indexDB = new IndexDB();
    await indexDB.init();
    const { source, version, fileName, isSave, type } = options || {};
    // 构建 URL
    let url, code, cached;
    if (type === CODE_TYPE.LINK && fomartUrl(library)) { // link
        url = library;
        const codeValue = await getCode(indexDB, library, url);
        code = codeValue.code;
        cached = codeValue.cached;
      
    } else if (type === CODE_TYPE.PARAM) { // param
       if (typeof source === 'string' && CDN_SOURCES[source]) {
        url = CDN_SOURCES[source](library, version, fileName);
        const codeValue = await getCode(indexDB, library, url);
        code = codeValue.code;
        cached = codeValue.cached;
      } else {
        url = CDN_SOURCES.unpkg(library, version);
        const codeValue = await getCode(indexDB, library, url);
        code = codeValue.code;
        cached = codeValue.cached;
      }
    } else if (type === CODE_TYPE.BLOCK) { // 代码块
        code = library;
        cached = false;
    }
    console.log('code--->>>', code);
    try {
      if (!code) {
        throw new Error(`${url}`);
      }
      // 执行代码
     await executeCodeInTab(code);
      
      conoleLoaderMsg(`🚀 Console Loader ${library} 执行成功`);
      // 保存到 IndexedDB
      if (isSave && !cached && (type === CODE_TYPE.PARAM || type === CODE_TYPE.LINK)) {
        await saveLibrary(indexDB,{name: library, code, url});
      }
     type !== CODE_TYPE.BLOCK && indexDB.close();
      return {
        success: true,
        name: library,
        code,
        url
      }
    } catch (error) {
      conoleLoaderMsg(`加载失败: ${library} error: ${error}`, false);
      return {
        success: false,
        error
      }
    }
};

/**
 * @description: 保存库
 * @param {*} indexDB
 * @param {*} library
 * @return {*}
 */
export const saveLibrary = async (indexDB, library) => {
    try {
      if (!indexDB) {
        indexDB = new IndexDB();
        await indexDB.init();
      }
    await indexDB.add({
      ...library
    })
        conoleLoaderMsg(`IndexedDB 保存 ${library} 成功`);
    } catch (error) {
        conoleLoaderMsg(`IndexedDB 保存 ${library} 失败 --> ${error}`, false);
    }
    
}

export const getLibraryAll = async (indexDB) => {
    try {
    if (!indexDB) {
        indexDB = new IndexDB();
        await indexDB.init();
      }
    const library = await indexDB.getAll();
    return {
      success: true,
      data: library
    };
    } catch (error) {
        conoleLoaderMsg(`IndexedDB 获取所有库失败 --> ${error}`, false);
        return {
          success: false,
          data: [],
          error
        };
    }
 
}

/**
 * @description: 删除库
 * @param {*} indexDB
 * @param {*} library
 * @return {*}
 */
export const removeLibrary = async (indexDB, library) => {
    try {
        if (!indexDB) {
            indexDB = new IndexDB();
            await indexDB.init();
          }
        if (!library) {
            conoleLoaderMsg('参数必须是id或者资源name', false)
            return;
        }
        const libraryList = await indexDB.getAll();
        let isError = false, id;
        if (!libraryList || libraryList.length === 0) {
            isError = true;
        }
        if (typeof library === 'string' && isNaN(+library)) { //按名称删除

          const findCode = libraryList.find((item) => item.name === library);
          // 寻找到资源id
          if (!findCode) {
            isError = true;
          } else {
              id = findCode.id;
          }
        } else if (typeof library === 'number' || (typeof library === 'string' && !isNaN(+library))) { // 按id删除
           const findCode = libraryList.find((item) => item.id === +library);
          if (!findCode) {
            isError = true;
          } else {
            id = +library;
          }
        }
       
        if (isError) {
            throw new Error(`找不到资源`);
        }
        await indexDB.remove(id);
            conoleLoaderMsg(`IndexedDB 删除 ${library} 成功`);
            return {
              success: true
            }
        } catch (error) {
            conoleLoaderMsg(`IndexedDB 删除 ${library} 失败 --> ${error}`, false);
            return {
              success: false,
              error
            }
        }
    }


/**
 * @description: 清空库
 * @param {*} indexDB
 * @return {*}
 */
export const clearLibrary = async (indexDB) => {
    try {
        if (!indexDB) {
            indexDB = new IndexDB();
            await indexDB.init();
          }
        await indexDB.clear();
            conoleLoaderMsg(`IndexedDB 数据 清空成功`);
            return {
              success: true
            }
        } catch (error) {
            conoleLoaderMsg(`IndexedDB 数据 清空失败 --> ${error}`, false);
            return {
              success: false,
              error
            }
        }
    }

    /**
     * @description: 删除库
     * @param {*} indexDB
     * @return {*}
     */
  export const dropLibrary = async () => {
      try {
            // 先清空当前实例
          const indexDB = new IndexDB();
          await indexDB.init();
          // 关闭连接
          await indexDB.close();
          // 删除数据库
          await indexDB.drop();
          conoleLoaderMsg(`IndexedDB 数据库删除成功`);
          return {
            success: true
          }
        } catch (error) {
          conoleLoaderMsg(`IndexedDB 数据库删除失败 --> ${error}`, false);
          return {
            success: false,
            error
          }
        }
    }


    