import React, { useState } from 'react';
import type { RecommendationInput as RecommendationInputType, Outfit } from '../types';
import { getClothingList } from '../utils/storage';
import { generateOutfit } from '../utils/recommendation';
import { RecommendationInput } from '../components/RecommendationInput';
import { OutfitResult } from '../components/OutfitResult';
import { HistoryOutfits } from '../components/HistoryOutfits';

export const RecommendPage: React.FC = () => {
  const [outfit, setOutfit] = useState<Outfit | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleGenerate = async (input: RecommendationInputType) => {
    const clothingList = await getClothingList();
    const newOutfit = generateOutfit(clothingList, input);
    setOutfit(newOutfit);
  };

  const handleSave = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="recommend-page">
      <div className="page-header">
        <h1>✨ 明日推荐</h1>
        <p className="page-subtitle">明天穿什么，今晚就决定好。</p>
      </div>

      <RecommendationInput onGenerate={handleGenerate} />

      {outfit && <OutfitResult outfit={outfit} onSave={handleSave} />}

      <div key={refreshKey}>
        <HistoryOutfits />
      </div>
    </div>
  );
};
