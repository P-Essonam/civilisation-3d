# civilisation-3d

Un skill pour agents (Claude Code et compatibles) qui fabrique des vidéos longues 16:9 où deux camps affrontent les mêmes épreuves sur deux planètes jumelles : « 10 génies contre 10 000 hommes des cavernes ». Script, voix, plans 3D, musique, bruitages et vidéo 1080p, calculés sur votre PC avec three.js.

*An agent skill that makes long 16:9 3D "X vs Y" civilization videos, from script to 1080p file, rendered on your own computer.*

## Installer

Téléchargez-le gratuitement sur [WithMax](https://www.withmax.xyz/fr/civilisation-3d), décompressez-le, renommez le dossier en `civilisation-3d` et placez-le dans `~/.claude/skills/`.

*Download it for free on [WithMax](https://www.withmax.xyz/civilisation-3d), unzip it, rename the folder to `civilisation-3d` and put it in `~/.claude/skills/`.*

Puis dites à votre agent : « Fais-moi une vidéo civilisation 3D de 5 minutes sur 10 marins contre 10 000 pirates. »

Il faut Node 22+, Python 3 avec numpy, ffmpeg, Chrome, et [uv](https://docs.astral.sh/uv/) pour la voix gratuite. Une carte graphique intégrée suffit.

Clés facultatives, dans un fichier `.env` de votre projet : `ELEVENLABS_API_KEY` (voix, payant ; une voix gratuite sur le PC existe aussi) et `FREESOUND_API_KEY` (sons, gratuite).

## Langues

Le skill demande la langue de la vidéo. Avec ElevenLabs : toutes celles du service. Avec la voix gratuite : français, anglais, espagnol, allemand, italien, portugais, néerlandais.

## Commentaires

Les versions de travail se commentent sur [Vimanda](https://vimanda.com/), à l'instant précis de la vidéo.

## Contenu

- `SKILL.md` : les étapes, de la question de départ à la vidéo livrée
- `reference/` : la vidéo de référence, décrite et mesurée, avec l'outil qui la télécharge et compare nos images aux siennes
- `guides/` : écrire le script, faire la voix, composer les plans, mixer le son
- `kit/` : le moteur, les décors et les outils, avec une mini-démo de 13 s

La référence est [cette vidéo](https://www.youtube.com/watch?v=S4MAxIC-gE0) ; elle se télécharge depuis YouTube et n'est pas incluse ici. Le code, les personnages et les textes d'ici sont originaux. Les sons ne sont pas inclus : ils se téléchargent depuis Freesound (CC0).
