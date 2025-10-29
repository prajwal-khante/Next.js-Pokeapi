'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { fetchPokemonByName } from '../library/pokeapi';

export default function PokemonCard({ pokemon }) {
  const [detail, setDetail] = useState(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    fetchPokemonByName(pokemon.name).then(setDetail);
  }, [pokemon.name]);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="bg-[#071426] rounded-lg p-3 shadow-md hover:scale-105 transition-transform"
    >
      <Link href={`/pokemon/${pokemon.name}`} className="flex flex-col items-center gap-2">
        <img className="poke-image" src={pokemon.image} alt={pokemon.name} />
        <div className="capitalize font-semibold">{pokemon.name}</div>
      </Link>

      {hover && detail && (
        <div className="mt-2 flex gap-2 justify-center">
          {detail.types.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded bg-[#0b1722]">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
