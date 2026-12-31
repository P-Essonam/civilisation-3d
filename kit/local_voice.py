# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["pocket-tts", "faster-whisper", "soundfile"]
# ///
"""Free voice on this computer (Kyutai Pocket TTS), then: node voice.mjs place
  uv run local_voice.py samples alba,marius,jean    the first lines in each voice -> audio/samples/
  uv run local_voice.py voice alba                  every line -> audio/lines/<id>.wav + audio/takes.json
  uv run local_voice.py align                       lines from another tool (Chatterbox, Voicebox), already in audio/lines/<id>.wav
"""
import difflib, hashlib, json, os, re, sys, unicodedata
LANGUAGES = {"fr": "french_24l", "en": "english", "de": "german_24l", "es": "spanish_24l", "it": "italian_24l", "pt": "portuguese_24l", "nl": "dutch_24l"}


def norm(m):
    return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", m.lower()))


def align(text, heard, a, b):
    """Gives a start and an end to each word of the text; a misheard word goes between its neighbours, in proportion to its letters."""
    words = text.split(); t = [None] * len(words)
    for i, j, n in difflib.SequenceMatcher(None, [norm(m) for m in words], [norm(e[0]) for e in heard], autojunk=False).get_matching_blocks():
        for k in range(n):
            if norm(words[i + k]): t[i + k] = [heard[j + k][1], heard[j + k][2]]
    i = 0
    while i < len(words):
        if t[i]: i += 1; continue
        j = i
        while j < len(words) and not t[j]: j += 1
        d = t[i - 1][1] if i else a; f = max(d, t[j][0] if j < len(words) else b); tot = sum(len(m) for m in words[i:j]); x = d
        for k in range(i, j): y = x + (f - d) * len(words[k]) / tot; t[k] = [x, y]; x = y
        i = j
    t[0][0] = min(a, t[0][1]); t[-1][1] = max(b, t[-1][0])  # edges measured on the sound, safer than whisper
    return [[m, round(p, 3), round(q, 3)] for m, (p, q) in zip(words, t)]


def main():
    import numpy as np, soundfile as sf
    mode = sys.argv[1]; S = json.load(open("script.json", encoding="utf8")); L = S["lines"]; os.makedirs("audio/lines", exist_ok=True); os.makedirs("audio/samples", exist_ok=True)
    if mode in ("samples", "voice"):
        from pocket_tts import TTSModel
        M = TTSModel.load_model(language=LANGUAGES[S["language"]])
        def speak(state, text): return M.generate_audio(state, text).numpy()
        if mode == "samples":
            n = 0; T = []
            for l in L:
                if n > 350: break
                T.append(l["text"]); n += len(l["text"])
            for v in sys.argv[2].split(","):
                e = M.get_state_for_audio_prompt(v); f = f"audio/samples/{os.path.basename(v)}.wav"; blank = np.zeros(int(.4 * M.sample_rate), np.float32)
                sf.write(f, np.concatenate([x for t in T for x in (speak(e, t), blank)]), M.sample_rate); print(f, flush=True)
            return
        state = None; fp = "audio/lines/done.json"; done = json.load(open(fp)) if os.path.exists(fp) else {}
        for l in L:  # an unchanged line is not made again
            key = hashlib.sha1((sys.argv[2] + l["text"]).encode()).hexdigest(); f = f"audio/lines/{l['id']}.wav"
            if done.get(l["id"]) == key and os.path.exists(f): continue
            state = state or M.get_state_for_audio_prompt(sys.argv[2]); sf.write(f, speak(state, l["text"]), M.sample_rate)
            done[l["id"]] = key; json.dump(done, open(fp, "w")); print(f, flush=True)
    from faster_whisper import WhisperModel
    W = WhisperModel("small", device="cpu", compute_type="int8"); out = []
    for l in L:
        f = f"audio/lines/{l['id']}.wav"; x, sr = sf.read(f, always_2d=True); e = np.abs(x).max(1); loud = np.flatnonzero(e > .05 * e.max()); a, b = loud[0] / sr, loud[-1] / sr
        k16 = np.interp(np.arange(0, len(x) / sr, 1 / 16000), np.arange(len(x)) / sr, x.mean(1)).astype(np.float32)  # already decoded sound: faster-whisper breaks with recent PyAV versions
        got = [(w.word, w.start, w.end) for s in W.transcribe(k16, language=S["language"], word_timestamps=True, initial_prompt=l["text"])[0] for w in s.words]
        r = difflib.SequenceMatcher(None, "".join(map(norm, l["text"].split())), "".join(norm(w[0]) for w in got)).ratio()
        if r < .75: print(f"LISTEN TO {l['id']}: heard '{' '.join(w[0].strip() for w in got)}'", flush=True)
        out.append({"id": l["id"], "file": f, "words": align(l["text"], got, a, b)})
    json.dump(out, open("audio/takes.json", "w", encoding="utf8"), ensure_ascii=False); print("audio/takes.json", len(out), "lines -> node voice.mjs place")


if __name__ == "__main__":
    r = align("Three hundred and six sticks. They have two.", [("306", 0, .9), ("sticks.", .9, 1.4), ("They", 1.8, 2), ("have", 2, 2.3), ("two.", 2.3, 2.7)], 0, 2.7)
    assert [m[0] for m in r] == "Three hundred and six sticks. They have two.".split() and r[4][1] == .9 and r[3][2] == .9 and all(p[1] <= p[2] for p in r), r
    main()
