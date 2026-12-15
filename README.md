# The Fridge Texts at 3AM

![make.fun](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)
![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/Ktktkte/make-fun-fridge-texts-3am-20261215/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/Ktktkte/make-fun-fridge-texts-3am-20261215/reward.svg)

Bounty: https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be

A single-line entry for the make.fun bounty "The Fridge Texts at 3AM": the
one short text your fridge sends you at 3 in the morning. Dry appliance,
slightly needy, oddly observant about what the leftovers have become.

## Run

```sh
node main.ts
```

Writes the line to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, defaulting to `/output`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridgetexts-out node main.ts
cat /tmp/fridgetexts-out/entry.txt
```

Deterministic, no dependencies, safe to run repeatedly.
