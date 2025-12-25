/*
 * @Author: shane.he
 * @Date: 2025-12-18 11:26:03
 * @LastEditTime: 2025-12-25 13:38:33
 * @Description: 
 */
import { INDEXDB_CONFIG } from "./enum.js";
import { conoleLoaderMsg } from "./msg.js";


 class IndexDB {
 constructor() {
    this.dataBaseName = INDEXDB_CONFIG.dataBaseName;
    this.version = INDEXDB_CONFIG.version;
    this.store = INDEXDB_CONFIG.store;
    this.init_success = false   
    this.db = null;
 }
//  数据库初始化
init() {
    if (!indexedDB) {
        throw new Error('浏览器不支持 IndexedDB, 请升级浏览器');
    }
    if (this.init_success) return Promise.resolve(this.db);
    return new Promise((resolve, reject) => {
        if (!this.dataBaseName) {
            reject(new Error('数据库名称不能为空'));
        }
        
        try {
            var request = indexedDB?.open(this.dataBaseName, this.version);
            // 错误监听
            request.onerror = (event) => {
                this.init_success = false;
                reject(event.target.error)
            };
            // 成功监听
            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(event.target.result)
                this.init_success = true;
            };
            // 版本升级监听
            request.onupgradeneeded = (event) => {
                this.db = event.target.result;
                const objectStore = this.db.createObjectStore(this.store, { keyPath: 'id', autoIncrement: true });
                objectStore.createIndex('name', 'name', { unique: false });
                objectStore.createIndex('code', 'code', { unique: false });
                objectStore.createIndex('url', 'url', { unique: false });
                // objectStore.createIndex('ttl', 'ttl', { unique: false });
                // resolve(event.target.result)
                this.init_success = true;
            };
        } catch (error) {
            reject(error)
        }
    })
 }

 ready() {
        return this.init_success && this.db ? this.db : null
    }
    /**
     * @description: 添加数据
     * @param {*} store
     * @param {*} data
     * @return {*}
     */    
    async add(data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readwrite');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.add(data);
            request.onsuccess = () => resolve(true);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async get(domain) {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readonly');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.get(domain);
            request.onsuccess = () => resolve(request.result);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async getByIndex(indexName, value) {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readonly');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.index(indexName)?.get(value);
            request.onsuccess = () => resolve(request.result);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async getAll() {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readonly');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.getAll();
            request.onsuccess = () => resolve(request.result || []);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async remove(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readwrite');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.delete(id);
            request.onsuccess = () => resolve(true);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async clear() {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readwrite');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.clear();
            request.onsuccess = () => resolve(true);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async update(data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db?.transaction([this.store], 'readwrite');
            const objectStore = transaction?.objectStore(this.store);
            const request = objectStore?.put(data);
            request.onsuccess = () => resolve(true);
            request.onerror = (event) => reject(event.target.error);
        })
    }

    async drop() {
        return new Promise((resolve, reject) => {
             // 必须先关闭所有连接
            const request = indexedDB.deleteDatabase(this.dataBaseName);
            
            request.onsuccess = () => {
                conoleLoaderMsg(`数据库 "${this.dataBaseName}" 已删除`);
                resolve(true);
            };
            
            request.onerror = () => {
                conoleLoaderMsg(`删除数据库 "${this.dataBaseName}" 失败: ${request.error}`, false);
                reject(request.error);
            };
            
            request.onblocked = () => {
                conoleLoaderMsg('⚠️ 数据库删除被阻止，可能有其他标签页正在使用', false);
                conoleLoaderMsg('请关闭所有使用此数据库的标签页后重试', false);
            };
        })
    }
    
    async close() {
        await this.db?.close();
    }

}

export default IndexDB


