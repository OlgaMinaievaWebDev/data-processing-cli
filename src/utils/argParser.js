export const parseArgs = (argsArray) => {
  const args = {};

  for (let i = 0; i < argsArray.length; i++) {
    if (argsArray[i].startsWith('--')) {
      const key = argsArray[i].slice(2); // remove --
      const value = argsArray[i + 1];
      args[key] = value;
      i++;
    }
  }
  return args;
};
