import { useState, useCallback, useEffect } from 'react';

import { PROFILE } from '../data/profile';

const PROFILE_PHOTO_KEY = 'dp_portfolio_profile_photo_v1';
const GALLERY_PHOTOS_KEY = 'dp_portfolio_gallery_photos_v1';

export interface LocalGalleryPhoto {
  id: string;
  src: string;
  caption: string;
  category: 'photography' | 'travel';
}

export function useProfilePhoto() {
  useEffect(() => {
    try {
      localStorage.removeItem(PROFILE_PHOTO_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleUpload = useCallback((_file: File | null) => {}, []);
  const clearPhoto = useCallback(() => {}, []);

  return { photoSrc: PROFILE.profilePhotoUrl, handleUpload, clearPhoto };
}

export function useGalleryPhotos() {
  const [photos, setPhotos] = useState<LocalGalleryPhoto[]>(() => {
    try {
      const raw = localStorage.getItem(GALLERY_PHOTOS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(GALLERY_PHOTOS_KEY, JSON.stringify(photos));
    } catch {
      // Keep in-memory state if quota is exceeded
    }
  }, [photos]);

  const addPhoto = useCallback((file: File, category: 'photography' | 'travel', caption: string) => {
    if (!file.type.startsWith('image/') || file.size > 6 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setPhotos((prev) => [
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            src: result,
            caption: caption.trim() || file.name.replace(/\.[^.]+$/, ''),
            category,
          },
          ...prev,
        ]);
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const removePhoto = useCallback((id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { photos, addPhoto, removePhoto };
}
