import React, { useState, useEffect } from 'react';
import { Loader2, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { generateLaundryImage, AspectRatio } from '../services/geminiService';

interface AiImageProps {
  prompt: string;
  aspectRatio?: AspectRatio;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

const AiImage: React.FC<AiImageProps> = ({ 
  prompt, 
  aspectRatio = "16:9", 
  alt, 
  className = "",
  fallbackSrc
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchImage = async () => {
      // 1. Try to load from local storage cache first
      const cacheKey = `laundryco_img_${prompt.substring(0, 20)}_${aspectRatio}`;
      const cached = localStorage.getItem(cacheKey);
      
      if (cached) {
        setImageUrl(cached);
        setLoading(false);
        return;
      }

      // 2. If not cached, generate new image
      try {
        setLoading(true);
        const generatedUrl = await generateLaundryImage(prompt, aspectRatio as AspectRatio);
        
        if (generatedUrl) {
          setImageUrl(generatedUrl);
          // Try to cache it (might fail if quota exceeded)
          try {
            localStorage.setItem(cacheKey, generatedUrl);
          } catch (e) {
            console.warn("Could not cache image due to storage limits");
          }
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to load AI image", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
  }, [prompt, aspectRatio]);

  if (loading) {
    return (
      <div className={`bg-gray-100 flex items-center justify-center ${className}`}>
        <div className="text-center p-4">
          <Loader2 className="w-8 h-8 animate-spin text-brand-600 mx-auto mb-2" />
          <p className="text-xs text-gray-500 font-medium">Generating AI Art...</p>
        </div>
      </div>
    );
  }

  if (error) {
    if (fallbackSrc) {
        return <img src={fallbackSrc} alt={alt} className={className} />;
    }
    return (
      <div className={`bg-gray-100 flex items-center justify-center text-gray-400 ${className}`}>
        <div className="flex flex-col items-center gap-2">
            <ImageIcon size={32} />
            <span className="text-xs">Image unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={imageUrl || ""} 
      alt={alt} 
      className={`${className} transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}
    />
  );
};

export default AiImage;