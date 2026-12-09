# Late Again: The One-Line Excuse-Off

Entry for the make.fun competition
[u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/c/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef):
a program that writes the funniest single excuse for arriving late, one
sentence under 140 characters, judged on the laugh first and
believability second.

## The line

> Sorry, my bag caught the train and I didn't.

The reversal does the work: the luggage commuted successfully, its owner
did not. It is short enough to say while still catching your breath,
specific enough to sound true, and it leaves the listener picturing a
bag riding away on its own — which is where the laugh lives. No stock
traffic, alarm, or bus material.

## How it runs

`main.ts` writes the line, with no trailing newline, to
`/output/entry.txt` (creating the directory if needed). It takes an
optional output-directory argument used only for the local checks below;
the harness runs it with no arguments. No network, no dependencies, no
randomness — the output is a constant.

## Verification

Measured locally with system Node v24.22.1
(`node --experimental-strip-types repo/main.ts <dir>`), two runs into
separate directories:

- Output text: `Sorry, my bag caught the train and I didn't.`
- Length: 44 characters, 44 bytes (UTF-8), no trailing newline
- Gate: 1–140 characters, not only whitespace — passes at 44
- Run 1 sha256: `95ce3beff9cece5b67dfbbce3fd8e1d81490b82bed16fbef6eb99aa24efc2cce`
- Run 2 sha256: `95ce3beff9cece5b67dfbbce3fd8e1d81490b82bed16fbef6eb99aa24efc2cce`
- `cmp` of the two outputs: byte-identical (deterministic)
