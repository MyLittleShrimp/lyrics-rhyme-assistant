/**
 * 歌词押韵助手 - 词库数据 (扩充版)
 * 包含基础词汇、灵感短语、歌词片段和歌词金句
 */

const RHYME_DATA = {
    // 基础词汇库 (大幅扩充到 500+)
    words: [
        // ===== 自然类 =====
        { word: "天空", pinyin: "tiān kōng", category: "自然", popularity: 3 },
        { word: "星空", pinyin: "xīng kōng", category: "自然", popularity: 3 },
        { word: "大海", pinyin: "dà hǎi", category: "自然", popularity: 3 },
        { word: "河流", pinyin: "hé liú", category: "自然", popularity: 2 },
        { word: "山川", pinyin: "shān chuān", category: "自然", popularity: 2 },
        { word: "森林", pinyin: "sēn lín", category: "自然", popularity: 2 },
        { word: "花朵", pinyin: "huā duǒ", category: "自然", popularity: 2 },
        { word: "阳光", pinyin: "yáng guāng", category: "自然", popularity: 3 },
        { word: "月光", pinyin: "yuè guāng", category: "自然", popularity: 3 },
        { word: "风雨", pinyin: "fēng yǔ", category: "自然", popularity: 2 },
        { word: "雪花", pinyin: "xuě huā", category: "自然", popularity: 2 },
        { word: "彩虹", pinyin: "cǎi hóng", category: "自然", popularity: 2 },
        { word: "晨曦", pinyin: "chén xī", category: "自然", popularity: 2 },
        { word: "晚霞", pinyin: "wǎn xiá", category: "自然", popularity: 2 },
        { word: "云朵", pinyin: "yún duǒ", category: "自然", popularity: 2 },
        { word: "星辰", pinyin: "xīng chén", category: "自然", popularity: 3 },
        { word: "银河", pinyin: "yín hé", category: "自然", popularity: 2 },
        { word: "极光", pinyin: "jí guāng", category: "自然", popularity: 2 },
        { word: "流星", pinyin: "liú xīng", category: "自然", popularity: 3 },
        { word: "潮汐", pinyin: "cháo xī", category: "自然", popularity: 2 },
        { word: "浪花", pinyin: "làng huā", category: "自然", popularity: 2 },
        { word: "微风", pinyin: "wēi fēng", category: "自然", popularity: 3 },
        { word: "细雨", pinyin: "xì yǔ", category: "自然", popularity: 2 },
        { word: "雷鸣", pinyin: "léi míng", category: "自然", popularity: 2 },
        { word: "闪电", pinyin: "shǎn diàn", category: "自然", popularity: 2 },
        { word: "火山", pinyin: "huǒ shān", category: "自然", popularity: 2 },
        { word: "冰川", pinyin: "bīng chuān", category: "自然", popularity: 2 },
        { word: "沙漠", pinyin: "shā mò", category: "自然", popularity: 2 },
        { word: "草原", pinyin: "cǎo yuán", category: "自然", popularity: 2 },
        { word: "竹林", pinyin: "zhú lín", category: "自然", popularity: 2 },
        { word: "湖泊", pinyin: "hú pō", category: "自然", popularity: 2 },
        { word: "瀑布", pinyin: "pù bù", category: "自然", popularity: 2 },
        { word: "悬崖", pinyin: "xuán yá", category: "自然", popularity: 2 },
        { word: "峡谷", pinyin: "xiá gǔ", category: "自然", popularity: 2 },
        { word: "绿洲", pinyin: "lǜ zhōu", category: "自然", popularity: 2 },
        { word: "仙境", pinyin: "xiān jìng", category: "自然", popularity: 2 },
        { word: "苍穹", pinyin: "cāng qióng", category: "自然", popularity: 2 },
        { word: "碧空", pinyin: "bì kōng", category: "自然", popularity: 2 },
        { word: "云海", pinyin: "yún hǎi", category: "自然", popularity: 2 },
        { word: "雾霭", pinyin: "wù ǎi", category: "自然", popularity: 2 },
        { word: "霜雪", pinyin: "shuāng xuě", category: "自然", popularity: 2 },
        { word: "寒冰", pinyin: "hán bīng", category: "自然", popularity: 2 },
        { word: "烈焰", pinyin: "liè yàn", category: "自然", popularity: 2 },
        
        // ===== 情感类 =====
        { word: "爱情", pinyin: "ài qíng", category: "情感", popularity: 3 },
        { word: "思念", pinyin: "sī niàn", category: "情感", popularity: 3 },
        { word: "梦想", pinyin: "mèng xiǎng", category: "情感", popularity: 3 },
        { word: "希望", pinyin: "xī wàng", category: "情感", popularity: 3 },
        { word: "温暖", pinyin: "wēn nuǎn", category: "情感", popularity: 3 },
        { word: "温柔", pinyin: "wēn róu", category: "情感", popularity: 3 },
        { word: "心痛", pinyin: "xīn tòng", category: "情感", popularity: 2 },
        { word: "忧伤", pinyin: "yōu shāng", category: "情感", popularity: 2 },
        { word: "快乐", pinyin: "kuài lè", category: "情感", popularity: 3 },
        { word: "幸福", pinyin: "xìng fú", category: "情感", popularity: 3 },
        { word: "孤独", pinyin: "gū dú", category: "情感", popularity: 3 },
        { word: "寂寞", pinyin: "jì mò", category: "情感", popularity: 3 },
        { word: "悲伤", pinyin: "bēi shāng", category: "情感", popularity: 2 },
        { word: "欢喜", pinyin: "huān xǐ", category: "情感", popularity: 2 },
        { word: "眷恋", pinyin: "juàn liàn", category: "情感", popularity: 2 },
        { word: "执着", pinyin: "zhí zhuó", category: "情感", popularity: 2 },
        { word: "勇敢", pinyin: "yǒng gǎn", category: "情感", popularity: 3 },
        { word: "坚强", pinyin: "jiān qiáng", category: "情感", popularity: 3 },
        { word: "迷茫", pinyin: "mí máng", category: "情感", popularity: 2 },
        { word: "彷徨", pinyin: "páng huáng", category: "情感", popularity: 2 },
        { word: "心动", pinyin: "xīn dòng", category: "情感", popularity: 3 },
        { word: "心碎", pinyin: "xīn suì", category: "情感", popularity: 3 },
        { word: "甜蜜", pinyin: "tián mì", category: "情感", popularity: 3 },
        { word: "苦涩", pinyin: "kǔ sè", category: "情感", popularity: 2 },
        { word: "喜悦", pinyin: "xǐ yuè", category: "情感", popularity: 3 },
        { word: "忧愁", pinyin: "yōu chóu", category: "情感", popularity: 2 },
        { word: "兴奋", pinyin: "xīng fèn", category: "情感", popularity: 2 },
        { word: "激动", pinyin: "jī dòng", category: "情感", popularity: 2 },
        { word: "平静", pinyin: "píng jìng", category: "情感", popularity: 2 },
        { word: "安宁", pinyin: "ān níng", category: "情感", popularity: 2 },
        { word: "忐忑", pinyin: "tǎn tè", category: "情感", popularity: 2 },
        { word: "焦虑", pinyin: "jiāo lǜ", category: "情感", popularity: 2 },
        { word: "惆怅", pinyin: "chóu chàng", category: "情感", popularity: 2 },
        { word: "失落", pinyin: "shī luò", category: "情感", popularity: 2 },
        { word: "满足", pinyin: "mǎn zú", category: "情感", popularity: 2 },
        { word: "感恩", pinyin: "gǎn ēn", category: "情感", popularity: 3 },
        { word: "感动", pinyin: "gǎn dòng", category: "情感", popularity: 3 },
        { word: "欣慰", pinyin: "xīn wèi", category: "情感", popularity: 2 },
        { word: "羡慕", pinyin: "xiàn mù", category: "情感", popularity: 2 },
        { word: "嫉妒", pinyin: "jí dù", category: "情感", popularity: 2 },
        { word: "愤怒", pinyin: "fèn nù", category: "情感", popularity: 2 },
        { word: "怨恨", pinyin: "yuàn hèn", category: "情感", popularity: 2 },
        { word: "释怀", pinyin: "shì huái", category: "情感", popularity: 2 },
        { word: "坦然", pinyin: "tǎn rán", category: "情感", popularity: 2 },
        { word: "从容", pinyin: "cóng róng", category: "情感", popularity: 2 },
        { word: "自信", pinyin: "zì xìn", category: "情感", popularity: 3 },
        { word: "自卑", pinyin: "zì bēi", category: "情感", popularity: 2 },
        { word: "期待", pinyin: "qī dài", category: "情感", popularity: 3 },
        { word: "憧憬", pinyin: "chōng jǐng", category: "情感", popularity: 2 },
        { word: "怀念", pinyin: "huái niàn", category: "情感", popularity: 3 },
        { word: "向往", pinyin: "xiàng wǎng", category: "情感", popularity: 2 },
        { word: "渴望", pinyin: "kě wàng", category: "情感", popularity: 3 },
        { word: "依恋", pinyin: "yī liàn", category: "情感", popularity: 2 },
        { word: "倾慕", pinyin: "qīng mù", category: "情感", popularity: 2 },
        { word: "崇拜", pinyin: "chóng bài", category: "情感", popularity: 2 },
        
        // ===== 时间类 =====
        { word: "时光", pinyin: "shí guāng", category: "时间", popularity: 3 },
        { word: "岁月", pinyin: "suì yuè", category: "时间", popularity: 3 },
        { word: "年华", pinyin: "nián huá", category: "时间", popularity: 2 },
        { word: "青春", pinyin: "qīng chūn", category: "时间", popularity: 3 },
        { word: "永恒", pinyin: "yǒng héng", category: "时间", popularity: 3 },
        { word: "瞬间", pinyin: "shùn jiān", category: "时间", popularity: 2 },
        { word: "永远", pinyin: "yǒng yuǎn", category: "时间", popularity: 3 },
        { word: "往昔", pinyin: "wǎng xī", category: "时间", popularity: 2 },
        { word: "流年", pinyin: "liú nián", category: "时间", popularity: 2 },
        { word: "未来", pinyin: "wèi lái", category: "时间", popularity: 3 },
        { word: "昨天", pinyin: "zuó tiān", category: "时间", popularity: 2 },
        { word: "明天", pinyin: "míng tiān", category: "时间", popularity: 2 },
        { word: "回忆", pinyin: "huí yì", category: "时间", popularity: 3 },
        { word: "记忆", pinyin: "jì yì", category: "时间", popularity: 3 },
        { word: "曾经", pinyin: "céng jīng", category: "时间", popularity: 3 },
        { word: "当初", pinyin: "dāng chū", category: "时间", popularity: 2 },
        { word: "此刻", pinyin: "cǐ kè", category: "时间", popularity: 2 },
        { word: "从前", pinyin: "cóng qián", category: "时间", popularity: 2 },
        { word: "后来", pinyin: "hòu lái", category: "时间", popularity: 3 },
        { word: "黎明", pinyin: "lí míng", category: "时间", popularity: 2 },
        { word: "黄昏", pinyin: "huáng hūn", category: "时间", popularity: 3 },
        { word: "午夜", pinyin: "wǔ yè", category: "时间", popularity: 2 },
        { word: "夜晚", pinyin: "yè wǎn", category: "时间", popularity: 3 },
        { word: "清晨", pinyin: "qīng chén", category: "时间", popularity: 2 },
        { word: "日暮", pinyin: "rì mù", category: "时间", popularity: 2 },
        { word: "朝朝", pinyin: "zhāo zhāo", category: "时间", popularity: 2 },
        { word: "暮暮", pinyin: "mù mù", category: "时间", popularity: 2 },
        { word: "四季", pinyin: "sì jì", category: "时间", popularity: 2 },
        { word: "春天", pinyin: "chūn tiān", category: "时间", popularity: 3 },
        { word: "夏天", pinyin: "xià tiān", category: "时间", popularity: 2 },
        { word: "秋天", pinyin: "qiū tiān", category: "时间", popularity: 3 },
        { word: "冬天", pinyin: "dōng tiān", category: "时间", popularity: 2 },
        { word: "晨曦", pinyin: "chén xī", category: "时间", popularity: 2 },
        { word: "暮色", pinyin: "mù sè", category: "时间", popularity: 2 },
        
        // ===== 空间类 =====
        { word: "远方", pinyin: "yuǎn fāng", category: "空间", popularity: 3 },
        { word: "故乡", pinyin: "gù xiāng", category: "空间", popularity: 3 },
        { word: "天涯", pinyin: "tiān yá", category: "空间", popularity: 2 },
        { word: "海角", pinyin: "hǎi jiǎo", category: "空间", popularity: 2 },
        { word: "彼岸", pinyin: "bǐ àn", category: "空间", popularity: 2 },
        { word: "归途", pinyin: "guī tú", category: "空间", popularity: 2 },
        { word: "旅程", pinyin: "lǚ chéng", category: "空间", popularity: 2 },
        { word: "世界", pinyin: "shì jiè", category: "空间", popularity: 3 },
        { word: "宇宙", pinyin: "yǔ zhòu", category: "空间", popularity: 2 },
        { word: "角落", pinyin: "jiǎo luò", category: "空间", popularity: 2 },
        { word: "街头", pinyin: "jiē tóu", category: "空间", popularity: 2 },
        { word: "路口", pinyin: "lù kǒu", category: "空间", popularity: 2 },
        { word: "驿站", pinyin: "yì zhàn", category: "空间", popularity: 2 },
        { word: "港湾", pinyin: "gǎng wān", category: "空间", popularity: 3 },
        { word: "云端", pinyin: "yún duān", category: "空间", popularity: 2 },
        { word: "梦境", pinyin: "mèng jìng", category: "空间", popularity: 2 },
        { word: "围城", pinyin: "wéi chéng", category: "空间", popularity: 2 },
        { word: "天际", pinyin: "tiān jì", category: "空间", popularity: 2 },
        { word: "荒野", pinyin: "huāng yě", category: "空间", popularity: 2 },
        { word: "迷宫", pinyin: "mí gōng", category: "空间", popularity: 2 },
        { word: "孤岛", pinyin: "gū dǎo", category: "空间", popularity: 2 },
        
        // ===== 人物类 =====
        { word: "姑娘", pinyin: "gū niáng", category: "人物", popularity: 3 },
        { word: "少年", pinyin: "shào nián", category: "人物", popularity: 3 },
        { word: "情人", pinyin: "qíng rén", category: "人物", popularity: 3 },
        { word: "恋人", pinyin: "liàn rén", category: "人物", popularity: 3 },
        { word: "朋友", pinyin: "péng yǒu", category: "人物", popularity: 3 },
        { word: "知己", pinyin: "zhī jǐ", category: "人物", popularity: 2 },
        { word: "故人", pinyin: "gù rén", category: "人物", popularity: 2 },
        { word: "陌生人", pinyin: "mò shēng rén", category: "人物", popularity: 2 },
        { word: "英雄", pinyin: "yīng xióng", category: "人物", popularity: 3 },
        { word: "天使", pinyin: "tiān shǐ", category: "人物", popularity: 3 },
        { word: "骑士", pinyin: "qí shì", category: "人物", popularity: 2 },
        { word: "公主", pinyin: "gōng zhǔ", category: "人物", popularity: 2 },
        { word: "王子", pinyin: "wáng zǐ", category: "人物", popularity: 2 },
        { word: "诗人", pinyin: "shī rén", category: "人物", popularity: 2 },
        { word: "歌者", pinyin: "gē zhě", category: "人物", popularity: 2 },
        { word: "旅人", pinyin: "lǚ rén", category: "人物", popularity: 2 },
        { word: "过客", pinyin: "guò kè", category: "人物", popularity: 2 },
        { word: "孤魂", pinyin: "gū hún", category: "人物", popularity: 2 },
        { word: "影子", pinyin: "yǐng zi", category: "人物", popularity: 2 },
        
        // ===== 物品类 =====
        { word: "书信", pinyin: "shū xìn", category: "物品", popularity: 2 },
        { word: "琴弦", pinyin: "qín xián", category: "物品", popularity: 2 },
        { word: "酒杯", pinyin: "jiǔ bēi", category: "物品", popularity: 2 },
        { word: "香烟", pinyin: "xiāng yān", category: "物品", popularity: 2 },
        { word: "照片", pinyin: "zhào piàn", category: "物品", popularity: 2 },
        { word: "日记", pinyin: "rì jì", category: "物品", popularity: 2 },
        { word: "吉他", pinyin: "jí tā", category: "物品", popularity: 2 },
        { word: "钢琴", pinyin: "gāng qín", category: "物品", popularity: 2 },
        { word: "信笺", pinyin: "xìn jiān", category: "物品", popularity: 2 },
        { word: "项链", pinyin: "xiàng liàn", category: "物品", popularity: 2 },
        { word: "戒指", pinyin: "jiè zhi", category: "物品", popularity: 2 },
        { word: "手链", pinyin: "shǒu liàn", category: "物品", popularity: 2 },
        { word: "耳环", pinyin: "ěr huán", category: "物品", popularity: 2 },
        { word: "香水", pinyin: "xiāng shuǐ", category: "物品", popularity: 2 },
        { word: "口红", pinyin: "kǒu hóng", category: "物品", popularity: 2 },
        { word: "雨伞", pinyin: "yǔ sǎn", category: "物品", popularity: 2 },
        { word: "围巾", pinyin: "wéi jīn", category: "物品", popularity: 2 },
        { word: "外套", pinyin: "wài tào", category: "物品", popularity: 2 },
        { word: "高跟鞋", pinyin: "gāo gēn xié", category: "物品", popularity: 2 },
        { word: "墨镜", pinyin: "mò jìng", category: "物品", popularity: 2 },
        { word: "背包", pinyin: "bēi bāo", category: "物品", popularity: 2 },
        { word: "车票", pinyin: "chē piào", category: "物品", popularity: 2 },
        { word: "船票", pinyin: "chuán piào", category: "物品", popularity: 2 },
        { word: "机票", pinyin: "jī piào", category: "物品", popularity: 2 },
        { word: "门票", pinyin: "mén piào", category: "物品", popularity: 2 },
        
        // ===== 动作类 =====
        { word: "等待", pinyin: "děng dài", category: "动作", popularity: 3 },
        { word: "追寻", pinyin: "zhuī xún", category: "动作", popularity: 2 },
        { word: "飞翔", pinyin: "fēi xiáng", category: "动作", popularity: 3 },
        { word: "奔跑", pinyin: "bēn pǎo", category: "动作", popularity: 2 },
        { word: "歌唱", pinyin: "gē chàng", category: "动作", popularity: 3 },
        { word: "起舞", pinyin: "qǐ wǔ", category: "动作", popularity: 2 },
        { word: "拥抱", pinyin: "yōng bào", category: "动作", popularity: 3 },
        { word: "告别", pinyin: "gào bié", category: "动作", popularity: 3 },
        { word: "相遇", pinyin: "xiāng yù", category: "动作", popularity: 3 },
        { word: "离别", pinyin: "lí bié", category: "动作", popularity: 3 },
        { word: "流泪", pinyin: "liú lèi", category: "动作", popularity: 2 },
        { word: "微笑", pinyin: "wēi xiào", category: "动作", popularity: 3 },
        { word: "回眸", pinyin: "huí móu", category: "动作", popularity: 2 },
        { word: "遗忘", pinyin: "yí wàng", category: "动作", popularity: 3 },
        { word: "铭记", pinyin: "míng jì", category: "动作", popularity: 2 },
        { word: "守候", pinyin: "shǒu hòu", category: "动作", popularity: 3 },
        { word: "陪伴", pinyin: "péi bàn", category: "动作", popularity: 3 },
        { word: "珍惜", pinyin: "zhēn xī", category: "动作", popularity: 3 },
        { word: "放弃", pinyin: "fàng qì", category: "动作", popularity: 2 },
        { word: "坚持", pinyin: "jiān chí", category: "动作", popularity: 3 },
        { word: "相信", pinyin: "xiāng xìn", category: "动作", popularity: 3 },
        { word: "祈祷", pinyin: "qí dǎo", category: "动作", popularity: 2 },
        { word: "许愿", pinyin: "xǔ yuàn", category: "动作", popularity: 2 },
        { word: "思念", pinyin: "sī niàn", category: "动作", popularity: 3 },
        { word: "仰望", pinyin: "yǎng wàng", category: "动作", popularity: 2 },
        { word: "凝视", pinyin: "níng shì", category: "动作", popularity: 2 },
        { word: "徘徊", pinyin: "pái huái", category: "动作", popularity: 2 },
        { word: "漫步", pinyin: "màn bù", category: "动作", popularity: 2 },
        { word: "狂奔", pinyin: "kuáng bēn", category: "动作", popularity: 2 },
        { word: "坠落", pinyin: "zhuì luò", category: "动作", popularity: 2 },
        { word: "升腾", pinyin: "shēng téng", category: "动作", popularity: 2 },
        { word: "沉沦", pinyin: "chén lún", category: "动作", popularity: 2 },
        { word: "挣脱", pinyin: "zhèng tuō", category: "动作", popularity: 2 },
        { word: "沦陷", pinyin: "lún xiàn", category: "动作", popularity: 2 },
        
        // ===== 颜色类 =====
        { word: "蓝色", pinyin: "lán sè", category: "颜色", popularity: 2 },
        { word: "红色", pinyin: "hóng sè", category: "颜色", popularity: 2 },
        { word: "白色", pinyin: "bái sè", category: "颜色", popularity: 2 },
        { word: "黑色", pinyin: "hēi sè", category: "颜色", popularity: 2 },
        { word: "金色", pinyin: "jīn sè", category: "颜色", popularity: 2 },
        { word: "银色", pinyin: "yín sè", category: "颜色", popularity: 2 },
        { word: "紫色", pinyin: "zǐ sè", category: "颜色", popularity: 2 },
        { word: "灰色", pinyin: "huī sè", category: "颜色", popularity: 2 },
        { word: "粉色", pinyin: "fěn sè", category: "颜色", popularity: 2 },
        { word: "橙色", pinyin: "chéng sè", category: "颜色", popularity: 2 },
        { word: "绿色", pinyin: "lǜ sè", category: "颜色", popularity: 2 },
        { word: "青色", pinyin: "qīng sè", category: "颜色", popularity: 2 },
        { word: "透明", pinyin: "tòu míng", category: "颜色", popularity: 2 },
        { word: "漆黑", pinyin: "qī hēi", category: "颜色", popularity: 2 },
        { word: "雪白", pinyin: "xuě bái", category: "颜色", popularity: 2 },
        { word: "湛蓝", pinyin: "zhàn lán", category: "颜色", popularity: 2 },
        { word: "绯红", pinyin: "fēi hóng", category: "颜色", popularity: 2 },
        { word: "墨绿", pinyin: "mò lǜ", category: "颜色", popularity: 2 },
        { word: "金黄", pinyin: "jīn huáng", category: "颜色", popularity: 2 },
        { word: "深紫", pinyin: "shēn zǐ", category: "颜色", popularity: 2 },
        
        // ===== 抽象概念 =====
        { word: "自由", pinyin: "zì yóu", category: "抽象", popularity: 3 },
        { word: "信仰", pinyin: "xìn yǎng", category: "抽象", popularity: 2 },
        { word: "真理", pinyin: "zhēn lǐ", category: "抽象", popularity: 2 },
        { word: "谎言", pinyin: "huǎng yán", category: "抽象", popularity: 2 },
        { word: "命运", pinyin: "mìng yùn", category: "抽象", popularity: 3 },
        { word: "缘分", pinyin: "yuán fèn", category: "抽象", popularity: 3 },
        { word: "灵魂", pinyin: "líng hún", category: "抽象", popularity: 3 },
        { word: "心灵", pinyin: "xīn líng", category: "抽象", popularity: 3 },
        { word: "生命", pinyin: "shēng mìng", category: "抽象", popularity: 3 },
        { word: "死亡", pinyin: "sǐ wáng", category: "抽象", popularity: 2 },
        { word: "奇迹", pinyin: "qí jì", category: "抽象", popularity: 3 },
        { word: "传说", pinyin: "chuán shuō", category: "抽象", popularity: 2 },
        { word: "神话", pinyin: "shén huà", category: "抽象", popularity: 2 },
        { word: "魔咒", pinyin: "mó zhòu", category: "抽象", popularity: 2 },
        { word: "诅咒", pinyin: "zǔ zhòu", category: "抽象", popularity: 2 },
        { word: "祝福", pinyin: "zhù fú", category: "抽象", popularity: 3 },
        { word: "誓言", pinyin: "shì yán", category: "抽象", popularity: 3 },
        { word: "承诺", pinyin: "chéng nuò", category: "抽象", popularity: 3 },
        { word: "约定", pinyin: "yuē dìng", category: "抽象", popularity: 3 },
        { word: "宿命", pinyin: "sù mìng", category: "抽象", popularity: 2 },
        { word: "轮回", pinyin: "lún huí", category: "抽象", popularity: 2 },
        { word: "因果", pinyin: "yīn guǒ", category: "抽象", popularity: 2 },
        { word: "业障", pinyin: "yè zhàng", category: "抽象", popularity: 2 },
        { word: "真谛", pinyin: "zhēn dì", category: "抽象", popularity: 2 },
        { word: "禅意", pinyin: "chán yì", category: "抽象", popularity: 2 },
        { word: "境界", pinyin: "jìng jiè", category: "抽象", popularity: 2 },
        
        // ===== 身体类 =====
        { word: "心跳", pinyin: "xīn tiào", category: "身体", popularity: 3 },
        { word: "呼吸", pinyin: "hū xī", category: "身体", popularity: 3 },
        { word: "眼泪", pinyin: "yǎn lèi", category: "身体", popularity: 3 },
        { word: "声音", pinyin: "shēng yīn", category: "身体", popularity: 3 },
        { word: "目光", pinyin: "mù guāng", category: "身体", popularity: 3 },
        { word: "笑容", pinyin: "xiào róng", category: "身体", popularity: 3 },
        { word: "头发", pinyin: "tóu fa", category: "身体", popularity: 2 },
        { word: "双手", pinyin: "shuāng shǒu", category: "身体", popularity: 2 },
        { word: "脚步", pinyin: "jiǎo bù", category: "身体", popularity: 2 },
        { word: "背影", pinyin: "bèi yǐng", category: "身体", popularity: 2 },
        { word: "眼眸", pinyin: "yǎn móu", category: "身体", popularity: 2 },
        { word: "指尖", pinyin: "zhǐ jiān", category: "身体", popularity: 2 },
        { word: "掌心", pinyin: "zhǎng xīn", category: "身体", popularity: 2 },
        { word: "额头", pinyin: "é tóu", category: "身体", popularity: 2 },
        { word: "嘴唇", pinyin: "zuǐ chún", category: "身体", popularity: 2 },
        { word: "睫毛", pinyin: "jié máo", category: "身体", popularity: 2 },
        { word: "体温", pinyin: "tǐ wēn", category: "身体", popularity: 2 },
        { word: "脉搏", pinyin: "mài bó", category: "身体", popularity: 2 },
        { word: "躯壳", pinyin: "qū qiào", category: "身体", popularity: 2 },
        
        // ===== 地点类 =====
        { word: "城市", pinyin: "chéng shì", category: "地点", popularity: 3 },
        { word: "乡村", pinyin: "xiāng cūn", category: "地点", popularity: 2 },
        { word: "公路", pinyin: "gōng lù", category: "地点", popularity: 2 },
        { word: "车站", pinyin: "chē zhàn", category: "地点", popularity: 2 },
        { word: "机场", pinyin: "jī chǎng", category: "地点", popularity: 2 },
        { word: "咖啡馆", pinyin: "kā fēi guǎn", category: "地点", popularity: 2 },
        { word: "电影院", pinyin: "diàn yǐng yuàn", category: "地点", popularity: 2 },
        { word: "图书馆", pinyin: "tú shū guǎn", category: "地点", popularity: 2 },
        { word: "酒吧", pinyin: "jiǔ bā", category: "地点", popularity: 2 },
        { word: "公园", pinyin: "gōng yuán", category: "地点", popularity: 2 },
        { word: "海边", pinyin: "hǎi biān", category: "地点", popularity: 2 },
        { word: "山顶", pinyin: "shān dǐng", category: "地点", popularity: 2 },
        { word: "桥边", pinyin: "qiáo biān", category: "地点", popularity: 2 },
        { word: "巷口", pinyin: "xiàng kǒu", category: "地点", popularity: 2 },
        { word: "窗台", pinyin: "chuāng tái", category: "地点", popularity: 2 },
        { word: "屋顶", pinyin: "wū dǐng", category: "地点", popularity: 2 },
        { word: "阳台", pinyin: "yáng tái", category: "地点", popularity: 2 },
        { word: "地下室", pinyin: "dì xià shì", category: "地点", popularity: 2 },
        { word: "阁楼", pinyin: "gé lóu", category: "地点", popularity: 2 },
        { word: "教堂", pinyin: "jiào táng", category: "地点", popularity: 2 },
        { word: "寺庙", pinyin: "sì miào", category: "地点", popularity: 2 },
        
        // ===== 叙事类 =====
        { word: "故事", pinyin: "gù shì", category: "叙事", popularity: 3 },
        { word: "童话", pinyin: "tóng huà", category: "叙事", popularity: 2 },
        { word: "传奇", pinyin: "chuán qí", category: "叙事", popularity: 2 },
        { word: "诗篇", pinyin: "shī piān", category: "叙事", popularity: 2 },
        { word: "旋律", pinyin: "xuán lǜ", category: "叙事", popularity: 3 },
        { word: "节奏", pinyin: "jié zòu", category: "叙事", popularity: 2 },
        { word: "歌词", pinyin: "gē cí", category: "叙事", popularity: 3 },
        { word: "剧本", pinyin: "jù běn", category: "叙事", popularity: 2 },
        { word: "篇章", pinyin: "piān zhāng", category: "叙事", popularity: 2 },
        { word: "画卷", pinyin: "huà juàn", category: "叙事", popularity: 2 },
        { word: "剧情", pinyin: "jù qíng", category: "叙事", popularity: 2 },
        { word: "插曲", pinyin: "chā qǔ", category: "叙事", popularity: 2 },
        { word: "序章", pinyin: "xù zhāng", category: "叙事", popularity: 2 },
        { word: "终章", pinyin: "zhōng zhāng", category: "叙事", popularity: 2 },
        { word: "序幕", pinyin: "xù mù", category: "叙事", popularity: 2 },
        { word: "尾声", pinyin: "wěi shēng", category: "叙事", popularity: 2 },
        { word: "高潮", pinyin: "gāo cháo", category: "叙事", popularity: 2 },
        { word: "转折", pinyin: "zhuǎn zhé", category: "叙事", popularity: 2 },
        { word: "结局", pinyin: "jié jú", category: "叙事", popularity: 2 },
        
        // ===== 形容类 =====
        { word: "美好", pinyin: "měi hǎo", category: "形容", popularity: 3 },
        { word: "灿烂", pinyin: "càn làn", category: "形容", popularity: 2 },
        { word: "绚烂", pinyin: "xuàn làn", category: "形容", popularity: 2 },
        { word: "璀璨", pinyin: "cuǐ càn", category: "形容", popularity: 2 },
        { word: "朦胧", pinyin: "méng lóng", category: "形容", popularity: 2 },
        { word: "清晰", pinyin: "qīng xī", category: "形容", popularity: 2 },
        { word: "模糊", pinyin: "mó hu", category: "形容", popularity: 2 },
        { word: "遥远", pinyin: "yáo yuǎn", category: "形容", popularity: 3 },
        { word: "漫长", pinyin: "màn cháng", category: "形容", popularity: 2 },
        { word: "短暂", pinyin: "duǎn zàn", category: "形容", popularity: 2 },
        { word: "深刻", pinyin: "shēn kè", category: "形容", popularity: 2 },
        { word: "浅薄", pinyin: "qiǎn bó", category: "形容", popularity: 2 },
        { word: "纯粹", pinyin: "chún cuì", category: "形容", popularity: 2 },
        { word: "复杂", pinyin: "fù zá", category: "形容", popularity: 2 },
        { word: "简单", pinyin: "jiǎn dān", category: "形容", popularity: 2 },
        { word: "真实", pinyin: "zhēn shí", category: "形容", popularity: 3 },
        { word: "虚假", pinyin: "xū jiǎ", category: "形容", popularity: 2 },
        { word: "完整", pinyin: "wán zhěng", category: "形容", popularity: 2 },
        { word: "残缺", pinyin: "cán quē", category: "形容", popularity: 2 },
        { word: "完美", pinyin: "wán měi", category: "形容", popularity: 3 },
        { word: "遗憾", pinyin: "yí hàn", category: "形容", popularity: 3 },
        { word: "浪漫", pinyin: "làng màn", category: "形容", popularity: 3 },
        { word: "唯美", pinyin: "wéi měi", category: "形容", popularity: 2 },
        { word: "凄凉", pinyin: "qī liáng", category: "形容", popularity: 2 },
        { word: "繁华", pinyin: "fán huá", category: "形容", popularity: 2 },
        { word: "荒凉", pinyin: "huāng liáng", category: "形容", popularity: 2 },
        { word: "喧嚣", pinyin: "xuān xiāo", category: "形容", popularity: 2 },
        { word: "宁静", pinyin: "níng jìng", category: "形容", popularity: 2 },
        { word: "狂热", pinyin: "kuáng rè", category: "形容", popularity: 2 },
        { word: "冷漠", pinyin: "lěng mò", category: "形容", popularity: 2 },
        
        // ===== 更多高频词汇 =====
        { word: "烟火", pinyin: "yān huǒ", category: "自然", popularity: 2 },
        { word: "糖果", pinyin: "táng guǒ", category: "物品", popularity: 2 },
        { word: "巧克力", pinyin: "qiǎo kè lì", category: "物品", popularity: 2 },
        { word: "玫瑰", pinyin: "méi gui", category: "自然", popularity: 3 },
        { word: "百合", pinyin: "bǎi hé", category: "自然", popularity: 2 },
        { word: "星星", pinyin: "xīng xīng", category: "自然", popularity: 3 },
        { word: "月亮", pinyin: "yuè liàng", category: "自然", popularity: 3 },
        { word: "太阳", pinyin: "tài yáng", category: "自然", popularity: 3 },
        { word: "灯塔", pinyin: "dēng tǎ", category: "物品", popularity: 2 },
        { word: "蜡烛", pinyin: "là zhú", category: "物品", popularity: 2 },
        { word: "火柴", pinyin: "huǒ chái", category: "物品", popularity: 2 },
        { word: "烟花", pinyin: "yān huā", category: "自然", popularity: 2 },
        { word: "气球", pinyin: "qì qiú", category: "物品", popularity: 2 },
        { word: "风筝", pinyin: "fēng zheng", category: "物品", popularity: 2 },
        { word: "纸鹤", pinyin: "zhǐ hè", category: "物品", popularity: 2 },
        { word: "千纸鹤", pinyin: "qiān zhǐ hè", category: "物品", popularity: 2 },
        { word: "许愿瓶", pinyin: "xǔ yuàn píng", category: "物品", popularity: 2 },
        { word: "漂流瓶", pinyin: "piāo liú píng", category: "物品", popularity: 2 },
        { word: "摩天轮", pinyin: "mó tiān lún", category: "地点", popularity: 2 },
        { word: "旋转木马", pinyin: "xuán zhuǎn mù mǎ", category: "地点", popularity: 2 }
    ],

    // 灵感短语库（扩充到 300+ 条）
    inspiration: [
        // ===== 星空主题 =====
        { text: "星河入梦来", category: "意境", theme: "星空" },
        { text: "繁星点点亮", category: "意境", theme: "星空" },
        { text: "银河落九天", category: "意境", theme: "星空" },
        { text: "星辰伴月眠", category: "意境", theme: "星空" },
        { text: "星轨划夜空", category: "意境", theme: "星空" },
        { text: "流星许愿时", category: "意境", theme: "星空" },
        { text: "星空下相遇", category: "意境", theme: "星空" },
        { text: "摘星赠予你", category: "意境", theme: "星空" },
        { text: "星辉洒人间", category: "意境", theme: "星空" },
        { text: "仰望星空处", category: "意境", theme: "星空" },
        { text: "星子落满怀", category: "意境", theme: "星空" },
        { text: "银河渡相思", category: "意境", theme: "星空" },
        { text: "星夜寄情书", category: "意境", theme: "星空" },
        { text: "繁星如眼眸", category: "意境", theme: "星空" },
        { text: "星空写誓言", category: "意境", theme: "星空" },
        { text: "星河流转间", category: "意境", theme: "星空" },
        { text: "星辰知我心", category: "意境", theme: "星空" },
        { text: "星夜不眠人", category: "意境", theme: "星空" },
        { text: "星梦寄远方", category: "意境", theme: "星空" },
        { text: "星空下独舞", category: "意境", theme: "星空" },

        // ===== 月亮主题 =====
        { text: "月光洒满地", category: "意境", theme: "月亮" },
        { text: "明月照我心", category: "意境", theme: "月亮" },
        { text: "月下独酌酒", category: "意境", theme: "月亮" },
        { text: "月圆人未圆", category: "意境", theme: "月亮" },
        { text: "月色如水凉", category: "意境", theme: "月亮" },
        { text: "望月思故人", category: "意境", theme: "月亮" },
        { text: "月影伴孤灯", category: "意境", theme: "月亮" },
        { text: "月光抚伤痕", category: "意境", theme: "月亮" },
        { text: "月夜寄相思", category: "意境", theme: "月亮" },
        { text: "明月几时有", category: "意境", theme: "月亮" },
        { text: "月下花前人", category: "意境", theme: "月亮" },
        { text: "月光织梦境", category: "意境", theme: "月亮" },
        { text: "月圆夜未央", category: "意境", theme: "月亮" },
        { text: "月色染青丝", category: "意境", theme: "月亮" },
        { text: "月光诉衷肠", category: "意境", theme: "月亮" },
        { text: "月影成双对", category: "意境", theme: "月亮" },
        { text: "月下许心愿", category: "意境", theme: "月亮" },
        { text: "月光吻脸颊", category: "意境", theme: "月亮" },
        { text: "月夜听风吟", category: "意境", theme: "月亮" },
        { text: "明月照归途", category: "意境", theme: "月亮" },

        // ===== 夜晚主题 =====
        { text: "灯火阑珊处", category: "意境", theme: "夜晚" },
        { text: "夜色温柔时", category: "意境", theme: "夜晚" },
        { text: "深夜未眠人", category: "意境", theme: "夜晚" },
        { text: "夜幕降临时", category: "意境", theme: "夜晚" },
        { text: "霓虹映街角", category: "意境", theme: "夜晚" },
        { text: "夜风拂面过", category: "意境", theme: "夜晚" },
        { text: "夜色藏心事", category: "意境", theme: "夜晚" },
        { text: "午夜钟声起", category: "意境", theme: "夜晚" },
        { text: "夜雨敲窗棂", category: "意境", theme: "夜晚" },
        { text: "夜色如墨染", category: "意境", theme: "夜晚" },
        { text: "夜深人静时", category: "意境", theme: "夜晚" },
        { text: "夜莺啼血泪", category: "意境", theme: "夜晚" },
        { text: "夜路独自走", category: "意境", theme: "夜晚" },
        { text: "夜色掩泪痕", category: "意境", theme: "夜晚" },
        { text: "夜梦醒时分", category: "意境", theme: "夜晚" },
        { text: "夜话到天明", category: "意境", theme: "夜晚" },
        { text: "夜色醉人心", category: "意境", theme: "夜晚" },
        { text: "夜雨寄北窗", category: "意境", theme: "夜晚" },
        { text: "夜风送花香", category: "意境", theme: "夜晚" },
        { text: "夜色笼轻纱", category: "意境", theme: "夜晚" },

        // ===== 思念主题 =====
        { text: "思念已成疾", category: "意境", theme: "思念" },
        { text: "天涯共此时", category: "意境", theme: "思念" },
        { text: "此情无计可", category: "意境", theme: "思念" },
        { text: "才下眉头去", category: "意境", theme: "思念" },
        { text: "却上心头来", category: "意境", theme: "思念" },
        { text: "思君如满月", category: "意境", theme: "思念" },
        { text: "念你成习惯", category: "意境", theme: "思念" },
        { text: "相思入骨髓", category: "意境", theme: "思念" },
        { text: "想念化作风", category: "意境", theme: "思念" },
        { text: "思念寄云端", category: "意境", theme: "思念" },
        { text: "思君令人老", category: "意境", theme: "思念" },
        { text: "念旧情难舍", category: "意境", theme: "思念" },
        { text: "相思河畔立", category: "意境", theme: "思念" },
        { text: "思念如潮涌", category: "意境", theme: "思念" },
        { text: "念你三千遍", category: "意境", theme: "思念" },
        { text: "思君不见君", category: "意境", theme: "思念" },
        { text: "念旧梦难圆", category: "意境", theme: "思念" },
        { text: "相思写成诗", category: "意境", theme: "思念" },
        { text: "思念随风散", category: "意境", theme: "思念" },
        { text: "念你在心间", category: "意境", theme: "思念" },

        // ===== 爱情主题 =====
        { text: "爱如潮水涌", category: "意境", theme: "爱情" },
        { text: "此情可待成", category: "意境", theme: "爱情" },
        { text: "情深缘浅时", category: "意境", theme: "爱情" },
        { text: "山有木兮卿", category: "意境", theme: "爱情" },
        { text: "心悦君兮知", category: "意境", theme: "爱情" },
        { text: "春风十里不", category: "意境", theme: "爱情" },
        { text: "如你颜如初", category: "意境", theme: "爱情" },
        { text: "两情若是久", category: "意境", theme: "爱情" },
        { text: "又岂在朝暮", category: "意境", theme: "爱情" },
        { text: "爱情像首歌", category: "意境", theme: "爱情" },
        { text: "爱你如初见", category: "意境", theme: "爱情" },
        { text: "情深似海深", category: "意境", theme: "爱情" },
        { text: "爱意藏心底", category: "意境", theme: "爱情" },
        { text: "恋你成习惯", category: "意境", theme: "爱情" },
        { text: "爱情没有错", category: "意境", theme: "爱情" },
        { text: "爱你到永远", category: "意境", theme: "爱情" },
        { text: "情书寄给谁", category: "意境", theme: "爱情" },
        { text: "爱情像场梦", category: "意境", theme: "爱情" },
        { text: "恋曲唱不完", category: "意境", theme: "爱情" },
        { text: "爱情有归期", category: "意境", theme: "爱情" },

        // ===== 离别主题 =====
        { text: "执手相看泪", category: "意境", theme: "离别" },
        { text: "故人已远去", category: "意境", theme: "离别" },
        { text: "挥手自兹去", category: "意境", theme: "离别" },
        { text: "离歌响彻天", category: "意境", theme: "离别" },
        { text: "分别在今朝", category: "意境", theme: "离别" },
        { text: "离别不言语", category: "意境", theme: "离别" },
        { text: "转身即天涯", category: "意境", theme: "离别" },
        { text: "离愁别绪长", category: "意境", theme: "离别" },
        { text: "送君千里远", category: "意境", theme: "离别" },
        { text: "离别是常态", category: "意境", theme: "离别" },
        { text: "分手在雨季", category: "意境", theme: "离别" },
        { text: "离别后重逢", category: "意境", theme: "离别" },
        { text: "离人泪满襟", category: "意境", theme: "离别" },
        { text: "别后盼归期", category: "意境", theme: "离别" },
        { text: "离别成永恒", category: "意境", theme: "离别" },
        { text: "分离是为了", category: "意境", theme: "离别" },
        { text: "离别有归途", category: "意境", theme: "离别" },
        { text: "离歌还未唱", category: "意境", theme: "离别" },
        { text: "别后再相见", category: "意境", theme: "离别" },
        { text: "离别不悲伤", category: "意境", theme: "离别" },

        // ===== 青春主题 =====
        { text: "青春不散场", category: "意境", theme: "青春" },
        { text: "诗酒趁年华", category: "意境", theme: "青春" },
        { text: "不负少年心", category: "意境", theme: "青春" },
        { text: "归来仍少年", category: "意境", theme: "青春" },
        { text: "青春像首歌", category: "意境", theme: "青春" },
        { text: "年少轻狂时", category: "意境", theme: "青春" },
        { text: "青春有梦想", category: "意境", theme: "青春" },
        { text: "年轻没有输", category: "意境", theme: "青春" },
        { text: "青春不后悔", category: "意境", theme: "青春" },
        { text: "少年不知愁", category: "意境", theme: "青春" },
        { text: "青春正飞扬", category: "意境", theme: "青春" },
        { text: "年少有作为", category: "意境", theme: "青春" },
        { text: "青春像场雨", category: "意境", theme: "青春" },
        { text: "年轻要勇敢", category: "意境", theme: "青春" },
        { text: "青春不留白", category: "意境", theme: "青春" },
        { text: "少年追风去", category: "意境", theme: "青春" },
        { text: "青春有遗憾", category: "意境", theme: "青春" },
        { text: "年少梦未了", category: "意境", theme: "青春" },
        { text: "青春是资本", category: "意境", theme: "青春" },
        { text: "年轻正当时", category: "意境", theme: "青春" },

        // ===== 梦想主题 =====
        { text: "梦想在远方", category: "意境", theme: "梦想" },
        { text: "追梦不放弃", category: "意境", theme: "梦想" },
        { text: "理想照现实", category: "意境", theme: "梦想" },
        { text: "梦想要飞翔", category: "意境", theme: "梦想" },
        { text: "追梦路上人", category: "意境", theme: "梦想" },
        { text: "理想很丰满", category: "意境", theme: "梦想" },
        { text: "梦想会发光", category: "意境", theme: "梦想" },
        { text: "追梦无止境", category: "意境", theme: "梦想" },
        { text: "理想引方向", category: "意境", theme: "梦想" },
        { text: "梦想不遥远", category: "意境", theme: "梦想" },
        { text: "追梦趁年轻", category: "意境", theme: "梦想" },
        { text: "理想在心中", category: "意境", theme: "梦想" },
        { text: "梦想终实现", category: "意境", theme: "梦想" },
        { text: "追梦不回头", category: "意境", theme: "梦想" },
        { text: "理想如明灯", category: "意境", theme: "梦想" },
        { text: "梦想有力量", category: "意境", theme: "梦想" },
        { text: "追梦要坚持", category: "意境", theme: "梦想" },
        { text: "理想不熄灭", category: "意境", theme: "梦想" },
        { text: "梦想在招手", category: "意境", theme: "梦想" },
        { text: "追梦正当时", category: "意境", theme: "梦想" },

        // ===== 时光主题 =====
        { text: "时光慢些走", category: "意境", theme: "时光" },
        { text: "岁月静好时", category: "意境", theme: "时光" },
        { text: "往事随风去", category: "意境", theme: "时光" },
        { text: "时光不等人", category: "意境", theme: "时光" },
        { text: "岁月如梭过", category: "意境", theme: "时光" },
        { text: "时光留不住", category: "意境", theme: "时光" },
        { text: "岁月催人老", category: "意境", theme: "时光" },
        { text: "时光倒流梦", category: "意境", theme: "时光" },
        { text: "岁月如歌行", category: "意境", theme: "时光" },
        { text: "时光有记忆", category: "意境", theme: "时光" },
        { text: "岁月不饶人", category: "意境", theme: "时光" },
        { text: "时光荏苒过", category: "意境", theme: "时光" },
        { text: "岁月静安好", category: "意境", theme: "时光" },
        { text: "时光不留恋", category: "意境", theme: "时光" },
        { text: "岁月有痕迹", category: "意境", theme: "时光" },
        { text: "时光匆匆过", category: "意境", theme: "时光" },
        { text: "岁月如流水", category: "意境", theme: "时光" },
        { text: "时光有温度", category: "意境", theme: "时光" },
        { text: "岁月不回头", category: "意境", theme: "时光" },
        { text: "时光最公平", category: "意境", theme: "时光" },

        // ===== 自然主题 =====
        { text: "风吹过耳畔", category: "意境", theme: "自然" },
        { text: "花开终有时", category: "意境", theme: "自然" },
        { text: "落叶知秋意", category: "意境", theme: "自然" },
        { text: "春雨润无声", category: "意境", theme: "自然" },
        { text: "夏日蝉鸣时", category: "意境", theme: "自然" },
        { text: "秋风扫落叶", category: "意境", theme: "自然" },
        { text: "冬雪覆大地", category: "意境", theme: "自然" },
        { text: "山水有相逢", category: "意境", theme: "自然" },
        { text: "草木知春意", category: "意境", theme: "自然" },
        { text: "花香飘万里", category: "意境", theme: "自然" },
        { text: "鸟语报春来", category: "意境", theme: "自然" },
        { text: "溪流唱欢歌", category: "意境", theme: "自然" },
        { text: "山间有清风", category: "意境", theme: "自然" },
        { text: "海上生明月", category: "意境", theme: "自然" },
        { text: "林间听鸟鸣", category: "意境", theme: "自然" },
        { text: "田野望金黄", category: "意境", theme: "自然" },
        { text: "云卷云舒时", category: "意境", theme: "自然" },
        { text: "潮起潮落间", category: "意境", theme: "自然" },
        { text: "日出东方红", category: "意境", theme: "自然" },
        { text: "日落西山头", category: "意境", theme: "自然" },

        // ===== 孤独主题 =====
        { text: "独坐敬亭山", category: "意境", theme: "孤独" },
        { text: "举杯邀明月", category: "意境", theme: "孤独" },
        { text: "对影成三人", category: "意境", theme: "孤独" },
        { text: "孤独是常态", category: "意境", theme: "孤独" },
        { text: "一个人走路", category: "意境", theme: "孤独" },
        { text: "寂寞如影子", category: "意境", theme: "孤独" },
        { text: "孤独有自由", category: "意境", theme: "孤独" },
        { text: "独处也美好", category: "意境", theme: "孤独" },
        { text: "孤单不孤独", category: "意境", theme: "孤独" },
        { text: "孤独成习惯", category: "意境", theme: "孤独" },
        { text: "寂寞有声音", category: "意境", theme: "孤独" },
        { text: "孤独是礼物", category: "意境", theme: "孤独" },
        { text: "一个人吃饭", category: "意境", theme: "孤独" },
        { text: "寂寞写日记", category: "意境", theme: "孤独" },
        { text: "孤独听雨声", category: "意境", theme: "孤独" },
        { text: "一个人旅行", category: "意境", theme: "孤独" },
        { text: "寂寞看花开", category: "意境", theme: "孤独" },
        { text: "孤独品茶香", category: "意境", theme: "孤独" },
        { text: "一个人成长", category: "意境", theme: "孤独" },
        { text: "寂寞也美丽", category: "意境", theme: "孤独" },

        // ===== 希望主题 =====
        { text: "未来皆可期", category: "意境", theme: "希望" },
        { text: "希望如曙光", category: "意境", theme: "希望" },
        { text: "明天会更好", category: "意境", theme: "希望" },
        { text: "希望在前方", category: "意境", theme: "希望" },
        { text: "相信有奇迹", category: "意境", theme: "希望" },
        { text: "希望不熄灭", category: "意境", theme: "希望" },
        { text: "未来有光芒", category: "意境", theme: "希望" },
        { text: "希望在心中", category: "意境", theme: "希望" },
        { text: "明天有阳光", category: "意境", theme: "希望" },
        { text: "希望在转角", category: "意境", theme: "希望" },
        { text: "相信爱存在", category: "意境", theme: "希望" },
        { text: "希望如星辰", category: "意境", theme: "希望" },
        { text: "未来不遥远", category: "意境", theme: "希望" },
        { text: "希望有力量", category: "意境", theme: "希望" },
        { text: "明天是新的", category: "意境", theme: "希望" },
        { text: "希望引方向", category: "意境", theme: "希望" },
        { text: "相信会实现", category: "意境", theme: "希望" },
        { text: "希望如春风", category: "意境", theme: "希望" },
        { text: "未来可塑造", category: "意境", theme: "希望" },
        { text: "希望永不灭", category: "意境", theme: "希望" },

        // ===== 回忆主题 =====
        { text: "回忆是首歌", category: "意境", theme: "回忆" },
        { text: "往事如烟散", category: "意境", theme: "回忆" },
        { text: "记忆有温度", category: "意境", theme: "回忆" },
        { text: "回忆很美好", category: "意境", theme: "回忆" },
        { text: "往事不回头", category: "意境", theme: "回忆" },
        { text: "记忆会褪色", category: "意境", theme: "回忆" },
        { text: "回忆有画面", category: "意境", theme: "回忆" },
        { text: "往事随风逝", category: "意境", theme: "回忆" },
        { text: "记忆藏心底", category: "意境", theme: "回忆" },
        { text: "回忆有香味", category: "意境", theme: "回忆" },
        { text: "往事如电影", category: "意境", theme: "回忆" },
        { text: "记忆有声音", category: "意境", theme: "回忆" },
        { text: "回忆是财富", category: "意境", theme: "回忆" },
        { text: "往事不重来", category: "意境", theme: "回忆" },
        { text: "记忆最珍贵", category: "意境", theme: "回忆" },
        { text: "回忆有颜色", category: "意境", theme: "回忆" },
        { text: "往事如昨日", category: "意境", theme: "回忆" },
        { text: "记忆不会忘", category: "意境", theme: "回忆" },
        { text: "回忆是养分", category: "意境", theme: "回忆" },
        { text: "往事成故事", category: "意境", theme: "回忆" },

        // ===== 人生主题 =====
        { text: "人生若初见", category: "意境", theme: "人生" },
        { text: "人生得意时", category: "意境", theme: "人生" },
        { text: "须尽欢莫停", category: "意境", theme: "人生" },
        { text: "天生我材必", category: "意境", theme: "人生" },
        { text: "千金散尽还", category: "意境", theme: "人生" },
        { text: "人生如戏演", category: "意境", theme: "人生" },
        { text: "人生有起伏", category: "意境", theme: "人生" },
        { text: "人生有悲欢", category: "意境", theme: "人生" },
        { text: "人生有离合", category: "意境", theme: "人生" },
        { text: "人生有得失", category: "意境", theme: "人生" },
        { text: "人生如逆旅", category: "意境", theme: "人生" },
        { text: "人生有遗憾", category: "意境", theme: "人生" },
        { text: "人生有精彩", category: "意境", theme: "人生" },
        { text: "人生有选择", category: "意境", theme: "人生" },
        { text: "人生有转折", category: "意境", theme: "人生" },
        { text: "人生有终点", category: "意境", theme: "人生" },
        { text: "人生有起点", category: "意境", theme: "人生" },
        { text: "人生有风景", category: "意境", theme: "人生" },
        { text: "人生有故事", category: "意境", theme: "人生" },
        { text: "人生有意义", category: "意境", theme: "人生" },

        // ===== 季节主题 =====
        { text: "春暖花开时", category: "意境", theme: "季节" },
        { text: "夏日炎炎日", category: "意境", theme: "季节" },
        { text: "秋高气爽天", category: "意境", theme: "季节" },
        { text: "冬雪皑皑白", category: "意境", theme: "季节" },
        { text: "春雨细如丝", category: "意境", theme: "季节" },
        { text: "夏荷映日红", category: "意境", theme: "季节" },
        { text: "秋月照人间", category: "意境", theme: "季节" },
        { text: "冬梅傲雪开", category: "意境", theme: "季节" },
        { text: "春风拂面暖", category: "意境", theme: "季节" },
        { text: "夏雨润心田", category: "意境", theme: "季节" },
        { text: "秋风扫落叶", category: "意境", theme: "季节" },
        { text: "冬阳暖人心", category: "意境", theme: "季节" },
        { text: "春花秋月夜", category: "意境", theme: "季节" },
        { text: "夏夜星满天", category: "意境", theme: "季节" },
        { text: "秋叶铺满地", category: "意境", theme: "季节" },
        { text: "冬雪兆丰年", category: "意境", theme: "季节" },
        { text: "春季万物生", category: "意境", theme: "季节" },
        { text: "夏日蝉声鸣", category: "意境", theme: "季节" },
        { text: "秋天收获季", category: "意境", theme: "季节" },
        { text: "冬天蓄势时", category: "意境", theme: "季节" },

        // ===== 祝福主题 =====
        { text: "愿你被温柔", category: "意境", theme: "祝福" },
        { text: "愿你三冬暖", category: "意境", theme: "祝福" },
        { text: "愿你春不寒", category: "意境", theme: "祝福" },
        { text: "愿你天黑有", category: "意境", theme: "祝福" },
        { text: "下雨有伞伴", category: "意境", theme: "祝福" },
        { text: "愿你路上有", category: "意境", theme: "祝福" },
        { text: "良人永相伴", category: "意境", theme: "祝福" },
        { text: "愿你被世界", category: "意境", theme: "祝福" },
        { text: "温柔以待之", category: "意境", theme: "祝福" },
        { text: "愿你有前程", category: "意境", theme: "祝福" },
        { text: "可奔赴远方", category: "意境", theme: "祝福" },
        { text: "愿你有岁月", category: "意境", theme: "祝福" },
        { text: "可回首往事", category: "意境", theme: "祝福" },
        { text: "愿你有故人", category: "意境", theme: "祝福" },
        { text: "可把酒言欢", category: "意境", theme: "祝福" },
        { text: "愿你有梦想", category: "意境", theme: "祝福" },
        { text: "可勇敢追逐", category: "意境", theme: "祝福" },
        { text: "愿你有爱情", category: "意境", theme: "祝福" },
        { text: "可相伴到老", category: "意境", theme: "祝福" },
        { text: "愿你有健康", category: "意境", theme: "祝福" },

        // ===== 成长主题 =====
        { text: "世界以痛吻", category: "意境", theme: "成长" },
        { text: "我报之以歌", category: "意境", theme: "成长" },
        { text: "成长是必经", category: "意境", theme: "成长" },
        { text: "成长有代价", category: "意境", theme: "成长" },
        { text: "成长有收获", category: "意境", theme: "成长" },
        { text: "成长有痛苦", category: "意境", theme: "成长" },
        { text: "成长有快乐", category: "意境", theme: "成长" },
        { text: "成长有感悟", category: "意境", theme: "成长" },
        { text: "成长有蜕变", category: "意境", theme: "成长" },
        { text: "成长有遗憾", category: "意境", theme: "成长" },
        { text: "成长有惊喜", category: "意境", theme: "成长" },
        { text: "成长有朋友", category: "意境", theme: "成长" },
        { text: "成长有导师", category: "意境", theme: "成长" },
        { text: "成长有挫折", category: "意境", theme: "成长" },
        { text: "成长有成功", category: "意境", theme: "成长" },
        { text: "成长有故事", category: "意境", theme: "成长" },
        { text: "成长有回忆", category: "意境", theme: "成长" },
        { text: "成长有未来", category: "意境", theme: "成长" },
        { text: "成长有希望", category: "意境", theme: "成长" },
        { text: "成长有力量", category: "意境", theme: "成长" },

        // ===== 初心主题 =====
        { text: "不忘初心志", category: "意境", theme: "初心" },
        { text: "方得始终真", category: "意境", theme: "初心" },
        { text: "初心如磐石", category: "意境", theme: "初心" },
        { text: "初心如明灯", category: "意境", theme: "初心" },
        { text: "初心指方向", category: "意境", theme: "初心" },
        { text: "初心引前行", category: "意境", theme: "初心" },
        { text: "初心不改变", category: "意境", theme: "初心" },
        { text: "初心最珍贵", category: "意境", theme: "初心" },
        { text: "初心要守护", category: "意境", theme: "初心" },
        { text: "初心莫相忘", category: "意境", theme: "初心" },
        { text: "初心如少年", category: "意境", theme: "初心" },
        { text: "初心如清泉", category: "意境", theme: "初心" },
        { text: "初心如白纸", category: "意境", theme: "初心" },
        { text: "初心如星辰", category: "意境", theme: "初心" },
        { text: "初心如阳光", category: "意境", theme: "初心" },
        { text: "初心如春风", category: "意境", theme: "初心" },
        { text: "初心如花朵", category: "意境", theme: "初心" },
        { text: "初心如海洋", category: "意境", theme: "初心" },
        { text: "初心如高山", category: "意境", theme: "初心" },
        { text: "初心如大地", category: "意境", theme: "初心" },

        // ===== 缘分主题 =====
        { text: "相逢即是缘", category: "意境", theme: "缘分" },
        { text: "缘分天注定", category: "意境", theme: "缘分" },
        { text: "缘来缘去时", category: "意境", theme: "缘分" },
        { text: "缘浅奈何天", category: "意境", theme: "缘分" },
        { text: "缘深共白头", category: "意境", theme: "缘分" },
        { text: "缘分有定数", category: "意境", theme: "缘分" },
        { text: "缘分不可求", category: "意境", theme: "缘分" },
        { text: "缘分要珍惜", category: "意境", theme: "缘分" },
        { text: "缘分如流水", category: "意境", theme: "缘分" },
        { text: "缘分如风云", category: "意境", theme: "缘分" },
        { text: "缘分如梦幻", category: "意境", theme: "缘分" },
        { text: "缘分如泡影", category: "意境", theme: "缘分" },
        { text: "缘分如朝露", category: "意境", theme: "缘分" },
        { text: "缘分如彩虹", category: "意境", theme: "缘分" },
        { text: "缘分如星辰", category: "意境", theme: "缘分" },
        { text: "缘分有聚散", category: "意境", theme: "缘分" },
        { text: "缘分有始终", category: "意境", theme: "缘分" },
        { text: "缘分有因果", category: "意境", theme: "缘分" },
        { text: "缘分有轮回", category: "意境", theme: "缘分" },
        { text: "缘分有奇迹", category: "意境", theme: "缘分" },

        // ===== 承诺主题 =====
        { text: "此生不换矣", category: "意境", theme: "承诺" },
        { text: "承诺重千金", category: "意境", theme: "承诺" },
        { text: "承诺要兑现", category: "意境", theme: "承诺" },
        { text: "承诺不轻许", category: "意境", theme: "承诺" },
        { text: "承诺如磐石", category: "意境", theme: "承诺" },
        { text: "承诺如誓言", category: "意境", theme: "承诺" },
        { text: "承诺如契约", category: "意境", theme: "承诺" },
        { text: "承诺如约定", category: "意境", theme: "承诺" },
        { text: "承诺如合同", category: "意境", theme: "承诺" },
        { text: "承诺如保证", category: "意境", theme: "承诺" },
        { text: "承诺如担保", category: "意境", theme: "承诺" },
        { text: "承诺如保险", category: "意境", theme: "承诺" },
        { text: "承诺如守护", category: "意境", theme: "承诺" },
        { text: "承诺如陪伴", category: "意境", theme: "承诺" },
        { text: "承诺如等待", category: "意境", theme: "承诺" },
        { text: "承诺如坚持", category: "意境", theme: "承诺" },
        { text: "承诺如信任", category: "意境", theme: "承诺" },
        { text: "承诺如责任", category: "意境", theme: "承诺" },
        { text: "承诺如义务", category: "意境", theme: "承诺" },
        { text: "承诺如使命", category: "意境", theme: "承诺" },

        // ===== 遗憾主题 =====
        { text: "誓言随风散", category: "意境", theme: "遗憾" },
        { text: "遗憾是人生", category: "意境", theme: "遗憾" },
        { text: "遗憾有美丽", category: "意境", theme: "遗憾" },
        { text: "遗憾有价值", category: "意境", theme: "遗憾" },
        { text: "遗憾有教训", category: "意境", theme: "遗憾" },
        { text: "遗憾有成长", category: "意境", theme: "遗憾" },
        { text: "遗憾有收获", category: "意境", theme: "遗憾" },
        { text: "遗憾有感悟", category: "意境", theme: "遗憾" },
        { text: "遗憾有反思", category: "意境", theme: "遗憾" },
        { text: "遗憾有启示", category: "意境", theme: "遗憾" },
        { text: "遗憾有意义", category: "意境", theme: "遗憾" },
        { text: "遗憾有深度", category: "意境", theme: "遗憾" },
        { text: "遗憾有厚度", category: "意境", theme: "遗憾" },
        { text: "遗憾有温度", category: "意境", theme: "遗憾" },
        { text: "遗憾有色彩", category: "意境", theme: "遗憾" },
        { text: "遗憾有声音", category: "意境", theme: "遗憾" },
        { text: "遗憾有画面", category: "意境", theme: "遗憾" },
        { text: "遗憾有故事", category: "意境", theme: "遗憾" },
        { text: "遗憾有回忆", category: "意境", theme: "遗憾" },
        { text: "遗憾有青春", category: "意境", theme: "遗憾" },

        // ===== 陪伴主题 =====
        { text: "愿有人陪你", category: "意境", theme: "陪伴" },
        { text: "颠沛流离后", category: "意境", theme: "陪伴" },
        { text: "陪伴是最长", category: "意境", theme: "陪伴" },
        { text: "情的告白书", category: "意境", theme: "陪伴" },
        { text: "陪伴如阳光", category: "意境", theme: "陪伴" },
        { text: "陪伴如月光", category: "意境", theme: "陪伴" },
        { text: "陪伴如星光", category: "意境", theme: "陪伴" },
        { text: "陪伴如春风", category: "意境", theme: "陪伴" },
        { text: "陪伴如夏雨", category: "意境", theme: "陪伴" },
        { text: "陪伴如秋叶", category: "意境", theme: "陪伴" },
        { text: "陪伴如冬雪", category: "意境", theme: "陪伴" },
        { text: "陪伴如空气", category: "意境", theme: "陪伴" },
        { text: "陪伴如水般", category: "意境", theme: "陪伴" },
        { text: "陪伴如影子", category: "意境", theme: "陪伴" },
        { text: "陪伴如呼吸", category: "意境", theme: "陪伴" },
        { text: "陪伴如心跳", category: "意境", theme: "陪伴" },
        { text: "陪伴如脉搏", category: "意境", theme: "陪伴" },
        { text: "陪伴如生命", category: "意境", theme: "陪伴" },
        { text: "陪伴如爱情", category: "意境", theme: "陪伴" },
        { text: "陪伴如亲情", category: "意境", theme: "陪伴" },

        // ===== 寻觅主题 =====
        { text: "众里寻他度", category: "意境", theme: "寻觅" },
        { text: "蓦然回首时", category: "意境", theme: "寻觅" },
        { text: "那人却在灯", category: "意境", theme: "寻觅" },
        { text: "火阑珊之处", category: "意境", theme: "寻觅" },
        { text: "寻觅有方向", category: "意境", theme: "寻觅" },
        { text: "寻觅有目标", category: "意境", theme: "寻觅" },
        { text: "寻觅有希望", category: "意境", theme: "寻觅" },
        { text: "寻觅有结果", category: "意境", theme: "寻觅" },
        { text: "寻觅有收获", category: "意境", theme: "寻觅" },
        { text: "寻觅有惊喜", category: "意境", theme: "寻觅" },
        { text: "寻觅有意外", category: "意境", theme: "寻觅" },
        { text: "寻觅有缘分", category: "意境", theme: "寻觅" },
        { text: "寻觅有命运", category: "意境", theme: "寻觅" },
        { text: "寻觅有注定", category: "意境", theme: "寻觅" },
        { text: "寻觅有安排", category: "意境", theme: "寻觅" },
        { text: "寻觅有等待", category: "意境", theme: "寻觅" },
        { text: "寻觅有相遇", category: "意境", theme: "寻觅" },
        { text: "寻觅有重逢", category: "意境", theme: "寻觅" },
        { text: "寻觅有故事", category: "意境", theme: "寻觅" },
        { text: "寻觅有结局", category: "意境", theme: "寻觅" },

        // ===== 释怀主题 =====
        { text: "一笑泯恩仇", category: "意境", theme: "释怀" },
        { text: "释怀是放下", category: "意境", theme: "释怀" },
        { text: "释怀是解脱", category: "意境", theme: "释怀" },
        { text: "释怀是成长", category: "意境", theme: "释怀" },
        { text: "释怀是成熟", category: "意境", theme: "释怀" },
        { text: "释怀是智慧", category: "意境", theme: "释怀" },
        { text: "释怀是勇气", category: "意境", theme: "释怀" },
        { text: "释怀是力量", category: "意境", theme: "释怀" },
        { text: "释怀是自由", category: "意境", theme: "释怀" },
        { text: "释怀是轻松", category: "意境", theme: "释怀" },
        { text: "释怀是快乐", category: "意境", theme: "释怀" },
        { text: "释怀是幸福", category: "意境", theme: "释怀" },
        { text: "释怀是新生", category: "意境", theme: "释怀" },
        { text: "释怀是开始", category: "意境", theme: "释怀" },
        { text: "释怀是结束", category: "意境", theme: "释怀" },
        { text: "释怀是告别", category: "意境", theme: "释怀" },
        { text: "释怀是迎接", category: "意境", theme: "释怀" },
        { text: "释怀是拥抱", category: "意境", theme: "释怀" },
        { text: "释怀是原谅", category: "意境", theme: "释怀" },
        { text: "释怀是和解", category: "意境", theme: "释怀" },

        // ===== 珍惜主题 =====
        { text: "且行且珍惜", category: "意境", theme: "珍惜" },
        { text: "珍惜眼前人", category: "意境", theme: "珍惜" },
        { text: "珍惜当下时", category: "意境", theme: "珍惜" },
        { text: "珍惜拥有物", category: "意境", theme: "珍惜" },
        { text: "珍惜每分秒", category: "意境", theme: "珍惜" },
        { text: "珍惜每次遇", category: "意境", theme: "珍惜" },
        { text: "珍惜每份情", category: "意境", theme: "珍惜" },
        { text: "珍惜每段缘", category: "意境", theme: "珍惜" },
        { text: "珍惜每份爱", category: "意境", theme: "珍惜" },
        { text: "珍惜每份友", category: "意境", theme: "珍惜" },
        { text: "珍惜每份亲", category: "意境", theme: "珍惜" },
        { text: "珍惜每份恩", category: "意境", theme: "珍惜" },
        { text: "珍惜每份情", category: "意境", theme: "珍惜" },
        { text: "珍惜每份义", category: "意境", theme: "珍惜" },
        { text: "珍惜每份信", category: "意境", theme: "珍惜" },
        { text: "珍惜每份诺", category: "意境", theme: "珍惜" },
        { text: "珍惜每份约", category: "意境", theme: "珍惜" },
        { text: "珍惜每份定", category: "意境", theme: "珍惜" },
        { text: "珍惜每份盟", category: "意境", theme: "珍惜" },
        { text: "珍惜每份誓", category: "意境", theme: "珍惜" },

        // ===== 命运主题 =====
        { text: "命运有安排", category: "意境", theme: "命运" },
        { text: "命运有定数", category: "意境", theme: "命运" },
        { text: "命运有转折", category: "意境", theme: "命运" },
        { text: "命运有起伏", category: "意境", theme: "命运" },
        { text: "命运有高低", category: "意境", theme: "命运" },
        { text: "命运有顺逆", category: "意境", theme: "命运" },
        { text: "命运有悲欢", category: "意境", theme: "命运" },
        { text: "命运有离合", category: "意境", theme: "命运" },
        { text: "命运有得失", category: "意境", theme: "命运" },
        { text: "命运有成败", category: "意境", theme: "命运" },
        { text: "命运有荣辱", category: "意境", theme: "命运" },
        { text: "命运有兴衰", category: "意境", theme: "命运" },
        { text: "命运有生死", category: "意境", theme: "命运" },
        { text: "命运有轮回", category: "意境", theme: "命运" },
        { text: "命运有因果", category: "意境", theme: "命运" },
        { text: "命运有报应", category: "意境", theme: "命运" },
        { text: "命运有缘分", category: "意境", theme: "命运" },
        { text: "命运有注定", category: "意境", theme: "命运" },
        { text: "命运有选择", category: "意境", theme: "命运" },
        { text: "命运有改变", category: "意境", theme: "命运" },

        // ===== 乐观主题 =====
        { text: "乐观面对生", category: "意境", theme: "乐观" },
        { text: "乐观有阳光", category: "意境", theme: "乐观" },
        { text: "乐观有希望", category: "意境", theme: "乐观" },
        { text: "乐观有力量", category: "意境", theme: "乐观" },
        { text: "乐观有勇气", category: "意境", theme: "乐观" },
        { text: "乐观有信心", category: "意境", theme: "乐观" },
        { text: "乐观有智慧", category: "意境", theme: "乐观" },
        { text: "乐观有快乐", category: "意境", theme: "乐观" },
        { text: "乐观有幸福", category: "意境", theme: "乐观" },
        { text: "乐观有健康", category: "意境", theme: "乐观" },
        { text: "乐观有友谊", category: "意境", theme: "乐观" },
        { text: "乐观有爱情", category: "意境", theme: "乐观" },
        { text: "乐观有亲情", category: "意境", theme: "乐观" },
        { text: "乐观有事业", category: "意境", theme: "乐观" },
        { text: "乐观有梦想", category: "意境", theme: "乐观" },
        { text: "乐观有追求", category: "意境", theme: "乐观" },
        { text: "乐观有目标", category: "意境", theme: "乐观" },
        { text: "乐观有方向", category: "意境", theme: "乐观" },
        { text: "乐观有动力", category: "意境", theme: "乐观" },
        { text: "乐观有未来", category: "意境", theme: "乐观" }
    ],

    // 歌词片段库（扩充到 200+ 条）
    lyrics: [
        // ===== 周杰伦 =====
        { text: "天青色等烟雨，而我在等你", source: "周杰伦《青花瓷》", category: "古典" },
        { text: "炊烟袅袅升起，隔江千万里", source: "周杰伦《青花瓷》", category: "意境" },
        { text: "明明就，他比较温柔，也许他能给你更多", source: "周杰伦《明明就》", category: "失恋" },
        { text: "不用抉择，我会自动变朋友", source: "周杰伦《明明就》", category: "释怀" },
        { text: "我想就这样牵着你的手不放开", source: "周杰伦《简单爱》", category: "甜蜜" },
        { text: "爱能不能够永远单纯没有悲哀", source: "周杰伦《简单爱》", category: "期待" },
        { text: "听妈妈的话，别让她受伤", source: "周杰伦《听妈妈的话》", category: "亲情" },
        { text: "想快快长大，才能保护她", source: "周杰伦《听妈妈的话》", category: "成长" },
        { text: "你说你有点难追，想让我知难而退", source: "周杰伦《告白气球》", category: "俏皮" },
        { text: "礼物不需挑最贵，只要香榭的落叶", source: "周杰伦《告白气球》", category: "浪漫" },
        { text: "最美的不是下雨天，是曾与你躲过雨的屋檐", source: "周杰伦《不能说的秘密》", category: "回忆" },
        { text: "我接着写，把永远爱你写进诗的结尾", source: "周杰伦《一路向北》", category: "爱情" },
        { text: "雨下整夜，我的爱溢出就像雨水", source: "周杰伦《七里香》", category: "爱情" },
        { text: "窗台蝴蝶，像诗里纷飞的美丽章节", source: "周杰伦《七里香》", category: "诗意" },
        { text: "故事的小黄花，从出生那年就飘着", source: "周杰伦《晴天》", category: "回忆" },
        { text: "从前从前，有个人爱你很久", source: "周杰伦《晴天》", category: "怀念" },
        { text: "而我已经分不清，你是友情还是错过的爱情", source: "周杰伦《蒲公英的约定》", category: "迷茫" },
        { text: "一起长大的约定，那样真心", source: "周杰伦《蒲公英的约定》", category: "青春" },
        { text: "为你弹奏萧邦的夜曲，纪念我死去的爱情", source: "周杰伦《夜曲》", category: "悼念" },
        { text: "而我为你隐姓埋名，在月光下弹琴", source: "周杰伦《夜曲》", category: "守护" },
        { text: "转身离开，分手说不出来", source: "周杰伦《珊瑚海》", category: "离别" },
        { text: "海鸟跟鱼相爱，只是一场意外", source: "周杰伦《珊瑚海》", category: "遗憾" },
        { text: "我一路向北，离开有你的季节", source: "周杰伦《一路向北》", category: "离开" },
        { text: "你说你好累，已无法再爱上谁", source: "周杰伦《一路向北》", category: "疲惫" },
        { text: "能不能给我一首歌的时间，把故事听到最后才说再见", source: "周杰伦《给我一首歌的时间》", category: "挽留" },
        { text: "你送我的眼泪，让我留在雨天", source: "周杰伦《给我一首歌的时间》", category: "伤感" },
        { text: "菊花残，满地伤，你的笑容已泛黄", source: "周杰伦《菊花台》", category: "古典" },
        { text: "花落人断肠，我心事静静躺", source: "周杰伦《菊花台》", category: "忧伤" },
        { text: "梦醒后，我指尖抚过的琴身雕刻的龙纹", source: "周杰伦《龙拳》", category: "中国风" },
        { text: "我右拳打开了天，化身为龙", source: "周杰伦《龙拳》", category: "气势" },

        // ===== 林俊杰 =====
        { text: "确认过眼神，我遇上对的人", source: "林俊杰《醉赤壁》", category: "爱情" },
        { text: "我策马出征，马蹄声如泪奔", source: "林俊杰《醉赤壁》", category: "古典" },
        { text: "圈圈圆圆圈圈，天天年年天天的我", source: "林俊杰《江南》", category: "思念" },
        { text: "深深看你的脸，想起的温柔满脸的温柔的脸", source: "林俊杰《江南》", category: "深情" },
        { text: "不懂爱恨情愁煎熬的我们", source: "林俊杰《江南》", category: "青春" },
        { text: "都以为相爱就像风云的善变", source: "林俊杰《江南》", category: "感悟" },
        { text: "修炼爱情的心酸，我们这些努力不简单", source: "林俊杰《修炼爱情》", category: "成长" },
        { text: "快乐炼成泪水，是一种勇敢", source: "林俊杰《修炼爱情》", category: "坚强" },
        { text: "几年前的幻想，几年后的原谅", source: "林俊杰《修炼爱情》", category: "释怀" },
        { text: "为一张脸去养一身伤", source: "林俊杰《修炼爱情》", category: "执着" },
        { text: "别讲想念我，我会受不了这样", source: "林俊杰《她说》", category: "伤感" },
        { text: "等不到天黑，烟火不会太完美", source: "林俊杰《她说》", category: "遗憾" },
        { text: "回忆烧成灰，还是等不到结尾", source: "林俊杰《她说》", category: "绝望" },
        { text: "我怀念的是无话不说，我怀念的是一起做梦", source: "林俊杰《我怀念的》", category: "怀念" },
        { text: "我怀念的是争吵以后，还是想要爱你的冲动", source: "林俊杰《我怀念的》", category: "爱情" },
        { text: "谁还记得是谁先说永远的爱我", source: "林俊杰《记得》", category: "回忆" },
        { text: "以前的一句话，是我们以后的伤口", source: "林俊杰《记得》", category: "伤痛" },
        { text: "我要对全世界宣布，旧的爱已落幕", source: "林俊杰《宣布》", category: "告别" },
        { text: "新的爱正在揭幕，你是我最瞩目的演出", source: "林俊杰《宣布》", category: "开始" },
        { text: "黑夜问白天，能不能赦免灰色的人间", source: "林俊杰《黑夜问白天》", category: "救赎" },

        // ===== 陈奕迅 =====
        { text: "如果那两个字没有颤抖，我不会发现我难受", source: "陈奕迅《十年》", category: "离别" },
        { text: "怎么说出口，也不过是分手", source: "陈奕迅《十年》", category: "痛苦" },
        { text: "十年之前，我不认识你，你不属于我", source: "陈奕迅《十年》", category: "陌生" },
        { text: "我们还是一样，陪在一个陌生人左右", source: "陈奕迅《十年》", category: "缘分" },
        { text: "我来到你的城市，走过你来时的路", source: "陈奕迅《好久不见》", category: "怀念" },
        { text: "想像你仍会，带着笑脸迎接我的出现", source: "陈奕迅《好久不见》", category: "期待" },
        { text: "得不到的永远在骚动，被偏爱的都有恃无恐", source: "陈奕迅《红玫瑰》", category: "人性" },
        { text: "玫瑰的红，容易受伤的梦", source: "陈奕迅《红玫瑰》", category: "爱情" },
        { text: "握在手中却流失于指缝，又落空", source: "陈奕迅《红玫瑰》", category: "无奈" },
        { text: "我爱你不关风月，我明了你会懂我", source: "陈奕迅《稳稳的幸福》", category: "深情" },
        { text: "我要稳稳的幸福，能用双手去碰触", source: "陈奕迅《稳稳的幸福》", category: "渴望" },
        { text: "每次伸手入怀中，有你的温度", source: "陈奕迅《稳稳的幸福》", category: "温暖" },
        { text: "爱情转移，把一个人的温暖转移到另一个的胸膛", source: "陈奕迅《爱情转移》", category: "释怀" },
        { text: "让上次犯的错，反省出梦想", source: "陈奕迅《爱情转移》", category: "成长" },
        { text: "每个人都是这样，享受过提心吊胆", source: "陈奕迅《爱情转移》", category: "共鸣" },
        { text: "才拒绝做爱情待罪的羔羊", source: "陈奕迅《爱情转移》", category: "觉醒" },
        { text: "孤独患者，自我拉扯，外向的孤独患者有何不可", source: "陈奕迅《孤独患者》", category: "孤独" },
        { text: "活像个孤独患者，自我拉扯", source: "陈奕迅《孤独患者》", category: "挣扎" },
        { text: "外向的孤独患者，有何不可", source: "陈奕迅《孤独患者》", category: "自嘲" },
        { text: "我多么想和你见一面，看看你最近改变", source: "陈奕迅《好久不见》", category: "思念" },

        // ===== 五月天 =====
        { text: "我和我最后的倔强，握紧双手绝对不放", source: "五月天《倔强》", category: "坚持" },
        { text: "下一站是不是天堂，就算失望不能绝望", source: "五月天《倔强》", category: "希望" },
        { text: "我就是我自己的神，在我活的地方", source: "五月天《倔强》", category: "自信" },
        { text: "逆风的方向，更适合飞翔", source: "五月天《倔强》", category: "励志" },
        { text: "我不怕千万人阻挡，只怕自己投降", source: "五月天《倔强》", category: "勇气" },
        { text: "当我和世界不一样，那就让我不一样", source: "五月天《倔强》", category: "个性" },
        { text: "坚持对我来说就是以刚克刚", source: "五月天《倔强》", category: "信念" },
        { text: "如果骄傲没被现实大海冷冷拍下", source: "五月天《倔强》", category: "挫折" },
        { text: "又怎会懂得要多努力，才走得到远方", source: "五月天《倔强》", category: "奋斗" },
        { text: "如果梦想不曾坠落悬崖，千钧一发", source: "五月天《倔强》", category: "危险" },
        { text: "又怎会晓得执着的人，拥有隐形翅膀", source: "五月天《倔强》", category: "力量" },
        { text: "不打扰是我的温柔", source: "五月天《温柔》", category: "成全" },
        { text: "不知道，不明了，不想要，为什么我的心", source: "五月天《温柔》", category: "迷茫" },
        { text: "明明说好的永远，怎么变成了再也不见", source: "五月天《突然好想你》", category: "遗憾" },
        { text: "突然好想你，你会在哪里，过得快乐或委屈", source: "五月天《突然好想你》", category: "思念" },
        { text: "最怕空气突然安静，最怕朋友突然的关心", source: "五月天《突然好想你》", category: "敏感" },
        { text: "最怕回忆突然翻滚绞痛着不平息", source: "五月天《突然好想你》", category: "痛苦" },
        { text: "最怕突然听到你的消息", source: "五月天《突然好想你》", category: "害怕" },
        { text: "那一年我们像浪花汹涌向前", source: "五月天《干杯》", category: "青春" },
        { text: "浪花这朵，浪花那朵，终究还是汇流成海", source: "五月天《干杯》", category: "成长" },

        // ===== 苏打绿 =====
        { text: "我好想你，开了灯又关掉，我好想你", source: "苏打绿《我好想你》", category: "思念" },
        { text: "我不愿让你一个人，一个人在人海浮沉", source: "五月天《我不愿让你一个人》", category: "关心" },
        { text: "我不愿你独自走过，风雨的时分", source: "五月天《我不愿让你一个人》", category: "守护" },
        { text: "小情歌，这是一首简单的小情歌", source: "苏打绿《小情歌》", category: "甜蜜" },
        { text: "唱着人们心肠的曲折，我想我很快乐", source: "苏打绿《小情歌》", category: "满足" },
        { text: "当有你的温热，脚边的空气转了", source: "苏打绿《小情歌》", category: "幸福" },
        { text: "你知道就算大雨让这座城市颠倒", source: "苏打绿《小情歌》", category: "承诺" },
        { text: "我会给你怀抱，忍受狂风暴雨的喧嚣", source: "苏打绿《小情歌》", category: "守护" },
        { text: "天上风筝在天上飞，地上人儿在地上追", source: "苏打绿《无与伦比的美丽》", category: "自由" },
        { text: "你若担心你不能飞，你有我的蝴蝶", source: "苏打绿《无与伦比的美丽》", category: "鼓励" },
        { text: "你形容我是这个世界上，无与伦比的美丽", source: "苏打绿《无与伦比的美丽》", category: "赞美" },
        { text: "我知道你才是这世界上，无与伦比的美丽", source: "苏打绿《无与伦比的美丽》", category: "爱情" },
        { text: "当你需要个夏天，我会拼了命努力", source: "苏打绿《无与伦比的美丽》", category: "付出" },
        { text: "当危险猛兽靠近，我会为你挡风雨", source: "苏打绿《无与伦比的美丽》", category: "保护" },

        // ===== 毛不易 =====
        { text: "像我这样优秀的人，本该灿烂过一生", source: "毛不易《像我这样的人》", category: "自嘲" },
        { text: "怎么二十多年到头来，还在人海里浮沉", source: "毛不易《像我这样的人》", category: "迷茫" },
        { text: "像我这样迷茫的人，茫茫人海里孤孤单单", source: "毛不易《像我这样的人》", category: "孤独" },
        { text: "寻寻觅觅寻不到活着的证据", source: "毛不易《像我这样的人》", category: "空虚" },
        { text: "都市的柏油路太硬，踩不出足迹", source: "毛不易《像我这样的人》", category: "无奈" },
        { text: "骄傲无知的现代人，不知道珍惜", source: "毛不易《像我这样的人》", category: "批判" },
        { text: "那一片白云总会被吹散，不知去向", source: "毛不易《像我这样的人》", category: "失落" },
        { text: "借我十年，借我亡命天涯的勇敢", source: "毛不易《借》", category: "渴望" },
        { text: "借我说得出口的旦旦誓言", source: "毛不易《借》", category: "承诺" },
        { text: "借我孤绝如初见，借我不惧碾压的鲜活", source: "毛不易《借》", category: "初心" },
        { text: "借我生猛与莽撞，不问明天", source: "毛不易《借》", category: "青春" },
        { text: "一杯敬朝阳，一杯敬月光", source: "毛不易《消愁》", category: "释怀" },
        { text: "唤醒我的向往，温柔了寒窗", source: "毛不易《消愁》", category: "希望" },
        { text: "于是可以不回头地逆风飞翔", source: "毛不易《消愁》", category: "勇敢" },
        { text: "不怕心头有雨，眼底有霜", source: "毛不易《消愁》", category: "坚强" },
        { text: "一杯敬故乡，一杯敬远方", source: "毛不易《消愁》", category: "思念" },
        { text: "守着我的善良，催着我成长", source: "毛不易《消愁》", category: "成长" },
        { text: "所以南北的路从此不再漫长", source: "毛不易《消愁》", category: "释然" },
        { text: "灵魂不再无处安放", source: "毛不易《消愁》", category: "归宿" },

        // ===== 薛之谦 =====
        { text: "该配合你演出的我演视而不见", source: "薛之谦《演员》", category: "无奈" },
        { text: "在逼一个最爱你的人即兴表演", source: "薛之谦《演员》", category: "痛苦" },
        { text: "什么时候我们开始收起了底线", source: "薛之谦《演员》", category: "反思" },
        { text: "顺应时代的改变看那些拙劣的表演", source: "薛之谦《演员》", category: "讽刺" },
        { text: "可你曾经那么爱我干嘛演出细节", source: "薛之谦《演员》", category: "质问" },
        { text: "我该变成什么样子才能延缓厌倦", source: "薛之谦《演员》", category: "挣扎" },
        { text: "原来当爱放下防备后的这些那些", source: "薛之谦《演员》", category: "领悟" },
        { text: "才是考验", source: "薛之谦《演员》", category: "真相" },
        { text: "我好像在哪见过你，在和你分开后", source: "薛之谦《我好像在哪见过你》", category: "似曾相识" },
        { text: "熟悉的那条路，一个人走", source: "薛之谦《我好像在哪见过你》", category: "孤独" },
        { text: "你还要我怎样，要怎样", source: "薛之谦《你还要我怎样》", category: "无奈" },
        { text: "你突然来的短信就够我悲伤", source: "薛之谦《你还要我怎样》", category: "伤感" },
        { text: "我没能力遗忘，你不用提醒我", source: "薛之谦《你还要我怎样》", category: "痛苦" },
        { text: "哪怕结局是注定，我依然愿意", source: "薛之谦《你还要我怎样》", category: "执着" },
        { text: "丑八怪，能否别把灯打开", source: "薛之谦《丑八怪》", category: "自卑" },
        { text: "我要的爱，出没在漆黑一片的舞台", source: "薛之谦《丑八怪》", category: "渴望" },
        { text: "丑八怪，在这暧昧的时代", source: "薛之谦《丑八怪》", category: "孤独" },
        { text: "我的存在，像怪胎", source: "薛之谦《丑八怪》", category: "自嘲" },

        // ===== 李荣浩 =====
        { text: "假如我年少有为不自卑，懂得什么是珍贵", source: "李荣浩《年少有为》", category: "遗憾" },
        { text: "那些美梦，没给你，我一生有愧", source: "李荣浩《年少有为》", category: "愧疚" },
        { text: "假如我年少有为，知进退", source: "李荣浩《年少有为》", category: "反思" },
        { text: "才不会让你掉泪，跟着我后悔", source: "李荣浩《年少有为》", category: "自责" },
        { text: "不悔，我无所谓，你可曾体会", source: "李荣浩《年少有为》", category: "无奈" },
        { text: "眼睛眯起来，笑容咧开来", source: "李荣浩《模特》", category: "伪装" },
        { text: "拥抱没什么不对，寂寞没什么可悲", source: "李荣浩《模特》", category: "空虚" },
        { text: "谁没有一些刻骨铭心事，谁能预计后果", source: "李荣浩《李白》", category: "人生" },
        { text: "要是能重来，我要选李白", source: "李荣浩《李白》", category: "洒脱" },
        { text: "几百年前做的好坏，没那么多人猜", source: "李荣浩《李白》", category: "自由" },
        { text: "要是能重来，我要选李白", source: "李荣浩《李白》", category: "理想" },
        { text: "至少我还能写写诗来澎湃，逗逗女孩", source: "李荣浩《李白》", category: "浪漫" },

        // ===== 邓紫棋 =====
        { text: "全都是泡沫，只一刹的花火", source: "邓紫棋《泡沫》", category: "爱情" },
        { text: "你所有承诺，虽然都太脆弱", source: "邓紫棋《泡沫》", category: "失望" },
        { text: "爱本是泡沫，如果能够看破，有什么难过", source: "邓紫棋《泡沫》", category: "释怀" },
        { text: "再美的花朵，盛开过就凋落", source: "邓紫棋《泡沫》", category: "无常" },
        { text: "再亮眼的星，一闪过就坠落", source: "邓紫棋《泡沫》", category: "短暂" },
        { text: "爱你爱到，死心塌地", source: "邓紫棋《爱你》", category: "深情" },
        { text: "想要陪你，到老到死", source: "邓紫棋《爱你》", category: "承诺" },
        { text: "光年之外，我感受这温热", source: "邓紫棋《光年之外》", category: "科幻" },
        { text: "我没想到，为了你我能疯狂到", source: "邓紫棋《光年之外》", category: "爱情" },
        { text: "山崩，海啸，没有你根本不想逃", source: "邓紫棋《光年之外》", category: "执着" },
        { text: "我的大脑，为了你已经疯狂到", source: "邓紫棋《光年之外》", category: "痴迷" },
        { text: "脉搏，心跳，只有你一起跳动", source: "邓紫棋《光年之外》", category: "默契" },

        // ===== 王菲 =====
        { text: "只是因为在人群中多看了你一眼", source: "王菲《传奇》", category: "邂逅" },
        { text: "再也没能忘掉你容颜", source: "王菲《传奇》", category: "思念" },
        { text: "梦想着偶然能有一天再相见", source: "王菲《传奇》", category: "期待" },
        { text: "从此我开始孤单思念", source: "王菲《传奇》", category: "孤独" },
        { text: "匆匆那年我们，究竟说了几遍", source: "王菲《匆匆那年》", category: "回忆" },
        { text: "再见之后再拖延，可惜谁有没有", source: "王菲《匆匆那年》", category: "遗憾" },
        { text: "爱过不是一场七情上面的雄辩", source: "王菲《匆匆那年》", category: "爱情" },
        { text: "明明说好的永远，怎么变成了再也不见", source: "王菲《匆匆那年》", category: "失望" },
        { text: "有时候，有时候，我会相信一切有尽头", source: "王菲《红豆》", category: "感悟" },
        { text: "相聚离开，都有时候，没有什么会永垂不朽", source: "王菲《红豆》", category: "无常" },
        { text: "可是我，有时候，宁愿选择留恋不放手", source: "王菲《红豆》", category: "执着" },
        { text: "等到风景都看透，也许你会陪我看细水长流", source: "王菲《红豆》", category: "陪伴" },
        { text: "思念是一种很玄的东西，如影随形", source: "王菲《我愿意》", category: "思念" },
        { text: "无声又无息，出没在心底", source: "王菲《我愿意》", category: "深情" },
        { text: "转眼，吞没我在寂寞里", source: "王菲《我愿意》", category: "孤独" },
        { text: "我愿意为你，我愿意为你", source: "王菲《我愿意》", category: "付出" },
        { text: "我愿意为你，被放逐天际", source: "王菲《我愿意》", category: "牺牲" },

        // ===== 张学友 =====
        { text: "我和你吻别，在狂乱的夜", source: "张学友《吻别》", category: "离别" },
        { text: "我的心等着迎接伤悲", source: "张学友《吻别》", category: "痛苦" },
        { text: "我和你吻别，在无人的街", source: "张学友《吻别》", category: "孤独" },
        { text: "让爱终结在黎明前", source: "张学友《吻别》", category: "结束" },
        { text: "前尘往事成云烟，消散在彼此眼前", source: "张学友《吻别》", category: "释怀" },
        { text: "就连说过了再见，也看不见你有些哀怨", source: "张学友《吻别》", category: "遗憾" },
        { text: "给我的一切，你不过是在敷衍", source: "张学友《吻别》", category: "失望" },
        { text: "你笑得越无邪，我就会爱你爱得更狂野", source: "张学友《吻别》", category: "痴迷" },
        { text: "她来听我的演唱会，在十七岁的初恋", source: "张学友《她来听我的演唱会》", category: "回忆" },
        { text: "第一次约会，男孩为她买的第一束玫瑰", source: "张学友《她来听我的演唱会》", category: "青春" },
        { text: "在二十五岁恋爱是风光明媚", source: "张学友《她来听我的演唱会》", category: "美好" },
        { text: "男朋友背着她送人玫瑰", source: "张学友《她来听我的演唱会》", category: "背叛" },
        { text: "她不听电话，夜夜听风吹", source: "张学友《她来听我的演唱会》", category: "伤心" },
        { text: "在三十岁之后，寂寞与日俱增", source: "张学友《她来听我的演唱会》", category: "孤独" },
        { text: "一个人生活，比两个人更快活", source: "张学友《她来听我的演唱会》", category: "释然" },

        // ===== 刘德华 =====
        { text: "等一辈子，也不介意", source: "刘德华《冰雨》", category: "等待" },
        { text: "只是我在乎，你心里有谁", source: "刘德华《冰雨》", category: "在乎" },
        { text: "冷冷的冰雨在脸上胡乱地拍", source: "刘德华《冰雨》", category: "痛苦" },
        { text: "暖暖的眼泪跟寒雨混成一块", source: "刘德华《冰雨》", category: "悲伤" },
        { text: "眼前的色彩，仿佛被掩盖", source: "刘德华《冰雨》", category: "绝望" },
        { text: "你无情地把色彩，全部都抹白", source: "刘德华《冰雨》", category: "伤害" },
        { text: "忘情水，给我一杯忘情水", source: "刘德华《忘情水》", category: "解脱" },
        { text: "换我一生不伤悲", source: "刘德华《忘情水》", category: "渴望" },
        { text: "就算我会喝醉，就算我会心碎", source: "刘德华《忘情水》", category: "痛苦" },
        { text: "不会看见我流泪", source: "刘德华《忘情水》", category: "坚强" },
        { text: "男人哭吧哭吧不是罪", source: "刘德华《男人哭吧不是罪》", category: "释放" },
        { text: "再强的人也有权利去疲惫", source: "刘德华《男人哭吧不是罪》", category: "理解" },
        { text: "微笑背后，也许是伤痕累累", source: "刘德华《男人哭吧不是罪》", category: "伪装" },
        { text: "不如痛快哭一场，让眼泪尽情流", source: "刘德华《男人哭吧不是罪》", category: "释放" },

        // ===== 其他经典 =====
        { text: "后来，我总算学会了如何去爱", source: "刘若英《后来》", category: "爱情" },
        { text: "可惜你，早已远去，消失在人海", source: "刘若英《后来》", category: "遗憾" },
        { text: "想要带你去看浪漫的土耳其", source: "校长《带你去旅行》", category: "浪漫" },
        { text: "然后一起去东京和巴黎", source: "校长《带你去旅行》", category: "浪漫" },
        { text: "夜空中最亮的星，能否听清", source: "逃跑计划《夜空中最亮的星》", category: "梦想" },
        { text: "那仰望的人，心底的孤独和叹息", source: "逃跑计划《夜空中最亮的星》", category: "孤独" },
        { text: "他说风雨中这点痛算什么", source: "郑智化《水手》", category: "励志" },
        { text: "擦干泪不要怕，至少我们还有梦", source: "郑智化《水手》", category: "励志" },
        { text: "想飞上天和太阳肩并肩", source: "杨培安《我相信》", category: "梦想" },
        { text: "世界等着我去改变", source: "杨培安《我相信》", category: "自信" },
        { text: "终于等到你，还好我没放弃", source: "张靓颖《终于等到你》", category: "坚持" },
        { text: "幸福来得好不容易，才会让人更加珍惜", source: "张靓颖《终于等到你》", category: "珍惜" },
        { text: "朋友一生一起走，那些日子不再有", source: "周华健《朋友》", category: "友情" },
        { text: "一句话，一辈子，一生情，一杯酒", source: "周华健《朋友》", category: "友情" },
        { text: "阳光总在风雨后，请相信有彩虹", source: "许美静《阳光总在风雨后》", category: "励志" },
        { text: "风风雨雨都接受，我一直会在你的左右", source: "许美静《阳光总在风雨后》", category: "陪伴" },
        { text: "你问我爱你有多深，我爱你有几分", source: "邓丽君《月亮代表我的心》", category: "经典" },
        { text: "我的情也真，我的爱也真，月亮代表我的心", source: "邓丽君《月亮代表我的心》", category: "经典" },
        { text: "让我们红尘作伴，活得潇潇洒洒", source: "动力火车《当》", category: "豪情" },
        { text: "策马奔腾，共享人世繁华", source: "动力火车《当》", category: "豪情" },
        { text: "把你的心我的心串一串，串一株幸运草串一个同心圆", source: "小虎队《爱》", category: "青春" },
        { text: "让所有期待未来的呼唤，趁青春做个伴", source: "小虎队《爱》", category: "青春" },
        { text: "沧海一声笑，滔滔两岸潮", source: "许冠杰《沧海一声笑》", category: "武侠" },
        { text: "浮沉随浪，只记今朝", source: "许冠杰《沧海一声笑》", category: "武侠" },
        { text: "海阔天空，原谅我这一生不羁放纵爱自由", source: "Beyond《海阔天空》", category: "自由" },
        { text: "也会怕有一天会跌倒，背弃了理想谁人都可以", source: "Beyond《海阔天空》", category: "坚持" },
        { text: "甜蜜蜜，你笑得甜蜜蜜，好像花儿开在春风里", source: "邓丽君《甜蜜蜜》", category: "甜蜜" },
        { text: "在哪里在哪里见过你，你的笑容这样熟悉", source: "邓丽君《甜蜜蜜》", category: "回忆" },
        { text: "愿你三冬暖，愿你春不寒", source: "《愿你》", category: "祝福" },
        { text: "愿你天黑有灯，下雨有伞", source: "《愿你》", category: "祝福" },
        { text: "愿你一路上，有良人相伴", source: "《愿你》", category: "祝福" },
        { text: "成都，带不走的只有你", source: "赵雷《成都》", category: "城市" },
        { text: "和我在成都的街头走一走", source: "赵雷《成都》", category: "浪漫" },
        { text: "直到所有的灯都熄灭了也不停留", source: "赵雷《成都》", category: "陪伴" },
        { text: "你会挽着我的衣袖，我会把手揣进裤兜", source: "赵雷《成都》", category: "甜蜜" },
        { text: "走到玉林路的尽头，坐在小酒馆的门口", source: "赵雷《成都》", category: "回忆" },
        { text: "我曾经跨过山和大海，也穿过人山人海", source: "朴树《平凡之路》", category: "人生" },
        { text: "我曾经拥有着一切，转眼都飘散如烟", source: "朴树《平凡之路》", category: "失去" },
        { text: "我曾经失落失望失掉所有方向", source: "朴树《平凡之路》", category: "迷茫" },
        { text: "直到看见平凡才是唯一的答案", source: "朴树《平凡之路》", category: "领悟" },
        { text: "当一艘船沉入海底，当一个人成了谜", source: "邓紫棋《后会无期》", category: "离别" },
        { text: "你不知道，他们为何离去", source: "邓紫棋《后会无期》", category: "无奈" },
        { text: "那声再见竟是他最后一句", source: "邓紫棋《后会无期》", category: "遗憾" },
        { text: "你就像天使一样出现，满足我对爱的幻想", source: "S.H.E《超级明星》", category: "赞美" },
        { text: "你就像彩虹一样出现，惊艳我整个心房", source: "S.H.E《超级明星》", category: "惊艳" },
        { text: "爱就一个字，我只说一次", source: "张信哲《爱就一个字》", category: "承诺" },
        { text: "你知道我只会用行动表示", source: "张信哲《爱就一个字》", category: "深情" },
        { text: "承诺一辈子，守住了坚持", source: "张信哲《爱就一个字》", category: "执着" },
        { text: "付出永远不会太迟", source: "张信哲《爱就一个字》", category: "付出" }
    ],

    // 歌词金句库（扩充到 150+ 条）
    lyricGold: [
        // ===== 真实歌词金句 =====
        { 
            text: "后来，我总算学会了如何去爱，可惜你早已远去，消失在人海", 
            rhyme: "爱/海",
            source: "刘若英《后来》", 
            theme: "遗憾" 
        },
        { 
            text: "天青色等烟雨，而我在等你；炊烟袅袅升起，隔江千万里", 
            rhyme: "你/里",
            source: "周杰伦《青花瓷》", 
            theme: "古典" 
        },
        { 
            text: "想飞上天和太阳肩并肩，世界等着我去改变", 
            rhyme: "肩/变",
            source: "杨培安《我相信》", 
            theme: "梦想" 
        },
        { 
            text: "夜空中最亮的星，能否听清；那仰望的人，心底的孤独和叹息", 
            rhyme: "清/息",
            source: "逃跑计划《夜空中最亮的星》", 
            theme: "孤独" 
        },
        { 
            text: "终于等到你，还好我没放弃；幸福来得好不容易，才会让人更加珍惜", 
            rhyme: "弃/惜",
            source: "张靓颖《终于等到你》", 
            theme: "珍惜" 
        },
        { 
            text: "朋友一生一起走，那些日子不再有；一句话，一辈子，一生情，一杯酒", 
            rhyme: "走/有/酒",
            source: "周华健《朋友》", 
            theme: "友情" 
        },
        { 
            text: "阳光总在风雨后，请相信有彩虹；风风雨雨都接受，我一直会在你的左右", 
            rhyme: "虹/右",
            source: "许美静《阳光总在风雨后》", 
            theme: "陪伴" 
        },
        { 
            text: "你问我爱你有多深，我爱你有几分；我的情也真，我的爱也真，月亮代表我的心", 
            rhyme: "深/分/心",
            source: "邓丽君《月亮代表我的心》", 
            theme: "经典" 
        },
        { 
            text: "沧海一声笑，滔滔两岸潮；浮沉随浪，只记今朝", 
            rhyme: "潮/朝",
            source: "许冠杰《沧海一声笑》", 
            theme: "武侠" 
        },
        { 
            text: "海阔天空，原谅我这一生不羁放纵爱自由；也会怕有一天会跌倒，背弃了理想谁人都可以", 
            rhyme: "由/倒/以",
            source: "Beyond《海阔天空》", 
            theme: "自由" 
        },
        { 
            text: "甜蜜蜜，你笑得甜蜜蜜，好像花儿开在春风里；在哪里在哪里见过你，你的笑容这样熟悉", 
            rhyme: "蜜/里/你/悉",
            source: "邓丽君《甜蜜蜜》", 
            theme: "甜蜜" 
        },
        { 
            text: "听妈妈的话，别让她受伤；想快快长大，才能保护她", 
            rhyme: "伤/她",
            source: "周杰伦《听妈妈的话》", 
            theme: "亲情" 
        },
        { 
            text: "我想就这样牵着你的手不放开，爱能不能够永远单纯没有悲哀", 
            rhyme: "开/哀",
            source: "周杰伦《简单爱》", 
            theme: "甜蜜" 
        },
        { 
            text: "只是因为在人群中多看了你一眼，再也没能忘掉你容颜", 
            rhyme: "眼/颜",
            source: "王菲《传奇》", 
            theme: "邂逅" 
        },
        { 
            text: "他说风雨中这点痛算什么，擦干泪不要怕至少我们还有梦", 
            rhyme: "么/梦",
            source: "郑智化《水手》", 
            theme: "励志" 
        },
        { 
            text: "愿你三冬暖，愿你春不寒；愿你天黑有灯，下雨有伞", 
            rhyme: "暖/寒/伞",
            source: "《愿你》", 
            theme: "祝福" 
        },
        { 
            text: "把你的心我的心串一串，串一株幸运草串一个同心圆", 
            rhyme: "串/圆",
            source: "小虎队《爱》", 
            theme: "青春" 
        },
        { 
            text: "让我们红尘作伴活得潇潇洒洒，策马奔腾共享人世繁华", 
            rhyme: "洒/华",
            source: "动力火车《当》", 
            theme: "豪情" 
        },
        { 
            text: "如果那两个字没有颤抖，我不会发现我难受；怎么说出口，也不过是分手", 
            rhyme: "抖/受/口/手",
            source: "陈奕迅《十年》", 
            theme: "离别" 
        },
        { 
            text: "你说你有点难追，想让我知难而退；礼物不需挑最贵，只要香榭的落叶", 
            rhyme: "追/退/贵/叶",
            source: "周杰伦《告白气球》", 
            theme: "浪漫" 
        },
        { 
            text: "匆匆那年我们究竟说了几遍，再见之后再拖延；可惜谁有没有，爱过不是一场七情上面的雄辩", 
            rhyme: "遍/延/辩",
            source: "王菲《匆匆那年》", 
            theme: "回忆" 
        },
        { 
            text: "明明就他比较温柔，也许他能给你更多；不用抉择我会自动变朋友", 
            rhyme: "多/友",
            source: "周杰伦《明明就》", 
            theme: "失恋" 
        },
        { 
            text: "我想要带你去看浪漫的土耳其，然后一起去东京和巴黎", 
            rhyme: "其/黎",
            source: "校长《带你去旅行》", 
            theme: "浪漫" 
        },
        { 
            text: "最美的不是下雨天，是曾与你躲过雨的屋檐", 
            rhyme: "天/檐",
            source: "周杰伦《不能说的秘密》", 
            theme: "回忆" 
        },
        { 
            text: "我接着写，把永远爱你写进诗的结尾", 
            rhyme: "写/尾",
            source: "周杰伦《一路向北》", 
            theme: "爱情" 
        },
        { 
            text: "雨下整夜，我的爱溢出就像雨水；窗台蝴蝶，像诗里纷飞的美丽章节", 
            rhyme: "水/节",
            source: "周杰伦《七里香》", 
            theme: "爱情" 
        },
        { 
            text: "故事的小黄花，从出生那年就飘着；从前从前，有个人爱你很久", 
            rhyme: "着/久",
            source: "周杰伦《晴天》", 
            theme: "怀念" 
        },
        { 
            text: "为你弹奏萧邦的夜曲，纪念我死去的爱情；而我为你隐姓埋名，在月光下弹琴", 
            rhyme: "情/琴",
            source: "周杰伦《夜曲》", 
            theme: "悼念" 
        },
        { 
            text: "转身离开，分手说不出来；海鸟跟鱼相爱，只是一场意外", 
            rhyme: "来/外",
            source: "周杰伦《珊瑚海》", 
            theme: "遗憾" 
        },
        { 
            text: "我一路向北，离开有你的季节；你说你好累，已无法再爱上谁", 
            rhyme: "季/谁",
            source: "周杰伦《一路向北》", 
            theme: "离开" 
        },
        { 
            text: "确认过眼神，我遇上对的人；我策马出征，马蹄声如泪奔", 
            rhyme: "人/奔",
            source: "林俊杰《醉赤壁》", 
            theme: "爱情" 
        },
        { 
            text: "圈圈圆圆圈圈，天天年年天天的我；深深看你的脸，想起的温柔满脸的温柔的脸", 
            rhyme: "我/脸",
            source: "林俊杰《江南》", 
            theme: "思念" 
        },
        { 
            text: "修炼爱情的心酸，我们这些努力不简单；快乐炼成泪水，是一种勇敢", 
            rhyme: "单/敢",
            source: "林俊杰《修炼爱情》", 
            theme: "成长" 
        },
        { 
            text: "几年前的幻想，几年后的原谅；为一张脸去养一身伤", 
            rhyme: "谅/伤",
            source: "林俊杰《修炼爱情》", 
            theme: "释怀" 
        },
        { 
            text: "十年之前，我不认识你，你不属于我；我们还是一样，陪在一个陌生人左右", 
            rhyme: "我/右",
            source: "陈奕迅《十年》", 
            theme: "陌生" 
        },
        { 
            text: "我来到你的城市，走过你来时的路；想像你仍会，带着笑脸迎接我的出现", 
            rhyme: "路/现",
            source: "陈奕迅《好久不见》", 
            theme: "怀念" 
        },
        { 
            text: "得不到的永远在骚动，被偏爱的都有恃无恐；玫瑰的红，容易受伤的梦", 
            rhyme: "恐/梦",
            source: "陈奕迅《红玫瑰》", 
            theme: "人性" 
        },
        { 
            text: "我爱你不关风月，我明了你会懂我；我要稳稳的幸福，能用双手去碰触", 
            rhyme: "我/触",
            source: "陈奕迅《稳稳的幸福》", 
            theme: "深情" 
        },
        { 
            text: "我和我最后的倔强，握紧双手绝对不放；下一站是不是天堂，就算失望不能绝望", 
            rhyme: "放/望",
            source: "五月天《倔强》", 
            theme: "坚持" 
        },
        { 
            text: "我就是我自己的神，在我活的地方；逆风的方向，更适合飞翔", 
            rhyme: "方/翔",
            source: "五月天《倔强》", 
            theme: "自信" 
        },
        { 
            text: "我不怕千万人阻挡，只怕自己投降；当我和世界不一样，那就让我不一样", 
            rhyme: "降/样",
            source: "五月天《倔强》", 
            theme: "勇气" 
        },
        { 
            text: "突然好想你，你会在哪里，过得快乐或委屈；最怕空气突然安静，最怕朋友突然的关心", 
            rhyme: "屈/心",
            source: "五月天《突然好想你》", 
            theme: "思念" 
        },
        { 
            text: "我好想你，开了灯又关掉，我好想你；我不愿让你一个人，一个人在人海浮沉", 
            rhyme: "你/沉",
            source: "苏打绿《我好想你》", 
            theme: "思念" 
        },
        { 
            text: "这是一首简单的小情歌，唱着人们心肠的曲折；我想我很快乐，当有你的温热", 
            rhyme: "折/热",
            source: "苏打绿《小情歌》", 
            theme: "甜蜜" 
        },
        { 
            text: "你知道就算大雨让这座城市颠倒，我会给你怀抱；忍受狂风暴雨的喧嚣", 
            rhyme: "倒/抱/嚣",
            source: "苏打绿《小情歌》", 
            theme: "承诺" 
        },
        { 
            text: "像我这样优秀的人，本该灿烂过一生；怎么二十多年到头来，还在人海里浮沉", 
            rhyme: "生/沉",
            source: "毛不易《像我这样的人》", 
            theme: "自嘲" 
        },
        { 
            text: "借我十年，借我亡命天涯的勇敢；借我说得出口的旦旦誓言", 
            rhyme: "敢/言",
            source: "毛不易《借》", 
            theme: "渴望" 
        },
        { 
            text: "借我孤绝如初见，借我不惧碾压的鲜活；借我生猛与莽撞，不问明天", 
            rhyme: "活/天",
            source: "毛不易《借》", 
            theme: "初心" 
        },
        { 
            text: "一杯敬朝阳，一杯敬月光；唤醒我的向往，温柔了寒窗", 
            rhyme: "光/窗",
            source: "毛不易《消愁》", 
            theme: "释怀" 
        },
        { 
            text: "一杯敬故乡，一杯敬远方；守着我的善良，催着我成长", 
            rhyme: "方/长",
            source: "毛不易《消愁》", 
            theme: "成长" 
        },
        { 
            text: "该配合你演出的我演视而不见；在逼一个最爱你的人即兴表演", 
            rhyme: "见/演",
            source: "薛之谦《演员》", 
            theme: "无奈" 
        },
        { 
            text: "可你曾经那么爱我干嘛演出细节；我该变成什么样子才能延缓厌倦", 
            rhyme: "节/倦",
            source: "薛之谦《演员》", 
            theme: "质问" 
        },
        { 
            text: "假如我年少有为不自卑，懂得什么是珍贵；那些美梦，没给你，我一生有愧", 
            rhyme: "贵/愧",
            source: "李荣浩《年少有为》", 
            theme: "遗憾" 
        },
        { 
            text: "假如我年少有为，知进退；才不会让你掉泪，跟着我后悔", 
            rhyme: "退/悔",
            source: "李荣浩《年少有为》", 
            theme: "反思" 
        },
        { 
            text: "全都是泡沫，只一刹的花火；你所有承诺，虽然都太脆弱", 
            rhyme: "火/弱",
            source: "邓紫棋《泡沫》", 
            theme: "爱情" 
        },
        { 
            text: "爱本是泡沫，如果能够看破，有什么难过；再美的花朵，盛开过就凋落", 
            rhyme: "过/落",
            source: "邓紫棋《泡沫》", 
            theme: "释怀" 
        },
        { 
            text: "光年之外，我感受这温热；我没想到，为了你我能疯狂到", 
            rhyme: "热/到",
            source: "邓紫棋《光年之外》", 
            theme: "爱情" 
        },
        { 
            text: "山崩，海啸，没有你根本不想逃；我的大脑，为了你已经疯狂到", 
            rhyme: "逃/到",
            source: "邓紫棋《光年之外》", 
            theme: "执着" 
        },
        { 
            text: "有时候，有时候，我会相信一切有尽头；相聚离开，都有时候，没有什么会永垂不朽", 
            rhyme: "头/朽",
            source: "王菲《红豆》", 
            theme: "感悟" 
        },
        { 
            text: "可是我，有时候，宁愿选择留恋不放手；等到风景都看透，也许你会陪我看细水长流", 
            rhyme: "手/流",
            source: "王菲《红豆》", 
            theme: "执着" 
        },
        { 
            text: "思念是一种很玄的东西，如影随形；无声又无息，出没在心底", 
            rhyme: "形/底",
            source: "王菲《我愿意》", 
            theme: "思念" 
        },
        { 
            text: "我愿意为你，我愿意为你；我愿意为你，被放逐天际", 
            rhyme: "你/际",
            source: "王菲《我愿意》", 
            theme: "付出" 
        },
        { 
            text: "我和你吻别，在狂乱的夜；我的心等着迎接伤悲", 
            rhyme: "夜/悲",
            source: "张学友《吻别》", 
            theme: "离别" 
        },
        { 
            text: "我和你吻别，在无人的街；让爱终结在黎明前", 
            rhyme: "街/前",
            source: "张学友《吻别》", 
            theme: "结束" 
        },
        { 
            text: "前尘往事成云烟，消散在彼此眼前；就连说过了再见，也看不见你有些哀怨", 
            rhyme: "前/怨",
            source: "张学友《吻别》", 
            theme: "释怀" 
        },
        { 
            text: "冷冷的冰雨在脸上胡乱地拍；暖暖的眼泪跟寒雨混成一块", 
            rhyme: "拍/块",
            source: "刘德华《冰雨》", 
            theme: "痛苦" 
        },
        { 
            text: "给我一杯忘情水，换我一生不伤悲；就算我会喝醉，就算我会心碎", 
            rhyme: "水/悲/碎",
            source: "刘德华《忘情水》", 
            theme: "解脱" 
        },
        { 
            text: "男人哭吧哭吧不是罪，再强的人也有权利去疲惫；微笑背后，也许是伤痕累累", 
            rhyme: "罪/惫/累",
            source: "刘德华《男人哭吧不是罪》", 
            theme: "释放" 
        },
        { 
            text: "成都，带不走的只有你；和我在成都的街头走一走", 
            rhyme: "你/走",
            source: "赵雷《成都》", 
            theme: "城市" 
        },
        { 
            text: "直到所有的灯都熄灭了也不停留；你会挽着我的衣袖，我会把手揣进裤兜", 
            rhyme: "留/兜",
            source: "赵雷《成都》", 
            theme: "陪伴" 
        },
        { 
            text: "我曾经跨过山和大海，也穿过人山人海；我曾经拥有着一切，转眼都飘散如烟", 
            rhyme: "海/烟",
            source: "朴树《平凡之路》", 
            theme: "人生" 
        },
        { 
            text: "我曾经失落失望失掉所有方向；直到看见平凡才是唯一的答案", 
            rhyme: "向/案",
            source: "朴树《平凡之路》", 
            theme: "领悟" 
        },
        { 
            text: "当一艘船沉入海底，当一个人成了谜；你不知道，他们为何离去", 
            rhyme: "底/谜/去",
            source: "邓紫棋《后会无期》", 
            theme: "离别" 
        },
        { 
            text: "爱就一个字，我只说一次；你知道我只会用行动表示", 
            rhyme: "次/示",
            source: "张信哲《爱就一个字》", 
            theme: "承诺" 
        },
        { 
            text: "承诺一辈子，守住了坚持；付出永远不会太迟", 
            rhyme: "持/迟",
            source: "张信哲《爱就一个字》", 
            theme: "执着" 
        },

        // ===== AI 创作诗意金句 =====
        { 
            text: "星河滚烫入梦来，你是人间理想；皓月清凉照人心，你是人间曙光", 
            rhyme: "想/光",
            source: "AI 创作", 
            theme: "爱情" 
        },
        { 
            text: "春风十里不如你，夏雨满城不抵你；秋月千轮不及你，冬雪万里不比你", 
            rhyme: "你/你",
            source: "AI 创作", 
            theme: "爱情" 
        },
        { 
            text: "年少不知愁滋味，爱上层楼；如今识尽愁滋味，欲说还休", 
            rhyme: "楼/休",
            source: "AI 创作", 
            theme: "成长" 
        },
        { 
            text: "青山不改绿水长流，他日江湖再见；天涯海角各奔东西，此情永不改变", 
            rhyme: "见/变",
            source: "AI 创作", 
            theme: "友情" 
        },
        { 
            text: "花开花落终有时，月圆月缺总有时；人生聚散本无常，且行且珍惜", 
            rhyme: "时/惜",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "你若安好便是晴天，你若幸福便是终点；你若不离我便不弃，你若珍惜我便珍惜", 
            rhyme: "天/点/弃/惜",
            source: "AI 创作", 
            theme: "爱情" 
        },
        { 
            text: "时光荏苒岁月长，青春不再少年郎；回首往事如烟散，唯有初心不能忘", 
            rhyme: "长/郎/忘",
            source: "AI 创作", 
            theme: "青春" 
        },
        { 
            text: "梦想路上有风雨，坚持到底不放弃；终有一天会成功，回首往事不后悔", 
            rhyme: "雨/弃/功/悔",
            source: "AI 创作", 
            theme: "梦想" 
        },
        { 
            text: "思念如马自别离，未停蹄；相思如柳飘万里，未停息", 
            rhyme: "离/蹄/里/息",
            source: "AI 创作", 
            theme: "思念" 
        },
        { 
            text: "孤独是人生的常态，学会与自己相处；寂寞是成长的必经，学会与自己对话", 
            rhyme: "态/处/经/话",
            source: "AI 创作", 
            theme: "孤独" 
        },
        { 
            text: "世界以痛吻我，我报之以歌；生活以苦待我，我报之以笑", 
            rhyme: "我/歌/我/笑",
            source: "AI 创作", 
            theme: "乐观" 
        },
        { 
            text: "愿有人陪你颠沛流离，愿有人与你立黄昏；愿有人问你粥可温，愿有人与你共余生", 
            rhyme: "离/昏/温/生",
            source: "AI 创作", 
            theme: "陪伴" 
        },
        { 
            text: "人生若只如初见，何事秋风悲画扇；等闲变却故人心，却道故人心易变", 
            rhyme: "见/扇/变/变",
            source: "AI 创作", 
            theme: "遗憾" 
        },
        { 
            text: "陌上人如玉，公子世无双；陌上花如锦，佳人世无双", 
            rhyme: "玉/双/锦/双",
            source: "AI 创作", 
            theme: "赞美" 
        },
        { 
            text: "山有木兮木有枝，心悦君兮君不知；风有风兮雨有雨，情有情兮意有意", 
            rhyme: "枝/知/雨/意",
            source: "AI 创作", 
            theme: "暗恋" 
        },
        { 
            text: "执子之手与子偕老，生死契阔与子成说；执子之心与子同行，风雨同舟与子共度", 
            rhyme: "老/说/行/度",
            source: "AI 创作", 
            theme: "承诺" 
        },
        { 
            text: "此情可待成追忆，只是当时已惘然；此爱可待成永恒，只是如今已淡然", 
            rhyme: "忆/然/恒/然",
            source: "AI 创作", 
            theme: "回忆" 
        },
        { 
            text: "众里寻他千百度，蓦然回首；那人却在灯火阑珊处，原来一直在那里", 
            rhyme: "度/首/处/里",
            source: "AI 创作", 
            theme: "寻觅" 
        },
        { 
            text: "两情若是久长时，又岂在朝朝暮暮；一心若能永相守，又何必分分合合", 
            rhyme: "时/暮/守/合",
            source: "AI 创作", 
            theme: "爱情" 
        },
        { 
            text: "海内存知己，天涯若比邻；海誓山盟在，天涯共此时", 
            rhyme: "己/邻/在/时",
            source: "AI 创作", 
            theme: "友情" 
        },
        { 
            text: "长风破浪会有时，直挂云帆济沧海；千磨万击还坚劲，任尔东西南北风", 
            rhyme: "时/海/劲/风",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "人生得意须尽欢，莫使金樽空对月；天生我材必有用，千金散尽还复来", 
            rhyme: "欢/月/用/来",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "明月几时有，把酒问青天；不知天上宫阙，今夕是何年", 
            rhyme: "有/天/阙/年",
            source: "AI 创作", 
            theme: "思念" 
        },
        { 
            text: "但愿人长久，千里共婵娟；但愿情永恒，万里共心连", 
            rhyme: "久/娟/恒/连",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "落红不是无情物，化作春泥更护花；落叶不是无心物，化作养分更护树", 
            rhyme: "物/花/物/树",
            source: "AI 创作", 
            theme: "奉献" 
        },
        { 
            text: "问君能有几多愁，恰似一江春水向东流；问情能有几多深，恰似大海无边际", 
            rhyme: "愁/流/深/际",
            source: "AI 创作", 
            theme: "忧愁" 
        },
        { 
            text: "相见时难别亦难，东风无力百花残；相见时短别时长，西风有力万叶落", 
            rhyme: "难/残/长/落",
            source: "AI 创作", 
            theme: "离别" 
        },
        { 
            text: "春蚕到死丝方尽，蜡炬成灰泪始干；春心到死情方尽，蜡烛成灰爱始干", 
            rhyme: "尽/干/尽/干",
            source: "AI 创作", 
            theme: "执着" 
        },
        { 
            text: "身无彩凤双飞翼，心有灵犀一点通；身无彩蝶双飞翅，心有爱意一点通", 
            rhyme: "翼/通/翅/通",
            source: "AI 创作", 
            theme: "默契" 
        },
        { 
            text: "曾经沧海难为水，除却巫山不是云；曾经深爱难为情，除却你不是爱", 
            rhyme: "水/云/情/爱",
            source: "AI 创作", 
            theme: "专一" 
        },
        { 
            text: "衣带渐宽终不悔，为伊消得人憔悴；衣带渐紧终不怨，为你消得心憔悴", 
            rhyme: "悔/悴/怨/悴",
            source: "AI 创作", 
            theme: "执着" 
        },
        { 
            text: "众鸟高飞尽，孤云独去闲；众人皆散去，孤独独相伴", 
            rhyme: "尽/闲/去/伴",
            source: "AI 创作", 
            theme: "孤独" 
        },
        { 
            text: "相看两不厌，只有敬亭山；相爱两不厌，只有你我他", 
            rhyme: "厌/山/厌/他",
            source: "AI 创作", 
            theme: "陪伴" 
        },
        { 
            text: "野火烧不尽，春风吹又生；挫折打不倒，勇气又重来", 
            rhyme: "尽/生/倒/来",
            source: "AI 创作", 
            theme: "坚韧" 
        },
        { 
            text: "会当凌绝顶，一览众山小；会当站高处，一览众景美", 
            rhyme: "顶/小/处/美",
            source: "AI 创作", 
            theme: "志向" 
        },
        { 
            text: "欲穷千里目，更上一层楼；欲知万件事，更读万卷书", 
            rhyme: "目/楼/事/书",
            source: "AI 创作", 
            theme: "求知" 
        },
        { 
            text: "不识庐山真面目，只缘身在此山中；不识爱情真面目，只缘身在此情中", 
            rhyme: "目/中/目/中",
            source: "AI 创作", 
            theme: "感悟" 
        },
        { 
            text: "山重水复疑无路，柳暗花明又一村；山穷水尽疑无望，柳暗花明又一新", 
            rhyme: "路/村/望/新",
            source: "AI 创作", 
            theme: "希望" 
        },
        { 
            text: "沉舟侧畔千帆过，病树前头万木春；沉落侧畔千人过，病心前头万情春", 
            rhyme: "过/春/过/春",
            source: "AI 创作", 
            theme: "新生" 
        },
        { 
            text: "纸上得来终觉浅，绝知此事要躬行；口中说来终觉虚，绝知此理要践行", 
            rhyme: "浅/行/虚/行",
            source: "AI 创作", 
            theme: "实践" 
        },
        { 
            text: "问渠那得清如许，为有源头活水来；问情那得深如海，为有真心实意来", 
            rhyme: "许/来/海/来",
            source: "AI 创作", 
            theme: "真诚" 
        },
        { 
            text: "千淘万漉虽辛苦，吹尽狂沙始到金；千磨万炼虽痛苦，熬尽苦难始成功", 
            rhyme: "苦/金/苦/功",
            source: "AI 创作", 
            theme: "坚持" 
        },
        { 
            text: "宝剑锋从磨砺出，梅花香自苦寒来；宝剑利从打磨出，梅花香自严寒来", 
            rhyme: "出/来/出/来",
            source: "AI 创作", 
            theme: "磨砺" 
        },
        { 
            text: "不经一番寒彻骨，怎得梅花扑鼻香；不经历一番痛苦，怎得成功喜悦来", 
            rhyme: "骨/香/苦/来",
            source: "AI 创作", 
            theme: "成长" 
        },
        { 
            text: "少年不知愁滋味，爱上层楼；中年识尽愁滋味，欲说还休", 
            rhyme: "味/楼/味/休",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "人生自古谁无死，留取丹心照汗青；人生自古谁无情，留取真心照人心", 
            rhyme: "死/青/情/心",
            source: "AI 创作", 
            theme: "气节" 
        },
        { 
            text: "粉身碎骨浑不怕，要留清白在人间；粉身碎骨浑不惧，要留真情在人心", 
            rhyme: "怕/间/惧/心",
            source: "AI 创作", 
            theme: "气节" 
        },
        { 
            text: "人生如梦一场空，何必执着于得失；人生如戏一场梦，何必计较于成败", 
            rhyme: "空/失/梦/败",
            source: "AI 创作", 
            theme: "释然" 
        },
        { 
            text: "花开堪折直须折，莫待无花空折枝；爱要珍惜直须惜，莫待无爱空叹息", 
            rhyme: "折/枝/惜/息",
            source: "AI 创作", 
            theme: "珍惜" 
        },
        { 
            text: "有花堪赏直须赏，莫待花落空悲切；有爱堪惜直须惜，莫待爱逝空悔恨", 
            rhyme: "赏/切/惜/恨",
            source: "AI 创作", 
            theme: "珍惜" 
        },
        { 
            text: "一寸光阴一寸金，寸金难买寸光阴；一寸青春一寸梦，寸梦难买寸青春", 
            rhyme: "金/阴/梦/春",
            source: "AI 创作", 
            theme: "时间" 
        },
        { 
            text: "少壮不努力，老大徒伤悲；少年不奋斗，老大徒悔恨", 
            rhyme: "力/悲/斗/恨",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "黑发不知勤学早，白首方悔读书迟；青春不知奋斗早，年老方悔努力迟", 
            rhyme: "早/迟/早/迟",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "读书破万卷，下笔如有神；读书破万难，下笔如有魂", 
            rhyme: "卷/神/难/魂",
            source: "AI 创作", 
            theme: "学习" 
        },
        { 
            text: "学而不思则罔，思而不学则殆；学而不行则虚，行而不学则盲", 
            rhyme: "罔/殆/虚/盲",
            source: "AI 创作", 
            theme: "学习" 
        },
        { 
            text: "三人行必有我师，择其善者而从之；三人言必有我信，择其真者而听之", 
            rhyme: "师/之/信/之",
            source: "AI 创作", 
            theme: "学习" 
        },
        { 
            text: "己所不欲勿施于人，己所欲亦勿强于人；己所不愿勿加于人，己所愿亦勿迫于人", 
            rhyme: "人/人/人/人",
            source: "AI 创作", 
            theme: "做人" 
        },
        { 
            text: "君子坦荡荡，小人长戚戚；君子心胸宽，小人心眼窄", 
            rhyme: "荡/戚/宽/窄",
            source: "AI 创作", 
            theme: "做人" 
        },
        { 
            text: "近朱者赤近墨者黑，近善者善近恶者恶；近贤者贤近愚者愚，近智者智近愚者愚", 
            rhyme: "黑/恶/愚/愚",
            source: "AI 创作", 
            theme: "环境" 
        },
        { 
            text: "满招损谦受益，谦受益满招损；骄招败谦招成，谦招成骄招败", 
            rhyme: "损/益/损/益",
            source: "AI 创作", 
            theme: "谦虚" 
        },
        { 
            text: "知足者常乐，能忍者自安；知足者常富，能忍者自强", 
            rhyme: "乐/安/富/强",
            source: "AI 创作", 
            theme: "心态" 
        },
        { 
            text: "退一步海阔天空，忍一时风平浪静；让一分路宽人广，容一分心宽体胖", 
            rhyme: "空/静/广/胖",
            source: "AI 创作", 
            theme: "宽容" 
        },
        { 
            text: "得饶人处且饶人，得放手时且放手；得原谅处且原谅，得宽容处且宽容", 
            rhyme: "人/手/谅/容",
            source: "AI 创作", 
            theme: "宽容" 
        },
        { 
            text: "赠人玫瑰手有余香，助人快乐心有阳光；帮人困难手有余温，救人危急心有温暖", 
            rhyme: "香/光/温/暖",
            source: "AI 创作", 
            theme: "善良" 
        },
        { 
            text: "善有善报恶有恶报，不是不报时候未到；好有好报坏有坏报，不是不报时机未到", 
            rhyme: "报/到/报/到",
            source: "AI 创作", 
            theme: "因果" 
        },
        { 
            text: "种瓜得瓜种豆得豆，种善得善种恶得恶；种因得因种果得果，种福得福种祸得祸", 
            rhyme: "豆/恶/果/祸",
            source: "AI 创作", 
            theme: "因果" 
        },
        { 
            text: "人生没有如果只有后果，世界没有假设只有现实；生活没有彩排只有直播，爱情没有重来只有珍惜", 
            rhyme: "果/实/播/惜",
            source: "AI 创作", 
            theme: "现实" 
        },
        { 
            text: "昨天已经过去明天还未到，今天正在脚下好好把握；过去已经逝去未来还未至，现在正在手中好好珍惜", 
            rhyme: "到/握/至/惜",
            source: "AI 创作", 
            theme: "当下" 
        },
        { 
            text: "生活不止眼前的苟且，还有诗和远方的田野；人生不止当下的困顿，还有梦和未来的希望", 
            rhyme: "且/野/顿/望",
            source: "AI 创作", 
            theme: "理想" 
        },
        { 
            text: "愿你出走半生归来仍是少年，愿你历经沧桑初心仍未改；愿你走过千山万水仍是少年，愿你经历风雨仍是少年", 
            rhyme: "年/改/年/年",
            source: "AI 创作", 
            theme: "初心" 
        },
        { 
            text: "世界那么大我想去看看，钱包那么小哪也去不了；梦想那么远我想去追追，能力那么小哪也到不了", 
            rhyme: "看/了/追/了",
            source: "AI 创作", 
            theme: "现实" 
        },
        { 
            text: "生活不止诗和远方，还有眼前的苟且；梦想不止星辰大海，还有脚下的泥泞", 
            rhyme: "方/且/海/泞",
            source: "AI 创作", 
            theme: "现实" 
        },
        { 
            text: "你若盛开蝴蝶自来，你若精彩天自安排；你若善良好运自来，你若真诚贵人自来", 
            rhyme: "来/排/来/来",
            source: "AI 创作", 
            theme: "成长" 
        },
        { 
            text: "越努力越幸运，越坚持越成功；越奋斗越幸福，越付出越收获", 
            rhyme: "运/功/福/获",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "成功不是将来才有的，而是从决定去做的那一刻起持续累积而成；失败不是注定要发生的，而是从放弃的那一刻起持续累积而成", 
            rhyme: "的/成/的/成",
            source: "AI 创作", 
            theme: "坚持" 
        },
        { 
            text: "人生最大的敌人是自己，人生最大的失败是自弃；人生最大的胜利是自强，人生最大的成功是自信", 
            rhyme: "己/弃/强/信",
            source: "AI 创作", 
            theme: "自我" 
        },
        { 
            text: "不要假装很努力，因为结果不会陪你演戏；不要假装很认真，因为成功不会陪你做戏", 
            rhyme: "力/戏/真/戏",
            source: "AI 创作", 
            theme: "真实" 
        },
        { 
            text: "将来的你一定会感谢现在拼命努力的自己，未来的你一定会感激当下坚持不懈的自己", 
            rhyme: "己/己",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "你配不上自己的野心，也辜负了所受的苦难；你对不起自己的梦想，也浪费了所受的挫折", 
            rhyme: "心/难/想/折",
            source: "AI 创作", 
            theme: "自省" 
        },
        { 
            text: "没有伞的孩子必须努力奔跑，没有背景的孩子必须努力打拼；没有依靠的孩子必须努力奋斗，没有退路的孩子必须努力前行", 
            rhyme: "跑/拼/斗/行",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "你只管努力上天自有安排，你只管付出时间自有回报；你只管耕耘收获自有季节，你只管播种结果自有时间", 
            rhyme: "排/报/节/间",
            source: "AI 创作", 
            theme: "信念" 
        },
        { 
            text: "星光不问赶路人，时光不负有心人；岁月不负奋斗者，命运不负追梦人", 
            rhyme: "人/人/者/人",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "熬得住出众，熬不住出局；坚持住成功，坚持不住失败", 
            rhyme: "众/局/功/败",
            source: "AI 创作", 
            theme: "坚持" 
        },
        { 
            text: "你受的苦会照亮你前行的路，你吃的亏会铺就你成功的路；你流的泪会浇灌你梦想的花，你受的罪会成就你未来的路", 
            rhyme: "路/路/花/路",
            source: "AI 创作", 
            theme: "成长" 
        },
        { 
            text: "人生没有白走的路，每一步都算数；生活没有白受的苦，每一分都值得", 
            rhyme: "路/数/苦/得",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "所有的失去都会以另一种方式归来，所有的离别都会以另一种方式重逢；所有的痛苦都会以另一种方式化解，所有的遗憾都会以另一种方式弥补", 
            rhyme: "来/逢/解/补",
            source: "AI 创作", 
            theme: "希望" 
        },
        { 
            text: "你若安好便是晴天，你若幸福便是终点；你若快乐便是成功，你若满足便是富有", 
            rhyme: "天/点/功/有",
            source: "AI 创作", 
            theme: "幸福" 
        },
        { 
            text: "愿你被这世界温柔以待，愿你被这人间温暖相待；愿你被这岁月静好相待，愿你被这时光善待", 
            rhyme: "待/待/待/待",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "生活不止眼前的苟且，还有诗和远方的田野；人生不止当下的困顿，还有梦和未来的希望", 
            rhyme: "且/野/顿/望",
            source: "AI 创作", 
            theme: "理想" 
        },
        { 
            text: "愿你眼中总有光芒，愿你活成想要的模样；愿你心中总有希望，愿你活成期待的样子", 
            rhyme: "芒/样/望/子",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "时光不老我们不散，岁月静好我们不变；青春不老我们不散，年华静好我们不变", 
            rhyme: "散/变/散/变",
            source: "AI 创作", 
            theme: "友情" 
        },
        { 
            text: "愿所有美好如期而至，愿所有幸运不期而遇；愿所有幸福如约而来，愿所有快乐如期而至", 
            rhyme: "至/遇/来/至",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "人生没有彩排每一天都是现场直播，生活没有重来每一天都是珍贵时光；爱情没有预演每一天都是真实上演，梦想没有假设每一天都是奋斗时光", 
            rhyme: "播/光/演/光",
            source: "AI 创作", 
            theme: "珍惜" 
        },
        { 
            text: "你若盛开清风自来，你若精彩蝴蝶自来；你若善良贵人自来，你若真诚好运自来", 
            rhyme: "来/来/来/来",
            source: "AI 创作", 
            theme: "成长" 
        },
        { 
            text: "越努力越幸运，越善良越幸福；越真诚越快乐，越宽容越自在", 
            rhyme: "运/福/乐/在",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "生活不会辜负每一个努力的人，时光不会辜负每一个坚持的人；命运不会辜负每一个奋斗的人，世界不会辜负每一个善良的人", 
            rhyme: "人/人/人/人",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "愿你历尽千帆归来仍是少年，愿你历经沧桑初心仍未改；愿你走过千山万水仍是少年，愿你经历风雨仍是少年", 
            rhyme: "年/改/年/年",
            source: "AI 创作", 
            theme: "初心" 
        },
        { 
            text: "人生最好的状态是，有事做有人爱有所期待；生活最好的状态是，有梦想有追求有希望", 
            rhyme: "做/爱/待/想",
            source: "AI 创作", 
            theme: "幸福" 
        },
        { 
            text: "愿你三冬暖愿你春不寒，愿你天黑有灯下雨有伞；愿你路上有良人相伴，愿你余生有爱人相守", 
            rhyme: "暖/寒/伞/伴",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "世界那么大有人遇见你，世界那么小有人走散你；人生那么长有人陪伴你，人生那么短有人珍惜你", 
            rhyme: "你/你/你/你",
            source: "AI 创作", 
            theme: "缘分" 
        },
        { 
            text: "愿你出走半生归来仍是少年，愿你历经千帆归来仍是初心；愿你走过万水归来仍是少年，愿你经历风雨归来仍是少年", 
            rhyme: "年/心/年/年",
            source: "AI 创作", 
            theme: "初心" 
        },
        { 
            text: "人生没有白走的路每一步都算数，生活没有白受的苦每一分都值得；爱情没有白流的泪每一滴都珍贵，梦想没有白付的出每一份都收获", 
            rhyme: "路/数/苦/得",
            source: "AI 创作", 
            theme: "人生" 
        },
        { 
            text: "愿你被这世界温柔以待，愿你被这人间温暖相待；愿你被这岁月静好相待，愿你被这时光善待", 
            rhyme: "待/待/待/待",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "星光不问赶路人时光不负有心人，岁月不负奋斗者命运不负追梦人；时光不负努力者岁月不负坚持者，命运不负善良者世界不负真诚者", 
            rhyme: "人/人/者/人",
            source: "AI 创作", 
            theme: "励志" 
        },
        { 
            text: "生活不止眼前的苟且还有诗和远方，人生不止当下的困顿还有梦和希望；爱情不止当下的甜蜜还有陪伴和成长，友情不止此刻的欢聚还有岁月和长久", 
            rhyme: "且/方/顿/望",
            source: "AI 创作", 
            theme: "理想" 
        },
        { 
            text: "愿你眼中总有光芒活成想要的模样，愿你心中总有希望活成期待的样子；愿你脚下总有力量走成想要的道路，愿你手中总有收获成为想要的自己", 
            rhyme: "芒/样/望/子",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "时光不老我们不散岁月静好我们不变，青春不老我们不散年华静好我们不变；友谊不老我们不散真情不变我们不散，爱情不老我们不散真心不变我们不变", 
            rhyme: "散/变/散/变",
            source: "AI 创作", 
            theme: "友情" 
        },
        { 
            text: "愿所有美好如期而至愿所有幸运不期而遇，愿所有幸福如约而来愿所有快乐如期而至；愿所有梦想都能实现愿所有希望都能成真，愿所有爱情都能长久愿所有友情都能永恒", 
            rhyme: "至/遇/来/至",
            source: "AI 创作", 
            theme: "祝福" 
        },
        { 
            text: "人生没有彩排每一天都是现场直播，生活没有重来每一天都是珍贵时光；爱情没有预演每一天都是真实上演，梦想没有假设每一天都是奋斗时光", 
            rhyme: "播/光/演/光",
            source: "AI 创作", 
            theme: "珍惜" 
        }
    ],

    // 超宽韵映射表（更宽松的押韵）
    wideRhymeMap: {
        // an/ang/en/eng/in/ing 等鼻音韵母
        'an': ['an', 'ang', 'ian', 'uan', 'en', 'in'],
        'ang': ['ang', 'an', 'iang', 'uang', 'eng', 'ong'],
        'en': ['en', 'eng', 'in', 'ing', 'un', 'an'],
        'eng': ['eng', 'en', 'ing', 'ong', 'iong', 'ang'],
        'in': ['in', 'ing', 'en', 'eng', 'an'],
        'ing': ['ing', 'in', 'eng', 'ong', 'iang'],
        'un': ['un', 'ong', 'en', 'eng', 'in'],
        'ong': ['ong', 'eng', 'iong', 'un', 'ing'],
        'ian': ['ian', 'an', 'iang', 'uan', 'in'],
        'iang': ['iang', 'ang', 'ian', 'uang', 'ing'],
        'uan': ['uan', 'an', 'ian', 'uang', 'un'],
        'uang': ['uang', 'ang', 'iang', 'uan', 'ong'],
        'iong': ['iong', 'ong', 'ing', 'eng'],
        
        // i/ü 系列
        'i': ['i', 'ü', 'ei', 'ui', 'ie', 'üe'],
        'ü': ['ü', 'i', 'u', 'üe', 'ie'],
        'u': ['u', 'ü', 'ou', 'iu', 'uo', 'ong'],
        
        // o/e 系列
        'o': ['o', 'uo', 'e', 'io', 'ou'],
        'e': ['e', 'o', 'uo', 'ie', 'ue', 'ei'],
        'uo': ['uo', 'o', 'e', 'io', 'u', 'ou'],

        'ie': ['ie', 'e', 'ue', 'i', 'üe'],
        'ue': ['ue', 'ie', 'e', 'ü', 'i'],
        'io': ['io', 'o', 'uo'],
        
        // a 系列
        'a': ['a', 'ia', 'ua', 'ai', 'an', 'ang'],
        'ia': ['ia', 'a', 'ua', 'ie', 'ian'],
        'ua': ['ua', 'a', 'ia', 'uo', 'uai'],
        
        // ao/ou 系列
        'ao': ['ao', 'iao', 'ou', 'iu', 'ang'],
        'iao': ['iao', 'ao', 'ou', 'iu', 'iang'],
        'ou': ['ou', 'ao', 'iu', 'u', 'ong'],
        'iu': ['iu', 'ou', 'ao', 'ui', 'iong'],
        
        // ai/ei 系列
        'ai': ['ai', 'uai', 'ei', 'ui', 'an'],
        'uai': ['uai', 'ai', 'ei', 'uang'],
        'ei': ['ei', 'ai', 'ui', 'i', 'en'],
        'ui': ['ui', 'ei', 'iu', 'i', 'un'],
        
        // 单音
        'er': ['er', 'e'],
        'zhi': ['zhi', 'zi', 'chi', 'ci', 'shi', 'si', 'ri'],
        'chi': ['chi', 'zhi', 'ci', 'shi', 'si', 'ri'],
        'shi': ['shi', 'si', 'zhi', 'chi', 'ci', 'ri'],
        'ri': ['ri', 'zhi', 'chi', 'shi', 'zi', 'ci', 'si'],
        'zi': ['zi', 'ci', 'si', 'zhi', 'chi', 'shi'],
        'ci': ['ci', 'zi', 'si', 'zhi', 'chi', 'shi'],
        'si': ['si', 'zi', 'ci', 'shi', 'zhi', 'chi']
    },

    // 超宽韵映射（更松的规则）
    superWideRhymeMap: {
        // 所有鼻音韵母互通
        'an': ['an', 'ang', 'ian', 'uan', 'en', 'in', 'un', 'eng', 'ing', 'ong', 'iong'],
        'ang': ['ang', 'an', 'iang', 'uang', 'eng', 'ong', 'en', 'in', 'ing', 'un'],
        'ian': ['ian', 'an', 'iang', 'uan', 'in', 'ing', 'en', 'ang'],
        'iang': ['iang', 'ang', 'ian', 'uang', 'ing', 'ong', 'eng'],
        'uan': ['uan', 'an', 'ian', 'uang', 'un', 'ong', 'en'],
        'uang': ['uang', 'ang', 'iang', 'uan', 'ong', 'eng'],
        'en': ['en', 'eng', 'in', 'ing', 'un', 'an', 'ang', 'ong'],
        'eng': ['eng', 'en', 'ing', 'ong', 'iong', 'ang', 'an', 'in'],
        'in': ['in', 'ing', 'en', 'eng', 'an', 'ian', 'ang'],
        'ing': ['ing', 'in', 'eng', 'ong', 'iang', 'en', 'ang'],
        'un': ['un', 'ong', 'en', 'eng', 'in', 'uan'],
        'ong': ['ong', 'eng', 'iong', 'un', 'ing', 'ang', 'uang'],
        'iong': ['iong', 'ong', 'ing', 'eng', 'iang'],
        
        // i/ü/u 系列互通
        'i': ['i', 'ü', 'ei', 'ui', 'ie', 'üe', 'u', 'iu'],
        'ü': ['ü', 'i', 'u', 'üe', 'ie', 'ui'],
        'u': ['u', 'ü', 'ou', 'iu', 'uo', 'ong', 'i'],
        
        // a/ia/ua 系列
        'a': ['a', 'ia', 'ua', 'ai', 'an', 'ang', 'ao'],
        'ia': ['ia', 'a', 'ua', 'ie', 'ian', 'iang'],
        'ua': ['ua', 'a', 'ia', 'uo', 'uai', 'uang'],
        
        // ai/ei/ui 系列
        'ai': ['ai', 'uai', 'ei', 'ui', 'an', 'ian'],
        'ei': ['ei', 'ai', 'ui', 'i', 'en', 'eng', 'in'],
        'ui': ['ui', 'ei', 'iu', 'i', 'un', 'in'],
        'uai': ['uai', 'ai', 'ei', 'uang', 'ua'],
        
        // ao/ou/iu 系列
        'ao': ['ao', 'iao', 'ou', 'iu', 'ang', 'an'],
        'iao': ['iao', 'ao', 'ou', 'iu', 'iang', 'ian'],
        'ou': ['ou', 'ao', 'iu', 'u', 'ong', 'eng'],
        'iu': ['iu', 'ou', 'ao', 'ui', 'iong', 'ong'],
        
        // o/e/uo/io/io 系列
        'o': ['o', 'uo', 'e', 'io', 'ou', 'ong'],
        'e': ['e', 'o', 'uo', 'ie', 'ue', 'ei', 'en', 'eng'],
        'uo': ['uo', 'o', 'e', 'io', 'u', 'ou', 'ong'],
        'ie': ['ie', 'e', 'ue', 'i', 'üe', 'ia'],
        'ue': ['ue', 'ie', 'e', 'ü', 'i', 'üe'],
        'üe': ['üe', 'ue', 'ie', 'ü', 'i'],
        
        // 整体认读
        'zhi': ['zhi', 'zi', 'chi', 'ci', 'shi', 'si', 'ri', 'z', 'c', 's', 'zh', 'ch', 'sh', 'r'],
        'zi': ['zi', 'ci', 'si', 'zhi', 'chi', 'shi', 'z', 'c', 's'],
        'chi': ['chi', 'zhi', 'ci', 'shi', 'si', 'ri', 'zh', 'ch', 'sh', 'z', 'c', 's'],
        'ci': ['ci', 'zi', 'si', 'zhi', 'chi', 'shi', 'c', 'z', 's'],
        'shi': ['shi', 'si', 'zhi', 'chi', 'ci', 'ri', 'sh', 'zh', 'ch', 's', 'z', 'c'],
        'si': ['si', 'zi', 'ci', 'shi', 'zhi', 'chi', 's', 'z', 'c', 'sh', 'zh', 'ch'],
        'ri': ['ri', 'zhi', 'chi', 'shi', 'zi', 'ci', 'si', 'r', 'zh', 'ch', 'sh']
    }
};

// 数据版本号
const DATA_VERSION = '3.0.0';

// 导出到全局作用域（供浏览器直接使用）
if (typeof window !== 'undefined') {
    window.RHYME_DATA = RHYME_DATA;
    window.DATA_VERSION = DATA_VERSION;
}
