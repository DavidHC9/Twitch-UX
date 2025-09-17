
import React from 'react';
import { TwitchIcon } from './icons/TwitchIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between p-4 bg-zinc-800/30 rounded-lg border border-zinc-700">
      <div className="flex items-center space-x-3">
        <TwitchIcon className="h-8 w-8 text-purple-400" />
        <h1 className="text-2xl font-bold text-white">
          Descubrimiento Inteligente
        </h1>
      </div>
       <p className="text-sm text-zinc-400 mt-2 sm:mt-0">Una nueva forma de explorar Twitch</p>
    </header>
  );
};
