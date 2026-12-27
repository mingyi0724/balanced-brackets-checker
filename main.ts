const { once } = require('node:events');
const { createReadStream } = require('node:fs');
const { createInterface } = require('node:readline');

const pairs = new Map([['(', ')'], ['[', ']'], ['{', '}']]);

function isBalanced(line) {
  const expected = [];
  for (const char of line) {
    const closer = pairs.get(char);
    if (closer) {
      expected.push(closer);
    } else if (char === ')' || char === ']' || char === '}') {
      if (expected.pop() !== char) return false;
    }
  }
  return expected.length === 0;
}

async function main(path) {
  const input = createReadStream(path, { encoding: 'utf8' });
  const lines = createInterface({ input, crlfDelay: Infinity });
  for await (const line of lines) {
    const verdict = isBalanced(line) ? 'true\n' : 'false\n';
    if (!process.stdout.write(verdict)) await once(process.stdout, 'drain');
  }
}

if (process.argv.length !== 3) {
  console.error('Usage: node main.ts <file>');
  process.exitCode = 1;
} else {
  main(process.argv[2]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
