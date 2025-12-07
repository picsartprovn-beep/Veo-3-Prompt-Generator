
import React, { useRef, useState } from 'react';
import { UploadCloudIcon, XCircleIcon } from './Icons';

interface ImageUploaderProps {
  onImageSelect: (base64: string | null) => void;
  selectedImage: string | null;
  texts: {
    drag_drop: string;
    drag_sub: string;
    remove: string;
  };
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage, texts }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageSelect(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleRemove = () => {
      onImageSelect(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
  }

  if (selectedImage) {
    return (
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 shadow-inner group">
        <img src={selectedImage} alt="Selected" className="w-full h-full object-contain" />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button 
                onClick={handleRemove}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-200"
            >
                <XCircleIcon className="w-5 h-5" />
                {texts.remove}
            </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        w-full h-64 md:h-96 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300
        ${isDragging 
          ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' 
          : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/30 hover:border-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800/50'}
      `}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <div className="p-4 rounded-full bg-slate-200 dark:bg-slate-800 mb-4 shadow-xl">
        <UploadCloudIcon className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
      </div>
      <p className="text-lg font-medium text-slate-700 dark:text-slate-200 text-center px-4">{texts.drag_drop}</p>
      <p className="text-sm text-slate-500 mt-2">{texts.drag_sub}</p>
    </div>
  );
};

export default ImageUploader;