
import React from 'react';
import { StreamerCard } from './StreamerCard';
import type { Streamer } from '../types';

interface ResultsGridProps {
  streamers: Streamer[];
  query: string;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ streamers, query }) => {
  if (streamers.length === 0) {
    return (
        <div className="text-center p-6 bg-zinc-800 rounded-lg">
            <h3 className="text-lg font-semibold text-white">No se encontraron resultados</h3>
            <p className="text-zinc-400 mt-2">La IA no pudo encontrar recomendaciones para tu búsqueda. ¡Intenta con otra descripción!</p>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
        <h2 className="text-xl font-bold text-center">Resultados para: <span className="text-purple-400">"{query}"</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {streamers.map((streamer, index) => (
            <StreamerCard key={index} streamer={streamer} index={index} />
        ))}
        </div>
    </div>
  );
};
