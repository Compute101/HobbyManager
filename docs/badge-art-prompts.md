# Badge art prompts

Image-generation prompts for the Dashboard badges. Each prompt below is complete on its own (shared style + subject), so use the copy button on its code block and paste it straight into your image tool.

## How to use

- **Size:** generate square, then export at **256×256 PNG** with a transparent background. On the Dashboard each icon is shown at about 30px, so keep one bold shape per badge.
- **File name:** save each image as `img/badges/<badge-id>.png`, where the badge ID is given under each heading below.
- **Colour:** make every badge full colour. Locked badges are greyed out by CSS (`grayscale` + low opacity), so no separate locked art is needed.
- **Tiered sets:** Slayer of the Grey and Box Breaker share one layout per set and change the metal and scale per tier, so they read as levelling up. Generate a set in one sitting (same seed if your tool supports it) to keep them consistent.
- **Wiring in:** the badge tiles load `img/badges/<badge-id>.png` automatically and fall back to the emoji when the image is missing, so adding art needs no code change.

## Contents

- [Milestones](#milestones)
- [Bounties](#bounties)
- [Slayer of the Grey (hobby points)](#slayer-of-the-grey-hobby-points)
- [Box Breaker (completed boxes)](#box-breaker-completed-boxes)
- [Negative prompt](#negative-prompt)

## Shared style

Already included in every prompt below. Shown here on its own in case you want to write a new badge.

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon.
```

## Negative prompt

Paste this into the negative-prompt field if your tool has one (e.g. Stable Diffusion, Leonardo). In Midjourney, add it to the end of the prompt as `--no` followed by the list. Tools without either, such as ChatGPT, already get "no text" from the style block.

```text
text, lettering, watermark, logo, photo, busy background, thin lines, tiny details, cropped edges
```

## Milestones

### 🩸 First Blood ✅

Finish your very first model. · ID: `first_blood` · file: `img/badges/first_blood.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a single paintbrush tip dripping one glossy drop of crimson paint, like a drop of blood, onto a grey unpainted miniature base, bronze rim.
```

### 💯 Century Club ✅

Finish 100 models. · ID: `century_club` · file: `img/badges/century_club.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a phalanx of tiny painted soldier silhouettes marching in a ring around the medal edge, raised banner in the centre, silver rim, sense of a vast completed army.
```

### ✨ Zero Shame ✅

Empty the Pile of Potential. · ID: `zero_shame` · file: `img/badges/zero_shame.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: an empty plastic sprue frame glowing with holy golden light, cleared and triumphant, sparkles, white and gold enamel, sense of purity and relief.
```

### 🩶 Sprue Slayer ✅

Clear the Grey Brigade. · ID: `sprue_slayer` · file: `img/badges/sprue_slayer.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a hobby knife and clippers crossed like weapons over a defeated, broken grey sprue frame, steel rim, grim victorious mood.
```

### 🌟 Epic Hero ✅

Finish a model marked as an Epic Hero. · ID: `epic_hero` · file: `img/badges/epic_hero.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a lone armoured hero standing atop a rocky outcrop, cloak and banner whipping in the wind, sword raised to the sky, a burst of golden starlight behind them, ornate gold rim set with a single large star-shaped gem, crimson and gold enamel, heroic legendary mood.
```

## Bounties

### 🎯 Bounty Hunter ✅

Complete your first bounty. · ID: `bounty_hunter` · file: `img/badges/bounty_hunter.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a wanted poster pinned to a wooden board by a crossbow bolt, wax seal, leather and bronze rim, frontier mercenary feel.
```

### 🏹 Veteran Bounty Hunter ✅

Complete 5 bounties. · ID: `bounty_hunter_5` · file: `img/badges/bounty_hunter_5.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a hooded hunter's longbow drawn with three bolts nocked, five notches carved into the medal rim, weathered silver, scarred battle-worn finish.
```

### 🥇 Ancient Slain ✅

Complete a bounty on something a year or older. · ID: `ancient_slain` · file: `img/badges/ancient_slain.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a skeletal ancient dragon skull, coated in thick dust and cobwebs, pierced by a paintbrush like a spear, aged gold rim with moss and cracks, sense of finally defeating something very old.
```

## Slayer of the Grey (hobby points)

### 🗡️ Slayer of the Grey I ✅

Earn 10 hobby points. · ID: `slayer_grey_10` · file: `img/badges/slayer_grey_10.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a weapon cleaving through a cracked, dull grey stone shield, flakes of grey dust bursting outward and turning into vivid painted colour as they fly; a simple iron dagger, rough bronze medal rim, modest worn finish, small spray of colour flecks.
```

### ⚔️ Slayer of the Grey II ✅

Earn 100 hobby points. · ID: `slayer_grey_100` · file: `img/badges/slayer_grey_100.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a weapon cleaving through a cracked, dull grey stone shield, flakes of grey dust bursting outward and turning into vivid painted colour as they fly; two crossed steel swords, polished silver rim with rivets, red enamel background, brighter burst of colour.
```

### 🪓 Slayer of the Grey III ✅

Earn 1,000 hobby points. · ID: `slayer_grey_1000` · file: `img/badges/slayer_grey_1000.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a weapon cleaving through a cracked, dull grey stone shield, flakes of grey dust bursting outward and turning into vivid painted colour as they fly; a great double-headed war axe with glowing runes, gold rim with laurel engraving, deep blue enamel, the grey shield shattering into a vivid rainbow of paint fragments.
```

### 👑 Slayer of the Grey IV ✅

Earn 10,000 hobby points. · ID: `slayer_grey_10000` · file: `img/badges/slayer_grey_10000.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a weapon cleaving through a cracked, dull grey stone shield, flakes of grey dust bursting outward and turning into vivid painted colour as they fly; a radiant greatsword crowned with a jagged golden crown, ornate gold-and-gem rim with wings, crimson and gold enamel, the grey shield fully exploded into a blazing halo of colour, epic legendary glow.
```

## Box Breaker (completed boxes)

### 📦 Box Breaker I ✅

Finish every model in a box. · ID: `box_breaker_1` · file: `img/badges/box_breaker_1.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a cardboard model kit box with its lid torn open and its contents fully painted, bursting out of it; a single box, a few painted miniatures leaping out, bronze rim, warm torchlight.
```

### 🗃️ Box Breaker II ✅

Finish every model in 3 boxes. · ID: `box_breaker_3` · file: `img/badges/box_breaker_3.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a cardboard model kit box with its lid torn open and its contents fully painted, bursting out of it; a stack of three opened boxes with a painted warband marching out in formation, silver rim with rivets, green enamel.
```

### 🏰 Box Breaker III ✅

Finish every model in 10 boxes. · ID: `box_breaker_10` · file: `img/badges/box_breaker_10.png`

```text
Circular heraldic medal badge icon, dark fantasy tabletop wargaming aesthetic, hand-painted miniature style, bold clean silhouette readable at small size, thick dark outer rim, rich metallic and enamel materials, dramatic rim lighting, centered, symmetrical, square 1:1 composition, transparent background, no text, no letters, no numbers, game achievement icon. Subject: a cardboard model kit box with its lid torn open and its contents fully painted, bursting out of it; a fortress built from a towering pile of emptied boxes, a fully painted army standing on its battlements with banners raised, ornate gold rim with crenellations, royal purple enamel, triumphant epic glow.
```
