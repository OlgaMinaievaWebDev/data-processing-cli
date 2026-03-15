import fs from 'node:fs'; // Regular fs for streams
import { resolvePath } from '../utils/pathResolver.js';
import { parseArgs } from '../utils/argParser.js';

export const handleCount = async (currentDir, rawArgs) => {
  const args = parseArgs(rawArgs);
  if (!args.input) {
    console.log('Invalid input');
    return;
  }
  // Resolve path
  const fullPath = resolvePath(currentDir, args.input);

  let lines = 0;
  let words = 0;
  let characters = 0;
  let inWord = false;

  try {
    // Create the stream with an encoding so we get Strings, not Buffers
    const stream = fs.createReadStream(fullPath, { encoding: 'utf8' });

    // "start" the processing
    for await (const chunk of stream) {
      // Total Characters
      characters += chunk.length;

      // Loop through every single character in the chunk
      for (let i = 0; i < chunk.length; i++) {
        const char = chunk[i];

        // Lines: If the character is a newline, count it
        if (char === '\n') {
          lines++;
        }

        // Words: Check if the character is NOT a space, tab, or newline
        const isWhitespace = /\s/.test(char);

        if (!isWhitespace && !inWord) {
          // We found the START of a word!
          words++;
          inWord = true;
        } else if (isWhitespace) {
          // We reached a space, so we are no longer inside a word
          inWord = false;
        }
      }
    }

    // Print results
    console.log(`Lines: ${lines}`);
    console.log(`Words: ${words}`);
    console.log(`Characters: ${characters}`);

  } catch (err) {
    console.log('Operation failed');
  }
};
