import React, { useState } from 'react';
import type { Clothing } from '../types';
import { categoryLabels, seasonLabels, styleLabels } from '../types';
import { addClothing } from '../utils/storage';

interface ClothingFormProps {
  onAdd: () => void;
}

const compressImage = (base64: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      const maxWidth = 600;
      const maxHeight = 600;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        const outputType = canvas.toDataURL('image/jpeg', 0.7).startsWith('data:image/jpeg')
          ? 'image/jpeg'
          : 'image/webp';
        const quality = 0.7;
        const compressed = canvas.toDataURL(outputType, quality);
        resolve(compressed);
      } else {
        resolve(base64);
      }
    };
    img.src = base64;
  });
};

export const ClothingForm: React.FC<ClothingFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState<Clothing['category']>('top');
  const [color, setColor] = useState('');
  const [season, setSeason] = useState<Clothing['season']>('all');
  const [style, setStyle] = useState<Clothing['style']>('casual');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const originalBase64 = reader.result as string;
        const compressedBase64 = await compressImage(originalBase64);
        setImage(compressedBase64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !color) return;

    const imageBase64 = image || 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=minimalist%20clothing%20item%20on%20white%20background%20fashion%20product%20photo&image_size=square';

    const success = await addClothing(name, imageBase64, category, color, season, style);
    if (!success) {
      setError('图片保存失败，请尝试上传更小的图片或刷新页面后重试。');
      return;
    }

    setShowForm(false);
    setName('');
    setImage('');
    setCategory('top');
    setColor('');
    setSeason('all');
    setStyle('casual');
    setError('');
    onAdd();
  };

  return (
    <div className="clothing-form-container">
      {!showForm ? (
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + 添加新衣服
        </button>
      ) : (
        <form className="clothing-form" onSubmit={handleSubmit}>
          <h3>添加新衣服</h3>
          
          <div className="form-group">
            <label>上传图片</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input"
            />
            {image && (
              <img src={image} alt="预览" className="preview-image" />
            )}
          </div>

          <div className="form-group">
            <label>衣服名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：白色T恤"
              required
            />
          </div>

          <div className="form-group">
            <label>类别</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as Clothing['category'])}>
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>颜色</label>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="例如：白色、藏蓝色"
              required
            />
          </div>

          <div className="form-group">
            <label>季节</label>
            <select value={season} onChange={(e) => setSeason(e.target.value as Clothing['season'])}>
              {Object.entries(seasonLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>风格</label>
            <select value={style} onChange={(e) => setStyle(e.target.value as Clothing['style'])}>
              {Object.entries(styleLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
              取消
            </button>
            <button type="submit" className="submit-btn">
              添加
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
