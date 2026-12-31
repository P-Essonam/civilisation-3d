# civilisation-3d

An agent skill (Claude Code and compatible agents) that makes long 16:9 3D videos where two sides face the same trials on twin planets, like "10 geniuses vs 10,000 cavemen". Script, voice, 3D shots, music, sound effects and a 1080p file, all rendered on your own computer with three.js.

## Install

```
npx skills add P-Essonam/civilisation-3d -g
```

Or download it from [Vimanda](https://vimanda.com/skills/claude-code-3d-video), unzip it, and put the `civilisation-3d` folder in `~/.claude/skills/`. The page also explains how the skill works, what it needs and how long a render takes.

Then tell your agent: "Make me a 5-minute 3D civilization video about 10 sailors vs 10,000 pirates."

It needs Node 22+, Python 3 with numpy, ffmpeg, Chrome, and [uv](https://docs.astral.sh/uv/) for the free voice. An integrated graphics card is enough.

Optional keys, in a `.env` file in your project: `ELEVENLABS_API_KEY` (voice, paid; there is also a free voice on your computer) and `FREESOUND_API_KEY` (sounds, free).

## Languages

The skill asks for the language of the video. With ElevenLabs: every language of the service. With the free voice: English, French, Spanish, German, Italian, Portuguese, Dutch.

## Comments

You comment on the working versions in [Vimanda](https://vimanda.com/), at the exact moment of the video.

## Content

- `SKILL.md`: the steps, from the first question to the delivered video
- `reference/`: the reference video, described and measured, with the tool that downloads it and compares our images with it
- `guides/`: write the script, make the voice, compose the shots, mix the sound
- `kit/`: the engine, the sets and the tools, with a 13-second mini demo

The reference is [this video](https://www.youtube.com/watch?v=S4MAxIC-gE0) by Civilization Lab. It downloads from YouTube and is not included here. The code, the characters and the texts in this folder are original. The sounds are not included: they download from Freesound (CC0).

## License

[MIT](LICENSE)
