# Voice

A storyteller's voice that **acts**: amused, grave, then deadpan on the punchline, with a silence just before.

## ElevenLabs (the person's key)

`ELEVENLABS_API_KEY` in `.env`. It is billed by the character, tags included.

Write `say` for each line: English tags in brackets, `[mysterious]`, `[amused]`, `[deadpan]` before a punchline, `[whispers]`. One per sentence at most, where the tone changes.

```
node voice.mjs samples <voice_id>,<voice_id>,<voice_id>
node voice.mjs eleven <voice_id>
```

The voices of their account: `GET https://api.elevenlabs.io/v1/voices`. Take those of the storyteller category, in the language of the video.

## Free, on the computer

Kyutai Pocket TTS, without a key, on the processor. English, French, German, Spanish, Italian, Portuguese, Dutch. The first run downloads the model.

```
uv run local_voice.py samples alba,marius,jean
uv run local_voice.py voice alba
node voice.mjs place
```

It does not read the acting tags: the tone comes from short sentences, punctuation and `after`. Listen to the lines marked `LISTEN TO`, a word in them is probably badly said; rephrase the line and run again, only the changed lines are made again.

Another tool (Chatterbox Multilingual, Voicebox): save one line per file as `audio/lines/<id>.wav`, then `uv run local_voice.py align` and `node voice.mjs place`.

A cloned voice needs the consent of the person it belongs to.

## Change the voice or a line

- Same text, another voice or another acting: the voice follows `timeline.json` sentence by sentence, the pictures do not move. If the tool reports more than 0.5 s of delay, that part will sound out of step: shorten a pause or choose a livelier take.
- Changed text: `node voice.mjs place --new` makes the timeline again, and the shots follow.

## Check

Listen, or measure if you cannot listen:

- 150 to 200 words a minute, given by the tool;
- a real silence before each punchline, no gap of more than 1.2 s anywhere else;
- the tone changes from one line to the next, names and numbers are well said.
