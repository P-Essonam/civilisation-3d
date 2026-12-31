# Shots

`shots.js` holds every shot. The starting `kit/shots.js` shows what a shot looks like: copy the one closest to what you want, then change it.

Everything is a **pure function of `t`**: place each thing from the time, without memory from one image to the next and without `Math.random` (`rng(seed)`). This is what makes it possible to render a single shot again.

## Cutting

- A new picture every 3 to 5 s, cut on a word: `w('line','start of the word')`, `cut('line')`. All the cuts in the same place, in `c`.
- Alternate: very wide (the crowd, the planet), medium (the group), close-up (a face, an object). Two shots in a row change size or place.
- The light follows the story: `day`, `sunset`, `dusk`, `night`, `storm`, `dawn`.
- The picture shows what the sentence says, when it says it. The action lands on the word.
- The duel is visible: split screen (`views` and `split`), or the same framing on both planets.

## Camera

`cam(W.cam, [[time, x,y,z, aimX,aimY,aimZ, angle], ...], t)` moves smoothly through each position. It always moves a little. Angle of 28 to 36 for a face, 38 to 48 for a set. Keep the subject in the central third.

## Characters

`hero(model, size)`: feet at the origin, face towards +z, 1.9 tall.

- `.at(x,y,z,rotation)`, then `.pose(t,{...})` or `.walk(t,speed,{...})`. `face(x,z,targetX,targetZ)` gives the rotation towards a point.
- Pose: `arm` / `armL` / `armR` `[forward, sideways]` (2.5 = arm raised), `elb` elbow, `in` hand towards the centre, `leg`, `sit`, `head` `[down, side, tilted]`, `mouth` 0 to 1, `closed` eyes closed, `hop`, `lean`, `tilt`.
- An object in hand: `character.J.handR.add(object)`.
- An expressive face is the mouth, the head and the arms together; offset each character with `+k`.

`GEN` (10 geniuses), `CAV` (10 cavemen), `CHIEF`, `GIRL` are models. A new side: a list of models `{kind:'g' or 'c', tr:'#colour of the side', hair, hc, skin, beard, glasses, cloth, cloth2, teeth}` (`kind` `g` = coat, `c` = furs; hairstyles `curls afro long bob bun puffs spiky wild short hat crown`), then `team(W, LIST)`. A costume of another shape is added in `parts()` of `engine.js`.

`crowd(list of {x,y,z,ry,s}, {near, types, spears, mouth, seed})` animates 10,000 characters; `.set(t,{Arm,Hop,F,Laugh,Walk,Sit,Bow,Alive,Glow})`. `near:p=>...` gives a detailed face to the ones closest to the camera; `types` replaces `CAV`. `CROWD(...)` lines them up on the beach. Put 5 to 8 `hero` in the front row, the crowd behind.

## Sets

| Call | Place |
|---|---|
| `beach(mood)` | beach, sea towards +z, volcano at the back; ground `yB(z)` in front, `hB(x,z)` everywhere; `W.up(t,i,n,sea level)` |
| `river()` | river blocked by 3,000 characters; `W.dam`, `W.bank` |
| `camp(mood)` | 50 fires and their crowd; `W.act(t,i,n,number of fires lit)` |
| `cave()` | cave, entrance towards +z |
| `space(p1,p2)` | the two planets and the sun; `W.set(t)` |
| `world(mood)` + `terrain({...})` | a new place: sky, light, shadows, and your own relief |

Objects: `campfire torch lantern flame smoke rain snow sparks boat bear TREE PALM ROCK FISH CRAB volcano cloudPuffs paper`. To model one: `ball tube cone lathe ring` joined with `merge`, then `mesh`. `inst(shape, [[x,y,z,rotation,size]])` places hundreds of them.

The shadows cover `size` around `center`: fit them to the frame, small for a close-up.

The kit holds the places of the first days. The reference shows many others: village, city, street, field, interior, valley from the sky, boat, machine, dog. When the story needs one, model it at the level of the matching sheet before you write the shots that take place in it, then store it in `kit/sets.js`.

## Labels

Written in the language of the video. `ov:(d,t)=>d.badge('g','GENIUSES','10',W.cam,V(x,y,z),age)` above a character; `null,[.5,.16]` in place of the camera and the point for a position on screen. Colour: `'g'` orange, `'c'` green, `'f'` red, or `['#light','#dark']`. Short, one or two per place, at each change of population. `DATE` shows the day or the year.

## Defects

Each one has already been seen; look for them one by one on every image:

- a text cut by the edge, placed on a face, or still there after the cut;
- a rock, a tree, a flame or a character stuck to the camera or in front of the subject;
- a face that is hidden, turned away, or in the dark;
- feet sunk in the ground or floating: read the height of the ground at that place again;
- two characters inside each other, a hand going through an object;
- a crowd that is thin or lined up like a grid;
- an empty frame: subject smaller than in the reference, bare ground, nothing in the foreground; move the camera closer and add people;
- an image without a clear subject within a second, or almost the same as the one before;
- an area burnt by `bloom` (0.15 by day, 0.3 to 0.45 at night);
- a recurring object that changes shape or colour between two shots.

## Pace

The reference averages 4.6 s, with half of the shots under 3.6 s. `render.mjs` gives the average and the longest shot: aim for 3 to 5 s on average and 6 s at most, except for a big moment that you want.
