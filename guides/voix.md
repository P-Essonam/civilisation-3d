# Voix

Une voix de conteur qui **joue** : amusée, grave, puis pince-sans-rire sur la chute, avec un silence juste avant.

## ElevenLabs (clé de la personne)

`ELEVENLABS_API_KEY` dans `.env`. La facturation est au caractère, indications comprises.

Écris `say` pour chaque ligne : des indications en anglais entre crochets, `[mysterious]`, `[amused]`, `[deadpan]` avant une chute, `[whispers]`. Une par phrase au plus, là où le ton change.

```
node voix.mjs essais <voice_id>,<voice_id>,<voice_id>
node voix.mjs eleven <voice_id>
```

La liste des voix de son compte : `GET https://api.elevenlabs.io/v1/voices`. Prends celles de la catégorie conteur dans la langue de la vidéo.

## Gratuit, sur le PC

Kyutai Pocket TTS, sans clé, sur le processeur. Français, anglais, allemand, espagnol, italien, portugais, néerlandais. Le premier lancement télécharge le modèle.

```
uv run voix_locale.py essais estelle,marius,jean
uv run voix_locale.py voix estelle
node voix.mjs poser
```

Il ne lit pas les indications de jeu : le ton vient des phrases courtes, de la ponctuation et de `after`. Écoute les lignes marquées `A ECOUTER`, un mot y est sans doute mal dit ; reformule la ligne et relance, seules les lignes changées sont refaites.

Un autre logiciel (Chatterbox Multilingual, Voicebox) : enregistre une ligne par fichier `audio/lignes/<id>.wav`, puis `uv run voix_locale.py aligner` et `node voix.mjs poser`.

Une voix clonée demande l'accord de la personne à qui elle appartient.

## Changer la voix ou une ligne

- Même texte, autre voix ou autre jeu : la voix se cale phrase par phrase sur `timeline.json`, les images ne bougent pas. Si l'outil annonce plus de 0,5 s de retard, ce passage sonnera décalé : raccourcis une pause ou choisis une prise plus vive.
- Texte changé : `node voix.mjs poser --nouveau` refait la chronologie, et les plans suivent.

## Contrôle

Écoute, ou mesure si tu ne peux pas écouter :

- 160 à 200 mots par minute, annoncés par l'outil ;
- un vrai silence avant chaque chute, aucun trou de plus de 1,2 s ailleurs ;
- le ton change d'une ligne à l'autre, noms et nombres sont bien dits.
