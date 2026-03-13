import { stdin as input, stdout as output } from 'node:process';
import { createInterface } from 'node:readline';

export default function startRepl() {
  const rl = createInterface({ input, output });

  rl.setPrompt('> ');
  rl.prompt();
  rl.on('line', (line) => {
    if (line === '.exit') {
      rl.close();
    } else {
      rl.prompt();
    }
  });

  rl.on('close', () => {
    console.log('Thank you for using Data Processing CLI!');
  });
}
