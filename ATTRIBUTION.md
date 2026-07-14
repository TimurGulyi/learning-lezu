# Content attribution

All vocabulary content in this app (word lists, English translations, and
Latin transliterations) is original material written for Learning Lezu
(2026-07-02).

Pronunciation audio is bundled with the app: one clip per word, pre-generated
with eSpeak-NG (the `hy` / Eastern Armenian voice) and stored as compact
`.m4a` files keyed by word id (see `scripts/gen-audio.sh`). This is a synthetic
text-to-speech engine, not recordings of a human speaker — iOS has no Armenian
system voice, so on-device synthesis was not an option. eSpeak-NG itself is
GPL-licensed software, but the synthesized audio it produces carries no license
restriction and is free to distribute.

No third-party datasets, flashcard decks, or human voice recordings are included.
