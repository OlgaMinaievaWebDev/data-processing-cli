import { stdin as input, stdout as output } from 'node:process';
import { createInterface } from 'node:readline';
import { handleHash } from './commands/hash.js';
import { handleCount } from './commands/count.js';
import { handleHashCompare } from './commands/hashCompare.js';
import * as nav from './navigation.js';
import path from 'node:path';

export default function startRepl(currentDirectory) {
  let workingDirectory = currentDirectory;
  const rl = createInterface({ input, output });

  rl.setPrompt('> ');
  rl.prompt();

  rl.on('line', async (line) => {
    const parts = line.trim().split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);
    try {
      if (command === '.exit') {
        rl.close();
        return; // Stop execution
      } else if (command === 'up') {
        workingDirectory = nav.up(workingDirectory);
      } else if (command === 'cd') {
        if (args.length === 0) {
          console.log('Invalid input');
        } else if (command === 'hash-compare') {
          await handleHashCompare(workingDirectory, args);
        } else {
          // This might throw an error if path doesn't exist
          workingDirectory = await nav.cd(workingDirectory, args[0]);
        }
      } else if (command === 'ls') {
        await nav.ls(workingDirectory);
      } else if (command === 'hash') {
        await handleHash(workingDirectory, args);
      } else if (command === 'count') { 
        await handleCount(workingDirectory, args)
      } else {
        console.log('Invalid input');
      }
    } catch (error) {
      // If fs.stat fails or navigation logic throws, we catch it here
      console.log('Operation failed');
    }

    // Requirement: Print CWD after every successful operation
    console.log(`You are currently in ${workingDirectory}`);
    rl.prompt();
  });
}
