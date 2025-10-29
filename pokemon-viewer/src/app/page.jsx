'use client';
import { useEffect, useState } from 'react';
import PokemonCard from './components/PokemonCard';
import TeamBuilder from './components/TeamBuilder';
import { fetchPokemonList, fetchAllTypes } from './library/pokeapi';

export default function Page() {
  const PAGE_SIZE = 20;
  const [page, setPage] = useState(1);
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState([]);
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchPokemonList((page - 1) * PAGE_SIZE, PAGE_SIZE, typeFilter)
      .then((data) => setPokemonList(data))
      .finally(() => setLoading(false));
  }, [page, typeFilter]);

  useEffect(() => {
    fetchAllTypes().then(setTypes);
  }, []);

  const filtered = pokemonList.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      {/* Search + Filter + Team Builder */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start mb-6">
        <div className="flex gap-3 w-full md:w-2/3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Pokémon by name..."
            className="w-full p-2 rounded bg-[#081126] border border-[#1f2937] focus:outline-none"
          />
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="p-2 rounded bg-[#081126] border border-[#1f2937]"
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-1/3">
          <TeamBuilder />
        </div>
      </div>

      {/* Pokémon List */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((p) => (
            <PokemonCard key={p.name} pokemon={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <footer className="mt-6 flex gap-3 justify-center">
        <button
          onClick={() => setPage(Math.max(1, page - 1))}
          className="px-3 py-2 rounded bg-[#0f1724] border"
        >
          Prev
        </button>
        <span className="px-3 py-2 bg-[#06101a] rounded">Page {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          className="px-3 py-2 rounded bg-[#0f1724] border"
        >
          Next
        </button>
      </footer>
    </div>
  );
}
