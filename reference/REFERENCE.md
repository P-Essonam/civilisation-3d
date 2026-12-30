# La vidéo de référence

« 10 Geniuses vs 10,000 Cavemen for 10,000 Years », https://www.youtube.com/watch?v=S4MAxIC-gE0. C'est le niveau à atteindre, pas un texte ni des images à recopier.

`node reference.mjs` (dans ce dossier, une seule fois par ordinateur, environ 200 Mo, demande `uv` et ffmpeg) la télécharge dans `media/` :

- `video.mp4` ;
- `planches/NN.jpg` : la minute NN, une image toutes les 2 s, 5 par ligne ;
- `texte.txt` : ce qui est dit, par tranche de 10 s.

`node reference.mjs comparer sortie.jpg 38=image.jpg 132=autre.jpg` met côte à côte la référence à cette seconde (à gauche) et notre image (à droite).

## Mesures

| | Référence |
|---|---|
| Durée, format | 31 min 03, 16:9, 30 images/s |
| Plans | environ 407 ; 4,6 s en moyenne, la moitié sous 3,6 s |
| Répartition | 20 % sous 2 s, 35 % de 2 à 4 s, 23 % de 4 à 6 s, 21 % au-delà |
| Rythme selon la partie | 5 s au début, 3,7 s dans les minutes 25 à 30 |
| Voix | anglais, 158 mots/min, pauses comprises |
| Son | -14 LUFS, volume très régulier (écart de 3,3 LU) |

Les plans de plus de 10 s bougent sans arrêt : traversée de l'espace d'une planète à l'autre, montée au-dessus de la vallée, longue action.

## Déroulé

| Début | Époque | Épreuve | Ce qui revient |
|---|---|---|---|
| 0:00 | jour 1 | feu, marée, tempête | la lanterne, les bâtons, la grotte |
| 3:10 | jour 2 | la liste de tâches, l'eau, la montagne gronde | la liste, les mains au mur |
| 5:12 | 1er hiver | blizzard, 3 000 morts | la garde de nuit |
| 6:51 | an 10 à 50 | l'électricité d'un côté, le chien de l'autre | le clou, le chien |
| 9:42 | an 300 | sauterelles, famine | le pot de graines |
| 12:20 | an 1700 | guerre de l'eau, éclipse | le feu de la grotte |
| 14:10 | an 3000 | la comète, un continent, une fusée | la liste |
| 16:44 | an 5500 | les deux mondes se découvrent, première aide | la lanterne, le chien |
| 19:32 | an 7500 | le volcan détruit la ville | le bol de feu, les chiens |
| 23:12 | an 9350 | la peste, un médecin brise la règle | la lanterne, la garde de nuit |
| 26:20 | an 9800 | la radio, le premier contact | les mains, les 40 camps |
| 28:21 | an 10 000 | la rencontre, le tout premier feu enfin allumé | tout |

Chaque époque suit le même moule : vue du ciel et population, épreuve, réponse d'un camp, réponse de l'autre, chute.

## Ce qui fait l'image

- Petits personnages ronds façon jouet, grosse tête, mains sans doigts. Un camp en blanc et or, l'autre en peaux et vert. On sait en une seconde de quel camp il s'agit.
- Matières mates et couleurs franches, une seule lumière forte, ombres douces. Jour très vert et bleu, coucher de soleil orange et rose, nuit bleue avec le feu pour seule lumière chaude.
- Du monde partout : premier plan net, foule derrière, paysage au fond. Un objet ou une tête floue au bord du cadre donne la profondeur.
- Des gros plans sur les objets dont on parle, presque aussi souvent que sur les personnages.
- On passe d'une planète à l'autre en reculant dans l'espace, ou en écran coupé au même cadrage.
- Le paysage vieillit : la même vallée vue du même endroit, village puis ville, à chaque époque.

## Plan à comparer

Prends la seconde du plan qui ressemble le plus au tien :

| Type de plan | Secondes |
|---|---|
| Espace, deux planètes | 18, 1700 |
| Foule vue du ciel | 12, 1106 |
| Foule au sol, chef | 16 |
| Groupe au coucher du soleil | 30 |
| Écran coupé | 38, 1302 |
| Objet en gros plan | 54, 448, 470 |
| Nuit, pluie, feux | 120, 132 |
| Héros en action | 136, 1134, 1276 |
| Grotte | 144, 154, 1696 |
| Matin, plage | 178 |
| Vallée vue du ciel | 424, 760 |
| Portrait de groupe, jour | 426, 738 |
| Intérieur | 434, 462, 1682 |
| Neige | 460, 474 |
| Champ, village | 734, 740 |
| Rue, ville, monument | 1266, 1280, 1298 |
| Éruption | 1312 |
| Nuit, ville éclairée | 1080, 1726 |
