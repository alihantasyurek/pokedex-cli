import { CLICommand } from './state.js';

export const commandInspect: CLICommand['callback'] = async (
  state,
  ...args
) => {
  const [pokemonName] = args;
  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    return console.log('you have not caught that pokemon');
  }

  const { name, height, weight, stats } = pokemon;
  console.log(`Name: ${name}`);
  console.log(`Height: ${height}`);
  console.log(`Weight: ${weight}`);

  console.log(`Stats:`);
  stats.forEach(({ base_stat, stat: { name } }) => {
    console.log(`   - ${name}: ${base_stat}`);
  });

  console.log(`Types:`);
  pokemon.types.forEach(({ type: { name } }) => {
    console.log(`   - ${name}`);
  });
};
