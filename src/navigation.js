import fs from 'node:fs/promises';
import path from 'node:path';
import { resolvePath } from './utils/pathResolver.js';

export const up = (currentDir) => {
  const parent = path.dirname(currentDir);
  return parent === currentDir ? currentDir : parent;
};

export const cd = async (currentDir, target) => {
  const fullPath = resolvePath(currentDir, target);
  const stat = await fs.stat(fullPath);

  if (!stat.isDirectory()) {
    throw new Error('Not a directory');
  }
  return fullPath;
};

export const ls = async (currentDir) => {
  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  //sort directories and files
  const sorted = entries.sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    return a.name.localeCompare(b.name);
  });

  sorted.forEach((entry) => {
    const type = entry.isDirectory() ? '[folder]' : '[file]';
    console.log(`${entry.name.padEnd(20)} ${type}`);
  });
};
