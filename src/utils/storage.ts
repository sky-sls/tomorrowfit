import type { Clothing, ClothingMeta, Outfit } from '../types';
import { saveImage, deleteImage, getAllImages } from './db';

const CLOTHING_META_KEY = 'tomorrowfit_clothing_meta';
const OUTFITS_KEY = 'tomorrowfit_outfits';

const DEFAULT_IMAGE = 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=minimalist%20clothing%20item%20on%20white%20background%20fashion%20product%20photo&image_size=square';

const getClothingMetaList = (): ClothingMeta[] => {
  try {
    const data = localStorage.getItem(CLOTHING_META_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];
    
    return parsed.filter((item): item is ClothingMeta => 
      item && typeof item === 'object' && item.id && item.name
    );
  } catch (error) {
    console.error('Failed to parse clothing meta list:', error);
    return [];
  }
};

const saveClothingMetaList = (clothingList: ClothingMeta[]): void => {
  try {
    localStorage.setItem(CLOTHING_META_KEY, JSON.stringify(clothingList));
  } catch (error) {
    console.error('Failed to save clothing meta list:', error);
    throw error;
  }
};

export const getClothingList = async (): Promise<Clothing[]> => {
  const metaList = getClothingMetaList();
  if (metaList.length === 0) return [];

  try {
    const images = await getAllImages();
    return metaList.map((meta) => {
      let imageUrl = DEFAULT_IMAGE;
      
      if (meta.imageId && images[meta.imageId]) {
        imageUrl = images[meta.imageId];
      }
      
      return {
        ...meta,
        image: imageUrl,
      };
    });
  } catch (error) {
    console.error('Failed to get images from IndexedDB:', error);
    return metaList.map((meta) => ({
      ...meta,
      image: DEFAULT_IMAGE,
    }));
  }
};

export const getClothingListSync = (): ClothingMeta[] => {
  return getClothingMetaList();
};

export const addClothing = async (name: string, imageBase64: string, category: Clothing['category'], color: string, season: Clothing['season'], style: Clothing['style']): Promise<boolean> => {
  const id = Date.now().toString(36) + Math.random().toString(36).substr(2);
  const meta: ClothingMeta = { id, name, category, color, season, style, imageId: id };

  try {
    await saveImage(id, imageBase64);
    const list = getClothingMetaList();
    list.push(meta);
    saveClothingMetaList(list);
    return true;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      return false;
    }
    console.error('Failed to add clothing:', error);
    return false;
  }
};

export const deleteClothing = async (id: string): Promise<void> => {
  try {
    await deleteImage(id);
    const list = getClothingMetaList();
    const filtered = list.filter((item) => item.id !== id);
    saveClothingMetaList(filtered);
  } catch (error) {
    console.error('Failed to delete clothing image:', error);
  }
};

export const getOutfits = (): Outfit[] => {
  try {
    const data = localStorage.getItem(OUTFITS_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];
    
    return parsed.filter((item): item is Outfit => 
      item && typeof item === 'object' && item.id && item.date
    );
  } catch (error) {
    console.error('Failed to parse outfits:', error);
    return [];
  }
};

export const saveOutfit = async (outfit: Outfit): Promise<void> => {
  try {
    const outfitWithImages: Outfit = { ...outfit };
    const images = await getAllImages();

    const fillImage = (clothing: Clothing | undefined): Clothing | undefined => {
      if (!clothing) return undefined;
      const imageUrl = images[clothing.id] || DEFAULT_IMAGE;
      return { ...clothing, image: imageUrl };
    };

    outfitWithImages.top = fillImage(outfit.top);
    outfitWithImages.bottom = fillImage(outfit.bottom);
    outfitWithImages.coat = fillImage(outfit.coat);
    outfitWithImages.shoes = fillImage(outfit.shoes);
    outfitWithImages.accessory = fillImage(outfit.accessory);

    const list = getOutfits();
    list.unshift(outfitWithImages);
    localStorage.setItem(OUTFITS_KEY, JSON.stringify(list));
  } catch (error) {
    console.error('Failed to save outfit:', error);
    throw error;
  }
};

export const deleteOutfit = (id: string): void => {
  try {
    const list = getOutfits();
    const filtered = list.filter((item) => item.id !== id);
    localStorage.setItem(OUTFITS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete outfit:', error);
  }
};

export const getDefaultImage = (): string => {
  return DEFAULT_IMAGE;
};
