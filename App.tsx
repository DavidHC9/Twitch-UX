
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ResultsGrid } from './components/ResultsGrid';
import { LoadingSpinner } from './components/LoadingSpinner';
import { fetchRecommendations } from './services/geminiService';
import type { Streamer } from './types';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<Streamer[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setResults(null);
    setError(null);
    setQuery(searchQuery);

    try {
      const recommendations = await fetchRecommendations(searchQuery);
      setResults(recommendations);
    } catch (err) {
      console.error(err);
      setError('Hubo un error al contactar la IA. Por favor, intenta de nuevo más tarde.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />

        <main className="mt-8">
          <section className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 shadow-lg">
            <h2 className="text-xl font-bold text-purple-400">Análisis de Experiencia de Usuario (UX)</h2>
            <div className="mt-4 space-y-4 text-gray-300">
              <div>
                <p className="font-semibold">Aplicación elegida:</p>
                <p>Twitch</p>
              </div>
              <div>
                <p className="font-semibold">Problema de UX:</p>
                <p>La descubribilidad de nuevos streamers, especialmente los más pequeños o de nicho, es difícil y poco intuitiva, dependiendo de algoritmos genéricos que favorecen a los canales populares.</p>
              </div>
              <div>
                <p className="font-semibold">Solución de diseño UX:</p>
                <p>Crear una herramienta de "Descubrimiento Inteligente" que permita a los usuarios describir el tipo de streamer que buscan en lenguaje natural para recibir recomendaciones personalizadas y precisas.</p>
              </div>
              <div>
                <p className="font-semibold">Justificación:</p>
                <p>Esta solución hace el descubrimiento de contenido más rápido e intuitivo, conectando a los usuarios con streamers que se ajustan a sus gustos específicos más allá de la popularidad.</p>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold text-center text-purple-400 mb-4">Prueba el Descubrimiento Inteligente</h2>
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </section>

          <section className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>}
            {results && <ResultsGrid streamers={results} query={query} />}
            {!isLoading && !results && !error && (
              <div className="text-center text-zinc-500 mt-12">
                <p>Describe lo que buscas y la IA te dará recomendaciones.</p>
                <p className="text-sm mt-2">Ej: "Streamer de Valorant que sea didáctico y hable español"</p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
