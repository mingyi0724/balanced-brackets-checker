# Balanced Brackets

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mingyi0724/balanced-brackets-checker/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mingyi0724/balanced-brackets-checker/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Run with Node.js 22 and exactly one UTF-8 file path. No installation or build is required.

```sh
node main.ts input.txt
```

Only `()`, `[]` and `{}` count. Each closing bracket must match the most recent
unclosed bracket on the same line. All other characters are ignored.

The program writes one `true` or `false` followed by a newline per input line.
A blank line gives `true`. An empty file produces no output. A final line counts
even without a trailing newline.

## Example

```sh
printf 'f([猫])\n([)]\n\n{' > input.txt
node main.ts input.txt
```

Output

```text
true
false
true
false
```

## Tests

```sh
node test.mjs
```

## License

[MIT](LICENSE)
