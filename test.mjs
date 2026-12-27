import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const entry = fileURLToPath(new URL('./main.ts', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'balanced-brackets-'));
const file = join(dir, 'input file.txt');
const output = join(dir, 'stdout');
const errors = join(dir, 'stderr');
after(() => rmSync(dir, { recursive: true, force: true }));

function run(...args) {
  // Capture both streams even in environments that restrict child process pipes.
  const out = openSync(output, 'w');
  const err = openSync(errors, 'w');
  try {
    const { status, error } = spawnSync(process.execPath, [entry, ...args], {
      stdio: ['ignore', out, err],
    });
    if (error) throw error;
    return { status, stdout: readFileSync(output, 'utf8'), stderr: readFileSync(errors, 'utf8') };
  } finally {
    closeSync(out);
    closeSync(err);
  }
}

const cases = [
  ['empty file', '', ''],
  ['empty lines', '\n\n', 'true\ntrue\n'],
  ['nested and adjacent pairs', '{[()]}()[]\n', 'true\n'],
  ['crossed pairs', '([)]\n', 'false\n'],
  ['unclosed bracket', '{[]\n', 'false\n'],
  ['extra close', '())\n', 'false\n'],
  ['ignored characters', 'a < b && f(x[0]) > 1\njust text\n', 'true\ntrue\n'],
  ['Unicode', '猫{🙂[λ]}（\n🌙(雪\n', 'true\nfalse\n'],
  ['independent lines with CRLF', '(\r\n)\r\n\r\n', 'false\nfalse\ntrue\n'],
  ['no trailing newline', '[]\n\n[}', 'true\ntrue\nfalse\n'],
];

for (const [name, input, expected] of cases) {
  test(name, () => {
    writeFileSync(file, input, 'utf8');
    const { status, stdout, stderr } = run(file);
    assert.equal(status, 0, stderr);
    assert.equal(stdout, expected);
  });
}

test('requires exactly one path', () => {
  for (const args of [[], [file, file]]) {
    const { status, stdout, stderr } = run(...args);
    assert.equal(status, 1);
    assert.equal(stdout, '');
    assert.match(stderr, /Usage:/);
  }
});

test('reports a missing file on stderr', () => {
  const { status, stdout, stderr } = run(join(dir, 'missing.txt'));
  assert.equal(status, 1);
  assert.equal(stdout, '');
  assert.match(stderr, /ENOENT/);
});
