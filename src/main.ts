import { cleanInput, initState } from './repl.js';

async function main() {
  try {
    const state = initState();
    const { rlInterface: rl, commands } = state;

    rl.prompt();
    rl.on('line', async (line) => {
      const command = cleanInput(line).at(0);

      if (command) {
        if (Object.hasOwn(commands, command)) {
          await commands[command].callback(state);
        } else {
          console.log('Unknown command');
        }
      }

      rl.prompt();
    });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      console.error('Error');
    }
  }
}

await main();
