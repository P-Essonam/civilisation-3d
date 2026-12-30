# civilisation-3d

Un skill pour agents (Claude Code et compatibles) qui fabrique des vidéos longues 16:9 où deux camps affrontent les mêmes épreuves sur deux planètes jumelles : « 10 génies contre 10 000 hommes des cavernes ». Script, voix, plans 3D, musique, bruitages et vidéo 1080p, calculés sur votre PC avec three.js.

*An agent skill that makes long 16:9 3D "X vs Y" civilization videos, from script to 1080p file, rendered on your own computer.*

## Installer

```
git clone https://github.com/P-Essonam/civilisation-3d ~/.claude/skills/civilisation-3d
```

Puis dites à votre agent : « Fais-moi une vidéo civilisation 3D de 5 minutes sur 10 marins contre 10 000 pirates. »

Il faut Node 22+, Python 3 avec numpy, ffmpeg, Chrome, et [uv](https://docs.astral.sh/uv/) pour la voix gratuite. Une carte graphique intégrée suffit.

Clés facultatives, dans un fichier `.env` de votre projet : `ELEVENLABS_API_KEY` (voix, payant ; une voix gratuite sur le PC existe aussi) et `FREESOUND_API_KEY` (sons, gratuite).

## Contenu

- `SKILL.md` : les étapes, de la question de départ à la vidéo livrée
- `references/` : écrire le script, faire la voix, composer les plans, mixer le son
- `kit/` : le moteur, les décors et les outils, avec une mini-démo de 13 s
- `exemple/` : un épisode complet de 1 min 30 (script, chronologie, 27 plans, sons)

## Voir l'exemple

Copiez `kit/` puis `exemple/` dans un même dossier, `npm install`, puis `node rendu.mjs images`.

Les vidéos de ce genre doivent leur idée à [cette vidéo](https://www.youtube.com/watch?v=S4MAxIC-gE0) ; le code, les personnages et les textes d'ici sont originaux. Les sons ne sont pas inclus : ils se téléchargent depuis Freesound (CC0).
