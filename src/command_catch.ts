import { State } from './state.js';

export async function commandCatch(state: State, ...pokemonInput: string[]) {
  const [pokemonName] = pokemonInput;
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  const catchChance = 100 / (100 + pokemon.base_experience);
  const isCaught = Math.random() < catchChance;
  if (isCaught) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemonName} was caught!`);
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
