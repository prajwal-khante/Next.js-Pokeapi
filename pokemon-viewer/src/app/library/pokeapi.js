const BASE = 'https://pokeapi.co/api/v2';

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

export async function fetchPokemonList(offset = 0, limit = 20, type = '') {
  if (type) {
    const data = await getJSON(`${BASE}/type/${type}`);
    const pokes = data.pokemon.map(p => p.pokemon).slice(offset, offset + limit);
    return Promise.all(pokes.map(async (p) => {
      const d = await getJSON(p.url);
      return {
        name: d.name,
        image: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
      };
    }));
  }

  const list = await getJSON(`${BASE}/pokemon?offset=${offset}&limit=${limit}`);
  return Promise.all(list.results.map(async (p) => {
    const d = await getJSON(p.url);
    return {
      name: d.name,
      image: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
    };
  }));
}

export async function fetchPokemonByName(name) {
  const d = await getJSON(`${BASE}/pokemon/${name}`);
  return {
    name: d.name,
    image: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
    stats: d.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
    height: d.height,
    weight: d.weight,
    types: d.types.map((t) => t.type.name),
  };
}

export async function fetchAllTypes() {
  const d = await getJSON(`${BASE}/type`);
  return d.results.map((t) => t.name);
}
