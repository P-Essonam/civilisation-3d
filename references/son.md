# Son

`sons.json` nomme les sons : `"vague": ["wave crash", 2, 15]` cherche sur Freesound (anglais, durée min et max) et télécharge les 4 meilleurs en `vague_0` à `vague_3` ; `"vague": 636552` prend un son choisi. Tous sont CC0. La clé `FREESOUND_API_KEY` est gratuite (freesound.org/apiv2/apply). `exemple/sons.json` contient 40 sons déjà choisis, à réutiliser.

`cues.py` pose chaque son avec `put()` ; l'en-tête de `mixage.py` donne les arguments, `exemple/cues.py` un mixage complet. Accroche les sons aux mots avec `w()` et `s()`, comme les plans : ils suivent la voix quand elle change.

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
