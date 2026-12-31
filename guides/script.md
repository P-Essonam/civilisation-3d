# Script

## Structure

The reference gives the method (its outline minute by minute is in [REFERENCE.md](../reference/REFERENCE.md), its words in `reference/media/text.txt`); the sentences, the trials and the jokes are yours to invent.

1. **Direct start.** The two sides and the two planets are set in less than 15 s, without an introduction.
2. **The rule.** What hits one planet hits the other, at the same second. Only the inhabitants differ.
3. **The duel.** A trial, the answer of the first side, the answer of the second. Then again, with higher stakes.
4. **The jumps in time.** "Year 50." "Year 300." Each time, the population of each side.
5. **The contact.** The two worlds discover each other, help each other, and the rule breaks.
6. **The end.** They meet, the very first problem of the video is solved at last, then the viewer is asked to pick a side.

By length: 1 to 3 min, a single day (parts 1 to 3, then the punchline); 5 to 10 min, a few eras; 20 to 30 min, the whole story.

## Style

- Very short sentences, in the present tense, that describe what is on screen.
- Exact numbers: "three hundred and six sticks", never "a lot of wood".
- A dry punchline after each strong moment. Countdowns: "Forty fires. Thirty. Twelve. Three."
- Heroes without a name, known by their role: the woman at the fire, the girl on watch, the dog.
- **Objects that come back** until the end (a lantern, a list, hands painted on a wall). Choose 2 or 3 from the start; each one comes back at a moment when it matters.
- Each side wins in its own way, by knowledge or by numbers, summed up in two sentences that answer each other.
- The call to subscribe is a joke inside the story (a number on the list, for example), around the 5th minute. Nothing under 5 min.

## Format

About 160 words a minute in English, 180 in French, pauses included: 240 English words for 1 min 30, 1,600 for 10 min. In another language, the voice tool gives the measured pace: adjust after the first lines.

Write directly in the chosen language, with its own expressions and jokes, instead of translating.

`script.json`: `title`, `language` (two-letter code: `en`, `fr`, `es`...) and `lines`. A line = one to three sentences in the same place:

- `id`: a unique word, used to hook the shots and the sounds;
- `text`: what is said, numbers written out;
- `after`: silence after the line, in seconds (0.3 to 0.6; 0.7 to 1 before or after a punchline);
- `say`: the same text with ElevenLabs acting tags (optional).

## Check

Count and time it, at 3 words a second:

- the two sides, the two planets and the stakes are clear in the first 45 words;
- a new event or a punchline every 15 to 25 words;
- at least one exact number per trial;
- each recurring object appears 3 times or more, including once at the end;
- the last part solves the first problem;
- read aloud, no sentence is longer than 15 words;
- the number of words matches the requested length, within 10%;
- no sentence comes from the reference.
