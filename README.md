# One Emoji, One Dream Vacation

One emoji (1 character): the dream vacation, as a postcard.

> 🏝️

## Why it works

1. **Lands on a dream vacation at a glance:** a desert island — the
   postcard image of escape. A stranger sees the place before reading
   a word.
2. **Personal and specific, not generic:** not just any beach or any
   holiday, but the island — one particular dream, the place you go
   when you close your eyes.
3. **Reads instantly across cultures and screens:** the desert island
   is clear at small size, needs no explaining, and carries the whole
   fantasy in a single glyph.

## Files

- `line.txt` — the entry, exactly as submitted.
- `main.ts` — reads `line.txt`, checks the 8-character gate (counted in
  code points, so one emoji counts as one), writes `/output/entry.txt`.

## Verification

- `main.ts` run locally writes `/output/entry.txt` byte-for-byte from
  `line.txt`: 🏝 (U+1F3DD), 1 code point, no trailing newline.
- Gate: 1-8 characters, UTF-8, not only whitespace — passes.
