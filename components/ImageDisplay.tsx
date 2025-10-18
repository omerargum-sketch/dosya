import React from 'react';
import { ImageIcon, SparklesIcon, DownloadIcon, CompareArrowsIcon } from './IconComponents';

interface ImageDisplayProps {
  originalImageUrl: string | null;
  editedImageBase64: string | null;
  isLoading: boolean;
  error: string | null;
  showOriginal: boolean;
  onToggleShowOriginal: () => void;
  onDownload: () => void;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({
  originalImageUrl,
  editedImageBase64,
  isLoading,
  error,
  showOriginal,
  onToggleShowOriginal,
  onDownload,
}) => {
  const displayUrl = showOriginal
    ? originalImageUrl
    : editedImageBase64
    ? `data:image/png;base64,${editedImageBase64}`
    : originalImageUrl;
    
  const canToggle = originalImageUrl && editedImageBase64;
  const canDownload = editedImageBase64 && !isLoading;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-4 lg:p-6 flex flex-col items-center justify-center aspect-[4/3] relative h-full">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900/80 flex flex-col items-center justify-center z-10 rounded-2xl">
          <SparklesIcon className="w-16 h-16 text-yellow-400 animate-pulse" />
          <p className="mt-4 text-lg text-gray-300">Görüntü işleniyor...</p>
          <p className="text-sm text-gray-400">Bu işlem birkaç saniye sürebilir.</p>
        </div>
      )}

      {error && (
        <div className="text-center text-red-400">
          <h3 className="font-bold mb-2">Hata!</h3>
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && !displayUrl && (
        <div className="text-center text-gray-400">
          <ImageIcon className="w-24 h-24 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Görüntü Alanı</h3>
          <p>Başlamak için bir fotoğraf yükleyin.</p>
        </div>
      )}

      {displayUrl && (
        <>
            <img
                src={displayUrl}
                alt={showOriginal ? 'Original' : 'Edited'}
                className="max-w-full max-h-full object-contain rounded-lg"
            />
             {(canToggle || canDownload) && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                    {canToggle && (
                        <button
                            onClick={onToggleShowOriginal}
                            className="bg-gray-700/80 hover:bg-gray-600/80 text-white font-bold p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            title={showOriginal ? "Düzenlenmişi Göster" : "Orijinali Göster"}
                        >
                            <CompareArrowsIcon className="w-6 h-6" />
                        </button>
                    )}
                    {canDownload && (
                         <button
                            onClick={onDownload}
                            className="bg-yellow-500/90 hover:bg-yellow-600/90 text-gray-900 font-bold p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-300"
                            title="İndir"
                        >
                            <DownloadIcon className="w-6 h-6" />
                        </button>
                    )}
                </div>
             )}
             {canToggle && (
                <div className="absolute top-4 left-4 bg-gray-900/70 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {showOriginal ? 'Orijinal' : 'Düzenlenmiş'}
                </div>
            )}
        </>
      )}
    </div>
  );
};
