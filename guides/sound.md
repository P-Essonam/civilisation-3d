# Sound

`sounds.json` names the sounds: `"wave": ["wave crash", 2, 15]` searches Freesound (in English, min and max duration) and downloads the 4 best as `wave_0` to `wave_3`; `"wave": 636552` takes a chosen sound. All of them are CC0. The `FREESOUND_API_KEY` key is free (freesound.org/apiv2/apply).

`cues.py` places each sound with `put()`; the header of `mixing.py` gives the arguments. Hook the sounds to the words with `w()` and `s()`, like the shots: they follow the voice when it changes.

Levels that work:

| Layer | Level |
|---|---|
| Music | -23 to -27 |
| Ambience (sea, fire, rain, distant crowd) | -29 to -36 |
| Action (wave, door, laugh) | -18 to -25 |
| Shock (thunder, fall) | -12 to -15 |
| A label appears | -15 |

- One piece of music per emotion, changed on an event and never at random: light, tribal, tense, warm.
- Cut the music dead on a shock or just before a punchline: the silence gets the laugh.
- A long sound starts further in (`off`) each time it comes back, so it does not repeat itself.
- The same noise repeated changes speed (`rate`) each time.

## Sounds already chosen

Freesound CC0 numbers, already used in a finished video: bear 432996; birds 177650; creak 235620; crickets 746366; crowd_cheer 267246, 267247; crowd_laugh 397034; fire 813328; fish 495118, 495117, 532140, 679391; gasp 763987; hiss 133448; music_epic 608808, 595750; music_quirky 666720; music_tense 387223, 671900, 387222, 387221; music_warm 596510; pop 447910; rain 242889; river 231536; scratch 170239; sea 636552, 827529; space 332246; splash 442773; stomach 618147; thud 336489, 336491; thunder 475094, 840628, 534023; torch 260555; whoosh 351256, 351259, 706679.
