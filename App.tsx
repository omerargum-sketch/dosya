import React, { useState } from 'react';
import { Header } from './components/Header';
import { EditorPanel } from './components/EditorPanel';
import { ImageDisplay } from './components/ImageDisplay';
import { fileToBase64, getMimeType, addWatermark } from './utils/fileUtils';
import { editImage } from './services/geminiService';
import type { ImageFile } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);

  const handleImageUpload = async (file: File) => {
    setError(null);
    setEditedImage(null);
    setOriginalImage(null);
    setIsLoading(true);

    try {
      const mimeType = getMimeType(file.type);
      if (!mimeType) {
        throw new Error('Unsupported file type.');
      }

      const base64 = await fileToBase64(file);
      setOriginalImage({
        file,
        base64,
        mimeType,
        url: URL.createObjectURL(file),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load image.');
    } finally {
      setIsLoading(false);
    }
  };

  const applyEdit = async (prompt: string) => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setError(null);
    setIsLoading(true);
    setEditedImage(null);

    try {
      const resultBase64 = await editImage(
        originalImage.base64,
        originalImage.mimeType,
        prompt
      );
      const watermarkedBase64 = await addWatermark(resultBase64);
      setEditedImage(watermarkedBase64);
      setShowOriginal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during editing.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${editedImage}`;
    link.download = `edited-${originalImage?.file.name ?? 'image'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <EditorPanel
              onImageUpload={handleImageUpload}
              onApplyEdit={applyEdit}
              isLoading={isLoading}
              hasImage={!!originalImage}
            />
          </div>
          <div className="lg:col-span-8">
            <ImageDisplay
              originalImageUrl={originalImage?.url ?? null}
              editedImageBase64={editedImage}
              isLoading={isLoading}
              error={error}
              showOriginal={showOriginal}
              onToggleShowOriginal={() => setShowOriginal(prev => !prev)}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;