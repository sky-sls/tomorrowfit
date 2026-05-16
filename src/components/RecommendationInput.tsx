import React, { useState } from 'react';
import type { RecommendationInput as RecommendationInputType } from '../types';
import { weatherLabels, sceneLabels, styleLabels } from '../types';

interface RecommendationInputProps {
  onGenerate: (input: RecommendationInputType) => void;
}

export const RecommendationInput: React.FC<RecommendationInputProps> = ({ onGenerate }) => {
  const [weather, setWeather] = useState<RecommendationInputType['weather']>('sunny');
  const [temperature, setTemperature] = useState('25');
  const [scene, setScene] = useState<RecommendationInputType['scene']>('commute');
  const [stylePreference, setStylePreference] = useState<RecommendationInputType['stylePreference']>('casual');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      weather,
      temperature: parseInt(temperature) || 25,
      scene,
      stylePreference,
    });
  };

  return (
    <form className="recommendation-form" onSubmit={handleSubmit}>
      <h3>明天的计划</h3>
      
      <div className="form-group">
        <label>天气状况</label>
        <div className="radio-group">
          {Object.entries(weatherLabels).map(([value, label]) => (
            <label key={value} className="radio-label">
              <input
                type="radio"
                name="weather"
                value={value}
                checked={weather === value}
                onChange={(e) => setWeather(e.target.value as RecommendationInputType['weather'])}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>温度 (℃)</label>
        <input
          type="number"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          min="-20"
          max="50"
        />
      </div>

      <div className="form-group">
        <label>场景</label>
        <select value={scene} onChange={(e) => setScene(e.target.value as RecommendationInputType['scene'])}>
          {Object.entries(sceneLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>风格偏好</label>
        <select value={stylePreference} onChange={(e) => setStylePreference(e.target.value as RecommendationInputType['stylePreference'])}>
          {Object.entries(styleLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="generate-btn">
        ✨ 一键生成穿搭
      </button>
    </form>
  );
};
