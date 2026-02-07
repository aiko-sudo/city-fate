// 八字命理计算核心模块

// 天干
export const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;
export type HeavenlyStem = typeof HEAVENLY_STEMS[number];

// 地支
export const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;
export type EarthlyBranch = typeof EARTHLY_BRANCHES[number];

// 五行
export const WUXING = ['木', '火', '土', '金', '水'] as const;
export type Wuxing = typeof WUXING[number];

// 天干五行映射
export const STEM_WUXING: Record<HeavenlyStem, Wuxing> = {
  '甲': '木',
  '乙': '木',
  '丙': '火',
  '丁': '火',
  '戊': '土',
  '己': '土',
  '庚': '金',
  '辛': '金',
  '壬': '水',
  '癸': '水'
};

// 地支五行映射
export const BRANCH_WUXING: Record<EarthlyBranch, Wuxing> = {
  '子': '水',
  '丑': '土',
  '寅': '木',
  '卯': '木',
  '辰': '土',
  '巳': '火',
  '午': '火',
  '未': '土',
  '申': '金',
  '酉': '金',
  '戌': '土',
  '亥': '水'
};

// 月令地支与五行旺衰
export const MONTH_BRANCH_WUXING: Record<EarthlyBranch, { wuxing: Wuxing; strength: '旺' | '相' | '休' | '囚' | '死' }> = {
  '寅': { wuxing: '木', strength: '旺' },
  '卯': { wuxing: '木', strength: '旺' },
  '辰': { wuxing: '土', strength: '相' },
  '巳': { wuxing: '火', strength: '相' },
  '午': { wuxing: '火', strength: '旺' },
  '未': { wuxing: '土', strength: '相' },
  '申': { wuxing: '金', strength: '相' },
  '酉': { wuxing: '金', strength: '旺' },
  '戌': { wuxing: '土', strength: '相' },
  '亥': { wuxing: '水', strength: '相' },
  '子': { wuxing: '水', strength: '旺' },
  '丑': { wuxing: '土', strength: '相' }
};

// 藏干映射
export const BRANCH_HIDDEN_STEMS: Record<EarthlyBranch, HeavenlyStem[]> = {
  '子': ['癸'],
  '丑': ['己', '癸', '辛'],
  '寅': ['甲', '丙', '戊'],
  '卯': ['乙'],
  '辰': ['戊', '乙', '癸'],
  '巳': ['丙', '庚', '戊'],
  '午': ['丁', '己'],
  '未': ['己', '丁', '乙'],
  '申': ['庚', '壬', '戊'],
  '酉': ['辛'],
  '戌': ['戊', '辛', '丁'],
  '亥': ['壬', '甲']
};

// 日主状态
export type DayMasterStatus = '身强' | '身弱' | '中和';

// 八字结构
export interface BaziChart {
  year: { stem: HeavenlyStem; branch: EarthlyBranch };
  month: { stem: HeavenlyStem; branch: EarthlyBranch };
  day: { stem: HeavenlyStem; branch: EarthlyBranch };
  hour: { stem: HeavenlyStem; branch: EarthlyBranch };
  dayMaster: HeavenlyStem;
  dayMasterWuxing: Wuxing;
  status: DayMasterStatus;
  usefulGod: Wuxing[]; // 喜用神
  badGod: Wuxing[]; // 忌神
}

// 计算年柱
export function getYearPillar(year: number): { stem: HeavenlyStem; branch: EarthlyBranch } {
  const stemIndex = (year - 4) % 10;
  const branchIndex = (year - 4) % 12;
  return {
    stem: HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10],
    branch: EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12]
  };
}

// 计算月柱
export function getMonthPillar(year: number, month: number): { stem: HeavenlyStem; branch: EarthlyBranch } {
  // 月支计算
  const monthBranchIndex = (month - 1) % 12;
  const branch = EARTHLY_BRANCHES[monthBranchIndex];
  
  // 月干计算：年干对应月干起运
  const yearStemIndex = HEAVENLY_STEMS.findIndex(s => s === getYearPillar(year).stem);
  
  // 甲己年起丙寅月，乙庚年起戊寅月，丙辛年起庚寅月，丁壬年起壬寅月，戊癸年起甲寅月
  const monthStemStart: Record<number, number> = {
    0: 2, // 甲年：丙寅
    1: 4, // 乙年：戊寅
    2: 6, // 丙年：庚寅
    3: 8, // 丁年：壬寅
    4: 0, // 戊年：甲寅
    5: 2, // 己年：丙寅
    6: 4, // 庚年：戊寅
    7: 6, // 辛年：庚寅
    8: 8, // 壬年：壬寅
    9: 0  // 癸年：甲寅
  };
  
  const stemIndex = (monthStemStart[yearStemIndex] + (month - 1)) % 10;
  return {
    stem: HEAVENLY_STEMS[stemIndex],
    branch: branch
  };
}

// 计算日柱（使用已知日期验证的算法）
export function getDayPillar(date: Date): { stem: HeavenlyStem; branch: EarthlyBranch } {
  const baseDate = new Date(1924, 0, 1); // 甲子日
  const diffDays = Math.floor((date.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  
  const stemIndex = diffDays % 10;
  const branchIndex = diffDays % 12;
  
  return {
    stem: HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10],
    branch: EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12]
  };
}

// 计算时柱
export function getHourPillar(dayStem: HeavenlyStem, hour: number): { stem: HeavenlyStem; branch: EarthlyBranch } {
  // 时支计算
  const hourBranchIndex = Math.floor(hour / 2) % 12;
  const branch = EARTHLY_BRANCHES[hourBranchIndex];
  
  // 日干对应时干起运
  const dayStemIndex = HEAVENLY_STEMS.findIndex(s => s === dayStem);
  const hourStemStart: Record<number, number> = {
    0: 0,  // 甲日子时：甲
    1: 2,  // 乙日子时：丙
    2: 4,  // 丙日子时：戊
    3: 6,  // 丁日子时：庚
    4: 8,  // 戊日子时：壬
    5: 0,  // 己日子时：甲
    6: 2,  // 庚日子时：丙
    7: 4,  // 辛日子时：戊
    8: 6,  // 壬日子时：庚
    9: 8   // 癸日子时：壬
  };
  
  const stemIndex = (hourStemStart[dayStemIndex] + hourBranchIndex) % 10;
  return {
    stem: HEAVENLY_STEMS[stemIndex],
    branch: branch
  };
}

// 判断日主强弱
export function judgeDayMasterStrength(
  dayMaster: HeavenlyStem,
  monthBranch: EarthlyBranch,
  yearBranch: EarthlyBranch,
  dayBranch: EarthlyBranch,
  hourBranch: EarthlyBranch,
  yearStem: HeavenlyStem,
  monthStem: HeavenlyStem,
  hourStem: HeavenlyStem
): DayMasterStatus {
  const dayMasterWuxing = STEM_WUXING[dayMaster];
  const monthWuxing = MONTH_BRANCH_WUXING[monthBranch].wuxing;
  
  let score = 0;
  
  // 1. 得令（最重要）：日主与月令五行关系
  const generateRelations: Record<Wuxing, Wuxing[]> = {
    '木': ['火', '土'],
    '火': ['土', '金'],
    '土': ['金', '水'],
    '金': ['水', '木'],
    '水': ['木', '火']
  };
  
  const overcomeRelations: Record<Wuxing, Wuxing[]> = {
    '木': ['土'],
    '火': ['金'],
    '土': ['水'],
    '金': ['木'],
    '水': ['火']
  };
  
  // 月令判断
  if (monthWuxing === dayMasterWuxing) {
    score += 5; // 同
  } else if (generateRelations[dayMasterWuxing].includes(monthWuxing)) {
    score += 4; // 日主生月令
  } else if (generateRelations[monthWuxing].includes(dayMasterWuxing)) {
    score -= 3; // 月令生日主
  } else if (overcomeRelations[dayMasterWuxing].includes(monthWuxing)) {
    score += 2; // 日主克月令
  } else if (overcomeRelations[monthWuxing].includes(dayMasterWuxing)) {
    score -= 4; // 月令克日主
  }
  
  // 2. 得地：四柱地支中有日主之根
  const rootBranches: Record<HeavenlyStem, EarthlyBranch[]> = {
    '甲': ['寅', '卯'],
    '乙': ['寅', '卯', '辰'],
    '丙': ['巳', '午'],
    '丁': ['巳', '午', '未'],
    '戊': ['巳', '午', '辰', '戌'],
    '己': ['巳', '午', '未', '戌'],
    '庚': ['申', '酉'],
    '辛': ['申', '酉', '戌'],
    '壬': ['亥', '子'],
    '癸': ['亥', '子', '丑']
  };
  
  const roots = rootBranches[dayMaster];
  const allBranches = [yearBranch, monthBranch, dayBranch, hourBranch];
  const rootCount = allBranches.filter(b => roots.includes(b)).length;
  score += rootCount * 2;
  
  // 3. 得势：天干有比劫帮扶
  const peerStems: Record<HeavenlyStem, HeavenlyStem[]> = {
    '甲': ['甲', '乙'],
    '乙': ['甲', '乙'],
    '丙': ['丙', '丁'],
    '丁': ['丙', '丁'],
    '戊': ['戊', '己'],
    '己': ['戊', '己'],
    '庚': ['庚', '辛'],
    '辛': ['庚', '辛'],
    '壬': ['壬', '癸'],
    '癸': ['壬', '癸']
  };
  
  const allStems = [yearStem, monthStem, hourStem];
  const peerCount = allStems.filter(s => peerStems[dayMaster].includes(s)).length;
  score += peerCount * 1;
  
  // 判断强弱
  if (score >= 4) return '身强';
  if (score <= -2) return '身弱';
  return '中和';
}

// 确定喜用神
export function getUsefulGod(
  status: DayMasterStatus,
  dayMasterWuxing: Wuxing
): { usefulGod: Wuxing[]; badGod: Wuxing[] } {
  const wuxingList: Wuxing[] = ['木', '火', '土', '金', '水'];
  
  let usefulGod: Wuxing[] = [];
  let badGod: Wuxing[] = [];
  
  if (status === '身强') {
    // 身强：喜克泄耗（官杀、食伤、财星）
    const overcomeRelations: Record<Wuxing, Wuxing> = {
      '木': '金',
      '火': '水',
      '土': '木',
      '金': '火',
      '水': '土'
    };
    const generateRelations: Record<Wuxing, Wuxing[]> = {
      '木': ['火', '土'],
      '火': ['土', '金'],
      '土': ['金', '水'],
      '金': ['水', '木'],
      '水': ['木', '火']
    };
    
    usefulGod = [overcomeRelations[dayMasterWuxing], ...generateRelations[dayMasterWuxing]];
    const wuxingList: Wuxing[] = ['木', '火', '土', '金', '水'];
    badGod = wuxingList.filter(w => !usefulGod.includes(w) && w !== dayMasterWuxing);
  } else if (status === '身弱') {
    // 身弱：喜生扶（印星、比劫）
    const overcomeRelations: Record<Wuxing, Wuxing> = {
      '木': '土',
      '火': '金',
      '土': '水',
      '金': '木',
      '水': '火'
    };
    const peerStems: Wuxing[] = [dayMasterWuxing];
    
    const generateRelations: Record<Wuxing, Wuxing> = {
      '木': '水',
      '火': '木',
      '土': '火',
      '金': '土',
      '水': '金'
    };
    
    usefulGod = [generateRelations[dayMasterWuxing], ...peerStems];
    badGod = [overcomeRelations[dayMasterWuxing]];
  } else {
    // 中和：平衡为主
    usefulGod = [dayMasterWuxing];
    badGod = [];
  }
  
  return { usefulGod: usefulGod.slice(0, 3), badGod: badGod.slice(0, 2) };
}

// 生成完整八字盘
export function generateBaziChart(
  year: number,
  month: number,
  day: number,
  hour: number
): BaziChart {
  const yearPillar = getYearPillar(year);
  const monthPillar = getMonthPillar(year, month);
  const dayPillar = getDayPillar(new Date(year, month - 1, day));
  const hourPillar = getHourPillar(dayPillar.stem, hour);
  
  const status = judgeDayMasterStrength(
    dayPillar.stem,
    monthPillar.branch,
    yearPillar.branch,
    dayPillar.branch,
    hourPillar.branch,
    yearPillar.stem,
    monthPillar.stem,
    hourPillar.stem
  );
  
  const { usefulGod, badGod } = getUsefulGod(status, STEM_WUXING[dayPillar.stem]);
  
  return {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar,
    dayMaster: dayPillar.stem,
    dayMasterWuxing: STEM_WUXING[dayPillar.stem],
    status,
    usefulGod,
    badGod
  };
}