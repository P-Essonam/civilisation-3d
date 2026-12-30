# Plans

`shots.js` contient tous les plans. Le `kit/shots.js` de départ montre la forme d'un plan : copie le plus proche de ce que tu veux, puis change-le.

Tout est une **fonction pure de `t`** : place chaque chose à partir du temps, sans mémoire d'une image à l'autre et sans `Math.random` (`rng(graine)`). C'est ce qui permet de recalculer un seul plan.

## Découper

- Une image nouvelle toutes les 3 à 5 s, coupée sur un mot : `w('ligne','début du mot')`, `cut('ligne')`. Toutes les coupes au même endroit, dans `c`.
- Alterne : très large (la foule, la planète), moyen (le groupe), gros plan (un visage, un objet). Deux plans voisins changent de taille ou de lieu.
- La lumière suit l'histoire : `day`, `sunset`, `dusk`, `night`, `storm`, `dawn`.
- L'image montre ce que la phrase dit, au moment où elle le dit. L'action tombe sur le mot.
- Le duel se voit : écran coupé (`views` et `split`), ou le même cadrage sur les deux planètes.

## Caméra

`cam(W.cam, [[instant, x,y,z, viseX,viseY,viseZ, angle], ...], t)` passe en douceur par chaque position. Elle bouge toujours un peu. Angle de 28 à 36 pour un visage, 38 à 48 pour un décor. Garde le sujet dans le tiers central.

## Personnages

`hero(modèle, taille)` : les pieds à l'origine, le visage vers +z, 1,9 de haut.

- `.at(x,y,z,rotation)`, puis `.pose(t,{...})` ou `.walk(t,vitesse,{...})`. `face(x,z,cibleX,cibleZ)` donne la rotation vers un point.
- Pose : `arm` / `armL` / `armR` `[vers l'avant, vers le côté]` (2,5 = bras levé), `elb` coude, `in` main vers le centre, `leg`, `sit`, `head` `[bas, côté, penché]`, `mouth` 0 à 1, `closed` yeux fermés, `hop`, `lean`, `tilt`.
- Un objet en main : `personnage.J.handR.add(objet)`.
- Un visage expressif, c'est la bouche, la tête et les bras ensemble ; décale chaque personnage avec `+k`.

`GEN` (10 génies), `CAV` (10 hommes des cavernes), `CHIEF`, `GIRL` sont des modèles. Un nouveau camp : une liste de modèles `{kind:'g' ou 'c', tr:'#couleur du camp', hair, hc, skin, beard, glasses, cloth, cloth2, teeth}` (`kind` `g` = blouse, `c` = peaux de bête ; coiffures `curls afro long bob bun puffs spiky wild short hat crown`), puis `equipe(W, LISTE)`. Un costume d'une autre forme s'ajoute dans `parts()` de `engine.js`.

`crowd(liste de {x,y,z,ry,s}, {near, types, spears, mouth, seed})` anime 10 000 personnages ; `.set(t,{Arm,Hop,F,Laugh,Walk,Sit,Bow,Alive,Glow})`. `near:p=>...` donne un visage détaillé aux plus proches de la caméra ; `types` remplace `CAV`. `CROWD(...)` les range en lignes sur la plage. Mets 5 à 8 `hero` au premier rang, la foule derrière.

## Décors

| Appel | Lieu |
|---|---|
| `beach(ambiance)` | plage, mer vers +z, volcan au fond ; sol `yB(z)` devant, `hB(x,z)` partout ; `W.up(t,i,n,niveau de la mer)` |
| `river()` | rivière barrée par 3 000 personnages ; `W.dam`, `W.bank` |
| `camp(ambiance)` | 50 feux et leur foule ; `W.act(t,i,n,nombre de feux allumés)` |
| `cave()` | grotte, entrée vers +z |
| `space(p1,p2)` | les deux planètes et le soleil ; `W.set(t)` |
| `world(ambiance)` + `terrain({...})` | un lieu nouveau : ciel, lumière, ombres, et ton relief |

Objets : `campfire torch lantern flame smoke rain snow sparks boat bear TREE PALM ROCK FISH CRAB volcano cloudPuffs paper`. Pour en modeler un : `ball tube cone lathe ring` assemblés par `merge`, puis `mesh`. `inst(forme, [[x,y,z,rotation,taille]])` en pose des centaines.

Les ombres couvrent `size` autour de `center` : ajuste-les au cadre, petit pour un gros plan.

Le kit contient les lieux des premiers jours. La référence en montre bien d'autres : village, ville, rue, champ, intérieur, vallée vue du ciel, bateau, engin, chien. Quand l'histoire en demande un, modélise-le au niveau de la planche correspondante avant d'écrire les plans qui s'y passent, puis range-le dans `kit/decors.js`.

## Étiquettes

Écrites dans la langue de la vidéo. `ov:(d,t)=>d.badge('g','GÉNIES','10',W.cam,V(x,y,z),âge)` au-dessus d'un personnage ; `null,[.5,.16]` à la place de la caméra et du point pour une position à l'écran. Couleur : `'g'` orange, `'c'` vert, `'f'` rouge, ou `['#clair','#foncé']`. Courte, une ou deux par lieu, à chaque changement de population. `DATE` affiche le jour ou l'année.

## Défauts

Chacun a déjà été vu ; cherche-les un par un sur chaque image :

- un texte coupé par le bord, posé sur un visage, ou resté après la coupe ;
- un rocher, un arbre, une flamme ou un personnage collé à la caméra ou devant le sujet ;
- un visage caché, de dos, ou dans le noir ;
- des pieds enfoncés ou flottants : relis la hauteur du sol à cet endroit ;
- deux personnages l'un dans l'autre, une main qui traverse un objet ;
- une foule clairsemée ou alignée comme une grille ;
- un cadre vide : sujet plus petit que dans la référence, sol nu, rien au premier plan ; rapproche la caméra et ajoute du monde ;
- une image sans sujet clair en une seconde, ou presque pareille à la précédente ;
- une zone brûlée par `bloom` (0,15 le jour, 0,3 à 0,45 la nuit) ;
- un objet récurrent qui change de forme ou de couleur entre deux plans.

## Rythme

La référence tient 4,6 s de moyenne, la moitié des plans sous 3,6 s. `rendu.mjs` annonce la moyenne et le plan le plus long : vise 3 à 5 s de moyenne et 6 s au plus, sauf pour un grand moment voulu.
