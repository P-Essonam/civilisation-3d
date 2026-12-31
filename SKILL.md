---
name: civilisation-3d
description: Makes a long 16:9 3D video where two sides face the same trials on twin planets ("10 geniuses vs 10,000 cavemen"), from the script to the 1080p file, rendered on this computer with three.js. Use it to create a video of this kind (survival / civilization simulation, "X vs Y"), to fix or continue one of these projects, or to add a set, a character or a costume to the kit.
---

The **reference** is https://www.youtube.com/watch?v=S4MAxIC-gE0 (31 min, more than 700,000 views). [reference/REFERENCE.md](reference/REFERENCE.md) describes and measures it; `reference/reference.mjs` downloads it. Every step is judged against it: same method, same level, always original words and pictures.

The work moves forward by **approvals**: the person approves the script, the voice, the images, then the video. Before you show anything, run the quality check of the step, fix, run it again; only show what holds up next to the reference. Speak the person's language.

## 0. Frame the video

Ask in one go:

- the subject: the two sides, and what sets them apart;
- the length;
- the language of the video: English, French, Spanish, or another one. Ask even if the answer looks obvious: the person may talk to you in one language and want the video in another. The script, the voice and the labels on screen all follow it;
- the voice: their own ElevenLabs key, or a free voice on the computer (7 languages, see [guides/voice.md](guides/voice.md)).

Everything else has a default: 16:9, 1080p, no subtitles.

Create the project in a new folder: copy the content of `kit/`, then `npm install`. It needs Node 22+, Python 3 with numpy, ffmpeg and Chrome; `uv` for the local voice. The kit contains a 13-second mini demo that your project replaces. The keys go in a `.env` that the person fills in themselves.

If `reference/media/` does not exist yet, run `node reference/reference.mjs` from this skill. Read the description and open at least sheets 00, 02, 07, 12, 18 and 21: that is the level to reach.

**Done when** the four answers are known, `npm install` worked and you have seen the reference.

## 1. Script

Read [guides/script.md](guides/script.md), write `script.json`, check it with its list, then show the text alone.

**Done when** the person has approved the text.

## 2. Voice

Read [guides/voice.md](guides/voice.md). Let the person hear 3 or 4 voices on the first lines, then make the whole voice with the chosen one. Placing it creates `timeline.json`: the time of each word, where every cut comes from.

**Done when** the person has approved the whole voice. A line changed after this step moves the shots that follow it.

## 3. Shots

Read [guides/shots.md](guides/shots.md) and write `shots.js`: about 16 shots a minute, each one hooked to a word. `node render.mjs images` gives one image per shot, a contact sheet and the estimated render time.

For a video longer than 5 min, work in chapters of 2 to 3 min.

## 4. Check the images

Open each image at full size, not only the contact sheet, and go through the "Defects" list of [guides/shots.md](guides/shots.md). For a shot that moves, look at its start and its end too (`node render.mjs images 12.1,14.8`).

Then compare: for each type of shot in the video, pick the second that looks like it in the description and run `reference.mjs compare`. Open the result and answer for each pair: does the subject read as fast, is the frame as full, is the light as beautiful, are the objects as detailed? A single no: fix the shot and compare again.

**Done when** every shot has been opened, no defect is left, every comparison holds, and the person has approved the contact sheet.

## 5. 720p test render

Announce the time estimated by step 3, then run `node render.mjs test` in the background. Everything is computed on the person's computer. A render that stops picks up where it left off, and only the changed shots are rendered again.

**Done when** the tool reports the right number of images and no black or frozen part that you did not want, and images from `out/test.mp4` still hold up next to the reference.

## 6. Music and sound effects

Read [guides/sound.md](guides/sound.md). Fill in `sounds.json` and `cues.py`, then `node sounds.mjs`, `python cues.py`, and `node render.mjs test` again: it reuses every image and changes the sound.

**Done when** each important action has its sound, the music changes with the emotion, and `cues.py` puts the voice about 10 dB above the background, without a warning.

## 7. Comments on Vimanda

[Vimanda](https://vimanda.com/) shows the video on a page where the person and their team comment on exact moments. If its tool is not connected, offer to connect it from https://vimanda.com/. Then: `node vimanda.mjs out/test.mp4`, followed by `prepare_version` and the command it returns. Give the address of the page, read the comments, fix what they ask for, render (`--from 41 --to 48` keeps to the shots of that part), send a new version. If the person prefers to do without it, give them `out/test.mp4` and take their notes with the times.

Every fix follows the section "The skill learns".

**Done when** the person has approved the video.

## 8. Final video

`node render.mjs final` (1080p; about twice as long as the test; on an integrated graphics card, count 15 to 20 min of rendering per minute of video). Look at about ten images of `out/final.mp4` spread over its length, then deliver the file and, on Vimanda, call `mark_final`.

**Done when** the tool's check is good, the file is delivered and the skill is up to date.

## The skill learns

For each fix the person asks for, fix the video, then its cause in this folder, so that the same mistake never comes back in any video:

- a defect of the engine or of a tool: fix the file in `kit/`;
- a missing rule: add a line to the guide it belongs to, or sharpen the one that exists;
- a good set, costume or prop: store it in `kit/sets.js` or `kit/engine.js`.

After a change to the kit, `node render.mjs images` must still pass in a fresh copy. The taste of one person (their voice, their colours, their humour) stays in their project. The skill stays generic: no key, no personal folder path, no name, no voice file.
