# Funniest Cat Voicemail Greeting

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/huydieu9296/funniest-cat-voicemail-greeting/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/huydieu9296/funniest-cat-voicemail-greeting/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)

A cat's voicemail greeting, in 120 characters or fewer — my entry for the
[make.fun bounty "Funniest Cat Voicemail Greeting"](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443).

## The entry

> Hi, you've reached Miso. I'm busy knocking things off tables — your call is next. Leave a message after the purr.

113 characters. Miso the cat treats the voicemail like what it is: an
interruption to her real job, knocking things off tables. The joke escalates
in three beats — the busy excuse, the threat that your call is next on the
floor, and the sign-off that swaps the usual "beep" for a purr. The em-dash
is doing comic work too: it reads like the pause where Miso shoves one more
thing off the table mid-sentence. It reads like a real greeting and lands
like a cat: polite, unbothered, and already walking away.

The draft started as a plain excuse ("I'm busy knocking things off
tables") and was groomed into a threat-plus-sign-off: "your call is next"
turns the caller's own call into the next thing to hit the floor, and
"after the purr" replaces the beep with the one sound a cat actually makes
on cue — never when you want it.

## How it works

`main.ts` (zero dependencies, Node 22) reads the single-line greeting from
`entry.txt` next to it, validates it against the competition gate — valid
UTF-8, exactly one line, 1–120 characters, no leading/trailing whitespace —
then writes the raw bytes unchanged to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`) and reads the output back to verify it is byte-identical.

## Run

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose where `entry.txt` is written.

## License

MIT — see [LICENSE](LICENSE).
