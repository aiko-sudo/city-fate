// 中国城市五行属性数据库

export type CityElement = '木' | '火' | '土' | '金' | '水';
export type CityType = '直接受益' | '间接受益' | '相对受制' | '挑战较大';

export interface City {
  id: string;
  name: string;
  element: CityElement; // 主五行属性
  subElements: CityElement[]; // 复合属性
  type: CityType; // 在九紫离火运中的类型
  region: '北方' | '东方' | '南方' | '西方' | '中央';
  description: string;
  score: number; // 九运加成基础分
  features: string[];
}

// 木属性城市（东方）- 文教兴盛、创新活力
export const WOOD_CITIES: City[] = [
  {
    id: 'hangzhou',
    name: '杭州',
    element: '木',
    subElements: ['水'],
    type: '间接受益',
    region: '东方',
    description: '东方属木，临西湖、钱塘江之水，形成水木相生之局',
    score: 15,
    features: ['互联网产业', '西湖文化', '创新创业', '电子商务']
  },
  {
    id: 'suzhou',
    name: '苏州',
    element: '木',
    subElements: ['水'],
    type: '间接受益',
    region: '东方',
    description: '江南水乡，木气旺盛，文教兴盛',
    score: 15,
    features: ['园林文化', '制造业', '丝绸产业', '江南水乡']
  },
  {
    id: 'nanjing',
    name: '南京',
    element: '木',
    subElements: ['土'],
    type: '间接受益',
    region: '东方',
    description: '六朝古都，木气深厚，文化底蕴丰厚',
    score: 15,
    features: ['历史文化', '教育科研', '电子信息', '长江经济带']
  },
  {
    id: 'shanghai',
    name: '上海',
    element: '木',
    subElements: ['水'],
    type: '间接受益',
    region: '东方',
    description: '东方属木，但临东海得水气，为水木相生之地',
    score: 15,
    features: ['金融中心', '国际都市', '航运贸易', '海纳百川']
  },
  {
    id: 'wuhan',
    name: '武汉',
    element: '木',
    subElements: ['水'],
    type: '间接受益',
    region: '东方',
    description: '江城木地，黄鹤楼所在地，九省通衢',
    score: 15,
    features: ['教育科研', '光电子产业', '长江经济', '大学之城']
  }
];

// 火属性城市（南方）- 经济活跃、科技创新
export const FIRE_CITIES: City[] = [
  {
    id: 'shenzhen',
    name: '深圳',
    element: '火',
    subElements: ['水'],
    type: '直接受益',
    region: '南方',
    description: '南方离宫，属纯阳之火，临南海得水，为水火既济之象',
    score: 20,
    features: ['科技创新', '改革开放', '粤港澳大湾区', '年轻活力']
  },
  {
    id: 'guangzhou',
    name: '广州',
    element: '火',
    subElements: ['土'],
    type: '直接受益',
    region: '南方',
    description: '南方火地，千年商都，花城美誉',
    score: 20,
    features: ['商贸中心', '美食之都', '历史悠久', '岭南文化']
  },
  {
    id: 'sanya',
    name: '三亚',
    element: '火',
    subElements: ['水'],
    type: '直接受益',
    region: '南方',
    description: '热带海滨，阳光充足，火气纯阳',
    score: 20,
    features: ['旅游度假', '海滨城市', '阳光充足', '休闲养老']
  },
  {
    id: 'hongkong',
    name: '香港',
    element: '火',
    subElements: ['水', '金'],
    type: '直接受益',
    region: '南方',
    description: '南方离火，国际金融中心，东方之珠',
    score: 20,
    features: ['国际金融', '购物天堂', '中西合璧', '自由港']
  },
  {
    id: 'zhuhai',
    name: '珠海',
    element: '火',
    subElements: ['水'],
    type: '直接受益',
    region: '南方',
    description: '海滨城市，百岛之城，宜居宜业',
    score: 20,
    features: ['海滨宜居', '珠海航展', '旅游城市', '毗邻澳门']
  }
];

// 土属性城市（中央）- 政治中心、历史文化厚重
export const EARTH_CITIES: City[] = [
  {
    id: 'beijing',
    name: '北京',
    element: '土',
    subElements: ['水', '金'],
    type: '间接受益',
    region: '中央',
    description: '北方属水，但为政治中心得土气，中原土性',
    score: 10,
    features: ['政治中心', '文化古城', '教育科研', '历史厚重']
  },
  {
    id: 'xian',
    name: '西安',
    element: '土',
    subElements: ['金', '火'],
    type: '间接受益',
    region: '西方',
    description: '十三朝古都，土气浑厚，历史文化名城',
    score: 10,
    features: ['历史文化', '丝绸之路', '文物古迹', '美食之城']
  },
  {
    id: 'zhengzhou',
    name: '郑州',
    element: '土',
    subElements: ['水'],
    type: '间接受益',
    region: '中央',
    description: '中原腹地，交通枢纽，华夏文明发源地',
    score: 10,
    features: ['交通枢纽', '中原文化', '物流中心', '人口大市']
  },
  {
    id: 'chengdu',
    name: '成都',
    element: '土',
    subElements: ['水', '火'],
    type: '间接受益',
    region: '西方',
    description: '西南属土，但气候湿润得水气，为湿土养木之地',
    score: 10,
    features: ['休闲之都', '美食之城', '历史文化', '科技产业']
  },
  {
    id: 'chongqing',
    name: '重庆',
    element: '土',
    subElements: ['水', '火'],
    type: '间接受益',
    region: '西方',
    description: '山城雾都，火锅之都，复合土性',
    score: 10,
    features: ['山城特色', '火锅文化', '长江经济', '直辖市']
  }
];

// 金属性城市（西方）- 金融聚集、精密制造
export const METAL_CITIES: City[] = [
  {
    id: 'chengdu',
    name: '成都',
    element: '金',
    subElements: ['土', '水'],
    type: '相对受制',
    region: '西方',
    description: '西南属土兼金，科技创新与金融服务并重',
    score: -5,
    features: ['金融中心', '科技产业', '休闲宜居', '人才聚集']
  },
  {
    id: 'xian',
    name: '西安',
    element: '金',
    subElements: ['土', '火'],
    type: '相对受制',
    region: '西方',
    description: '古都金性，航空航天产业发达',
    score: -5,
    features: ['航空航天', '教育科研', '历史文化', '制造业']
  },
  {
    id: 'kunming',
    name: '昆明',
    element: '金',
    subElements: ['土', '水'],
    type: '相对受制',
    region: '南方',
    description: '春城金性，植物王国，旅游胜地',
    score: -5,
    features: ['春城特色', '旅游度假', '花卉产业', '民族风情']
  }
];

// 水属性城市（北方）- 智慧流通、贸易枢纽
export const WATER_CITIES: City[] = [
  {
    id: 'beijing',
    name: '北京',
    element: '水',
    subElements: ['土', '金'],
    type: '挑战较大',
    region: '北方',
    description: '北方属水，但为政治中心得土气，水土混杂',
    score: -10,
    features: ['政治中心', '文化古城', '教育科研', '历史厚重']
  },
  {
    id: 'tianjin',
    name: '天津',
    element: '水',
    subElements: ['土'],
    type: '挑战较大',
    region: '北方',
    description: '北方水地，渤海之滨，港口城市',
    score: -10,
    features: ['港口城市', '北方金融', '相声艺术', '工业基地']
  },
  {
    id: 'qingdao',
    name: '青岛',
    element: '水',
    subElements: ['火'],
    type: '挑战较大',
    region: '北方',
    description: '北方水城，但临黄海得火气，为水火既济',
    score: -10,
    features: ['海滨城市', '啤酒之都', '品牌之都', '旅游度假']
  },
  {
    id: 'dalian',
    name: '大连',
    element: '水',
    subElements: ['火'],
    type: '挑战较大',
    region: '北方',
    description: '北方水地，渤海明珠，浪漫之都',
    score: -10,
    features: ['海滨城市', '浪漫之都', '港口贸易', '时尚之都']
  },
  {
    id: 'shenyang',
    name: '沈阳',
    element: '水',
    subElements: ['土', '金'],
    type: '挑战较大',
    region: '北方',
    description: '东北水地，工业重镇，历史文化',
    score: -10,
    features: ['工业基地', '历史文化', '重工业', '清朝发祥地']
  }
];

// 所有城市汇总
export const ALL_CITIES: City[] = [
  ...WOOD_CITIES,
  ...FIRE_CITIES,
  ...EARTH_CITIES,
  ...METAL_CITIES,
  ...WATER_CITIES
];

// 根据五行获取对应城市
export function getCitiesByElement(element: CityElement): City[] {
  return ALL_CITIES.filter(city => city.element === element);
}

// 根据ID获取城市
export function getCityById(id: string): City | undefined {
  return ALL_CITIES.find(city => city.id === id);
}

// 九运加成计算
export function getNineYunBonus(city: City): number {
  return city.score;
}
