import React, { useState } from 'react';
import { SparklesIcon } from './IconComponents';

interface ManualEditorProps {
  onApplyEdit: (prompt: string) => void;
  isLoading: boolean;
}

export const ManualEditor: React.FC<ManualEditorProps> = ({ onApplyEdit, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onApplyEdit(prompt);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-gray-200 mb-3">Manuel Düzenleme</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Örn: kişiyi gülümset"
          className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-shadow"
          rows={3}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          disabled={isLoading || !prompt.trim()}
        >
          <SparklesIcon className="w-5 h-5" />
          Uygula
        </button>
      </form>
    </div>
  );
};
