import { cleanInput, initState } from './repl.js';

async function main() {
  try {
    const state = initState();
    const { rlInterface: rl, commands } = state;

    rl.prompt();
    rl.on('line', async (line) => {
      const [command, ...args] = cleanInput(line);

      if (command) {
        if (Object.hasOwn(commands, command)) {
          await commands[command].callback(state, ...args);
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
