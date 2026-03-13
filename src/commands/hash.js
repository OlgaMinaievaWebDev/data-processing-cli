import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pipeline } from 'node:stream/promises';
import { resolvePath } from '../utils/pathResolver.js';
import { parseArgs } from '../utils/argParser.js';

export const handleHash = async (currentDir, rawArgs) => {
  const args = parseArgs(rawArgs);

  if (!args.input) {
    console.log('Invalid input');
    return;
  }

  const fullPath = resolvePath(currentDir, args.input);
  const algorithm = args.algorithm || 'sha256'; // Default if not provided

  try {
    const hash = crypto.createHash(algorithm);
    const source = fs.createReadStream(fullPath);

    // This pushes the data through the "pipe"
    await pipeline(source, hash);

    const fileHash = hash.digest('hex');
    console.log(`${algorithm}: ${fileHash}`);

    // Requirement: If --save is passed, write hash to <filename>.<algo>
    if ('save' in args) {
      const outputPath = `${fullPath}.${algorithm}`;
      await fs.promises.writeFile(outputPath, fileHash);
    }
  } catch (err) {
    console.log('Operation failed');
  }
};
