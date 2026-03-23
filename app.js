/**
 * 歌词押韵助手 - 主应用逻辑 (分类展示版)
 */

const AppState = {
    currentSearch: '',
    rhymeType: 'narrow',
    activeTab: 'words',
    results: { words: [], inspiration: [], lyrics: [], lyricGold: [] },
    pagination: {
        words: { offset: 0, hasMore: false, total: 0 },
        inspiration: { offset: 0, hasMore: false, total: 0 },
        lyrics: { offset: 0, hasMore: false, total: 0 },
        lyricGold: { offset: 0, hasMore: false, total: 0 }
    },
    pageSize: 50
};

const Storage = {
    KEY: 'lyrics-rhyme-assistant-data',
    VERSION: '1.0.0',
    save(data) {
        try { localStorage.setItem(this.KEY, JSON.stringify({ version: this.VERSION, timestamp: Date.now(), data })); } catch (e) {}
    },
    load() {
        try {
            const saved = localStorage.getItem(this.KEY);
            if (saved) { const p = JSON.parse(saved); if (p.version === this.VERSION) return p.data; }
        } catch (e) {}
        return null;
    },
    exportDictionary() {
        const data = { words: RHYME_DATA.words, inspiration: RHYME_DATA.inspiration, lyrics: RHYME_DATA.lyrics, lyricGold: RHYME_DATA.lyricGold, exportTime: new Date().toISOString() };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `lyrics-rhyme-dict-${Date.now()}.json`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    },
    async importDictionary(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    let added = { words: 0, inspiration: 0, lyrics: 0, lyricGold: 0 };
                    if (data.words) { const ex = new Set(RHYME_DATA.words.map(w => w.word)); for (const w of data.words) if (!ex.has(w.word)) { RHYME_DATA.words.push(w); added.words++; } }
                    if (data.inspiration) { const ex = new Set(RHYME_DATA.inspiration.map(i => i.text)); for (const i of data.inspiration) if (!ex.has(i.text)) { RHYME_DATA.inspiration.push(i); added.inspiration++; } }
                    if (data.lyrics) { const ex = new Set(RHYME_DATA.lyrics.map(l => l.text)); for (const l of data.lyrics) if (!ex.has(l.text)) { RHYME_DATA.lyrics.push(l); added.lyrics++; } }
                    if (data.lyricGold) { const ex = new Set(RHYME_DATA.lyricGold.map(l => l.text)); for (const l of data.lyricGold) if (!ex.has(l.text)) { RHYME_DATA.lyricGold.push(l); added.lyricGold++; } }
                    resolve({ success: true, added });
                } catch (err) { reject(err); }
            };
            reader.onerror = () => reject(new Error('文件读取失败'));
            reader.readAsText(file);
        });
    }
};

const DOM = {};

function init() {
    DOM.searchInput = document.getElementById('searchInput');
    DOM.searchBtn = document.getElementById('searchBtn');
    DOM.emptyState = document.getElementById('emptyState');
    DOM.categoryTabs = document.getElementById('categoryTabs');
    DOM.statsSection = document.getElementById('statsSection');
    DOM.searchWord = document.getElementById('searchWord');
    DOM.rhymePattern = document.getElementById('rhymePattern');
    DOM.resultCount = document.getElementById('resultCount');
    DOM.fileInput = document.getElementById('fileInput');

    bindEvents();
    updateDictionaryStats();
    DOM.searchInput?.focus();
}

function bindEvents() {
    DOM.searchBtn?.addEventListener('click', performSearch);
    DOM.searchInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
    
    document.querySelectorAll('input[name="rhymeType"]').forEach(radio => {
        radio.addEventListener('change', (e) => { AppState.rhymeType = e.target.value; if (AppState.currentSearch) performSearch(); });
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => switchTab(e.currentTarget.dataset.tab));
    });

    ['words', 'inspiration', 'lyrics', 'lyricGold'].forEach(type => {
        const btn = document.querySelector(`#${type}LoadMore .load-more-btn`);
        if (btn) btn.addEventListener('click', () => loadMore(type));
    });

    document.getElementById('toggleDictBtn')?.addEventListener('click', () => toggleSection('dictionaryContent', 'toggleDictBtn'));
    document.getElementById('toggleHelpBtn')?.addEventListener('click', () => toggleSection('helpContent', 'toggleHelpBtn'));
    document.getElementById('exportDictBtn')?.addEventListener('click', () => { Storage.exportDictionary(); showToast('词库已导出'); });
    document.getElementById('importDictBtn')?.addEventListener('click', () => DOM.fileInput?.click());
    
    DOM.fileInput?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const result = await Storage.importDictionary(file);
                const total = result.added.words + result.added.inspiration + result.added.lyrics + result.added.lyricGold;
                showToast(`成功导入 ${total} 条数据`);
                updateDictionaryStats();
                if (AppState.currentSearch) performSearch();
            } catch (err) { showToast('导入失败：' + err.message, 'error'); }
            DOM.fileInput.value = '';
        }
    });

    document.getElementById('resetDictBtn')?.addEventListener('click', () => { if (confirm('确定要重置为默认词库吗？')) location.reload(); });
    document.getElementById('addWordBtn')?.addEventListener('click', addCustomWord);
}

function toggleSection(contentId, btnId) {
    const content = document.getElementById(contentId);
    const btn = document.getElementById(btnId);
    if (content && btn) {
        const isHidden = content.style.display === 'none';
        content.style.display = isHidden ? 'block' : 'none';
        btn.textContent = isHidden ? '收起 ▲' : '展开 ▼';
    }
}

/**
 * 切换标签页
 */
function switchTab(tab) {
    AppState.activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.toggle('active', content.id === tab + 'Tab'));
}

/**
 * 执行搜索，同时搜索所有四个分类
 */
function performSearch() {
    const keyword = DOM.searchInput?.value.trim();
    if (!keyword) { showToast('请输入搜索词', 'warning'); return; }

    AppState.currentSearch = keyword;
    ['words', 'inspiration', 'lyrics', 'lyricGold'].forEach(type => {
        AppState.results[type] = [];
        AppState.pagination[type] = { offset: 0, hasMore: false, total: 0 };
    });

    DOM.emptyState.style.display = 'none';
    DOM.categoryTabs.style.display = 'block';
    DOM.statsSection.style.display = 'block';
    DOM.searchWord.textContent = keyword;
    DOM.rhymePattern.textContent = rhymeEngine.getWordRhyme(keyword);

    const isWide = AppState.rhymeType === 'wide';
    const isSuperWide = AppState.rhymeType === 'super-wide';

    ['words', 'inspiration', 'lyrics', 'lyricGold'].forEach(type => {
        searchCategory(keyword, type, isWide, isSuperWide);
    });

    updateTabCounts();
}

/**
 * 搜索单个分类
 */
function searchCategory(keyword, type, isWide, isSuperWide) {
    const targetRhyme = rhymeEngine.getWordRhyme(keyword);
    const results = [];
    let dataArray = [];

    if (type === 'words') dataArray = RHYME_DATA.words.map(w => ({ ...w, type: 'word', text: w.word }));
    else if (type === 'inspiration') dataArray = RHYME_DATA.inspiration.map(i => ({ ...i, type: 'inspiration', text: i.text }));
    else if (type === 'lyrics') dataArray = RHYME_DATA.lyrics.map(l => ({ ...l, type: 'lyric', text: l.text }));
    else if (type === 'lyricGold') dataArray = RHYME_DATA.lyricGold.map(l => ({ ...l, type: 'lyricGold', text: l.text }));

    for (const item of dataArray) {
        const lastChar = item.text.slice(-1);
        const itemRhyme = rhymeEngine.getWordRhyme(lastChar);
        
        if (rhymeEngine.isRhyme(targetRhyme, itemRhyme, isWide, isSuperWide)) {
            const score = rhymeEngine.calculateScore(targetRhyme, itemRhyme, isWide, isSuperWide);
            results.push({
                ...item,
                rhyme: itemRhyme,
                score: score,
                matchScore: score * (item.popularity || 1)
            });
        }
    }

    results.sort((a, b) => {
        if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
        return (b.popularity || 0) - (a.popularity || 0);
    });

    AppState.results[type] = results;
    AppState.pagination[type].total = results.length;
    AppState.pagination[type].hasMore = results.length > AppState.pageSize;
    AppState.pagination[type].offset = 0;

    renderCategory(type);
}

/**
 * 渲染单个分类的结果
 */
function renderCategory(type) {
    const container = document.getElementById(type + 'List');
    const loadMoreSection = document.getElementById(type + 'LoadMore');
    if (!container) return;

    container.innerHTML = '';
    const results = AppState.results[type];
    const pagination = AppState.pagination[type];
    const endIndex = Math.min(pagination.offset + AppState.pageSize, results.length);

    for (let i = pagination.offset; i < endIndex; i++) {
        const element = createResultElement(results[i], type, i);
        container.appendChild(element);
    }

    if (loadMoreSection) {
        loadMoreSection.style.display = pagination.hasMore ? 'block' : 'none';
        const hintSpan = loadMoreSection.querySelector('.load-hint');
        if (hintSpan) {
            hintSpan.textContent = pagination.hasMore 
                ? `已显示 ${endIndex} / ${results.length} 条`
                : `共 ${results.length} 条`;
        }
    }
}

/**
 * 创建结果元素（根据类型不同显示不同）
 */
function createResultElement(item, type, index) {
    const div = document.createElement('div');
    div.className = `result-item result-item-${type}`;
    div.style.animationDelay = `${index * 0.03}s`;

    if (type === 'words') {
        div.innerHTML = `
            <div class="result-word">${item.word}</div>
            <div class="result-pinyin">${item.pinyin || rhymeEngine.getPinyin(item.word)}</div>
            <div class="result-meta">
                ${item.category ? `<span class="result-tag">${item.category}</span>` : ''}
                <span class="result-tag">韵脚：${item.rhyme}</span>
            </div>
        `;
    } else if (type === 'inspiration') {
        div.innerHTML = `
            <div class="result-lyric-text">${item.text}</div>
            <div class="result-meta">
                <span class="result-tag">韵脚：${item.rhyme}</span>
            </div>
        `;
    } else if (type === 'lyrics' || type === 'lyricGold') {
        div.innerHTML = `
            <div class="result-lyric-text">${item.text}</div>
            <div class="result-meta">
                ${item.source ? `<span class="result-tag result-lyric-source">${item.source}</span>` : ''}
                <span class="result-tag">韵脚：${item.rhyme}</span>
            </div>
        `;
    }

    div.addEventListener('click', () => {
        copyToClipboard(item.text || item.word);
        showToast('已复制到剪贴板');
    });

    return div;
}

/**
 * 加载更多
 */
function loadMore(type) {
    const pagination = AppState.pagination[type];
    if (!pagination.hasMore) return;

    pagination.offset += AppState.pageSize;
    pagination.hasMore = pagination.offset < AppState.results[type].length;

    const container = document.getElementById(type + 'List');
    const results = AppState.results[type];
    const endIndex = Math.min(pagination.offset + AppState.pageSize, results.length);
    const startIndex = pagination.offset - AppState.pageSize;

    for (let i = startIndex; i < endIndex; i++) {
        if (i >= 0) {
            const element = createResultElement(results[i], type, i);
            container.appendChild(element);
        }
    }

    const loadMoreSection = document.getElementById(type + 'LoadMore');
    if (loadMoreSection) {
        loadMoreSection.style.display = pagination.hasMore ? 'block' : 'none';
        const hintSpan = loadMoreSection.querySelector('.load-hint');
        if (hintSpan) {
            hintSpan.textContent = pagination.hasMore 
                ? `已显示 ${endIndex} / ${results.length} 条`
                : `共 ${results.length} 条`;
        }
    }
}

/**
 * 更新各标签页的数量显示
 */
function updateTabCounts() {
    const counts = {
        words: AppState.results.words.length,
        inspiration: AppState.results.inspiration.length,
        lyrics: AppState.results.lyrics.length,
        lyricGold: AppState.results.lyricGold.length
    };

    ['words', 'inspiration', 'lyrics', 'lyricGold'].forEach(type => {
        const countEl = document.getElementById(type + 'Count');
        if (countEl) countEl.textContent = counts[type];
    });

    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (DOM.resultCount) DOM.resultCount.textContent = total;
}

/**
 * 更新词库统计
 */
function updateDictionaryStats() {
    const dictCount = document.getElementById('dictCount');
    const lyricsCountEl = document.getElementById('lyricsCount');
    const inspirationCountEl = document.getElementById('inspirationCount');
    const lyricGoldCountEl = document.getElementById('lyricGoldCount');

    if (dictCount) dictCount.textContent = RHYME_DATA.words.length;
    if (lyricsCountEl) lyricsCountEl.textContent = RHYME_DATA.lyrics.length;
    if (inspirationCountEl) inspirationCountEl.textContent = RHYME_DATA.inspiration.length;
    if (lyricGoldCountEl) lyricGoldCountEl.textContent = RHYME_DATA.lyricGold.length;
}

/**
 * 添加自定义词汇
 */
function addCustomWord() {
    const wordInput = document.getElementById('customWord');
    const categoryInput = document.getElementById('customCategory');
    const popularitySelect = document.getElementById('customPopularity');

    const word = wordInput?.value.trim();
    if (!word) { showToast('请输入词汇', 'warning'); return; }

    const existing = RHYME_DATA.words.find(w => w.word === word);
    if (existing) { showToast('该词汇已存在', 'warning'); return; }

    const newWord = {
        word: word,
        pinyin: rhymeEngine.getPinyin(word),
        category: categoryInput?.value.trim() || '自定义',
        popularity: parseInt(popularitySelect?.value || '2')
    };

    RHYME_DATA.words.push(newWord);
    updateDictionaryStats();
    
    if (wordInput) wordInput.value = '';
    if (categoryInput) categoryInput.value = '';
    
    showToast('词汇添加成功');
    
    if (AppState.currentSearch && rhymeEngine.isRhyme(
        rhymeEngine.getWordRhyme(AppState.currentSearch),
        rhymeEngine.getWordRhyme(word),
        AppState.rhymeType === 'wide',
        AppState.rhymeType === 'super-wide'
    )) {
        performSearch();
    }
}

/**
 * 复制到剪贴板
 */
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
    } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
}

/**
 * 显示提示消息
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#22c55e'};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
}

// 初始化应用
document.addEventListener('DOMContentLoaded', init);
