# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["pocket-tts", "faster-whisper", "soundfile"]
# ///
"""Voix gratuite sur ce PC (Kyutai Pocket TTS), puis : node voix.mjs poser
  uv run voix_locale.py essais estelle,marius,jean    les premieres lignes dans chaque voix -> audio/essais/
  uv run voix_locale.py voix estelle                  toutes les lignes -> audio/lignes/<id>.wav + audio/prises.json
  uv run voix_locale.py aligner                       lignes venues d'un autre logiciel (Chatterbox, Voicebox) deja dans audio/lignes/<id>.wav
"""
import difflib, hashlib, json, os, re, sys, unicodedata
LANGUES = {"fr": "french_24l", "en": "english", "de": "german_24l", "es": "spanish_24l", "it": "italian_24l", "pt": "portuguese_24l", "nl": "dutch_24l"}


def norm(m):
    return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", m.lower()))


def caler(texte, entendus, a, b):
    """Donne un debut et une fin a chaque mot du texte ; un mot mal entendu est place entre ses voisins, au prorata des lettres."""
    mots = texte.split(); t = [None] * len(mots)
    for i, j, n in difflib.SequenceMatcher(None, [norm(m) for m in mots], [norm(e[0]) for e in entendus], autojunk=False).get_matching_blocks():
        for k in range(n):
            if norm(mots[i + k]): t[i + k] = [entendus[j + k][1], entendus[j + k][2]]
    i = 0
    while i < len(mots):
        if t[i]: i += 1; continue
        j = i
        while j < len(mots) and not t[j]: j += 1
        d = t[i - 1][1] if i else a; f = max(d, t[j][0] if j < len(mots) else b); tot = sum(len(m) for m in mots[i:j]); x = d
        for k in range(i, j): y = x + (f - d) * len(mots[k]) / tot; t[k] = [x, y]; x = y
        i = j
    t[0][0] = min(a, t[0][1]); t[-1][1] = max(b, t[-1][0])  # bords mesures sur le son, plus surs que whisper
    return [[m, round(p, 3), round(q, 3)] for m, (p, q) in zip(mots, t)]


def main():
    import numpy as np, soundfile as sf
    mode = sys.argv[1]; S = json.load(open("script.json", encoding="utf8")); L = S["lines"]; os.makedirs("audio/lignes", exist_ok=True); os.makedirs("audio/essais", exist_ok=True)
    if mode in ("essais", "voix"):
        from pocket_tts import TTSModel
        M = TTSModel.load_model(language=LANGUES[S["langue"]])
        def dire(etat, texte): return M.generate_audio(etat, texte).numpy()
        if mode == "essais":
            n = 0; T = []
            for l in L:
                if n > 350: break
                T.append(l["text"]); n += len(l["text"])
            for v in sys.argv[2].split(","):
                e = M.get_state_for_audio_prompt(v); f = f"audio/essais/{os.path.basename(v)}.wav"; blanc = np.zeros(int(.4 * M.sample_rate), np.float32)
                sf.write(f, np.concatenate([x for t in T for x in (dire(e, t), blanc)]), M.sample_rate); print(f, flush=True)
            return
        etat = None; fp = "audio/lignes/faits.json"; faits = json.load(open(fp)) if os.path.exists(fp) else {}
        for l in L:  # une ligne inchangee n'est pas refaite
            cle = hashlib.sha1((sys.argv[2] + l["text"]).encode()).hexdigest(); f = f"audio/lignes/{l['id']}.wav"
            if faits.get(l["id"]) == cle and os.path.exists(f): continue
            etat = etat or M.get_state_for_audio_prompt(sys.argv[2]); sf.write(f, dire(etat, l["text"]), M.sample_rate)
            faits[l["id"]] = cle; json.dump(faits, open(fp, "w")); print(f, flush=True)
    from faster_whisper import WhisperModel
    W = WhisperModel("small", device="cpu", compute_type="int8"); out = []
    for l in L:
        f = f"audio/lignes/{l['id']}.wav"; x, sr = sf.read(f, always_2d=True); e = np.abs(x).max(1); fort = np.flatnonzero(e > .05 * e.max()); a, b = fort[0] / sr, fort[-1] / sr
        k16 = np.interp(np.arange(0, len(x) / sr, 1 / 16000), np.arange(len(x)) / sr, x.mean(1)).astype(np.float32)  # son deja decode : faster-whisper casse avec les PyAV recents
        ent = [(w.word, w.start, w.end) for s in W.transcribe(k16, language=S["langue"], word_timestamps=True, initial_prompt=l["text"])[0] for w in s.words]
        r = difflib.SequenceMatcher(None, "".join(map(norm, l["text"].split())), "".join(norm(w[0]) for w in ent)).ratio()
        if r < .75: print(f"A ECOUTER {l['id']} : entendu « {' '.join(w[0].strip() for w in ent)} »", flush=True)
        out.append({"id": l["id"], "file": f, "words": caler(l["text"], ent, a, b)})
    json.dump(out, open("audio/prises.json", "w", encoding="utf8"), ensure_ascii=False); print("audio/prises.json", len(out), "lignes -> node voix.mjs poser")


if __name__ == "__main__":
    r = caler("Trois cent six bâtons. Ils en ont deux.", [("306", 0, .9), ("bâtons.", .9, 1.4), ("Ils", 1.8, 2), ("en", 2, 2.1), ("ont", 2.1, 2.3), ("deux.", 2.3, 2.7)], 0, 2.7)
    assert [m[0] for m in r] == "Trois cent six bâtons. Ils en ont deux.".split() and r[3][1] == .9 and r[2][2] == .9 and all(p[1] <= p[2] for p in r), r
    main()
