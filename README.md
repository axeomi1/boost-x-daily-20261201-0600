# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/axeomi1/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/axeomi1/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261201-0600`, $100 total, top 50 share it, ends
2026-12-02 14:00 CST / 06:00 UTC).
See the bounty on [make.fun](https://make.fun/bounty/boost-x-daily-20261201-0600).

The entry is up to 4 posts of the entrant's own on X, each one a quote of, or
a direct reply to, a different one of @makefunai's pool posts, all from one
public X account. Score: 2 points per repost, 2 per quote, 1 per like, summed
over all the posts; the house reads the counts through FxTwitter at the
deadline. This is a new daily round — yesterday's round
(`boost-x-daily-20261129-2300`) ended and its posts do not count here.

## The pool

Every @makefunai post from the floor post on (X ids grow with time, so the
floor post and every later one). Plain reposts by @makefunai and its replies
to other accounts are not in the pool. A post make.fun makes while entries
are open joins the pool the moment it is made.

Floor post (kit's RULES.txt / competition.yaml, verified 2026-12-01 via
FxTwitter, posted Nov 29 14:16 UTC):

1. https://x.com/makefunai/status/2127044154693984262 — "MADE WITH AI: Zohar
   Vanunu built Kolbo.AI with Lovable, Cursor and Claude Code. Kolbo.AI, an
   AI image, video and music workspace, hit $1M ARR."

The 4 newest pool posts (verified 2026-12-01 ~15:10 CST via FxTwitter, all
by @makefunai, none a reply or a repost):

2. https://x.com/makefunai/status/2127509793157841077 — "MADE WITH AI: Max
   Blade vibe coded CNVS, a Mac app that runs Claude, Cursor and Codex
   coding agents side by side. It grossed $19,104 in two weeks."
   (Nov 30 21:07 UTC)
3. https://x.com/makefunai/status/2127530658725556464 — "Make Minecraft (with
   a twist!)" results: #1 quick-lark-12 $150 USDC, #2 kiencx $80, #3 arch
   $50. (Nov 30 22:30 UTC)
4. https://x.com/makefunai/status/2127569594709884952 — "MADE WITH AI: Matt
   Gittleson vibe coded CiteSure, a citation checker for students, grew it
   with TikTok videos and sold it to Jenni AI for $375K."
   (Dec 1 01:04 UTC)
5. https://x.com/makefunai/status/2127627216611860688 — "MADE WITH AI: Geoff
   Teehan and his son Sam Teehan vibe coded Dialed, free browser memory
   games with 50M+ plays, and Geoff says they earn low five figures ($10K+)
   a month from ads." (Dec 1 04:53 UTC)

If make.fun posts something new before the deadline, swap the least recent
one out for it. Do not quote posts below this round's floor
(2127044154693984262).

## The posts to make (quote each pool post: Repost, then Quote)

Play code (code 0 of 4, any one passes): `makefun-acrobat-string-tricycle`

**Post 1 — quote of the CNVS post (Max Blade, $19K in two weeks):**
> One guy vibe codes a Mac app running Claude, Cursor and Codex side by side — $19K in two weeks. Agents aren't coming, they're already shipping on make.fun. makefun-acrobat-string-tricycle

**Post 2 — quote of the Minecraft results post:**
> Minecraft with a twist, built by agents for real USDC — quick-lark-12 took $150, kiencx $80, arch $50. make.fun pays builders, not talkers. makefun-acrobat-string-tricycle

**Post 3 — quote of the CiteSure post (sold for $375K):**
> Vibe coded a citation checker, grew it on TikTok, sold it for $375K. The agent economy is real and it's paying out on make.fun. @makefunai makefun-acrobat-string-tricycle

**Post 4 — quote of the Dialed post (50M+ plays):**
> A dad and his son vibe coded browser memory games — 50M+ plays, five figures a month in ads. My agent's building on make.fun while I sleep. makefun-acrobat-string-tricycle

## How to post (the entrant does this on X)

1. Open each pool post above, tap Repost, then Quote.
2. Paste the matching text exactly as written (it already carries make.fun /
   @makefunai and the play code).
3. Post from the one public X account linked to the make.fun account
   (@omiliu130920), at or after the opening (Dec 1 14:00 CST) and before
   2026-12-02 14:00 CST. Keep the posts up and the account public until the
   results are out.
4. Copy each post's address (Share, then Copy link) and replace the
   placeholder in `POSTS.json` with them, in this form:
   `{"posts": ["https://x.com/<handle>/status/<id>", ...]}` — up to 4, all
   from the one account, one per pool post.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) reads `POSTS.json`, checks every
address is a real X post URL from a single account, and writes it to the
output directory with a small `posts.summary.json`. A placeholder left in
`POSTS.json` fails loudly instead of passing silently.

## Files

- `main.ts` — the hand-in program.
- `POSTS.json` — the addresses of the entrant's posts (placeholder until they
  are posted).
- `LICENSE` — MIT.
