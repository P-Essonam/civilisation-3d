# Son

`sons.json` nomme les sons : `"vague": ["wave crash", 2, 15]` cherche sur Freesound (anglais, durée min et max) et télécharge les 4 meilleurs en `vague_0` à `vague_3` ; `"vague": 636552` prend un son choisi. Tous sont CC0. La clé `FREESOUND_API_KEY` est gratuite (freesound.org/apiv2/apply).

`cues.py` pose chaque son avec `put()` ; l'en-tête de `mixage.py` donne les arguments. Accroche les sons aux mots avec `w()` et `s()`, comme les plans : ils suivent la voix quand elle change.

Niveaux qui marchent :

| Couche | Niveau |
|---|---|
| Musique | -23 à -27 |
| Ambiance (mer, feu, pluie, foule au loin) | -29 à -36 |
| Action (vague, porte, rire) | -18 à -25 |
| Choc (tonnerre, chute) | -12 à -15 |
| Apparition d'une étiquette | -15 |

- Une musique par émotion, changée sur un événement et non au hasard : léger, tribal, tendu, chaleureux.
- Coupe la musique net sur un choc ou juste avant une chute : le silence fait rire.
- Un son long part de plus loin (`off`) à chaque reprise, pour ne pas se répéter.
- Un même bruit répété change de vitesse (`rate`) à chaque fois.

## Sons déjà choisis

Numéros Freesound CC0, déjà utilisés dans une vidéo finie : bear 432996 ; birds 177650 ; creak 235620 ; crickets 746366 ; crowd_cheer 267246, 267247 ; crowd_laugh 397034 ; fire 813328 ; fish 495118, 495117, 532140, 679391 ; gasp 763987 ; hiss 133448 ; music_epic 608808, 595750 ; music_quirky 666720 ; music_tense 387223, 671900, 387222, 387221 ; music_warm 596510 ; pop 447910 ; rain 242889 ; river 231536 ; scratch 170239 ; sea 636552, 827529 ; space 332246 ; splash 442773 ; stomach 618147 ; thud 336489, 336491 ; thunder 475094, 840628, 534023 ; torch 260555 ; whoosh 351256, 351259, 706679.
