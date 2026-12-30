# Script

## Structure

La référence donne la méthode (son déroulé minute par minute est dans [REFERENCE.md](../reference/REFERENCE.md), ses mots dans `reference/media/texte.txt`) ; les phrases, les épreuves et les gags sont à inventer.

1. **Départ direct.** Les deux camps et les deux planètes sont posés en moins de 15 s, sans introduction.
2. **La règle.** Ce qui frappe une planète frappe l'autre, à la même seconde. Seuls les habitants changent.
3. **Le duel.** Une épreuve, la réponse du premier camp, la réponse du second. On recommence avec un enjeu plus grand.
4. **Les sauts dans le temps.** « An 50. » « An 300. » À chaque fois, la population de chaque camp.
5. **Le contact.** Les deux mondes se découvrent, s'entraident, et la règle se brise.
6. **La fin.** Ils se rencontrent, le tout premier problème de la vidéo est enfin résolu, puis on demande au spectateur son camp.

Selon la durée : 1 à 3 min, une seule journée (parties 1 à 3, puis la chute) ; 5 à 10 min, quelques époques ; 20 à 30 min, toute l'histoire.

## Style

- Phrases très courtes, au présent, qui décrivent ce qu'on voit à l'image.
- Des nombres précis : « trois cent six bâtons », jamais « beaucoup de bois ».
- Une chute sèche après chaque moment fort. Des comptes à rebours : « Quarante feux. Trente. Douze. Trois. »
- Des héros sans nom, reconnus à leur rôle : la femme au feu, la fille du guet, le chien.
- **Des objets qui reviennent** jusqu'à la fin (une lanterne, une liste, des mains peintes sur un mur). Choisis-en 2 ou 3 dès le départ ; chacun revient à un moment où il compte.
- Chaque camp gagne à sa façon, par le savoir ou par le nombre, résumé en deux phrases qui se répondent.
- L'appel à s'abonner est un gag dans l'histoire (un numéro de la liste, par exemple), vers la 5e minute. Rien sous 5 min.

## Format

Environ 180 mots par minute en français, 160 en anglais, pauses comprises : 270 mots français pour 1 min 30, 1 800 pour 10 min. Dans une autre langue, l'outil de voix donne le débit mesuré : ajuste après les premières lignes.

Écris directement dans la langue choisie, avec ses expressions et ses gags, plutôt que de traduire.

`script.json` : `title`, `langue` (code à deux lettres : `fr`, `en`, `es`...) et `lines`. Une ligne = une à trois phrases sur un même lieu :

- `id` : un mot unique, sert à accrocher les plans et les sons ;
- `text` : ce qui est dit, nombres en toutes lettres ;
- `after` : silence après la ligne, en secondes (0,3 à 0,6 ; 0,7 à 1 avant ou après une chute) ;
- `say` : le même texte avec les indications de jeu d'ElevenLabs (facultatif).

## Contrôle

Compte et chronomètre, à 3 mots par seconde :

- les deux camps, les deux planètes et l'enjeu sont clairs dans les 45 premiers mots ;
- un événement nouveau ou une chute tous les 15 à 25 mots ;
- au moins un nombre précis par épreuve ;
- chaque objet récurrent apparaît 3 fois ou plus, dont une dans la fin ;
- la dernière partie résout le premier problème ;
- lue à voix haute, aucune phrase ne dépasse 15 mots ;
- le nombre de mots correspond à la durée demandée, à 10 % près ;
- aucune phrase ne vient de la référence.
