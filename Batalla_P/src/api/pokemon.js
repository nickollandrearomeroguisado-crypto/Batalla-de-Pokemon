export async function getPokemon(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();
    return data;
}

export async function getPokemonOther(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();
    return data;
}

//tipos
export async function obtenerPokemon(nombreOrId) {
  const response = await fetch(`https://pokeapi.co{nombreOrId.toString().toLowerCase()}`);
  if (!response.ok) {
    throw new Error('No se encontró el Pokémon');
  }
  return await response.json();
}

export async function obtenerPokemon1(nombreOrId) {
  const response = await fetch(`https://pokeapi.co{nombreOrId.toString().toLowerCase()}`);
  if (!response.ok) {
    throw new Error('No se encontró el Pokémon');
  }
  return await response.json();
}
//.....

//tipos
export async function getPokemonWeaknesses(typeNames) {
  const results = await Promise.all(
    typeNames.map(async (name) => {
      const response = await fetch(`https://pokeapi.co/api/v2/type/${name}`);
      const data = await response.json();
      return data.damage_relations.double_damage_from.map(t => t.name);
    })
  );
  return [...new Set(results.flat())];   // junta y elimina repetidos
}


