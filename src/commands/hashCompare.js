import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import crypto from 'node:crypto';
import { pipeline } from 'node:stream/promises';
import { resolvePath } from '../utils/pathResolver.js';
import { parseArgs } from '../utils/argParser.js';

export const handleHashCompare = async (currentDir, rawArgs) => {
  const args = parseArgs(rawArgs);

  if (!args.input || !args.hash) {
    console.log('Invalid input');
    return;
  }

  const inputPath = resolvePath(currentDir, args.input);
  const hashFilePath = resolvePath(currentDir, args.hash);
  const algorithm = args.algorithm || 'sha256';

  try {
    // calculate hash
    const hashGenerator = crypto.createHash(algorithm)
    const fileStream = fs.createReadStream(inputPath)

    //pipe file into hash generator
    await pipeline(fileStream, hashGenerator);
    const calculatedHash = hashGenerator.digest('hex');

    //read hash
    const expectedHashRaw = await fsPromises.readFile(hashFilePath, 'utf8');

    //compare
    const expectedHash = expectedHashRaw.trim().toLowerCase();

    if (calculatedHash === expectedHash) {
      console.log('OK');
    } else {
      console.log('MISMATCH');
    }
  } catch (error) {
    console.log('Operation failed');
  }
};
