import React, { useRef } from 'react';
import { UploadIcon } from './IconComponents';
import { ManualEditor } from './ManualEditor';
import { EDIT_FEATURES } from '../constants';

interface EditorPanelProps {
  onImageUpload: (file: File) => void;
  onApplyEdit: (prompt: string) => void;
  isLoading: boolean;
  hasImage: boolean;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  onImageUpload,
  onApplyEdit,
  isLoading,
  hasImage,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <aside className="bg-gray-800/50 border border-gray-700 rounded-2xl p-4 lg:p-6 h-full flex flex-col">
      <h2 className="text-xl font-bold text-gray-100 mb-4">Kontrol Paneli</h2>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <button
        onClick={handleUploadClick}
        className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
      >
        <UploadIcon className="w-6 h-6" />
        {hasImage ? 'Yeni Fotoğraf Yükle' : 'Fotoğraf Yükle'}
      </button>

      {hasImage && (
        <div className="mt-6 flex-grow overflow-y-auto pr-2 -mr-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">Hızlı Efektler</h3>
            <div className="grid grid-cols-2 gap-2">
              {EDIT_FEATURES.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => onApplyEdit(feature.prompt)}
                  disabled={isLoading}
                  className="bg-gray-700/50 hover:bg-gray-600/70 text-sm text-gray-200 text-center p-2 rounded-md transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  {feature.name}
                </button>
              ))}
            </div>
          </div>
          <ManualEditor onApplyEdit={onApplyEdit} isLoading={isLoading} />
        </div>
      )}
    </aside>
  );
};
