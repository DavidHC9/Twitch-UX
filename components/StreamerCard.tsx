
import React from 'react';
import type { Streamer } from '../types';

interface StreamerCardProps {
  streamer: Streamer;
  index: number;
}

export const StreamerCard: React.FC<StreamerCardProps> = ({ streamer, index }) => {
  return (
    <div className="bg-zinc-800 rounded-lg border border-zinc-700 overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
      <img 
        src={`https://picsum.photos/seed/${streamer.username}${index}/400/225`} 
        alt={`Preview del stream de ${streamer.username}`} 
        className="w-full h-40 object-cover"
      />
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center mb-2">
            <img 
                src={`https://picsum.photos/seed/${streamer.username}/40/40`}
                alt={`Avatar de ${streamer.username}`}
                className="w-10 h-10 rounded-full mr-3 border-2 border-purple-500"
            />
            <div>
                <h3 className="text-lg font-bold text-white">{streamer.username}</h3>
                <p className="text-sm text-zinc-400">{streamer.category}</p>
            </div>
        </div>
        
        <p className="text-gray-300 text-sm mt-2 flex-grow">"{streamer.description}"</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {streamer.tags.map((tag, tagIndex) => (
            <span key={tagIndex} className="px-2 py-1 bg-zinc-700 text-xs text-zinc-300 font-semibold rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
