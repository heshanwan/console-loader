/*
 * @Author: shane.he
 * @Date: 2025-12-18 13:56:00
 * @Description: Injected script to expose $ld to the main world
 */
import {loadLibrary, getLibraryAll, removeLibrary, clearLibrary, dropLibrary} from './unit/library.js';

const conoleLoaderMsg = (msg, isSuccess = true) => {
    console.log(`[$ld]: ${isSuccess ? '✅' : '❌'} ${msg}`)
}


window.$ld = async (name, options) => {
   let res = await loadLibrary(name, options)
   if (!res.success) {
    conoleLoaderMsg('加载失败: ' + res.error, false)
  }
}

window.$ld.list = async () => {
    try {
        let res = await getLibraryAll()
        const allLibraryList = res.data
        if (allLibraryList && allLibraryList.length > 0) {
            conoleLoaderMsg('Console Loader 缓存列表:');
            console.log(`${allLibraryList.map((item) => `id: ${item.id} --> name: ${item.name} --> url: ${item.url}`).join('\n')}`)
        }
    } catch (error) {
        conoleLoaderMsg(error, false)
    }
}

window.$ld.remove = async (name) => {
  const res = await removeLibrary(name)
  if (res.success) {
    conoleLoaderMsg('删除成功')
    $ld.list()
  } else {
    conoleLoaderMsg('删除失败: ' + res.error, false)
  }
}

window.$ld.clear = async () => {
    const res = await clearLibrary()
    if (res.success) {
        conoleLoaderMsg('清空成功')
    } else {
        conoleLoaderMsg('清空失败: ' + res.error, false)
    }
}


// window.$ld.drop = async () => {
//     const res = await dropLibrary()
//     if (res.success) {
//         conoleLoaderMsg('删除数据库成功')
//     } else {
//         conoleLoaderMsg('删除数据库失败: ' + res.error, false)
//     }
// }

window.$ld.helps = () => {
    console.log(`
    1. $ld(name, options) 加载库
        - name: 库的名称 | 库的 URL (必填 URL时，source, version, fileName无效)
        - options: 库的选项 (可选 不填默认 unpkg)
            - source: 库的来源 unpkg | jsdelivr | cdnjs | bootcdn (可选)
            - version: 库的版本 (可选)
            - fileName: 库的文件名 (可选)
            - isSave: 是否保存到数据库 (可选 不填默认 false)

    2. $ld.list() 列出所有缓存的库

    3. $ld.remove(name | id) 删除指定名称的库

    4. $ld.clear() 清空所有缓存的库

    5. $ld.helps() 查看帮助
    `)
}





