import React, { useRef } from 'react';
import { Camera } from 'lucide-react';
import { uploadImageToSupabase, getSavedImage } from '../utils/supabaseStorage';

interface PhotoPlaceholderProps {
  storageKey: string;
  defaultImage: string;
  alt: string;
  className?: string;
  isAdmin: boolean;
  onImageUpdated?: (newUrl: string) => void;
  children?: React.ReactNode;
}

export const PhotoPlaceholder: React.FC<PhotoPlaceholderProps> = ({
  storageKey,
  defaultImage,
  alt,
  className = '',
  isAdmin,
  onImageUpdated,
  children
}) => {
  const [imgSrc, setImgSrc] = React.useState<string>(() => getSavedImage(storageKey, defaultImage));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  const handleClick = () => {
    if (isAdmin && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const newUrl = await uploadImageToSupabase(storageKey, file);
      setImgSrc(newUrl);
      if (onImageUpdated) onImageUpdated(newUrl);
    } catch (err) {
      console.error("Failed to upload image:", err);
      alert("Erro ao carregar a imagem. Tente novamente.");
    } finally {
      setUploading(false);
    }
  };

  // Check if we have a real image or if we are showing placeholder
  const hasRealImage = imgSrc && !imgSrc.includes('placeholder') && imgSrc !== '';

  return (
    <div
      onClick={handleClick}
      className={`relative overflow-hidden transition-all duration-300 ${
        isAdmin ? 'cursor-pointer ring-2 ring-[#B8883A] ring-offset-2 animate-pulse' : ''
      } ${className}`}
      title={isAdmin ? "Clique para alterar foto (Modo Admin)" : alt}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {hasRealImage ? (
        <img
          src={imgSrc}
          alt={alt}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full bg-[#EDE8DF] border-2 border-dashed border-[#C8C0B0] flex flex-col items-center justify-center p-4 text-center">
          <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#C8C0B0] flex items-center justify-center text-[#A09888] mb-2 shadow-sm">
            <Camera className="w-6 h-6" />
          </div>
          <span className="text-xs font-medium text-[#7A7570] max-w-[200px]">
            {isAdmin ? "Clique para adicionar foto" : alt}
          </span>
          {uploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-semibold">
              Enviando...
            </div>
          )}
        </div>
      )}

      {isAdmin && (
        <div className="absolute top-2 right-2 bg-[#B8883A] text-white text-[10px] font-bold px-2 py-1 rounded shadow z-20 pointer-events-none">
          EDITÁVEL
        </div>
      )}

      {children}
    </div>
  );
};
