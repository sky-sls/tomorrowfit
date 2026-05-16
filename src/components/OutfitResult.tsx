import React, { useState } from 'react';
import type { Outfit } from '../types';
import { categoryLabels, weatherLabels, sceneLabels, styleLabels } from '../types';
import { saveOutfit } from '../utils/storage';

interface OutfitResultProps {
  outfit: Outfit;
  onSave: () => void;
}

export const OutfitResult: React.FC<OutfitResultProps> = ({ outfit, onSave }) => {
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await saveOutfit(outfit);
    setSaved(true);
    onSave();
  };

  const items = [
    { key: 'top', label: '上衣', item: outfit.top },
    { key: 'bottom', label: '下装', item: outfit.bottom },
    { key: 'coat', label: '外套', item: outfit.coat },
    { key: 'shoes', label: '鞋子', item: outfit.shoes },
    { key: 'accessory', label: '配饰', item: outfit.accessory },
  ].filter((item) => item.key !== 'coat' || outfit.input.temperature < 15);

  return (
    <div className="outfit-result">
      <div className="outfit-header">
        <h3>🎯 明日穿搭推荐</h3>
        <p className="outfit-reason">{outfit.reason}</p>
      </div>
      
      <div className="outfit-details">
        <span className="detail-tag">🌤️ {weatherLabels[outfit.input.weather]}</span>
        <span className="detail-tag">🌡️ {outfit.input.temperature}℃</span>
        <span className="detail-tag">📍 {sceneLabels[outfit.input.scene]}</span>
        <span className="detail-tag">🎨 {styleLabels[outfit.input.stylePreference]}</span>
      </div>

      <div className="outfit-grid">
        {items.map(({ key, label, item }) => (
          <div key={key} className="outfit-item">
            {item ? (
              <>
                <div className="outfit-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="outfit-info">
                  <span className="outfit-label">{label}</span>
                  <span className="outfit-name">{item.name}</span>
                  <span className="outfit-color">{item.color}</span>
                </div>
              </>
            ) : (
              <div className="outfit-empty">
                <span className="empty-icon">👕</span>
                <p>衣橱里暂时没有合适的{categoryLabels[key as keyof typeof categoryLabels]}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        className={`save-btn ${saved ? 'saved' : ''}`}
        onClick={handleSave}
        disabled={saved}
      >
        {saved ? '✓ 已保存' : '💾 保存到历史搭配'}
      </button>
    </div>
  );
};
