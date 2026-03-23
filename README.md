# 🎵 歌词押韵助手 - 项目文档

**版本:** 3.0.0  
**类型:** 本地离线 Web 应用  
**最后更新:** 2026-03-21

---

## 📖 项目概述

歌词押韵助手是一个专为歌词创作者、诗人和文字工作者设计的押韵查询工具。它提供丰富的词汇库、灵感短语和歌词金句，帮助用户快速找到押韵的词语和表达。

### 核心特点

- ✅ **完全离线** - 所有数据存储在本地浏览器，无需网络连接
- ✅ **四大分类** - 词汇、灵感短语、歌词片段、歌词金句
- ✅ **三种韵式** - 窄韵（精确）、宽韵（近似）、超宽韵（更宽松）
- ✅ **智能排序** - 按热门程度和韵母匹配度综合排序
- ✅ **词库管理** - 支持导入/导出/自定义词汇
- ✅ **一键复制** - 点击结果即可复制到剪贴板

---

## 🏗️ 技术架构

### 技术栈

| 组件 | 技术 | 说明 |
|------|------|------|
| 前端框架 | 原生 JavaScript | 无框架依赖，轻量级 |
| 拼音引擎 | pinyin-pro | 汉字转拼音、韵母提取 |
| 数据存储 | localStorage | 浏览器本地存储 |
| 样式 | CSS3 | 响应式设计 |

### 架构图

```
┌─────────────────────────────────────────────────────────┐
│                      index.html                          │
│  (搜索界面 + 分类标签页 + 词库管理 + 使用说明)            │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐  ┌─────────────────┐  ┌───────────────┐
│ rhyme-data.js │  │ rhyme-engine.js │  │   app.js      │
│               │  │                 │  │               │
│ • 词库数据    │  │ • 拼音转换      │  │ • 应用状态    │
│ • 韵母映射表  │  │ • 押韵匹配      │  │ • DOM 操作    │
│ • 分类数据    │  │ • 分数计算      │  │ • 事件绑定    │
│               │  │ • 搜索算法      │  │ • 存储管理    │
└───────────────┘  └─────────────────┘  └───────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            ▼
                  ┌─────────────────┐
                  │  pinyin-pro     │
                  │  (CDN 加载)      │
                  └─────────────────┘
```

---

## 📁 文件结构

```
lyrics-rhyme-assistant/
├── index.html          # 主页面（入口文件）
├── style.css           # 样式文件
├── rhyme-data.js       # 词库数据（核心数据源）
├── rhyme-engine.js     # 押韵引擎（核心算法）
├── app.js              # 应用逻辑（UI 交互）
├── README.md           # 项目文档（本文件）
└── .gitignore          # Git 忽略配置
```

---

## 🔧 核心模块详解

### 1. rhyme-data.js - 词库数据

**职责:** 提供所有押韵查询所需的基础数据

**数据结构:**

```javascript
const RHYME_DATA = {
    words: [],          // 基础词汇库（500+ 词条）
    inspiration: [],    // 灵感短语库（300+ 条）
    lyrics: [],         // 歌词片段库（200+ 条）
    lyricGold: [],      // 歌词金句库（150+ 条）
    wideRhymeMap: {},   // 宽韵映射表
    superWideRhymeMap: {} // 超宽韵映射表
};
```

**词汇条目格式:**

```javascript
// 词汇
{ word: "梦想", pinyin: "mèng xiǎng", category: "情感", popularity: 3 }

// 灵感短语
{ text: "星河入梦来", category: "意境", theme: "星空" }

// 歌词片段
{ text: "天青色等烟雨，而我在等你", source: "周杰伦《青花瓷》", category: "古典" }

// 歌词金句
{ text: "后来，我总算学会了如何去爱...", rhyme: "爱/海", source: "刘若英《后来》", theme: "遗憾" }
```

**热门度等级:**
- `3` - 🔥 热门（高频词汇）
- `2` - ⭐ 常用（一般词汇）
- `1` - 💫 一般（低频词汇）

---

### 2. rhyme-engine.js - 押韵引擎

**职责:** 处理拼音转换、韵母提取、押韵匹配和分数计算

**核心类:** `RhymeEngine`

**主要方法:**

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| `getPinyin(word)` | 汉字词语 | string | 获取拼音（带声调） |
| `getRhyme(pinyin)` | 拼音 | string | 提取韵母 |
| `getWordRhyme(word)` | 词语 | string | 获取词语韵脚（取末字） |
| `isRhyme(r1, r2, isWide, isSuperWide)` | 韵母×2, 模式×2 | boolean | 判断是否押韵 |
| `calculateScore(target, match, isWide, isSuperWide)` | 韵母×2, 模式×2 | number | 计算匹配分数 (0-100) |
| `search(keyword, options)` | 搜索词，选项 | Array | 执行搜索 |
| `getTotalCount(keyword, options)` | 搜索词，选项 | number | 获取结果总数 |
| `getHotSuggestions(count)` | 数量 | Array | 获取热门建议 |

**押韵匹配逻辑:**

```
窄韵 (narrow):     韵母完全相同 → 匹配
宽韵 (wide):       韵母在 wideRhymeMap 中互为映射 → 匹配
超宽韵 (super-wide): 韵母在 superWideRhymeMap 中互为映射 → 匹配
```

**韵母映射示例:**

```javascript
wideRhymeMap: {
    'an': ['an', 'ang', 'ian', 'uan', 'en', 'in'],
    'ang': ['ang', 'an', 'iang', 'uang', 'eng', 'ong'],
    // ... 更多映射
}
```

---

### 3. app.js - 应用逻辑

**职责:** 处理 UI 交互、状态管理、数据存储

**核心模块:**

#### AppState - 应用状态

```javascript
const AppState = {
    currentSearch: '',      // 当前搜索词
    rhymeType: 'narrow',    // 韵式类型
    activeTab: 'words',     // 当前标签页
    results: { ... },       // 搜索结果
    pagination: { ... },    // 分页状态
    pageSize: 50            // 每页数量
};
```

#### Storage - 存储管理

```javascript
const Storage = {
    save(data)           // 保存数据到 localStorage
    load()               // 从 localStorage 加载数据
    exportDictionary()   // 导出词库为 JSON 文件
    importDictionary(file) // 从 JSON 文件导入词库
};
```

#### DOM - DOM 元素缓存

```javascript
const DOM = {
    searchInput,    // 搜索输入框
    searchBtn,      // 搜索按钮
    emptyState,     // 空状态提示
    categoryTabs,   // 分类标签
    statsSection,   // 统计信息
    // ... 更多元素
};
```

**主要函数:**

| 函数 | 说明 |
|------|------|
| `init()` | 初始化应用 |
| `bindEvents()` | 绑定事件监听器 |
| `performSearch()` | 执行搜索 |
| `searchCategory()` | 搜索单个分类 |
| `renderCategory()` | 渲染分类结果 |
| `switchTab()` | 切换标签页 |
| `loadMore()` | 加载更多结果 |
| `updateTabCounts()` | 更新标签计数 |
| `addCustomWord()` | 添加自定义词汇 |
| `copyToClipboard()` | 复制到剪贴板 |
| `showToast()` | 显示提示消息 |

---

## 📊 数据分类

### 词汇库 (words) - 500+ 词条

| 分类 | 示例 |
|------|------|
| 自然类 | 天空、星空、大海、阳光 |
| 情感类 | 爱情、思念、梦想、希望 |
| 时间类 | 时光、岁月、青春、永恒 |
| 空间类 | 远方、故乡、天涯、海角 |
| 人物类 | 姑娘、少年、情人、知己 |
| 物品类 | 书信、琴弦、酒杯、吉他 |
| 动作类 | 等待、追寻、飞翔、歌唱 |
| 颜色类 | 蓝色、红色、金色、银色 |
| 抽象类 | 自由、信仰、命运、灵魂 |
| 身体类 | 心跳、呼吸、眼泪、声音 |
| 地点类 | 城市、乡村、车站、海边 |
| 叙事类 | 故事、童话、旋律、歌词 |
| 形容类 | 美好、灿烂、遥远、完美 |

### 灵感短语库 (inspiration) - 300+ 条

**主题分类:**
- 星空、月亮、夜晚
- 思念、爱情、离别
- 青春、梦想、时光
- 自然、孤独、希望
- 回忆、人生、成长
- 祝福、缘分、陪伴

### 歌词片段库 (lyrics) - 200+ 条

**来源:**
- 周杰伦、林俊杰、陈奕迅
- 五月天、苏打绿、毛不易
- 薛之谦、李荣浩、邓紫棋
- 王菲、张学友、刘德华
- 其他经典歌曲

### 歌词金句库 (lyricGold) - 150+ 条

**特点:**
- 经典歌词完整段落
- 标注韵脚信息
- 包含真实歌词和 AI 创作

---

## 🎯 使用指南

### 基本使用

1. **打开页面** - 在浏览器中打开 `index.html`
2. **输入搜索词** - 在搜索框输入词语（如"梦想"）
3. **选择韵式** - 窄韵/宽韵/超宽韵
4. **查看结果** - 四个分类标签页显示押韵结果
5. **复制使用** - 点击任意结果即可复制

### 韵式选择建议

| 韵式 | 适用场景 | 示例 |
|------|----------|------|
| 窄韵 | 严格押韵、古风诗词 | 花 (hua) ↔ 家 (jia) |
| 宽韵 | 流行歌词、现代诗 | 光 (guang) ↔ 风 (feng) |
| 超宽韵 | 创意写作、自由体 | 梦 (meng) ↔ 心 (xin) |

### 词库管理

**导出词库:**
```
点击「词库管理」→「导出词库」
→ 下载 JSON 文件
```

**导入词库:**
```
点击「词库管理」→「导入词库」
→ 选择 JSON 文件 → 确认导入
```

**添加自定义词汇:**
```
展开「词库管理」→ 填写词汇/分类/热门度
→ 点击「添加」
```

---

## 🔌 扩展指南

### 添加新词汇

在 `rhyme-data.js` 的 `words` 数组中添加:

```javascript
{ word: "新词汇", pinyin: "xīn cí huì", category: "分类", popularity: 2 }
```

### 添加新灵感短语

在 `rhyme-data.js` 的 `inspiration` 数组中添加:

```javascript
{ text: "短语内容", category: "意境", theme: "主题" }
```

### 添加新歌词

在 `rhyme-data.js` 的 `lyrics` 数组中添加:

```javascript
{ text: "歌词内容", source: "歌手《歌名》", category: "分类" }
```

### 修改韵母映射

在 `rhyme-data.js` 的 `wideRhymeMap` 或 `superWideRhymeMap` 中调整映射关系。

---

## 🐛 已知问题与修复

### 2026-03-21 修复

**问题:** 搜索返回 0 结果

**原因:** `rhyme-data.js` 使用了 ES6 `export` 语法，但 HTML 中用普通 `<script>` 标签加载，导致 `RHYME_DATA` 未暴露到全局作用域。

**修复:** 将 `export` 改为 `window.RHYME_DATA = RHYME_DATA`

```javascript
// 修复前
export { RHYME_DATA, DATA_VERSION };

// 修复后
if (typeof window !== 'undefined') {
    window.RHYME_DATA = RHYME_DATA;
    window.DATA_VERSION = DATA_VERSION;
}
```

---

## 📝 开发笔记

### 拼音处理

- 使用 `pinyin-pro` 库进行汉字转拼音
- 韵母提取支持复合韵母优先匹配
- 整体认读音节特殊处理 (zhi/chi/shi/ri/zi/ci/si)

### 排序算法

```javascript
// 综合评分 = 韵母匹配分数 × 热门度权重
matchScore = score * popularity

// 排序优先级:
// 1. matchScore (综合评分)
// 2. popularity (热门度)
```

### 分页机制

- 每页显示 50 条结果
- 支持「加载更多」无限滚动
- 显示当前页/总数提示

---

## 📄 许可证

本项目为个人创作工具，数据来源于公开歌词和原创内容。

---

## 🙏 致谢

- **pinyin-pro** - 拼音转换库
- **各位音乐人** - 经典歌词素材
- **虾老大** - 项目发起与支持

---

*文档版本：1.0 | 最后更新：2026-03-21*
