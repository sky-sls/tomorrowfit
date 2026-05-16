import React, { useState, useEffect } from 'react';
import type { Outfit } from '../types';
import { weatherLabels, sceneLabels } from '../types';
import { getOutfits, deleteOutfit } from '../utils/storage';

export const HistoryOutfits: React.FC = () => {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setOutfits(getOutfits());
  }, []);

  const handleDelete = (id: string) => {
    deleteOutfit(id);
    setOutfits(getOutfits());
  };

  if (outfits.length === 0) {
    return (
      <div className="history-empty">
        <span className="empty-icon">📋</span>
        <p>暂无历史搭配记录</p>
      </div>
    );
  }

  return (
    <div className="history-section">
      <h3>📜 历史搭配</h3>
      <div className="history-list">
        {outfits.map((outfit) => (
          <div
            key={outfit.id}
            className={`history-item ${expandedId === outfit.id ? 'expanded' : ''}`}
          >
            <div className="history-header" onClick={() => setExpandedId(expandedId === outfit.id ? null : outfit.id)}>
              <div className="history-info">
                <span className="history-date">{outfit.date}</span>
                <span className="history-tags">
                  {weatherLabels[outfit.input.weather]} · {outfit.input.temperature}℃ · {sceneLabels[outfit.input.scene]}
                </span>
              </div>
              <span className="expand-icon">{expandedId === outfit.id ? '▲' : '▼'}</span>
            </div>
            
            {expandedId === outfit.id && (
              <div className="history-content">
                <div className="history-items">
                  {outfit.top && <img src={outfit.top.image} alt={outfit.top.name} className="history-thumb" />}
                  {outfit.bottom && <img src={outfit.bottom.image} alt={outfit.bottom.name} className="history-thumb" />}
                  {outfit.coat && <img src={outfit.coat.image} alt={outfit.coat.name} className="history-thumb" />}
                  {outfit.shoes && <img src={outfit.shoes.image} alt={outfit.shoes.name} className="history-thumb" />}
                  {outfit.accessory && <img src={outfit.accessory.image} alt={outfit.accessory.name} className="history-thumb" />}
                </div>
                <p className="history-reason">{outfit.reason}</p>
                <button className="delete-history-btn" onClick={() => handleDelete(outfit.id)}>
                  删除
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
