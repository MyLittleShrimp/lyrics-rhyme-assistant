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
    DOM.dictCount = document.getElementById('dictCount');
    DOM.lyricsCount = document.getElementById('lyricsCount');
    DOM.inspirationCount = document.getElementById('inspirationCount');
    DOM.lyricGoldCount = document.getElementById('lyricGoldCount');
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
            } catch (err) { showToast('导入失败: ' + err.message, 'error'); }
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

function switchTab(tab) {
    AppState.activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.toggle('active', content.id === tab + 'Tab'));
}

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

    // 搜索所有分类
    ['words', 'inspiration', 'lyrics', 'lyricGold'].forEach(type => {
        searchCategory(keyword, type, isWide, isSuperWide);
    });

    updateTotalCount();
}

function searchCategory(keyword, type, isWide, isSuperWide) {
    const targetRhyme = rhymeEngine.getWordRhyme(keyword);
    const results = [];
    let dataArray = [];

    if (type === 'words') dataArray = RHYME_DATA.words.map(w => ({ ...w, type: 'word', text: w.word }));
    else if (type === 'insp
