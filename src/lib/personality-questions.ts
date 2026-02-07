// 性格测试题目数据（50题，五维度各10题）

export type PersonalityDimension = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export type Answer = 1 | 2 | 3 | 4 | 5;

export interface Question {
  id: number;
  dimension: PersonalityDimension;
  text: string;
  reverse?: boolean; // 反向计分题
}

// 木性维度（生长、决断）- 对应创新意识、执行力、竞争心态、目标导向
export const WOOD_QUESTIONS: Question[] = [
  {
    id: 1,
    dimension: 'wood',
    text: '我喜欢尝试新事物，接受新的挑战。'
  },
  {
    id: 2,
    dimension: 'wood',
    text: '我通常能够快速做出决定，不犹豫不决。'
  },
  {
    id: 3,
    dimension: 'wood',
    text: '我热衷于竞争，享受赢的感觉。'
  },
  {
    id: 4,
    dimension: 'wood',
    text: '我设定目标后会全力以赴去实现。'
  },
  {
    id: 5,
    dimension: 'wood',
    text: '我喜欢独立思考，不容易被他人的意见左右。'
  },
  {
    id: 6,
    dimension: 'wood',
    text: '我对自己有信心，相信能够达成目标。'
  },
  {
    id: 7,
    dimension: 'wood',
    text: '我善于发现机会，并迅速抓住它。'
  },
  {
    id: 8,
    dimension: 'wood',
    text: '我不会被困难吓倒，会想办法克服。'
  },
  {
    id: 9,
    dimension: 'wood',
    text: '我追求成长进步，不满足于现状。'
  },
  {
    id: 10,
    dimension: 'wood',
    text: '我有较强的执行力，能够把想法付诸行动。'
  }
];

// 火性维度（热情、表达）- 对应社交活跃度、表现欲、情绪表达、审美偏好
export const FIRE_QUESTIONS: Question[] = [
  {
    id: 11,
    dimension: 'fire',
    text: '我是一个外向的人，喜欢与人交往。'
  },
  {
    id: 12,
    dimension: 'fire',
    text: '我喜欢在公开场合表现自己。'
  },
  {
    id: 13,
    dimension: 'fire',
    text: '我情绪丰富，容易表达自己的感受。'
  },
  {
    id: 14,
    dimension: 'fire',
    text: '我注重个人形象，喜欢穿着打扮。'
  },
  {
    id: 15,
    dimension: 'fire',
    text: '我热情开朗，容易感染周围的人。'
  },
  {
    id: 16,
    dimension: 'fire',
    text: '我喜欢参加社交活动，认识新朋友。'
  },
  {
    id: 17,
    dimension: 'fire',
    text: '我有较强的审美能力，注重美的事物。'
  },
  {
    id: 18,
    dimension: 'fire',
    text: '我乐于分享自己的想法和经历。'
  },
  {
    id: 19,
    dimension: 'fire',
    text: '我活力充沛，精力旺盛。'
  },
  {
    id: 20,
    dimension: 'fire',
    text: '我喜欢成为关注的焦点。'
  }
];

// 土性维度（稳定、包容）- 对应安全感需求、传统观念、耐心程度、归属感
export const EARTH_QUESTIONS: Question[] = [
  {
    id: 21,
    dimension: 'earth',
    text: '我追求稳定的生活，不喜欢频繁变化。'
  },
  {
    id: 22,
    dimension: 'earth',
    text: '我注重家庭，家庭的稳定对我很重要。'
  },
  {
    id: 23,
    dimension: 'earth',
    text: '我比较传统，尊重传统价值观。'
  },
  {
    id: 24,
    dimension: 'earth',
    text: '我有耐心，能够坚持长期做一件事。'
  },
  {
    id: 25,
    dimension: 'earth',
    text: '我需要较强的安全感，才会做出重大决定。'
  },
  {
    id: 26,
    dimension: 'earth',
    text: '我善于倾听，能够包容不同的意见。'
  },
  {
    id: 27,
    dimension: 'earth',
    text: '我重视归属感，在一个地方扎根后不愿轻易离开。'
  },
  {
    id: 28,
    dimension: 'earth',
    text: '我务实低调，不喜欢炫耀。'
  },
  {
    id: 29,
    dimension: 'earth',
    text: '我重视承诺，一旦承诺就会尽力做到。'
  },
  {
    id: 30,
    dimension: 'earth',
    text: '我喜欢有规律的生活节奏。'
  }
];

// 金属性维度（理性、规则）- 对应逻辑分析、规则意识、完美主义、效率追求
export const METAL_QUESTIONS: Question[] = [
  {
    id: 31,
    dimension: 'metal',
    text: '我做任何决定前都会进行理性分析。'
  },
  {
    id: 32,
    dimension: 'metal',
    text: '我注重规则和秩序，认为应该按规矩办事。'
  },
  {
    id: 33,
    dimension: 'metal',
    text: '我追求完美，对自己和他人要求较高。'
  },
  {
    id: 34,
    dimension: 'metal',
    text: '我注重效率，讨厌浪费时间。'
  },
  {
    id: 35,
    dimension: 'metal',
    text: '我逻辑清晰，善于分析问题。'
  },
  {
    id: 36,
    dimension: 'metal',
    text: '我讲究公平公正，不喜欢偏袒。'
  },
  {
    id: 37,
    dimension: 'metal',
    text: '我注重细节，不会忽略小问题。'
  },
  {
    id: 38,
    dimension: 'metal',
    text: '我有较强的原则性，不会轻易妥协。'
  },
  {
    id: 39,
    dimension: 'metal',
    text: '我喜欢整洁有序的环境。'
  },
  {
    id: 40,
    dimension: 'metal',
    text: '我说话直接，不喜欢拐弯抹角。'
  }
];

// 水性维度（智慧、流动）- 对应适应能力、直觉判断、学习欲望、变通性
export const WATER_QUESTIONS: Question[] = [
  {
    id: 41,
    dimension: 'water',
    text: '我适应能力强，能够快速融入新环境。'
  },
  {
    id: 42,
    dimension: 'water',
    text: '我直觉敏锐，常常能够预感到事情的发展。'
  },
  {
    id: 43,
    dimension: 'water',
    text: '我学习欲望强，对新知识充满好奇。'
  },
  {
    id: 44,
    dimension: 'water',
    text: '我善于变通，不拘泥于一种方法。'
  },
  {
    id: 45,
    dimension: 'water',
    text: '我善于沟通，能够与不同类型的人交流。'
  },
  {
    id: 46,
    dimension: 'water',
    text: '我灵活多变，能够应对各种突发情况。'
  },
  {
    id: 47,
    dimension: 'water',
    text: '我喜欢探索未知，不害怕不确定性。'
  },
  {
    id: 48,
    dimension: 'water',
    text: '我善于收集信息，全面了解情况后再行动。'
  },
  {
    id: 49,
    dimension: 'water',
    text: '我理解力强，能够快速理解复杂的概念。'
  },
  {
    id: 50,
    dimension: 'water',
    text: '我善于察言观色，理解他人的需求。'
  }
];

// 所有题目汇总
export const ALL_QUESTIONS: Question[] = [
  ...WOOD_QUESTIONS,
  ...FIRE_QUESTIONS,
  ...EARTH_QUESTIONS,
  ...METAL_QUESTIONS,
  ...WATER_QUESTIONS
];

// 计算各维度得分
export function calculateDimensionScores(answers: Record<number, Answer>): {
  scores: Record<PersonalityDimension, number>;
  dominantElement: PersonalityDimension;
  secondaryElement: PersonalityDimension;
} {
  const dimensions: PersonalityDimension[] = ['wood', 'fire', 'earth', 'metal', 'water'];
  const scores: Record<PersonalityDimension, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0
  };
  
  // 计算每个维度的总分
  for (const question of ALL_QUESTIONS) {
    const answer = answers[question.id];
    if (answer !== undefined) {
      let score = answer;
      // 反向计分
      if (question.reverse) {
        score = 6 - answer; // 1变5，2变4，3变3，4变2，5变1
      }
      scores[question.dimension] += score;
    }
  }
  
  // 排序找出主性格和辅助性格
  const sortedDimensions = dimensions.sort((a, b) => scores[b] - scores[a]);
  const dominantElement = sortedDimensions[0] as PersonalityDimension;
  const secondaryElement = sortedDimensions[1] as PersonalityDimension;
  
  return { scores, dominantElement, secondaryElement };
}
