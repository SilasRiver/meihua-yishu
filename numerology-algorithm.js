// Numerology Algorithm - Plum Blossom Numerology
// 梅花易数算法模块

class MeiHuaNumerology {
    constructor() {
        // 八卦对应的二进制表示（从下到上）
        this.trigramBinary = {
            '111': '乾', // 天
            '000': '坤', // 地
            '100': '震', // 雷
            '010': '坎', // 水
            '001': '艮', // 山
            '110': '巽', // 风
            '101': '离', // 火
            '011': '兑'  // 泽
        };
        
        // 八卦对应的五行
        this.trigramElements = {
            '乾': 'metal', '兑': 'metal',  // 金
            '震': 'wood', '巽': 'wood',    // 木
            '坎': 'water',                  // 水
            '离': 'fire',                   // 火
            '坤': 'earth', '艮': 'earth'   // 土
        };
        
        // 八卦象征
        this.trigramSymbols = {
            '乾': '☰', '坤': '☷', '震': '☳', '坎': '☵',
            '艮': '☶', '巽': '☴', '离': '☲', '兑': '☱'
        };
        
        // 地支对应时辰
        this.earthlyBranches = {
            1: '子', 2: '丑', 3: '寅', 4: '卯', 5: '辰', 6: '巳',
            7: '午', 8: '未', 9: '申', 10: '酉', 11: '戌', 12: '亥'
        };
    }
    
    /**
     * 计算上卦
     * 公式：(年 + 月 + 日) ÷ 8 取余数
     */
    calculateUpperTrigram(year, month, day) {
        const sum = year + month + day;
        const remainder = sum % 8;
        return this.getTrigramFromNumber(remainder);
    }
    
    /**
     * 计算下卦
     * 公式：(年 + 月 + 日 + 时) ÷ 8 取余数
     */
    calculateLowerTrigram(year, month, day, hour) {
        const sum = year + month + day + hour;
        const remainder = sum % 8;
        return this.getTrigramFromNumber(remainder);
    }
    
    /**
     * 计算动爻
     * 公式：(年 + 月 + 日 + 时) ÷ 6 取余数
     */
    calculateMovingLine(year, month, day, hour) {
        const sum = year + month + day + hour;
        const remainder = sum % 6;
        return remainder === 0 ? 6 : remainder;
    }
    
    /**
     * 根据数字获取卦名
     */
    getTrigramFromNumber(num) {
        const trigramMap = {
            1: '乾', 2: '兑', 3: '离', 4: '震',
            5: '巽', 6: '坎', 7: '艮', 0: '坤'
        };
        return trigramMap[num];
    }
    
    /**
     * 根据上下卦生成六爻
     */
    generateHexagramLines(upperTrigram, lowerTrigram) {
        // 获取上卦的三爻
        const upperLines = this.getTrigramLines(upperTrigram);
        // 获取下卦的三爻
        const lowerLines = this.getTrigramLines(lowerTrigram);
        // 合并为六爻（从下到上）
        return [...lowerLines, ...upperLines];
    }
    
    /**
     * 获取单个卦的三爻
     */
    getTrigramLines(trigramName) {
        const trigramLines = {
            '乾': [1, 1, 1], // 阳阳阳
            '坤': [0, 0, 0], // 阴阴阴
            '震': [1, 0, 0], // 阳阴阴
            '坎': [0, 1, 0], // 阴阳阴
            '艮': [0, 0, 1], // 阴阴阳
            '巽': [1, 1, 0], // 阳阳阴
            '离': [1, 0, 1], // 阳阴阳
            '兑': [0, 1, 1]  // 阴阳阳
        };
        return trigramLines[trigramName];
    }
    
    /**
     * 根据六爻获取卦名
     */
    getHexagramFromLines(lines) {
        const upperLines = lines.slice(3, 6).join('');
        const lowerLines = lines.slice(0, 3).join('');
        const upperTrigram = this.trigramBinary[upperLines];
        const lowerTrigram = this.trigramBinary[lowerLines];
        return {
            upper: upperTrigram,
            lower: lowerTrigram,
            fullName: this.getHexagramFullName(upperTrigram, lowerTrigram)
        };
    }
    
    /**
     * 获取卦的全名
     */
    getHexagramFullName(upper, lower) {
        const hexagramNames = {
            '乾乾': '乾为天', '坤坤': '坤为地', '震震': '震为雷', '坎坎': '坎为水',
            '艮艮': '艮为山', '巽巽': '巽为风', '离离': '离为火', '兑兑': '兑为泽',
            '坤乾': '天地否', '乾坤': '地天泰', '坎震': '水雷屯', '艮坎': '山水蒙',
            '坎乾': '水天需', '乾坎': '天水讼', '坤坎': '地水师', '坎坤': '水地比',
            '巽乾': '风天小畜', '乾兑': '天泽履', '坤震': '地雷复', '乾震': '天雷无妄',
            '艮乾': '山天大畜', '震艮': '山雷颐', '兑巽': '泽风大过', '离坎': '水火既济',
            '坎离': '火水未济', '乾巽': '天风姤', '坤兑': '地泽临', '巽坤': '风地观',
            '震离': '火雷噬嗑', '艮离': '山火贲', '艮坤': '山地剥', '坤震': '地雷复',
            '兑震': '泽雷随', '艮巽': '山风蛊', '坤兑': '地泽临', '巽坤': '风地观',
            '震兑': '雷泽归妹', '巽离': '风火家人', '离兑': '火泽睽', '坎艮': '水山蹇',
            '震坎': '雷水解', '艮兑': '山泽损', '巽震': '风雷益', '兑乾': '泽天夬',
            '乾兑': '天泽履', '兑坤': '泽地萃', '巽坎': '水风井', '兑离': '泽火革',
            '离巽': '火风鼎', '震震': '震为雷', '艮艮': '艮为山', '巽艮': '风山渐',
            '震兑': '雷泽归妹', '离震': '雷火丰', '艮离': '火山旅', '巽巽': '巽为风',
            '兑兑': '兑为泽', '坎巽': '风水涣', '兑坎': '水泽节', '巽兑': '风泽中孚',
            '震艮': '雷山小过', '离坎': '水火既济', '坎离': '火水未济'
        };
        return hexagramNames[upper + lower] || upper + '上' + lower + '下';
    }
    
    /**
     * 生成互卦
     * 互卦取主卦的二、三、四爻为下卦，三、四、五爻为上卦
     */
    generateMutualHexagram(lines) {
        // lines[0]是初爻，lines[5]是上爻
        // 下互卦：二、三、四爻
        const lowerMutual = [lines[1], lines[2], lines[3]];
        // 上互卦：三、四、五爻
        const upperMutual = [lines[2], lines[3], lines[4]];
        
        const mutualLines = [...lowerMutual, ...upperMutual];
        return this.getHexagramFromLines(mutualLines);
    }
    
    /**
     * 生成变卦
     * 根据动爻变化
     */
    generateChangedHexagram(lines, movingLine) {
        const changedLines = [...lines];
        // 动爻变化（阳变阴，阴变阳）
        changedLines[movingLine - 1] = changedLines[movingLine - 1] === 1 ? 0 : 1;
        return this.getHexagramFromLines(changedLines);
    }
    
    /**
     * 确定体卦和用卦
     * 动爻所在的卦为用卦，不动的为体卦
     */
    determineBodyUseTrigrams(lines, movingLine, upperTrigram, lowerTrigram) {
        // 动爻在下卦（1-3爻）
        if (movingLine <= 3) {
            return {
                body: { name: upperTrigram, element: this.trigramElements[upperTrigram] },
                use: { name: lowerTrigram, element: this.trigramElements[lowerTrigram] }
            };
        }
        // 动爻在上卦（4-6爻）
        else {
            return {
                body: { name: lowerTrigram, element: this.trigramElements[lowerTrigram] },
                use: { name: upperTrigram, element: this.trigramElements[upperTrigram] }
            };
        }
    }
    
    /**
     * 分析五行关系
     */
    analyzeElementRelation(bodyElement, useElement) {
        const relations = {
            generate: '相生',  // 生我
            overcome: '相克',  // 克我
            generated: '我生', // 我生
            overcomed: '我克', // 我克
            same: '比和'       // 同类
        };
        
        if (bodyElement === useElement) {
            return { type: 'same', fortune: '中吉', description: '体用比和，诸事顺利，稳中有进。' };
        }
        
        // 检查是否相生
        if (FIVE_ELEMENTS_RELATIONS.generate[useElement] === bodyElement) {
            return { type: 'generate', fortune: '大吉', description: '用生体，得贵人相助，诸事顺遂，吉祥如意。' };
        }
        if (FIVE_ELEMENTS_RELATIONS.generate[bodyElement] === useElement) {
            return { type: 'generated', fortune: '小吉', description: '体生用，虽有所付出，但终有回报，需耐心等待。' };
        }
        
        // 检查是否相克
        if (FIVE_ELEMENTS_RELATIONS.overcome[useElement] === bodyElement) {
            return { type: 'overcome', fortune: '凶', description: '用克体，受制于人，诸事不顺，宜守不宜进。' };
        }
        if (FIVE_ELEMENTS_RELATIONS.overcome[bodyElement] === useElement) {
            return { type: 'overcomed', fortune: '小吉', description: '体克用，能够制胜，但需费心劳力，终有所获。' };
        }
        
        return { type: 'neutral', fortune: '平', description: '五行无明显关系，平稳发展。' };
    }
    
    /**
     * 获取卦的卦辞
     */
    getHexagramText(hexagramKey) {
        return HEXAGRAM_LIBRARY[hexagramKey] || DEFAULT_HEXAGRAM;
    }
    
    /**
     * 主计算方法
     */
    calculate(input) {
        const { year, month, day, hour, name, gender } = input;
        
        // 计算上卦
        const upperTrigram = this.calculateUpperTrigram(year, month, day);
        
        // 计算下卦
        const lowerTrigram = this.calculateLowerTrigram(year, month, day, hour);
        
        // 计算动爻
        const movingLine = this.calculateMovingLine(year, month, day, hour);
        
        // 生成六爻
        const hexagramLines = this.generateHexagramLines(upperTrigram, lowerTrigram);
        
        // 获取本卦信息
        const primaryHexagram = this.getHexagramFromLines(hexagramLines);
        const primaryKey = hexagramLines.join('');
        const primaryText = this.getHexagramText(primaryKey);
        
        // 生成互卦
        const mutualHexagram = this.generateMutualHexagram(hexagramLines);
        const mutualLines = this.generateHexagramLines(mutualHexagram.upper, mutualHexagram.lower);
        const mutualKey = mutualLines.join('');
        const mutualText = this.getHexagramText(mutualKey);
        
        // 生成变卦
        const changedHexagram = this.generateChangedHexagram(hexagramLines, movingLine);
        const changedLines = this.generateHexagramLines(changedHexagram.upper, changedHexagram.lower);
        const changedKey = changedLines.join('');
        const changedText = this.getHexagramText(changedKey);
        
        // 确定体用卦
        const bodyUse = this.determineBodyUseTrigrams(hexagramLines, movingLine, upperTrigram, lowerTrigram);
        
        // 分析五行关系
        const elementRelation = this.analyzeElementRelation(bodyUse.body.element, bodyUse.use.element);
        
        // 返回完整结果
        return {
            // 用户信息
            user: { name, gender, year, month, day, hour },
            
            // 本卦
            primary: {
                ...primaryHexagram,
                lines: hexagramLines,
                text: primaryText,
                symbol: this.trigramSymbols[primaryHexagram.upper]
            },
            
            // 互卦
            mutual: {
                ...mutualHexagram,
                lines: mutualLines,
                text: mutualText,
                symbol: this.trigramSymbols[mutualHexagram.upper]
            },
            
            // 变卦
            changed: {
                ...changedHexagram,
                lines: changedLines,
                text: changedText,
                symbol: this.trigramSymbols[changedHexagram.upper]
            },
            
            // 动爻
            movingLine: movingLine,
            movingLineText: MOVING_LINE_TEXTS[movingLine],
            
            // 体用卦
            bodyUse: bodyUse,
            
            // 五行关系
            elementRelation: elementRelation,
            
            // 计算参数
            calculation: {
                year, month, day, hour,
                yearMonthDaySum: year + month + day,
                yearMonthDayHourSum: year + month + day + hour
            }
        };
    }
}

// 导出
const numerology = new MeiHuaNumerology();
