import React, { useState, useEffect } from 'react';
import type { Clothing } from '../types';
import { getClothingList, deleteClothing } from '../utils/storage';
import { ClothingForm } from '../components/ClothingForm';
import { ClothingCard } from '../components/ClothingCard';

export const ClosetPage: React.FC = () => {
  const [clothingList, setClothingList] = useState<Clothing[]>([]);

  useEffect(() => {
    const loadClothing = async () => {
      const list = await getClothingList();
      setClothingList(list);
    };
    loadClothing();
  }, []);

  const handleAdd = async () => {
    const list = await getClothingList();
    setClothingList(list);
  };

  const handleDelete = async (id: string) => {
    await deleteClothing(id);
    const list = await getClothingList();
    setClothingList(list);
  };

  return (
    <div className="closet-page">
      <div className="page-header">
        <h1>🧥 我的衣橱</h1>
        <p className="page-subtitle">管理你的个人穿搭物品</p>
      </div>
      
      <ClothingForm onAdd={handleAdd} />

      {clothingList.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">👔</span>
          <p>衣橱是空的，快添加一些衣服吧！</p>
        </div>
      ) : (
        <div className="clothing-grid">
          {clothingList.map((clothing) => (
            <ClothingCard key={clothing.id} clothing={clothing} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};
