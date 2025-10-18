import React from 'react';
import { ArgumexIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-8 py-4 flex items-center gap-4">
        <ArgumexIcon className="w-8 h-8 text-yellow-400" />
        <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
          Argumex <span className="text-yellow-400">Fotoğraf Düzenleyici</span>
        </h1>
      </div>
    </header>
  );
};