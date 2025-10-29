'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { fetchPokemonByName } from '../../library/pokeapi';
import dynamic from 'next/dynamic';

// ✅ Dynamic imports to prevent SSR issues
const RadarChart = dynamic(() =>
  import('recharts').then((mod) => mod.RadarChart),
  { ssr: false }
);
const PolarGrid = dynamic(() =>
  import('recharts').then((mod) => mod.PolarGrid),
  { ssr: false }
);
const PolarAngleAxis = dynamic(() =>
  import('recharts').then((mod) => mod.PolarAngleAxis),
  { ssr: false }
);
const Radar = dynamic(() =>
  import('recharts').then((mod) => mod.Radar),
  { ssr: false }
);
const Tooltip = dynamic(() =>
  import('recharts').then((mod) => mod.Tooltip),
  { ssr: false }
);

export default function PokemonDetailPage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (name) {
      fetchPokemonByName(name)
        .then((data) => {
          if (data && data.name) {
            setPokemon(data);
          } else {
            setError('Pokémon not found');
          }
        })
        .catch(() => setError('Failed to load Pokémon'));
    }
  }, [name]);

  // 🌀 Loading State
  if (!pokemon && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0e0e10] text-white text-xl">
        Loading Pokémon details...
      </div>
    );
  }

  // ❌ Error State
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0e0e10] text-red-400 text-xl">
        {error}
      </div>
    );
  }

  // ✅ Safe stats extraction
  const stats =
    Array.isArray(pokemon?.stats) && pokemon.stats.length > 0
      ? pokemon.stats.map((s, index) => ({
          stat: s?.stat?.name ?? `Stat ${index + 1}`,
          value: s?.base_stat ?? 0,
        }))
      : [];

  return (
    <div className="min-h-screen bg-[#0e0e10] text-white flex flex-col items-center p-6">
      <img
        src={pokemon?.sprites?.front_default ?? '/placeholder.png'}
        alt={pokemon?.name ?? 'Unknown Pokémon'}
        className="w-40 h-40 mb-4"
      />
      <h1 className="text-3xl font-bold capitalize mb-2">
        {pokemon?.name ?? 'Unknown Pokémon'}
      </h1>

      <p className="mb-2">Height: {pokemon?.height ?? 'N/A'}</p>
      <p className="mb-2">Weight: {pokemon?.weight ?? 'N/A'}</p>

      {stats.length > 0 ? (
        <>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Stats</h2>
          <RadarChart outerRadius={90} width={300} height={300} data={stats}>
            <PolarGrid />
            <PolarAngleAxis dataKey="stat" />
            <Radar dataKey="value" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </>
      ) : (
        <p className="text-gray-400 mt-4">No stats available</p>
      )}
    </div>
  );
}
