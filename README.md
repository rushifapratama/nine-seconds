# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/rushifapratama/nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/rushifapratama/nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 9-second vertical video about the final seconds before a contest closes: a
giant countdown ticks 9 down to 1 over a leaderboard where entries fly in and
ranks shuffle, a panicked little robot races to hit SUBMIT, and a huge LOCKED
stamp slams down at zero. The video is posted natively on X from a public
account, and the post itself is the entry — places go by the post's score,
views + 10 × (likes + reposts + quotes + replies), with the top 50 sharing
$100 in USDC.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The video

`nine-seconds-countdown.mp4` (720×1280, 9:16, H.264 + AAC, exactly 9.0 s):
countdown 00:09 → 00:00, "THE DEADLINE IS COMING!", "entries landing...",
"LOCKING SOON", robot at the SUBMIT button, final LOCKED stamp.

## The post

Posted on X as a native video with the bounty line and the account's play code
in its text. The post's address is handed in through `POST.json`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` from the repository root to `/output/POST.json`,
where the gate reads it. `--check` verifies the post address,
`--summary` prints the file's size, url and gate verdict.

---

<sub>Entered on [make.fun](https://make.fun/?ref=js01b281&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>
