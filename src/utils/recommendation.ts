import type { Clothing, RecommendationInput, Outfit } from '../types';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getSeasonByTemperature = (temperature: number): Clothing['season'][] => {
  if (temperature > 28) {
    return ['summer', 'all'];
  } else if (temperature >= 15 && temperature <= 28) {
    return ['springAutumn', 'all'];
  } else {
    return ['winter', 'all'];
  }
};

const getStyleByScene = (scene: RecommendationInput['scene']): Clothing['style'][] => {
  const styleMap: Record<RecommendationInput['scene'], Clothing['style'][]> = {
    class: ['academy', 'casual', 'minimalist'],
    commute: ['commute', 'minimalist', 'formal'],
    date: ['sweet', 'casual', 'cool', 'minimalist'],
    sport: ['sporty'],
    formal: ['formal', 'commute', 'minimalist'],
    casual: ['casual', 'minimalist', 'sweet'],
  };
  return styleMap[scene] || ['casual', 'minimalist'];
};

const filterByWeather = (clothing: Clothing[], weather: RecommendationInput['weather']): Clothing[] => {
  if (weather === 'rainy') {
    const darkColors = ['黑色', '深蓝色', '深灰色', '深棕色', '藏蓝', '墨绿'];
    return clothing.filter((item) => 
      darkColors.some((color) => item.color.includes(color)) || 
      ['commute', 'casual', 'minimalist'].includes(item.style)
    );
  }
  return clothing;
};

const selectClothing = (
  clothingList: Clothing[],
  category: Clothing['category'],
  temperature: number,
  weather: RecommendationInput['weather'],
  scene: RecommendationInput['scene'],
  stylePreference: Clothing['style']
): Clothing | undefined => {
  let filtered = clothingList.filter((item) => item.category === category);
  
  filtered = filterByWeather(filtered, weather);
  
  const preferredSeasons = getSeasonByTemperature(temperature);
  const preferredStyles = getStyleByScene(scene);
  
  let candidates = filtered.filter(
    (item) => preferredSeasons.includes(item.season) && (preferredStyles.includes(item.style) || item.style === stylePreference)
  );
  
  if (candidates.length === 0) {
    candidates = filtered.filter((item) => preferredSeasons.includes(item.season));
  }
  
  if (candidates.length === 0) {
    candidates = filtered.filter((item) => item.style === stylePreference);
  }
  
  if (candidates.length === 0) {
    candidates = filtered;
  }
  
  if (candidates.length === 0) {
    return undefined;
  }
  
  return candidates[Math.floor(Math.random() * candidates.length)];
};

const generateReason = (input: RecommendationInput): string => {
  const weatherDesc = {
    sunny: '阳光明媚',
    cloudy: '天气多云',
    rainy: '雨天出行',
    snowy: '银装素裹',
  };
  
  const sceneDesc = {
    class: '适合上课',
    commute: '通勤穿搭',
    date: '约会时光',
    sport: '运动活力',
    formal: '正式场合',
    casual: '休闲时光',
  };
  
  const styleDesc = {
    minimalist: '简约大方',
    casual: '休闲舒适',
    commute: '干练通勤',
    sporty: '运动休闲',
    academy: '学院风格',
    formal: '正式得体',
    sweet: '甜美可爱',
    cool: '酷飒有型',
  };
  
  return `${weatherDesc[input.weather]}，${input.temperature}℃，${sceneDesc[input.scene]}，${styleDesc[input.stylePreference]}的搭配推荐。`;
};

export const generateOutfit = (
  clothingList: Clothing[],
  input: RecommendationInput
): Outfit => {
  const needsCoat = input.temperature < 15;
  
  return {
    id: generateId(),
    date: new Date().toISOString().split('T')[0],
    input,
    top: selectClothing(clothingList, 'top', input.temperature, input.weather, input.scene, input.stylePreference),
    bottom: selectClothing(clothingList, 'bottom', input.temperature, input.weather, input.scene, input.stylePreference),
    coat: needsCoat ? selectClothing(clothingList, 'coat', input.temperature, input.weather, input.scene, input.stylePreference) : undefined,
    shoes: selectClothing(clothingList, 'shoes', input.temperature, input.weather, input.scene, input.stylePreference),
    accessory: selectClothing(clothingList, 'accessory', input.temperature, input.weather, input.scene, input.stylePreference),
    reason: generateReason(input),
  };
};
