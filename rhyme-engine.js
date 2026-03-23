/**
 * 歌词押韵助手 - 押韵引擎
 * 处理拼音转换、韵母提取、押韵匹配
 */

class RhymeEngine {
    constructor() {
        this.pinyinPro = window.pinyinPro;
        this.cache = new Map(); // 缓存拼音结果
    }

    /**
     * 获取汉字的拼音
     * @param {string} word - 汉字词语
     * @returns {string} 拼音，如 "mèng xiǎng"
     */
    getPinyin(word) {
        if (this.cache.has(word)) {
            return this.cache.get(word);
        }
        
        try {
            const pinyin = this.pinyinPro.pinyin(word, { 
                toneType: 'symbol',
                type: 'array'
            }).join(' ');
            this.cache.set(word, pinyin);
            return pinyin;
        } catch (e) {
            console.warn('拼音转换失败:', word, e);
            return word;
        }
    }

    /**
     * 提取韵母
     * @param {string} pinyin - 拼音，如 "mèng"
     * @returns {string} 韵母，如 "eng"
     */
    getRhyme(pinyin) {
        // 移除声调
        const noTone = pinyin.replace(/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/g, (match) => {
            const toneMap = {
                'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
                'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
                'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
                'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
                'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
                'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v'
            };
            return toneMap[match] || match;
        });

        // 处理整体认读音节
        const wholeSyllables = ['zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si'];
        if (wholeSyllables.includes(noTone)) {
            return noTone;
        }

        // 提取韵母
        // 优先匹配复合韵母
        const compoundRhymes = [
            'ang', 'eng', 'ing', 'ong',
            'iang', 'uang', 'iong',
            'ai', 'ei', 'ui', 'ao', 'ou', 'iu',
            'an', 'en', 'in', 'un',
            'ian', 'uan', 'üan',
            'ia', 'ie', 'iao', 'iou',
            'ua', 'uo', 'uai', 'uei',
            'ue', 've'
        ];

        for (const rhyme of compoundRhymes) {
            if (noTone.endsWith(rhyme)) {
                return rhyme;
            }
        }

        // 单韵母
        const singleRhymes = ['a', 'o', 'e', 'i', 'u', 'v', 'er'];
        for (const rhyme of singleRhymes) {
            if (noTone.endsWith(rhyme)) {
                return rhyme;
            }
        }

        return noTone;
    }

    /**
     * 获取词语的韵母（取最后一个字的韵母）
     * @param {string} word - 词语
     * @returns {string} 韵母
     */
    getWordRhyme(word) {
        const lastChar = word.slice(-1);
        const pinyin = this.getPinyin(lastChar);
        return this.getRhyme(pinyin);
    }

    /**
     * 判断两个韵母是否押韵
     * @param {string} rhyme1 - 韵母1
     * @param {string} rhyme2 - 韵母2
     * @param {boolean} isWide - 是否使用宽韵
     * @returns {boolean}
     */
    isRhyme(rhyme1, rhyme2, isWide = false, isSuperWide = false) {
        if (rhyme1 === rhyme2) {
            return true;
        }

        if (isSuperWide) {
            // 超宽韵：检查超宽韵映射
            const superWideMap = RHYME_DATA.superWideRhymeMap;
            if (superWideMap[rhyme1] && superWideMap[rhyme1].includes(rhyme2)) {
                return true;
            }
            if (superWideMap[rhyme2] && superWideMap[rhyme2].includes(rhyme1)) {
                return true;
            }
            // 超宽韵也包含宽韵的匹配
            const wideMap = RHYME_DATA.wideRhymeMap;
            if (wideMap[rhyme1] && wideMap[rhyme1].includes(rhyme2)) {
                return true;
            }
            if (wideMap[rhyme2] && wideMap[rhyme2].includes(rhyme1)) {
                return true;
            }
            return false;
        }

        if (!isWide) {
            return false;
        }

        // 宽韵：检查是否在近似韵母列表中
        const wideMap = RHYME_DATA.wideRhymeMap;
        if (wideMap[rhyme1] && wideMap[rhyme1].includes(rhyme2)) {
            return true;
        }
        if (wideMap[rhyme2] && wideMap[rhyme2].includes(rhyme1)) {
            return true;
        }

        return false;
    }

    /**
     * 计算押韵匹配度分数
     * @param {string} targetRhyme - 目标韵母
     * @param {string} matchRhyme - 匹配韵母
     * @param {boolean} isWide - 是否宽韵
     * @returns {number} 分数 (0-100)
     */
    calculateScore(targetRhyme, matchRhyme, isWide, isSuperWide) {
        if (targetRhyme === matchRhyme) {
            return 100; // 完全匹配
        }

        if (isSuperWide) {
            // 超宽韵情况下，检查超宽韵映射
            const superWideMap = RHYME_DATA.superWideRhymeMap;
            if (superWideMap[targetRhyme]) {
                const index = superWideMap[targetRhyme].indexOf(matchRhyme);
                if (index !== -1) {
                    return Math.max(50, 80 - index * 10);
                }
            }
            // 超宽韵也包含宽韵的匹配
            const wideMap = RHYME_DATA.wideRhymeMap;
            if (wideMap[targetRhyme]) {
                const index = wideMap[targetRhyme].indexOf(matchRhyme);
                if (index !== -1) {
                    return Math.max(60, 90 - index * 10);
                }
            }
            return 0;
        }

        if (!isWide) {
            return 0;
        }

        // 宽韵情况下，根据相似度给分
        const wideMap = RHYME_DATA.wideRhymeMap;
        if (wideMap[targetRhyme]) {
            const index = wideMap[targetRhyme].indexOf(matchRhyme);
            if (index !== -1) {
                // 越靠前相似度越高
                return Math.max(60, 90 - index * 10);
            }
        }

        return 0;
    }

    /**
     * 搜索押韵词汇
     * @param {string} keyword - 搜索词
     * @param {Object} options - 选项
     * @returns {Array} 结果列表
     */
    search(keyword, options = {}) {
        const {
            isWide = false,
            includePhrases = true,
            includeLyrics = false,
            limit = 50,
            offset = 0
        } = options;

        if (!keyword || keyword.trim() === '') {
            return [];
        }

        const targetWord = keyword.trim();
        const targetRhyme = this.getWordRhyme(targetWord);
        const results = [];

        // 搜索词汇
        if (includePhrases) {
            for (const item of RHYME_DATA.words) {
                const itemRhyme = this.getWordRhyme(item.word);
                const score = this.calculateScore(targetRhyme, itemRhyme, isWide, options.isSuperWide || false);
                
                if (score > 0) {
                    results.push({
                        type: 'word',
                        word: item.word,
                        pinyin: this.getPinyin(item.word),
                        rhyme: itemRhyme,
                        category: item.category,
                        popularity: item.popularity,
                        score: score,
                        matchScore: score * (item.popularity || 1)
                    });
                }
            }
        }

        // 搜索歌词
        if (includeLyrics) {
            for (const item of RHYME_DATA.lyrics) {
                const lastChar = item.text.slice(-1);
                const itemRhyme = this.getWordRhyme(lastChar);
                const score = this.calculateScore(targetRhyme, itemRhyme, isWide, options.isSuperWide || false);
                
                if (score > 0) {
                    results.push({
                        type: 'lyric',
                        word: item.text,
                        pinyin: this.getPinyin(lastChar),
                        rhyme: itemRhyme,
                        source: item.source,
                        category: item.category,
                        popularity: 3,
                        score: score,
                        matchScore: score * 2 // 歌词权重稍高
                    });
                }
            }
        }

        // 排序：先按匹配分数，再按热门程度
        results.sort((a, b) => {
            if (b.matchScore !== a.matchScore) {
                return b.matchScore - a.matchScore;
            }
            return (b.popularity || 0) - (a.popularity || 0);
        });

        // 去重
        const seen = new Set();
        const uniqueResults = results.filter(item => {
            if (seen.has(item.word)) {
                return false;
            }
            seen.add(item.word);
            return true;
        });

        // 分页
        return uniqueResults.slice(offset, offset + limit);
    }

    /**
     * 获取搜索结果总数
     * @param {string} keyword - 搜索词
     * @param {Object} options - 选项
     * @returns {number} 总数
     */
    getTotalCount(keyword, options = {}) {
        const allResults = this.search(keyword, { ...options, limit: 10000, offset: 0 });
        return allResults.length;
    }

    /**
     * 获取热门搜索建议
     * @param {number} count - 建议数量
     * @returns {Array} 建议列表
     */
    getHotSuggestions(count = 8) {
        const hotWords = RHYME_DATA.words
            .filter(w => w.popularity >= 3)
            .sort(() => Math.random() - 0.5)
            .slice(0, count);
        return hotWords.map(w => w.word);
    }
}

// 创建全局实例
const rhymeEngine = new RhymeEngine();
