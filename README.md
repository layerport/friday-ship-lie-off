# The Friday Ship Lie-Off

[![bounty](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/layerport/friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/layerport/friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line, 140 characters or fewer: the most convincing lie a developer tells
themselves right before shipping on a Friday. `main.ts` (Node 22, no
dependencies) writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## The entry

> If I ship at 4:59 and log off at 5:00, whatever breaks is Monday's problem — and Monday me is a total stranger I owe nothing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Deterministic: no network, no randomness, no clock. The output is a single
line with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
