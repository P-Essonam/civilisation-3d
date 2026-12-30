---
name: civilisation-3d
description: Civilisation 3D - fabrique une vidéo longue 16:9 où deux camps affrontent les mêmes épreuves sur deux planètes jumelles (« 10 génies contre 10 000 hommes des cavernes »), du script à la vidéo 1080p, calculée sur le PC avec three.js. À utiliser pour créer une vidéo de ce genre (survival / civilization simulation, « X vs Y »), pour corriger ou reprendre un de ces projets, ou pour ajouter un décor, un personnage ou un costume au kit.
---

La **référence** est https://www.youtube.com/watch?v=S4MAxIC-gE0 (31 min, plus de 600 000 vues). [reference/REFERENCE.md](reference/REFERENCE.md) la décrit et la mesure ; `reference/reference.mjs` la télécharge. Chaque étape est jugée contre elle : même méthode, même niveau, texte et images toujours originaux.

Le travail avance par **validations** : la personne approuve le script, la voix, les images, puis la vidéo. Avant de montrer quoi que ce soit, passe le contrôle qualité de l'étape, corrige, repasse-le ; montre seulement ce qui tient face à la référence. Parle dans la langue de la personne.

## 0. Cadrer

Demande en une fois :

- le sujet : les deux camps et ce qui les oppose ;
- la durée ;
- la langue de la vidéo : français, anglais, espagnol, ou une autre. Pose la question même si la réponse semble évidente : la personne peut te parler français et vouloir une vidéo en anglais. Le script, la voix et les étiquettes à l'écran suivent tous cette langue ;
- la voix : sa propre clé ElevenLabs, ou une voix gratuite sur le PC (7 langues, voir [guides/voix.md](guides/voix.md)).

Tout le reste a une valeur par défaut : 16:9, 1080p, sans sous-titres.

Crée le projet dans un nouveau dossier : copie le contenu de `kit/`, puis `npm install`. Il faut Node 22+, Python 3 avec numpy, ffmpeg et Chrome ; `uv` pour la voix locale. Le kit contient une mini-démo de 13 s que ton projet remplace. Les clés vont dans un `.env` que la personne remplit elle-même.

Si `reference/media/` n'existe pas encore, lance `node reference/reference.mjs` depuis ce skill. Lis la fiche et ouvre au moins les planches 00, 02, 07, 12, 18 et 21 : c'est le niveau visé.

**Fini quand** les quatre réponses sont connues, `npm install` a réussi et tu as vu la référence.

## 1. Script

Lis [guides/script.md](guides/script.md), écris `script.json`, contrôle-le avec sa liste, puis montre le texte seul.

**Fini quand** la personne a approuvé le texte.

## 2. Voix

Lis [guides/voix.md](guides/voix.md). Fais écouter 3 ou 4 voix sur les premières lignes, puis génère toute la voix dans celle choisie. La pose crée `timeline.json` : l'instant de chaque mot, d'où viennent toutes les coupes.

**Fini quand** la personne a approuvé la voix entière. Une ligne retouchée après cette étape déplace les plans qui la suivent.

## 3. Plans

Lis [guides/plans.md](guides/plans.md) et écris `shots.js` : environ 16 plans par minute, chacun accroché à un mot. `node rendu.mjs images` sort une image par plan, une planche et la durée de rendu estimée.

Pour une vidéo de plus de 5 min, avance par chapitres de 2 à 3 min.

## 4. Contrôler les images

Ouvre chaque image à sa taille, pas seulement la planche, et passe la liste « Défauts » de [guides/plans.md](guides/plans.md). Pour un plan qui bouge, regarde aussi son début et sa fin (`node rendu.mjs images 12.1,14.8`).

Puis compare : pour chaque type de plan de la vidéo, choisis la seconde qui lui ressemble dans la fiche et lance `reference.mjs comparer`. Ouvre le résultat et réponds pour chaque paire : le sujet se lit-il aussi vite, le cadre est-il aussi rempli, la lumière aussi belle, les objets aussi détaillés ? Un seul non : corrige le plan et recompare.

**Fini quand** chaque plan a été ouvert, qu'aucun défaut ne reste, que chaque comparaison tient, et que la personne a approuvé la planche.

## 5. Rendu test 720p

Annonce la durée estimée par l'étape 3, puis lance `node rendu.mjs test` en arrière-plan. Tout se calcule sur le PC de la personne. Un rendu interrompu reprend où il en était, et seuls les plans modifiés sont recalculés.

**Fini quand** l'outil annonce le bon nombre d'images et aucun passage noir ou figé que tu n'aies voulu, et que des images de `out/test.mp4` tiennent encore à côté de la référence.

## 6. Musique et bruitages

Lis [guides/son.md](guides/son.md). Remplis `sons.json` et `cues.py`, puis `node sounds.mjs`, `python cues.py`, et de nouveau `node rendu.mjs test` : il reprend toutes les images et change le son.

**Fini quand** chaque action importante a son bruit, que la musique change avec l'émotion, et que `cues.py` donne la voix environ 10 dB au-dessus du fond, sans alerte.

## 7. Commentaires sur Vimanda

[Vimanda](https://vimanda.com/) montre la vidéo sur une page où la personne et son équipe commentent aux instants précis. Si son outil n'est pas connecté, propose à la personne de le connecter depuis https://vimanda.com/. Ensuite : `node vimanda.mjs out/test.mp4`, puis `prepare_version` et la commande qu'il renvoie. Donne-lui l'adresse de la page, lis ses commentaires, corrige ce qu'elle demande, rends (`--de 41 --a 48` limite aux plans de ce passage), renvoie une version. Si elle préfère s'en passer, donne-lui `out/test.mp4` et prends ses remarques avec leur minute.

Chaque correction suit la section « Le skill apprend ».

**Fini quand** la personne a approuvé la vidéo.

## 8. Vidéo finale

`node rendu.mjs final` (1080p ; environ deux fois plus long que le test ; sur une carte graphique intégrée, compte 15 min de calcul par minute de vidéo). Regarde une dizaine d'images de `out/final.mp4` réparties sur la durée, puis livre le fichier et, sur Vimanda, `mark_final`.

**Fini quand** le contrôle de l'outil est bon, le fichier est livré et le skill est à jour.

## Le skill apprend

À chaque correction demandée, corrige la vidéo, puis la cause dans ce dossier, pour que la même erreur ne revienne dans aucune vidéo :

- un défaut du moteur ou d'un outil : corrige le fichier dans `kit/` ;
- une règle qui manquait : ajoute une ligne dans la référence concernée, ou précise celle qui existe ;
- un décor, un costume ou un accessoire réussi : range-le dans `kit/decors.js` ou `kit/engine.js`.

Après un changement du kit, `node rendu.mjs images` dans une copie neuve doit encore passer. Le goût d'une personne (sa voix, ses couleurs, son humour) reste dans son projet. Le skill reste générique : ni clé, ni chemin de dossier personnel, ni nom, ni fichier de voix.
