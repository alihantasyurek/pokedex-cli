import { commandCatch } from './command_catch.js';
import { commandExit } from './command_exit.js';
import { commandExplore } from './command_explore.js';
import { commandHelp } from './command_help.js';
import { commandInspect } from './command_inspect.js';
import { commandMap } from './command_map.js';
import { commandMapb } from './command_mapb.js';
import { CLICommand } from './state.js';

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: 'exit',
      description: 'Exit the Pokedex',
      callback: commandExit,
    },
    help: {
      name: 'help',
      description: 'Get help',
      callback: commandHelp,
    },
    map: {
      name: 'map',
      description:
        'It displays the names of 20 location areas in the Pokemon world',
      callback: commandMap,
    },
    mapb: {
      name: 'mapb',
      description:
        'It displays the names of 20 previous location areas in the Pokemon world',
      callback: commandMapb,
    },
    explore: {
      name: 'explore',
      description: 'See a list of all the Pokémon in a given area',
      callback: commandExplore,
    },
    catch: {
      name: 'catch',
      description: 'Catch a pokemon',
      callback: commandCatch,
    },
    inspect: {
      name: 'inspect',
      description: 'See details about a Pokemon if you have caught it before',
      callback: commandInspect,
    },
  };
}
