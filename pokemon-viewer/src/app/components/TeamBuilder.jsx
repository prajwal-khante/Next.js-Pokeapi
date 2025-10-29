'use client';
import { useEffect, useState } from 'react';
import { fetchPokemonByName } from '../library/pokeapi';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import Link from 'next/link';

const STORAGE_KEY = 'pokemon_team';

export default function TeamBuilder() {
  const [team, setTeam] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setTeam(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
  }, [team]);

  const addPokemon = async () => {
    if (!input) return;
    try {
      const p = await fetchPokemonByName(input.toLowerCase());
      setTeam((prev) => (prev.some((x) => x.name === p.name) ? prev : [...prev, { name: p.name, image: p.image }]));
      setInput('');
    } catch {
      alert('Pokémon not found!');
    }
  };

  const remove = (index) => setTeam((prev) => prev.filter((_, i) => i !== index));

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const updated = [...team];
    const [moved] = updated.splice(result.source.index, 1);
    updated.splice(result.destination.index, 0, moved);
    setTeam(updated);
  };

  return (
    <div className="bg-[#06111a] p-4 rounded">
      <h3 className="font-semibold mb-2">My Team</h3>
      <div className="flex gap-2 mb-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add by name (e.g., pikachu)"
          className="flex-1 rounded p-2 bg-[#071326] border"
        />
        <button onClick={addPokemon} className="px-3 py-2 rounded bg-[#0f1724]">Add</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="team">
          {(provided) => (
            <ul ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
              {team.map((p, idx) => (
                <Draggable key={p.name} draggableId={p.name} index={idx}>
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="flex items-center gap-3 bg-[#081426] p-2 rounded"
                    >
                      <img src={p.image} alt={p.name} className="w-12 h-12 object-contain" />
                      <span className="capitalize flex-1">{p.name}</span>
                      <Link href={`/pokemon/${p.name}`} className="text-sm underline">View</Link>
                      <button onClick={() => remove(idx)} className="text-red-400 text-sm">Remove</button>
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
