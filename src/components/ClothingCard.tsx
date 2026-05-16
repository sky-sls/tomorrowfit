import React from 'react';
import type { Clothing } from '../types';
import { categoryLabels, seasonLabels, styleLabels } from '../types';

interface ClothingCardProps {
  clothing: Clothing;
  onDelete: (id: string) => void;
}

export const ClothingCard: React.FC<ClothingCardProps> = ({ clothing, onDelete }) => {
  return (
    <div className="clothing-card">
      <div className="card-image">
        <img src={clothing.image} alt={clothing.name} />
      </div>
      <div className="card-content">
        <h4 className="card-name">{clothing.name}</h4>
        <div className="card-tags">
          <span className="tag category-tag">{categoryLabels[clothing.category]}</span>
          <span className="tag color-tag">{clothing.color}</span>
          <span className="tag season-tag">{seasonLabels[clothing.season]}</span>
          <span className="tag style-tag">{styleLabels[clothing.style]}</span>
        </div>
        <button className="delete-btn" onClick={() => onDelete(clothing.id)}>
          删除
        </button>
      </div>
    </div>
  );
};
