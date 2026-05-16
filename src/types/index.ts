export interface Clothing {
  id: string;
  name: string;
  image: string;
  category: 'top' | 'bottom' | 'coat' | 'shoes' | 'accessory';
  color: string;
  season: 'springAutumn' | 'summer' | 'winter' | 'all';
  style: 'minimalist' | 'casual' | 'commute' | 'sporty' | 'academy' | 'formal' | 'sweet' | 'cool';
}

export interface ClothingMeta {
  id: string;
  name: string;
  category: 'top' | 'bottom' | 'coat' | 'shoes' | 'accessory';
  color: string;
  season: 'springAutumn' | 'summer' | 'winter' | 'all';
  style: 'minimalist' | 'casual' | 'commute' | 'sporty' | 'academy' | 'formal' | 'sweet' | 'cool';
  imageId?: string;
}

export interface RecommendationInput {
  weather: 'sunny' | 'cloudy' | 'rainy' | 'snowy';
  temperature: number;
  scene: 'class' | 'commute' | 'date' | 'sport' | 'formal' | 'casual';
  stylePreference: 'minimalist' | 'casual' | 'commute' | 'sporty' | 'academy' | 'formal' | 'sweet' | 'cool';
}

export interface Outfit {
  id: string;
  date: string;
  input: RecommendationInput;
  top?: Clothing;
  bottom?: Clothing;
  coat?: Clothing;
  shoes?: Clothing;
  accessory?: Clothing;
  reason: string;
}

export const categoryLabels: Record<Clothing['category'], string> = {
  top: '上衣',
  bottom: '下装',
  coat: '外套',
  shoes: '鞋子',
  accessory: '配饰',
};

export const seasonLabels: Record<Clothing['season'], string> = {
  springAutumn: '春秋',
  summer: '夏季',
  winter: '冬季',
  all: '四季',
};

export const styleLabels: Record<Clothing['style'], string> = {
  minimalist: '简约',
  casual: '休闲',
  commute: '通勤',
  sporty: '运动',
  academy: '学院',
  formal: '正式',
  sweet: '甜美',
  cool: '酷飒',
};

export const weatherLabels: Record<RecommendationInput['weather'], string> = {
  sunny: '晴天',
  cloudy: '阴天',
  rainy: '雨天',
  snowy: '雪天',
};

export const sceneLabels: Record<RecommendationInput['scene'], string> = {
  class: '上课',
  commute: '通勤',
  date: '约会',
  sport: '运动',
  formal: '正式',
  casual: '休闲',
};
