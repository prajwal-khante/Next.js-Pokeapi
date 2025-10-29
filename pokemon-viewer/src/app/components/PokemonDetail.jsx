'use client';
import { useEffect, useState } from 'react';
import { fetchPokemonByName } from '../library/pokeapi';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function PokemonDetail({ name }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchPokemonByName(name).then(setData);
  }, [name]);

  if (!data) return <p>Loading...</p>;

  const stats = data.stats;
  const radarData = {
    labels: stats.map((s) => s.name.toUpperCase()),
    datasets: [
      {
        label: `${data.name} Stats`,
        data: stats.map((s) => s.value),
        fill: true,
        backgroundColor: 'rgba(34,197,94,0.3)',
        borderColor: '#22c55e',
      },
    ],
  };

  return (
    <div className="bg-[#071426] p-6 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row gap-6">
        <img className="poke-image" src={data.image} alt={data.name} />
        <div>
          <h2 className="text-2xl capitalize font-bold">{data.name}</h2>
          <p className="mt-2">Height: {data.height} | Weight: {data.weight}</p>
          <div className="mt-2 flex gap-2">
            {data.types.map((t) => (
              <span key={t} className="px-2 py-1 bg-[#06202c] rounded">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 max-w-md">
        <Radar data={radarData} />
      </div>
    </div>
  );
}
