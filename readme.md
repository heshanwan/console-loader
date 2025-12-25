<!--
 * @Author: shane.he
 * @Date: 2025-12-19 16:39:44
 * @LastEditTime: 2025-12-25 16:37:38
 * @Description: 
-->

## Console Loader

Console Loader 是一个用于加载和管理 JavaScript 库的工具。它支持从 CDN 加载库，然后在浏览器控制台中使用这些库，支持命令和页面添加库资源，支持将库缓存到 IndexedDB 中以便下次快速加载，并提供了一些方便的 API 来管理库。

## 注意

### 1. 浏览器必须支持window.postMessage和window.indexedDB, 如果不支持，则该插件不能使用


## 安装

### 可以git clone项目之后，直接运行npm run build， 然后将dist文件夹中的文件加载到（加载到未打包的拓展程序）

### 通过浏览器插件安装（安装完成之后， 控制台搜索window.$ld或者$ld 如果有值， 则表示安装成功）

## 命令方法

### 从 CDN 加载库

$ld(name, options)

eg: $ld('decimal.js', {source: 'unpkg', version: '10.4.2', fileName: 'decimal.js', isSave: true})

eg: $ld('https://cdn.jsdelivr.net/npm/jquery@3.6.4/dist/jquery.min.js')


### 从 IndexedDB 获取全部库

eg: $ld.list()

### 从 IndexedDB 删除库

eg: $ld.remove({source})
eg: $ld.remove(id) id: 可以从$ld.list()获取

### 从 IndexedDB 清空库

eg: $ld.clear()

### 从 IndexedDB 获取单个库

eg: $ld('decimal.js')


## 参数说明

- name: 库的名称 | 库的 URL (必填 URL时，source, version, fileName无效)
- options: 库的选项 (可选 不填默认 unpkg)
    - source: 库的来源 unpkg | jsdelivr | cdnjs | bootcdn (可选)
    - version: 库的版本 (可选)
    - fileName: 库的文件名 (可选)
    - isSave: 是否保存到数据库 (可选 不填默认 false)

### name

- 库的名称 | 库的 URL (必填 URL时，source, version, fileName无效)

### source 可选值

- unpkg
- jsdelivr
- cdnjs
- bootcdn

### isSave 可选值 是否将安装包缓存到 IndexedDB 中， 下次可直接从 IndexedDB 中读取

- true
- false

### version 安装包的版本号

- string 

### fileName 安装包的文件名

- string 

eg: https://cdn.bootcdn.net/ajax/libs/{name}/{version}/{fileName}


## 通过插件页面导入
![alt text](image.png)

## 通过命令导入
![alt text](image-1.png)
