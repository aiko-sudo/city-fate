// 城市推荐算法模块

import { Wuxing } from './bazi';
import { ALL_CITIES, City, getCitiesByElement, getNineYunBonus } from './city-data';

// 五行相生关系
export const WUXING_GENERATE: Record<Wuxing, Wuxing[]> = {
  '木': ['火', '土'],
  '火': ['土', '金'],
  '土': ['金', '水'],
  '金': ['水', '木'],
  '水': ['木', '火']
};

// 五行相克关系
export const WUXING_OVERCOME: Record<Wuxing, Wuxing[]> = {
  '木': ['土'],
  '火': ['金'],
  '土': ['水'],
  '金': ['木'],
  '水': ['火']
};

// 五行相同（比和）
export const WUXING_PEER: Wuxing[] = ['木', '火', '土', '金', '水'];

// 性格测试维度
export interface PersonalityTestResult {
  wood: number;  // 木性维度
  fire: number;  // 火性维度
  earth: number; // 土性维度
  metal: number; // 金属性维度
  water: number; // 水性维度
  dominantElement: Wuxing;
  secondaryElement: Wuxing;
}

// 推荐结果
export interface CityRecommendation {
  city: City;
  matchScore: number; // 综合匹配分
  baziScore: number; // 八字匹配分
  personalityScore: number; // 性格匹配分
  nineYunBonus: number; // 九运加成
  tier: '天命之城' | '福地之选' | '潜龙之地';
  analysis: string;
}

// 计算两个五行的匹配度
export function calculateElementMatch(
  usefulGod: Wuxing[],
  cityElement: Wuxing
): { score: number; relationship: '相生' | '比和' | '相克' | '被泄' } {
  // 优先检查相生关系
  for (const wuxing of usefulGod) {
    const generates = WUXING_GENERATE[wuxing];
    if (generates.includes(cityElement)) {
      return { score: 40, relationship: '相生' };
    }
  }
  
  // 检查比和关系
  if (usefulGod.includes(cityElement)) {
    return { score: 30, relationship: '比和' };
  }
  
  // 检查相克关系
  for (const wuxing of usefulGod) {
    const overcomes = WUXING_OVERCOME[wuxing];
    if (overcomes.includes(cityElement)) {
      return { score: 10, relationship: '相克' };
    }
  }
  
  // 检查被泄（日主生City五行，消耗大）
  const generates = WUXING_GENERATE[cityElement];
  if (usefulGod.some(w => generates.includes(w))) {
    return { score: 5, relationship: '被泄' };
  }
  
  return { score: 0, relationship: '相克' };
}

// 计算八字匹配分数（满分60分）
export function calculateBaziScore(usefulGod: Wuxing[], city: City): number {
  const elementMatch = calculateElementMatch(usefulGod, city.element);
  return elementMatch.score;
}

// 计算性格匹配分数（满分40分）
export function calculatePersonalityScore(
  personality: PersonalityTestResult,
  city: City
): number {
  const dominantWeight = 0.6;
  const secondaryWeight = 0.4;
  
  let score = 0;
  
  // 主性格权重
  if (personality.dominantElement === city.element) {
    score += 30 * dominantWeight;
  } else {
    const generates = WUXING_GENERATE[city.element];
    if (personality.dominantElement && generates.includes(personality.dominantElement)) {
      score += 20 * dominantWeight;
    } else if (personality.secondaryElement === city.element) {
      score += 15 * dominantWeight;
    } else {
      score += 10 * dominantWeight;
    }
  }
  
  // 辅助性格权重
  if (personality.secondaryElement === city.element) {
    score += 30 * secondaryWeight;
  } else {
    const generates = WUXING_GENERATE[city.element];
    if (personality.secondaryElement && generates.includes(personality.secondaryElement)) {
      score += 20 * secondaryWeight;
    }
  }
  
  return score;
}

// 生成分析文案
export function generateAnalysis(
  usefulGod: Wuxing[],
  city: City,
  relationship: '相生' | '比和' | '相克' | '被泄',
  personality: PersonalityTestResult
): string {
  const relationshipTexts: Record<string, string> = {
    '相生': `您的喜用神${usefulGod.join('、')}与${city.name}的${city.element}属性形成相生关系。${getGenerateText(usefulGod[0], city.element)}，在此地您将获得持续的滋养与发展。`,
    '比和': `您的喜用神${usefulGod.join('、')}与${city.name}的${city.element}属性相同，为比和关系。能量共振，但需注意过旺则折。`,
    '相克': `注意：您的喜用神${usefulGod.join('、')}与${city.name}的${city.element}属性相克。需要八字身强可担此消耗，或需通关化解。`,
    '被泄': `注意：您的喜用神${usefulGod.join('、')}生${city.name}的${city.element}属性（火生土为食伤）。在此地付出较多，需评估价值回报。`
  };
  
  return relationshipTexts[relationship] || '';
}

// 获取相生文案
function getGenerateText(from: Wuxing, to: Wuxing): string {
  const texts: Record<string, string> = {
    '水生木': '水主智慧流动，木主生长发展',
    '木生火': '木主生发，火主光明',
    '火生土': '火主文明，土主承载',
    '土生金': '土主孕育，金主收敛',
    '金生水': '金主清冷，水主流通'
  };
  
  return texts[`${from}生${to}`] || '';
}

// 综合推荐算法
export function recommendCities(
  usefulGod: Wuxing[],
  personality: PersonalityTestResult,
  topN: number = 10
): CityRecommendation[] {
  const recommendations: CityRecommendation[] = [];
  
  for (const city of ALL_CITIES) {
    // 计算八字匹配分（满分60）
    const elementMatch = calculateElementMatch(usefulGod, city.element);
    const baziScore = elementMatch.score * 1.5; // 调整到满分60
    
    // 计算性格匹配分（满分40）
    const personalityScore = calculatePersonalityScore(personality, city);
    
    // 九运加成
    const nineYunBonus = getNineYunBonus(city);
    
    // 综合分数
    const matchScore = Math.min(100, baziScore + personalityScore + nineYunBonus);
    
    // 确定层级
    let tier: '天命之城' | '福地之选' | '潜龙之地';
    if (matchScore >= 90) {
      tier = '天命之城';
    } else if (matchScore >= 75) {
      tier = '福地之选';
    } else {
      tier = '潜龙之地';
    }
    
    // 生成分析文案
    const analysis = generateAnalysis(usefulGod, city, elementMatch.relationship, personality);
    
    recommendations.push({
      city,
      matchScore: Math.round(matchScore * 10) / 10,
      baziScore: Math.round(baziScore * 10) / 10,
      personalityScore: Math.round(personalityScore * 10) / 10,
      nineYunBonus,
      tier,
      analysis
    });
  }
  
  // 按匹配分数降序排序
  recommendations.sort((a, b) => b.matchScore - a.matchScore);
  
  return recommendations.slice(0, topN);
}

// 按层级筛选推荐
export function getRecommendationsByTier(
  recommendations: CityRecommendation[],
  tier: '天命之城' | '福地之选' | '潜龙之地'
): CityRecommendation[] {
  return recommendations.filter(r => r.tier === tier);
}
