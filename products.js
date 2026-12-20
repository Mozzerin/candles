// ═══════════════════════════════════════════════════════════════════════
//  PRODUCTS CATALOG  —  add, remove or edit products here
// ═══════════════════════════════════════════════════════════════════════
//
//  HOW TO ADD A NEW PRODUCT:
//  1. Copy any existing product block below.
//  2. Change `id` to a unique slug (e.g. 'dragon-kit-1').
//     ⚠️  Never change an id after the shop goes live — it breaks saved carts.
//  3. Set `category` — use an existing one ('unicorn', 'dinosaur') or a new word.
//     A new category will automatically appear in the filter bar.
//  4. Put your images in the images/ folder and update `images` array.
//     First image is the main card image. Last image is typically the product shot.
//  5. Set price, originalPrice (null if not on sale), onSale.
//  6. Fill in `translations` for en, fr, de — name + description.
//     You can omit fr/de and the site will fall back to English automatically.
//
//  HOW TO EDIT AN EXISTING PRODUCT:
//  Just change any field below and save.  No other files need updating.
//
//  HOW TO HIDE A PRODUCT (without deleting it):
//  Add `hidden: true` to the product object.
//
// ═══════════════════════════════════════════════════════════════════════

const PRODUCTS = [

  // ── UNICORN KITS ──────────────────────────────────────────────────────

  {
    id:            'unicorn-kit-1',
    category:      'kids',
    images:        [
      'images/products/kits/unicorn1.webp',
      'images/products/kits/Dreamy_Unicorn3.webp',
      'images/products/kits/Moonlight_Unicorn3.webp',
      'images/products/kits/Starlight_Unicorn3.webp',
      'images/products/kits/unicorn.webp',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Unicorn Plaster Painting Kit – Party Box',
        description: `Everything you need for a full creative party is in one box — 10 complete unicorn painting kits, ready to go. Open the box, hit play on your favorite playlist, and let everyone choose their unicorn and paint it their own way.

This Party Box is made for birthday parties, girls' nights, family gatherings, creative workshops, and group events. It's also perfect as a gift for a whole class, a school event, or any celebration where you want to give people something fun and memorable to make with their hands.

At CHF 4.90 per kit, the Party Box saves you 38% compared to buying individually — the best value for groups.

What's included (×10 complete kits):
• 10 plaster unicorn figurines ready to paint
• 10 paint sets
• 10 paintbrushes
• 10 postcards
• 20 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Licorne en Plâtre – Party Box',
        description: `Tout ce qu'il faut pour une fête créative complète dans une seule boîte — 10 kits de peinture licorne complets, prêts à l'emploi. Ouvrez la boîte, lancez votre playlist préférée, et laissez chacun choisir sa licorne et la peindre à sa façon.

Cette Party Box est idéale pour les anniversaires, les soirées entre amies, les réunions en famille, les ateliers créatifs et les événements en groupe. Elle convient aussi parfaitement comme cadeau pour une classe entière, une fête scolaire ou toute célébration où vous souhaitez offrir quelque chose de fun et de mémorable à créer avec les mains.

À CHF 4,90 par kit, la Party Box vous fait économiser 38 % par rapport à l'achat individuel — le meilleur rapport qualité-prix pour les groupes.

Ce qui est inclus (×10 kits complets) :
• 10 figurines licorne en plâtre prêtes à peindre
• 10 sets de peinture
• 10 pinceaux
• 10 cartes postales
• 20 autocollants`,
      },
      de: {
        name:        'Einhorn Gipsmalerei-Set – Party Box',
        description: `Alles, was Sie für eine vollständige Kreativ-Party brauchen, in einer Box — 10 komplette Einhorn-Mal-Sets, sofort einsatzbereit. Öffnen Sie die Box, legen Sie Ihre Lieblingsplaylist auf und lassen Sie jeden sein Einhorn auswählen und nach eigener Vorstellung bemalen.

Diese Party Box ist ideal für Kindergeburtstage, Mädelsabende, Familientreffen, kreative Workshops und Gruppenevents. Sie eignet sich auch hervorragend als Geschenk für eine ganze Klasse, ein Schulevent oder jede Feier, bei der Sie den Gästen etwas Spassiges und Unvergessliches zum Selbermachen schenken möchten.

Mit CHF 4,90 pro Kit sparen Sie mit der Party Box 38 % gegenüber dem Einzelkauf — der beste Preis für Gruppen.

Was enthalten ist (×10 komplette Sets):
• 10 Gips-Einhorn-Figuren, bereit zum Bemalen
• 10 Farb-Sets
• 10 Pinsel
• 10 Postkarten
• 20 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсовых единорогов – Party Box',
        description: `Всё необходимое для творческой вечеринки в одной коробке — 10 полных наборов для росписи единорогов, готовых к использованию. Откройте коробку, включите музыку и позвольте каждому выбрать своего единорога и раскрасить его по-своему.

Party Box создан для дней рождений, девичников, семейных встреч, творческих мастер-классов и групповых мероприятий. Это также идеальный подарок для целого класса, школьного праздника или любого торжества, где хочется дать людям что-то интересное и запоминающееся для творчества.

По CHF 4.90 за набор, Party Box экономит 38% по сравнению с покупкой по одному — лучшая цена для группы.

Что входит (×10 полных наборов):
• 10 гипсовых фигурок единорогов, готовых к росписи
• 10 наборов красок
• 10 кистей
• 10 открыток
• 20 наклеек`,
      },
    },
  },

  {
    id:            'unicorn-face-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Moonlight_Unicorn1.webp',
      'images/products/kits/Moonlight_Unicorn2.webp',
      'images/products/kits/Moonlight_Unicorn3.webp',
      'images/products/kits/unicorn.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Moonlight Unicorn Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Moonlight Unicorn plaster figure is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for relaxing at home, girls' nights, parties, family gatherings, creative workshops, or as a thoughtful and unique gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Moonlight Unicorn has a gentle, serene look — soft lines and a calm expression that invite you to dream up your own colour story. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Moonlight Unicorn plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Licorne Moonlight en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Licorne Moonlight en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour se détendre à la maison, les soirées entre amies, les fêtes, les réunions en famille, les ateliers créatifs, ou comme cadeau attentionné et original. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

La Licorne Moonlight possède un regard doux et serein — des lignes apaisantes et une expression calme qui vous invitent à imaginer votre propre palette de couleurs. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Licorne Moonlight en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Moonlight Einhorn Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Moonlight-Einhorn-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt zum Entspannen zu Hause, für Mädelsabende, Partys, Familientreffen, kreative Workshops oder als durchdachtes und einzigartiges Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Das Moonlight-Einhorn hat einen sanften, ruhigen Ausdruck — weiche Linien und eine friedvolle Ausstrahlung, die Sie einladen, Ihre eigene Farbgeschichte zu erzählen. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Moonlight-Einhorn-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового единорога Moonlight',
        description: `Всё необходимое для росписи и украшения гипсовой фигурки единорога Moonlight уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для отдыха дома, девичников, вечеринок, семейных встреч, творческих мастер-классов или в качестве продуманного и оригинального подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Единорог Moonlight обладает мягким, спокойным обликом — плавные линии и безмятежное выражение, которое приглашает вас придумать собственную цветовую историю. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка единорога Moonlight, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'unicorn-kit-2',
    category:      'kids',
    images:        [
      'images/products/kits/Dreamy_Unicorn1.webp',
      'images/products/kits/Dreamy_Unicorn2.webp',
      'images/products/kits/Dreamy_Unicorn3.webp',
      'images/products/kits/unicorn.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Dreamy Unicorn Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Dreamy Unicorn plaster figure is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for relaxing at home, girls' nights, parties, family gatherings, creative workshops, or as a thoughtful and unique gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Dreamy Unicorn is full of whimsy and personality — a playful pose and expressive details that make every brushstroke feel like storytelling. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Dreamy Unicorn plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Licorne Dreamy en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Licorne Dreamy en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour se détendre à la maison, les soirées entre amies, les fêtes, les réunions en famille, les ateliers créatifs, ou comme cadeau attentionné et original. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

La Licorne Dreamy est pleine de fantaisie et de personnalité — une pose espiègle et des détails expressifs qui font de chaque coup de pinceau un véritable acte de création. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Licorne Dreamy en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Dreamy Einhorn Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Dreamy-Einhorn-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt zum Entspannen zu Hause, für Mädelsabende, Partys, Familientreffen, kreative Workshops oder als durchdachtes und einzigartiges Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Das Dreamy-Einhorn steckt voller Verspieltheit und Persönlichkeit — eine lebhafte Pose und ausdrucksstarke Details, die jeden Pinselstrich zum Erlebnis machen. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Dreamy-Einhorn-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового единорога Dreamy',
        description: `Всё необходимое для росписи и украшения гипсовой фигурки единорога Dreamy уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для отдыха дома, девичников, вечеринок, семейных встреч, творческих мастер-классов или в качестве продуманного и оригинального подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Единорог Dreamy полон игривости и характера — динамичная поза и выразительные детали, которые превращают каждый мазок кисти в маленькую историю. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка единорога Dreamy, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'unicorn-kit-3',
    category:      'kids',
    images:        [
      'images/products/kits/Starlight_Unicorn1.webp',
      'images/products/kits/Starlight_Unicorn2.webp',
      'images/products/kits/Starlight_Unicorn3.webp',
      'images/products/kits/unicorn.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Starlight Unicorn Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Starlight Unicorn plaster figure is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for relaxing at home, girls' nights, parties, family gatherings, creative workshops, or as a thoughtful and unique gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Starlight Unicorn is graceful and elegant — a poised figure with fine details that inspire you to reach for your most beautiful colours. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Starlight Unicorn plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Licorne Starlight en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Licorne Starlight en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour se détendre à la maison, les soirées entre amies, les fêtes, les réunions en famille, les ateliers créatifs, ou comme cadeau attentionné et original. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

La Licorne Starlight est gracieuse et élégante — une figurine raffinée aux détails soignés qui vous inspirent à choisir vos plus belles couleurs. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Licorne Starlight en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Starlight Einhorn Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Starlight-Einhorn-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt zum Entspannen zu Hause, für Mädelsabende, Partys, Familientreffen, kreative Workshops oder als durchdachtes und einzigartiges Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Das Starlight-Einhorn ist anmutig und elegant — eine ausdrucksstarke Figur mit feinen Details, die Sie dazu einlädt, Ihre schönsten Farben zu wählen. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Starlight-Einhorn-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового единорога Starlight',
        description: `Всё необходимое для росписи и украшения гипсовой фигурки единорога Starlight уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для отдыха дома, девичников, вечеринок, семейных встреч, творческих мастер-классов или в качестве продуманного и оригинального подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Единорог Starlight изящен и элегантен — выразительная фигурка с тонкими деталями, которая вдохновляет выбрать самые красивые цвета. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка единорога Starlight, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  // ── DINOSAUR KITS ─────────────────────────────────────────────────────

  {
    id:            'dinosaur-party-box',
    category:      'kids',
    images:        [
      'images/products/kits/dinosaur1.webp',
      'images/products/kits/Diplodocus3.webp',
      'images/products/kits/Stegosaurus3.webp',
      'images/products/kits/dinosavr.webp',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Dinosaur Plaster Painting Kit – Party Box',
        description: `Everything you need for a full creative party is in one box — 10 complete dinosaur painting kits, ready to go. Open the box, hit play on your favorite playlist, and let everyone choose their dinosaur and paint it their own way.

This Party Box is made for birthday parties, family gatherings, school events, creative workshops, and any group celebration where you want to give people something fun and hands-on to make together. It's also a perfect gift for an entire class or a dino-loving kid who wants to share the fun.

At CHF 4.90 per kit, the Party Box saves you 38% compared to buying individually — the best value for groups.

What's included (×10 complete kits):
• 10 plaster dinosaur figurines ready to paint
• 10 paint sets
• 10 paintbrushes
• 10 postcards
• 20 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Dinosaure en Plâtre – Party Box',
        description: `Tout ce qu'il faut pour une fête créative complète dans une seule boîte — 10 kits de peinture dinosaure complets, prêts à l'emploi. Ouvrez la boîte, lancez votre playlist préférée, et laissez chacun choisir son dinosaure et le peindre à sa façon.

Cette Party Box est idéale pour les anniversaires, les réunions en famille, les fêtes scolaires, les ateliers créatifs et toute célébration en groupe où vous souhaitez offrir quelque chose de fun et de mémorable à créer avec les mains. C'est aussi le cadeau parfait pour toute une classe ou un enfant fan de dinosaures qui veut partager l'aventure.

À CHF 4,90 par kit, la Party Box vous fait économiser 38 % par rapport à l'achat individuel — le meilleur rapport qualité-prix pour les groupes.

Ce qui est inclus (×10 kits complets) :
• 10 figurines dinosaure en plâtre prêtes à peindre
• 10 sets de peinture
• 10 pinceaux
• 10 cartes postales
• 20 autocollants`,
      },
      de: {
        name:        'Dinosaurier Gipsmalerei-Set – Party Box',
        description: `Alles, was Sie für eine vollständige Kreativ-Party brauchen, in einer Box — 10 komplette Dinosaurier-Mal-Sets, sofort einsatzbereit. Öffnen Sie die Box, legen Sie Ihre Lieblingsplaylist auf und lassen Sie jeden seinen Dinosaurier auswählen und nach eigener Vorstellung bemalen.

Diese Party Box ist ideal für Kindergeburtstage, Familientreffen, Schulevents, kreative Workshops und jede Gruppenfeier, bei der Sie den Gästen etwas Spassiges und Unvergessliches zum Selbermachen schenken möchten. Sie ist auch das perfekte Geschenk für eine ganze Klasse oder ein dino-begeistertes Kind, das den Spass teilen möchte.

Mit CHF 4,90 pro Kit sparen Sie mit der Party Box 38 % gegenüber dem Einzelkauf — der beste Preis für Gruppen.

Was enthalten ist (×10 komplette Sets):
• 10 Gips-Dinosaurier-Figuren, bereit zum Bemalen
• 10 Farb-Sets
• 10 Pinsel
• 10 Postkarten
• 20 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсовых динозавров – Party Box',
        description: `Всё необходимое для творческой вечеринки в одной коробке — 10 полных наборов для росписи динозавров, готовых к использованию. Откройте коробку, включите музыку и позвольте каждому выбрать своего динозавра и раскрасить его по-своему.

Party Box создан для дней рождений, семейных встреч, школьных праздников, творческих мастер-классов и любых групповых мероприятий, где хочется дать людям что-то интересное и запоминающееся для совместного творчества. Это также идеальный подарок для целого класса или ребёнка-любителя динозавров, который хочет поделиться радостью с друзьями.

По CHF 4.90 за набор, Party Box экономит 38% по сравнению с покупкой по одному — лучшая цена для группы.

Что входит (×10 полных наборов):
• 10 гипсовых фигурок динозавров, готовых к росписи
• 10 наборов красок
• 10 кистей
• 10 открыток
• 20 наклеек`,
      },
    },
  },

  {
    id:            'dinosaur-kit-1',
    category:      'kids',
    images:        [
      'images/products/kits/Diplodocus1.webp',
      'images/products/kits/Diplodocus2.webp',
      'images/products/kits/Diplodocus3.webp',
      'images/products/kits/dinosavr.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Diplodocus Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Diplodocus plaster figure is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for relaxing at home, family evenings, kids' parties, birthday gifts, creative workshops, or for anyone who loves dinosaurs. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Diplodocus — the gentle long-necked giant of the Jurassic — makes a striking figure to paint. Big, bold, and full of character, it's a canvas that lets your imagination roam as freely as the dinosaurs once did. Every piece becomes one of a kind.

What's included:
• 1 Diplodocus plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Diplodocus en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Diplodocus en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les soirées en famille, les fêtes d'anniversaire, les ateliers créatifs, ou pour tous ceux qui adorent les dinosaures. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

Le Diplodocus — le doux géant au long cou du Jurassique — est une figurine impressionnante à peindre. Grand, expressif et plein de caractère, il offre une toile où votre imagination peut vagabonder aussi librement que les dinosaures autrefois. Chaque pièce devient unique.

Ce qui est inclus :
• 1 figurine Diplodocus en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Diplodocus Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Diplodocus-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Familienabende, Kindergeburtstage, kreative Workshops oder für alle, die Dinosaurier lieben. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Der Diplodocus — der sanfte Langhals-Riese der Jurazeit — ist eine beeindruckende Figur zum Bemalen. Gross, ausdrucksstark und voller Charakter bietet er eine Leinwand, auf der Ihre Fantasie so frei schweifen kann wie die Dinosaurier einst. Jedes Stück wird zum Unikat.

Was enthalten ist:
• 1 Diplodocus-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового диплодока',
        description: `Всё необходимое для росписи и украшения гипсовой фигурки диплодока уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для семейных вечеров, детских дней рождения, творческих мастер-классов и всех, кто любит динозавров. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Диплодок — добродушный длинношеий гигант юрского периода — выглядит потрясающе в расписанном виде. Большой, харизматичный и полный характера, он даёт простор для фантазии, такой же свободной, как сами динозавры. Каждая фигурка становится уникальной.

Что входит в набор:
• 1 гипсовая фигурка диплодока, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'dinosaur-kit-2',
    category:      'kids',
    images:        [
      'images/products/kits/Stegosaurus1.webp',
      'images/products/kits/Stegosaurus2.webp',
      'images/products/kits/Stegosaurus3.webp',
      'images/products/kits/dinosavr.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Stegosaurus Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Stegosaurus plaster figure is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for relaxing at home, family evenings, kids' parties, birthday gifts, creative workshops, or for anyone who loves dinosaurs. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Stegosaurus — with its iconic spiky back and sturdy stance — is one of the most recognisable dinosaurs of all time. Its bold silhouette makes for a fantastically fun figure to paint and display. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Stegosaurus plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Stégosaure en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Stégosaure en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les soirées en famille, les fêtes d'anniversaire, les ateliers créatifs, ou pour tous ceux qui adorent les dinosaures. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

Le Stégosaure — avec son dos emblématique hérissé de plaques et sa posture robuste — est l'un des dinosaures les plus reconnaissables de tous les temps. Sa silhouette audacieuse en fait une figurine fantastique à peindre et à exposer. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Stégosaure en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Stegosaurus Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Stegosaurus-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Familienabende, Kindergeburtstage, kreative Workshops oder für alle, die Dinosaurier lieben. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Der Stegosaurus — mit seinem unverkennbaren Stachelrücken und seiner kräftigen Haltung — ist einer der bekanntesten Dinosaurier aller Zeiten. Seine markante Silhouette macht ihn zu einer fantastisch schönen Figur zum Bemalen und Ausstellen. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Stegosaurus-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового стегозавра',
        description: `Всё необходимое для росписи и украшения гипсовой фигурки стегозавра уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для семейных вечеров, детских дней рождения, творческих мастер-классов и всех, кто любит динозавров. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Стегозавр — с его легендарной шипастой спиной и мощной осанкой — один из самых узнаваемых динозавров всех времён. Его яркий силуэт делает фигурку невероятно интересной для росписи и декора. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка стегозавра, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'harvest-party-box',
    category:      'kids',
    images:        [
      'images/products/kits/Harvest_Party_Box1.webp',
      'images/products/kits/Pumpkin_Chick1.webp',
      'images/products/kits/Harvest_Wagon1.webp',
      'images/products/kits/Boo_Ghost1.webp',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Harvest & Halloween Plaster Painting Kit – Party Box',
        description: `Everything you need for a full creative autumn party is in one box — 10 complete harvest and Halloween painting kits, ready to go. Open the box, hit play on your favorite playlist, and let everyone pick a Pumpkin Chick, a Harvest Wagon or a Boo Ghost and paint it their own way.

This Party Box is made for Halloween parties, autumn birthdays, family gatherings, school events, creative workshops, and any group celebration where you want to give people something fun and hands-on to make together.

At CHF 4.90 per kit, the Party Box saves you 38% compared to buying individually — the best value for groups.

What's included (×10 complete kits, mixed autumn designs):
• 10 plaster figurines ready to paint (Pumpkin Chick, Harvest Wagon, Boo Ghost)
• 10 paint sets
• 10 paintbrushes
• 10 postcards
• 20 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Récolte & Halloween en Plâtre – Party Box',
        description: `Tout ce qu'il faut pour une fête créative d'automne dans une seule boîte — 10 kits de peinture récolte et Halloween complets, prêts à l'emploi. Ouvrez la boîte, lancez votre playlist préférée, et laissez chacun choisir un Pumpkin Chick, un Harvest Wagon ou un Boo Ghost et le peindre à sa façon.

Cette Party Box est idéale pour les fêtes d'Halloween, les anniversaires d'automne, les réunions en famille, les fêtes scolaires, les ateliers créatifs et toute célébration en groupe où vous souhaitez offrir quelque chose de fun à créer avec les mains.

À CHF 4,90 par kit, la Party Box vous fait économiser 38 % par rapport à l'achat individuel — le meilleur rapport qualité-prix pour les groupes.

Ce qui est inclus (×10 kits complets, motifs d'automne assortis) :
• 10 figurines en plâtre prêtes à peindre (Pumpkin Chick, Harvest Wagon, Boo Ghost)
• 10 sets de peinture
• 10 pinceaux
• 10 cartes postales
• 20 autocollants`,
      },
      de: {
        name:        'Ernte & Halloween Gipsmalerei-Set – Party Box',
        description: `Alles, was Sie für eine vollständige Herbst-Kreativparty brauchen, in einer Box — 10 komplette Ernte- und Halloween-Mal-Sets, sofort einsatzbereit. Öffnen Sie die Box, legen Sie Ihre Lieblingsplaylist auf und lassen Sie jeden ein Pumpkin Chick, einen Harvest Wagon oder ein Boo Ghost auswählen und nach eigener Vorstellung bemalen.

Diese Party Box ist ideal für Halloween-Partys, Herbst-Geburtstage, Familientreffen, Schulevents, kreative Workshops und jede Gruppenfeier, bei der Sie den Gästen etwas Spassiges zum Selbermachen schenken möchten.

Mit CHF 4,90 pro Kit sparen Sie mit der Party Box 38 % gegenüber dem Einzelkauf — der beste Preis für Gruppen.

Was enthalten ist (×10 komplette Sets, gemischte Herbstmotive):
• 10 Gipsfiguren, bereit zum Bemalen (Pumpkin Chick, Harvest Wagon, Boo Ghost)
• 10 Farb-Sets
• 10 Pinsel
• 10 Postkarten
• 20 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипса «Урожай и Хэллоуин» – Party Box',
        description: `Всё необходимое для осенней творческой вечеринки в одной коробке — 10 полных наборов для росписи в осенней и хэллоуинской тематике, готовых к использованию. Откройте коробку, включите музыку и позвольте каждому выбрать Pumpkin Chick, Harvest Wagon или Boo Ghost и раскрасить по-своему.

Party Box создан для вечеринок на Хэллоуин, осенних дней рождений, семейных встреч, школьных праздников, творческих мастер-классов и любых групповых мероприятий, где хочется дать людям что-то интересное для совместного творчества.

По CHF 4.90 за набор, Party Box экономит 38% по сравнению с покупкой по одному — лучшая цена для группы.

Что входит (×10 полных наборов, осенние дизайны вперемешку):
• 10 гипсовых фигурок, готовых к росписи (Pumpkin Chick, Harvest Wagon, Boo Ghost)
• 10 наборов красок
• 10 кистей
• 10 открыток
• 20 наклеек`,
      },
    },
  },

  {
    id:            'pumpkin-chick-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Pumpkin_Chick1.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Pumpkin Chick Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Pumpkin Chick plaster figurine is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for autumn evenings at home, Halloween parties, children's birthdays, family gatherings, creative workshops, or as a small seasonal gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Pumpkin Chick peeks out of a cracked shell perched on a stitched-up pumpkin — half cute, half spooky. Paint it in cozy autumn colors or go full Halloween. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Pumpkin Chick plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Poussin Pumpkin Chick en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Poussin Pumpkin Chick en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les soirées d'automne à la maison, les fêtes d'Halloween, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de saison. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

Le Pumpkin Chick sort la tête de sa coquille, perché sur une citrouille recousue — à la fois mignon et un peu effrayant. Peignez-le aux couleurs douces de l'automne ou version Halloween. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Poussin Pumpkin Chick en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Pumpkin Chick Küken Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Pumpkin-Chick-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Herbstabende zu Hause, Halloween-Partys, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines saisonales Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Das Pumpkin Chick schaut aus seiner Eierschale, die auf einem zusammengenähten Kürbis sitzt — halb süss, halb schaurig. Bemalen Sie es in warmen Herbstfarben oder ganz im Halloween-Stil. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Pumpkin-Chick-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового цыплёнка Pumpkin Chick',
        description: `Всё необходимое для росписи и украшения фигурки уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для осенних вечеров дома, вечеринок на Хэллоуин, детских дней рождения, семейных встреч, творческих мастер-классов или в качестве небольшого сезонного подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Цыплёнок Pumpkin Chick выглядывает из скорлупки, сидя на зашитой тыкве, — немного милый, немного жутковатый. Раскрасьте его в уютные осенние цвета или сделайте настоящим героем Хэллоуина. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка цыплёнка Pumpkin Chick, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'harvest-wagon-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Harvest_Wagon1.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Harvest Wagon Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Harvest Wagon plaster figurine is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for autumn evenings at home, Halloween parties, children's birthdays, family gatherings, creative workshops, or as a small seasonal gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Harvest Wagon is a little cart loaded with three plump pumpkins — a cozy piece for the windowsill or the autumn table. Paint the pumpkins orange, white or green and give the wagon your own color. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Harvest Wagon plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Chariot Harvest Wagon en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Chariot Harvest Wagon en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les soirées d'automne à la maison, les fêtes d'Halloween, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de saison. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

Le Harvest Wagon est une petite charrette chargée de trois belles citrouilles — une jolie décoration pour le rebord de fenêtre ou la table d'automne. Peignez les citrouilles en orange, blanc ou vert et choisissez la couleur du chariot. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Chariot Harvest Wagon en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Harvest Wagon Kürbiswagen Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Harvest-Wagon-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Herbstabende zu Hause, Halloween-Partys, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines saisonales Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Der Harvest Wagon ist ein kleiner Wagen, beladen mit drei prallen Kürbissen — ein gemütliches Stück für die Fensterbank oder den Herbsttisch. Bemalen Sie die Kürbisse orange, weiss oder grün und geben Sie dem Wagen Ihre eigene Farbe. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Harvest-Wagon-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсовой тележки с тыквами Harvest Wagon',
        description: `Всё необходимое для росписи и украшения фигурки уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для осенних вечеров дома, вечеринок на Хэллоуин, детских дней рождения, семейных встреч, творческих мастер-классов или в качестве небольшого сезонного подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Harvest Wagon — маленькая тележка с тремя круглыми тыквами, уютное украшение для подоконника или осеннего стола. Раскрасьте тыквы в оранжевый, белый или зелёный и выберите свой цвет для тележки. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка тележки Harvest Wagon, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'boo-ghost-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Boo_Ghost1.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Boo Ghost Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Boo Ghost plaster figurine is included in the kit: a plaster figurine, paint set, and brush. Simply open the box, put on your favorite playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for autumn evenings at home, Halloween parties, children's birthdays, family gatherings, creative workshops, or as a small seasonal gift. Painting plaster figures is a great way to slow down, unwind, spark creativity, and enjoy the process of making something with your own hands.

The Boo Ghost is a friendly little ghost with a bow, peeking over a carved jack-o'-lantern — more sweet than scary. A perfect Halloween project for kids and grown-ups alike. Every piece becomes one of a kind — you choose the colors, the mood, and the final look.

What's included:
• 1 Boo Ghost plaster figurine ready to paint
• paint set
• paintbrush
• postcard
• 2 stickers`,
      },
      fr: {
        name:        'Kit de Peinture Fantôme Boo Ghost en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser votre figurine Fantôme Boo Ghost en plâtre est inclus dans le kit : une figurine en plâtre, un set de peinture et un pinceau. Ouvrez simplement la boîte, mettez votre playlist préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les soirées d'automne à la maison, les fêtes d'Halloween, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de saison. Peindre des figurines en plâtre est une merveilleuse façon de ralentir, de se détendre, de stimuler sa créativité et de savourer le plaisir de créer quelque chose de ses propres mains.

Le Boo Ghost est un gentil petit fantôme avec un nœud, qui se cache derrière une citrouille d'Halloween — plus mignon qu'effrayant. Un projet d'Halloween parfait pour les enfants comme pour les adultes. Chaque pièce devient unique — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 1 figurine Fantôme Boo Ghost en plâtre prête à peindre
• set de peinture
• pinceau
• carte postale
• 2 autocollants`,
      },
      de: {
        name:        'Boo Ghost Gespenst Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Boo-Ghost-Gipsfigur brauchen, ist im Kit enthalten: eine Gipsfigur, ein Farb-Set und ein Pinsel. Öffnen Sie einfach die Box, legen Sie Ihre Lieblingsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Herbstabende zu Hause, Halloween-Partys, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines saisonales Geschenk. Gipsfiguren zu bemalen ist eine wunderbare Art, zur Ruhe zu kommen, abzuschalten, die Kreativität zu wecken und die Freude am Selbermachen zu geniessen.

Das Boo Ghost ist ein freundliches kleines Gespenst mit Schleife, das hinter einem geschnitzten Halloween-Kürbis hervorschaut — eher süss als gruselig. Ein perfektes Halloween-Projekt für Kinder und Erwachsene. Jedes Stück wird zum Unikat — Sie wählen die Farben, die Stimmung und das Endergebnis.

Was enthalten ist:
• 1 Boo-Ghost-Gipsfigur, bereit zum Bemalen
• Farb-Set
• Pinsel
• Postkarte
• 2 Sticker`,
      },
      ru: {
        name:        'Набор для росписи гипсового привидения Boo Ghost',
        description: `Всё необходимое для росписи и украшения фигурки уже в наборе: гипсовая фигурка, набор красок и кисть. Просто откройте коробку, включите любимый плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для осенних вечеров дома, вечеринок на Хэллоуин, детских дней рождения, семейных встреч, творческих мастер-классов или в качестве небольшого сезонного подарка. Роспись гипсовых фигурок — отличный способ замедлиться, отдохнуть, пробудить творчество и получить удовольствие от того, что сделано своими руками.

Boo Ghost — добродушное маленькое привидение с бантиком, которое выглядывает из-за тыквы-фонаря, — скорее милое, чем страшное. Отличное занятие на Хэллоуин и для детей, и для взрослых. Каждая фигурка становится уникальной — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 1 гипсовая фигурка привидения Boo Ghost, готовая к росписи
• набор красок
• кисть
• открытка
• 2 наклейки`,
      },
    },
  },

  {
    id:            'christmas-party-box',
    category:      'kids',
    images:        [
      'images/products/kits/Christmas_Party_Box1.webp',
      'images/products/kits/Christmas_Reindeer1.webp',
      'images/products/kits/Christmas_Snowman1.webp',
      'images/products/kits/Christmas_Tree1.webp',
      'images/products/kits/Christmas_Gingerbread1.webp',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Christmas Plaster Painting Kit – Party Box',
        description: `Everything you need for a full festive creative party is in one box — 10 complete Christmas painting kits, ready to go. Each kit holds two figurines: Reindeer & Bauble, Snowman & Wreath, Christmas Tree & Gift or Gingerbread & Star. Open the box, put on some Christmas music, and let everyone paint their own ornaments.

This Party Box is made for Christmas parties, Advent afternoons, class and team celebrations, family gatherings, creative workshops, and Secret Santa groups — everyone takes home hand-painted decorations for the tree or the table.

At CHF 4.90 per kit, the Party Box saves you 38% compared to buying individually — the best value for groups.

What's included (×10 complete kits, mixed Christmas designs):
• 20 plaster figurines ready to paint (2 per kit)
• 20 paints (2 per kit)
• 10 paintbrushes
• 10 Christmas postcards
• 40 stickers`,
      },
      fr: {
        name:        'Kit de Peinture de Noël en Plâtre – Party Box',
        description: `Tout ce qu'il faut pour une fête créative de Noël dans une seule boîte — 10 kits de peinture de Noël complets, prêts à l'emploi. Chaque kit contient deux figurines : Renne & Boule, Bonhomme de neige & Couronne, Sapin & Cadeau ou Bonhomme en pain d'épices & Étoile. Ouvrez la boîte, mettez de la musique de Noël, et laissez chacun peindre ses propres décorations.

Cette Party Box est idéale pour les fêtes de Noël, les après-midis de l'Avent, les fêtes de classe ou d'équipe, les réunions en famille, les ateliers créatifs et les groupes de Secret Santa — chacun repart avec des décorations peintes à la main pour le sapin ou la table.

À CHF 4,90 par kit, la Party Box vous fait économiser 38 % par rapport à l'achat individuel — le meilleur rapport qualité-prix pour les groupes.

Ce qui est inclus (×10 kits complets, motifs de Noël assortis) :
• 20 figurines en plâtre prêtes à peindre (2 par kit)
• 20 peintures (2 par kit)
• 10 pinceaux
• 10 cartes postales de Noël
• 40 autocollants`,
      },
      de: {
        name:        'Weihnachts-Gipsmalerei-Set – Party Box',
        description: `Alles, was Sie für eine vollständige weihnachtliche Kreativparty brauchen, in einer Box — 10 komplette Weihnachts-Mal-Sets, sofort einsatzbereit. Jedes Set enthält zwei Figuren: Rentier & Kugel, Schneemann & Kranz, Tannenbaum & Geschenk oder Lebkuchen & Stern. Öffnen Sie die Box, legen Sie Weihnachtsmusik auf und lassen Sie jeden seinen eigenen Schmuck bemalen.

Diese Party Box ist ideal für Weihnachtsfeiern, Adventsnachmittage, Klassen- und Teamfeiern, Familientreffen, kreative Workshops und Wichtelrunden — alle nehmen handbemalten Baum- oder Tischschmuck mit nach Hause.

Mit CHF 4,90 pro Kit sparen Sie mit der Party Box 38 % gegenüber dem Einzelkauf — der beste Preis für Gruppen.

Was enthalten ist (×10 komplette Sets, gemischte Weihnachtsmotive):
• 20 Gipsfiguren, bereit zum Bemalen (2 pro Set)
• 20 Farben (2 pro Set)
• 10 Pinsel
• 10 Weihnachtspostkarten
• 40 Sticker`,
      },
      ru: {
        name:        'Рождественский набор для росписи гипса – Party Box',
        description: `Всё необходимое для праздничной творческой вечеринки в одной коробке — 10 полных рождественских наборов для росписи, готовых к использованию. В каждом наборе две фигурки: «Олень и шар», «Снеговик и венок», «Ёлка и подарок» или «Пряник и звезда». Откройте коробку, включите рождественскую музыку — и пусть каждый распишет свои украшения.

Party Box создан для рождественских вечеринок, адвентских посиделок, праздников в классе или команде, семейных встреч, творческих мастер-классов и игры в «Тайного Санту» — каждый унесёт домой расписанные своими руками украшения для ёлки или стола.

По CHF 4.90 за набор, Party Box экономит 38% по сравнению с покупкой по одному — лучшая цена для группы.

Что входит (×10 полных наборов, рождественские дизайны вперемешку):
• 20 гипсовых фигурок, готовых к росписи (по 2 в наборе)
• 20 красок (по 2 в наборе)
• 10 кистей
• 10 рождественских открыток
• 40 наклеек`,
      },
    },
  },

  {
    id:            'christmas-reindeer-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Christmas_Reindeer1.webp',
      'images/products/kits/Christmas_Reindeer2.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Reindeer & Bauble Christmas Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Reindeer & Bauble plaster figurines is included in the kit: two plaster figurines, two paints, and a brush. Simply open the bag, put on your favorite Christmas playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for Advent weekends at home, Christmas parties, children's birthdays, family gatherings, creative workshops, or as a small Secret Santa gift or stocking filler. Painted figurines make lovely handmade tree ornaments and table decorations — and a great way to slow down and enjoy the festive season.

The Reindeer & Bauble kit pairs a cheerful reindeer head with big antlers and a round Christmas bauble decorated with little stars — a classic festive duo. Paint them in traditional red and gold or invent your own winter palette; every piece becomes one of a kind.

What's included:
• 2 plaster figurines ready to paint: a reindeer and a Christmas bauble
• 2 paints
• paintbrush
• Christmas postcard
• 4 stickers`,
      },
      fr: {
        name:        'Kit de Peinture de Noël Renne & Boule en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser vos figurines Renne & Boule en plâtre est inclus dans le kit : deux figurines en plâtre, deux peintures et un pinceau. Ouvrez simplement le sachet, mettez votre playlist de Noël préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les week-ends de l'Avent à la maison, les fêtes de Noël, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de Secret Santa ou de chaussette de Noël. Les figurines peintes deviennent de jolies décorations faites main pour le sapin ou la table — et une belle façon de ralentir et de savourer les fêtes.

Le kit Renne & Boule réunit une joyeuse tête de renne aux grands bois et une boule de Noël ronde ornée de petites étoiles — un duo festif classique. Peignez-les en rouge et or traditionnels ou inventez votre propre palette d'hiver ; chaque pièce devient unique.

Ce qui est inclus :
• 2 figurines en plâtre prêtes à peindre : un renne et une boule de Noël
• 2 peintures
• pinceau
• carte postale de Noël
• 4 autocollants`,
      },
      de: {
        name:        'Rentier & Kugel Weihnachts-Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Rentier & Kugel Gipsfiguren brauchen, ist im Kit enthalten: zwei Gipsfiguren, zwei Farben und ein Pinsel. Öffnen Sie einfach das Säckchen, legen Sie Ihre liebste Weihnachtsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Adventswochenenden zu Hause, Weihnachtsfeiern, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines Wichtelgeschenk und Adventskalender-Überraschung. Die bemalten Figuren werden zu schönem selbstgemachtem Baum- und Tischschmuck — und sind eine wunderbare Art, die Festtage entspannt zu geniessen.

Das Set Rentier & Kugel kombiniert einen fröhlichen Rentierkopf mit grossem Geweih und eine runde Weihnachtskugel mit kleinen Sternen — ein klassisches Festtagsduo. Bemalen Sie sie in traditionellem Rot und Gold oder erfinden Sie Ihre eigene Winterpalette; jedes Stück wird zum Unikat.

Was enthalten ist:
• 2 Gipsfiguren, bereit zum Bemalen: ein Rentier und eine Weihnachtskugel
• 2 Farben
• Pinsel
• Weihnachtspostkarte
• 4 Sticker`,
      },
      ru: {
        name:        'Рождественский набор для росписи гипса «Олень и шар»',
        description: `Всё необходимое для росписи и украшения фигурок «Олень и шар» уже в наборе: две гипсовые фигурки, две краски и кисть. Просто откройте пакетик, включите любимый рождественский плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для адвентских выходных дома, рождественских вечеринок, детских дней рождения, семейных встреч, творческих мастер-классов или как маленький подарок для «Тайного Санты». Расписанные фигурки станут милыми украшениями ручной работы для ёлки или праздничного стола — и отличным способом замедлиться и насладиться праздниками.

В наборе «Олень и шар» — весёлая голова оленя с большими рогами и круглый ёлочный шар со звёздочками: классический праздничный дуэт. Раскрасьте их в традиционные красный и золотой или придумайте свою зимнюю палитру — каждая фигурка станет уникальной.

Что входит в набор:
• 2 гипсовые фигурки, готовые к росписи: олень и ёлочный шар
• 2 краски
• кисть
• рождественская открытка
• 4 наклейки`,
      },
    },
  },

  {
    id:            'christmas-snowman-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Christmas_Snowman1.webp',
      'images/products/kits/Christmas_Snowman2.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Snowman & Wreath Christmas Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Snowman & Wreath plaster figurines is included in the kit: two plaster figurines, two paints, and a brush. Simply open the bag, put on your favorite Christmas playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for Advent weekends at home, Christmas parties, children's birthdays, family gatherings, creative workshops, or as a small Secret Santa gift or stocking filler. Painted figurines make lovely handmade tree ornaments and table decorations — and a great way to slow down and enjoy the festive season.

The Snowman & Wreath kit brings together a jolly snowman in a top hat and scarf and a round Christmas wreath with star details. Give the snowman a colorful scarf, make the wreath evergreen or golden — you choose the colors, the mood and the final look.

What's included:
• 2 plaster figurines ready to paint: a snowman and a Christmas wreath
• 2 paints
• paintbrush
• Christmas postcard
• 4 stickers`,
      },
      fr: {
        name:        'Kit de Peinture de Noël Bonhomme de neige & Couronne en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser vos figurines Bonhomme de neige & Couronne en plâtre est inclus dans le kit : deux figurines en plâtre, deux peintures et un pinceau. Ouvrez simplement le sachet, mettez votre playlist de Noël préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les week-ends de l'Avent à la maison, les fêtes de Noël, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de Secret Santa ou de chaussette de Noël. Les figurines peintes deviennent de jolies décorations faites main pour le sapin ou la table — et une belle façon de ralentir et de savourer les fêtes.

Le kit Bonhomme de neige & Couronne réunit un joyeux bonhomme de neige avec chapeau haut-de-forme et écharpe, et une couronne de Noël ornée d'étoiles. Offrez au bonhomme une écharpe colorée, rendez la couronne verte ou dorée — vous choisissez les couleurs, l'ambiance et le résultat final.

Ce qui est inclus :
• 2 figurines en plâtre prêtes à peindre : un bonhomme de neige et une couronne de Noël
• 2 peintures
• pinceau
• carte postale de Noël
• 4 autocollants`,
      },
      de: {
        name:        'Schneemann & Kranz Weihnachts-Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Schneemann & Kranz Gipsfiguren brauchen, ist im Kit enthalten: zwei Gipsfiguren, zwei Farben und ein Pinsel. Öffnen Sie einfach das Säckchen, legen Sie Ihre liebste Weihnachtsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Adventswochenenden zu Hause, Weihnachtsfeiern, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines Wichtelgeschenk und Adventskalender-Überraschung. Die bemalten Figuren werden zu schönem selbstgemachtem Baum- und Tischschmuck — und sind eine wunderbare Art, die Festtage entspannt zu geniessen.

Das Set Schneemann & Kranz vereint einen fröhlichen Schneemann mit Zylinder und Schal und einen runden Weihnachtskranz mit Sternen. Geben Sie dem Schneemann einen bunten Schal, machen Sie den Kranz tannengrün oder golden — Sie wählen Farben, Stimmung und Endergebnis.

Was enthalten ist:
• 2 Gipsfiguren, bereit zum Bemalen: ein Schneemann und ein Weihnachtskranz
• 2 Farben
• Pinsel
• Weihnachtspostkarte
• 4 Sticker`,
      },
      ru: {
        name:        'Рождественский набор для росписи гипса «Снеговик и венок»',
        description: `Всё необходимое для росписи и украшения фигурок «Снеговик и венок» уже в наборе: две гипсовые фигурки, две краски и кисть. Просто откройте пакетик, включите любимый рождественский плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для адвентских выходных дома, рождественских вечеринок, детских дней рождения, семейных встреч, творческих мастер-классов или как маленький подарок для «Тайного Санты». Расписанные фигурки станут милыми украшениями ручной работы для ёлки или праздничного стола — и отличным способом замедлиться и насладиться праздниками.

В наборе «Снеговик и венок» — весёлый снеговик в цилиндре и шарфе и круглый рождественский венок со звёздочками. Подарите снеговику яркий шарф, сделайте венок зелёным или золотым — вы выбираете цвета, настроение и итоговый вид.

Что входит в набор:
• 2 гипсовые фигурки, готовые к росписи: снеговик и рождественский венок
• 2 краски
• кисть
• рождественская открытка
• 4 наклейки`,
      },
    },
  },

  {
    id:            'christmas-tree-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Christmas_Tree1.webp',
      'images/products/kits/Christmas_Tree2.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Christmas Tree & Gift Christmas Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Christmas Tree & Gift plaster figurines is included in the kit: two plaster figurines, two paints, and a brush. Simply open the bag, put on your favorite Christmas playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for Advent weekends at home, Christmas parties, children's birthdays, family gatherings, creative workshops, or as a small Secret Santa gift or stocking filler. Painted figurines make lovely handmade tree ornaments and table decorations — and a great way to slow down and enjoy the festive season.

The Christmas Tree & Gift kit features a little Christmas tree with a star on top, baubles and tiny stars, plus a gift box with a big bow. Decorate the tree with bright ornaments and wrap the present in your favorite colors — every piece becomes one of a kind.

What's included:
• 2 plaster figurines ready to paint: a Christmas tree and a gift box
• 2 paints
• paintbrush
• Christmas postcard
• 4 stickers`,
      },
      fr: {
        name:        'Kit de Peinture de Noël Sapin & Cadeau en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser vos figurines Sapin & Cadeau en plâtre est inclus dans le kit : deux figurines en plâtre, deux peintures et un pinceau. Ouvrez simplement le sachet, mettez votre playlist de Noël préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les week-ends de l'Avent à la maison, les fêtes de Noël, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de Secret Santa ou de chaussette de Noël. Les figurines peintes deviennent de jolies décorations faites main pour le sapin ou la table — et une belle façon de ralentir et de savourer les fêtes.

Le kit Sapin & Cadeau comprend un petit sapin de Noël avec son étoile, ses boules et ses petites étoiles, ainsi qu'une boîte cadeau avec un grand nœud. Décorez le sapin de couleurs vives et emballez le cadeau dans vos teintes préférées — chaque pièce devient unique.

Ce qui est inclus :
• 2 figurines en plâtre prêtes à peindre : un sapin de Noël et une boîte cadeau
• 2 peintures
• pinceau
• carte postale de Noël
• 4 autocollants`,
      },
      de: {
        name:        'Tannenbaum & Geschenk Weihnachts-Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Tannenbaum & Geschenk Gipsfiguren brauchen, ist im Kit enthalten: zwei Gipsfiguren, zwei Farben und ein Pinsel. Öffnen Sie einfach das Säckchen, legen Sie Ihre liebste Weihnachtsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Adventswochenenden zu Hause, Weihnachtsfeiern, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines Wichtelgeschenk und Adventskalender-Überraschung. Die bemalten Figuren werden zu schönem selbstgemachtem Baum- und Tischschmuck — und sind eine wunderbare Art, die Festtage entspannt zu geniessen.

Das Set Tannenbaum & Geschenk enthält einen kleinen Weihnachtsbaum mit Stern, Kugeln und Sternchen sowie ein Geschenkpaket mit grosser Schleife. Schmücken Sie den Baum mit leuchtenden Farben und verpacken Sie das Geschenk in Ihren Lieblingstönen — jedes Stück wird zum Unikat.

Was enthalten ist:
• 2 Gipsfiguren, bereit zum Bemalen: ein Tannenbaum und ein Geschenk
• 2 Farben
• Pinsel
• Weihnachtspostkarte
• 4 Sticker`,
      },
      ru: {
        name:        'Рождественский набор для росписи гипса «Ёлка и подарок»',
        description: `Всё необходимое для росписи и украшения фигурок «Ёлка и подарок» уже в наборе: две гипсовые фигурки, две краски и кисть. Просто откройте пакетик, включите любимый рождественский плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для адвентских выходных дома, рождественских вечеринок, детских дней рождения, семейных встреч, творческих мастер-классов или как маленький подарок для «Тайного Санты». Расписанные фигурки станут милыми украшениями ручной работы для ёлки или праздничного стола — и отличным способом замедлиться и насладиться праздниками.

В наборе «Ёлка и подарок» — маленькая ёлочка со звездой, шарами и звёздочками и коробка-подарок с большим бантом. Нарядите ёлку яркими игрушками и упакуйте подарок в любимые цвета — каждая фигурка станет уникальной.

Что входит в набор:
• 2 гипсовые фигурки, готовые к росписи: ёлочка и подарок
• 2 краски
• кисть
• рождественская открытка
• 4 наклейки`,
      },
    },
  },

  {
    id:            'christmas-gingerbread-kit',
    category:      'kids',
    images:        [
      'images/products/kits/Christmas_Gingerbread1.webp',
      'images/products/kits/Christmas_Gingerbread2.webp',
    ],
    price:         8.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Gingerbread & Star Christmas Plaster Painting Kit',
        description: `Everything you need to paint and personalize your Gingerbread & Star plaster figurines is included in the kit: two plaster figurines, two paints, and a brush. Simply open the bag, put on your favorite Christmas playlist, gather your friends or family, and turn painting into a cozy, creative experience.

This kit is perfect for Advent weekends at home, Christmas parties, children's birthdays, family gatherings, creative workshops, or as a small Secret Santa gift or stocking filler. Painted figurines make lovely handmade tree ornaments and table decorations — and a great way to slow down and enjoy the festive season.

The Gingerbread & Star kit pairs a smiling gingerbread man with icing details and a large faceted Christmas star. Paint the gingerbread warm brown with white icing and make the star shine in gold — or go wild with your own festive colors.

What's included:
• 2 plaster figurines ready to paint: a gingerbread man and a Christmas star
• 2 paints
• paintbrush
• Christmas postcard
• 4 stickers`,
      },
      fr: {
        name:        'Kit de Peinture de Noël Bonhomme en pain d\'épices & Étoile en Plâtre',
        description: `Tout ce dont vous avez besoin pour peindre et personnaliser vos figurines Bonhomme en pain d'épices & Étoile en plâtre est inclus dans le kit : deux figurines en plâtre, deux peintures et un pinceau. Ouvrez simplement le sachet, mettez votre playlist de Noël préférée, réunissez vos amis ou votre famille, et transformez la peinture en une expérience créative et chaleureuse.

Ce kit est parfait pour les week-ends de l'Avent à la maison, les fêtes de Noël, les anniversaires d'enfants, les réunions en famille, les ateliers créatifs, ou comme petit cadeau de Secret Santa ou de chaussette de Noël. Les figurines peintes deviennent de jolies décorations faites main pour le sapin ou la table — et une belle façon de ralentir et de savourer les fêtes.

Le kit Bonhomme en pain d'épices & Étoile associe un bonhomme souriant aux détails de glaçage et une grande étoile de Noël à facettes. Peignez le pain d'épices en brun chaud avec un glaçage blanc et faites briller l'étoile en doré — ou laissez libre cours à vos couleurs de fête.

Ce qui est inclus :
• 2 figurines en plâtre prêtes à peindre : un bonhomme en pain d'épices et une étoile de Noël
• 2 peintures
• pinceau
• carte postale de Noël
• 4 autocollants`,
      },
      de: {
        name:        'Lebkuchen & Stern Weihnachts-Gipsmalerei-Set',
        description: `Alles, was Sie zum Bemalen und Personalisieren Ihrer Lebkuchen & Stern Gipsfiguren brauchen, ist im Kit enthalten: zwei Gipsfiguren, zwei Farben und ein Pinsel. Öffnen Sie einfach das Säckchen, legen Sie Ihre liebste Weihnachtsplaylist auf, holen Sie Freunde oder Familie dazu und machen Sie das Malen zu einem gemütlichen, kreativen Erlebnis.

Dieses Kit ist perfekt für Adventswochenenden zu Hause, Weihnachtsfeiern, Kindergeburtstage, Familientreffen, kreative Workshops oder als kleines Wichtelgeschenk und Adventskalender-Überraschung. Die bemalten Figuren werden zu schönem selbstgemachtem Baum- und Tischschmuck — und sind eine wunderbare Art, die Festtage entspannt zu geniessen.

Das Set Lebkuchen & Stern kombiniert einen lächelnden Lebkuchenmann mit Zuckerguss-Details und einen grossen facettierten Weihnachtsstern. Bemalen Sie den Lebkuchen warm-braun mit weissem Guss und lassen Sie den Stern golden leuchten — oder wählen Sie Ihre eigenen Festtagsfarben.

Was enthalten ist:
• 2 Gipsfiguren, bereit zum Bemalen: ein Lebkuchenmann und ein Weihnachtsstern
• 2 Farben
• Pinsel
• Weihnachtspostkarte
• 4 Sticker`,
      },
      ru: {
        name:        'Рождественский набор для росписи гипса «Пряник и звезда»',
        description: `Всё необходимое для росписи и украшения фигурок «Пряник и звезда» уже в наборе: две гипсовые фигурки, две краски и кисть. Просто откройте пакетик, включите любимый рождественский плейлист, позовите друзей или семью — и превратите рисование в уютное творческое занятие.

Набор идеально подойдёт для адвентских выходных дома, рождественских вечеринок, детских дней рождения, семейных встреч, творческих мастер-классов или как маленький подарок для «Тайного Санты». Расписанные фигурки станут милыми украшениями ручной работы для ёлки или праздничного стола — и отличным способом замедлиться и насладиться праздниками.

В наборе «Пряник и звезда» — улыбчивый пряничный человечек с глазурными узорами и большая гранёная рождественская звезда. Раскрасьте пряник в тёплый коричневый с белой глазурью, а звезду — в золото, или придумайте свои праздничные цвета.

Что входит в набор:
• 2 гипсовые фигурки, готовые к росписи: пряничный человечек и рождественская звезда
• 2 краски
• кисть
• рождественская открытка
• 4 наклейки`,
      },
    },
  },

  {
    id:            'mix-party-box',
    category:      'kids',
    images:        [
      'images/products/kits/Mix_Party_Box1.webp',
      'images/products/kits/Moonlight_Unicorn1.webp',
      'images/products/kits/Stegosaurus1.webp',
      'images/products/kits/Pumpkin_Chick1.webp',
      'images/products/kits/Christmas_Reindeer1.webp',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    translations: {
      en: {
        name:        'Mix Plaster Painting Kit – Party Box (Surprise Designs)',
        description: `Can't decide? The Mix Party Box brings 10 complete painting kits in random designs from our whole collection — unicorns, dinosaurs, harvest and Halloween figures, and Christmas kits. Every kit is a little surprise, so opening the box is half the fun.

This Party Box is made for birthday parties, family gatherings, school events, creative workshops, and any group celebration where everyone should find a favorite figure to paint and take home.

At CHF 4.90 per kit, the Party Box saves you 38% compared to buying individually — the best value for groups.

What's included (×10 complete kits, random designs from all collections):
• plaster figurines ready to paint (1 or 2 per kit, depending on the design)
• paints for every kit
• 10 paintbrushes
• 10 postcards
• stickers in every kit`,
      },
      fr: {
        name:        'Kit de Peinture Mix en Plâtre – Party Box (Motifs Surprise)',
        description: `Difficile de choisir ? La Mix Party Box réunit 10 kits de peinture complets aux motifs aléatoires issus de toute notre collection — licornes, dinosaures, figurines de récolte et d'Halloween, et kits de Noël. Chaque kit est une petite surprise : ouvrir la boîte fait déjà partie du plaisir.

Cette Party Box est idéale pour les anniversaires, les réunions en famille, les fêtes scolaires, les ateliers créatifs et toute célébration en groupe où chacun doit trouver sa figurine préférée à peindre et à emporter.

À CHF 4,90 par kit, la Party Box vous fait économiser 38 % par rapport à l'achat individuel — le meilleur rapport qualité-prix pour les groupes.

Ce qui est inclus (×10 kits complets, motifs aléatoires de toutes les collections) :
• figurines en plâtre prêtes à peindre (1 ou 2 par kit selon le motif)
• peintures pour chaque kit
• 10 pinceaux
• 10 cartes postales
• autocollants dans chaque kit`,
      },
      de: {
        name:        'Mix Gipsmalerei-Set – Party Box (Überraschungsmotive)',
        description: `Sie können sich nicht entscheiden? Die Mix Party Box enthält 10 komplette Mal-Sets in zufälligen Motiven aus unserer ganzen Kollektion — Einhörner, Dinosaurier, Ernte- und Halloween-Figuren und Weihnachts-Sets. Jedes Set ist eine kleine Überraschung, schon das Auspacken macht Spass.

Diese Party Box ist ideal für Kindergeburtstage, Familientreffen, Schulevents, kreative Workshops und jede Gruppenfeier, bei der jeder seine Lieblingsfigur zum Bemalen und Mitnehmen finden soll.

Mit CHF 4,90 pro Kit sparen Sie mit der Party Box 38 % gegenüber dem Einzelkauf — der beste Preis für Gruppen.

Was enthalten ist (×10 komplette Sets, zufällige Motive aus allen Kollektionen):
• Gipsfiguren, bereit zum Bemalen (1 oder 2 pro Set, je nach Motiv)
• Farben für jedes Set
• 10 Pinsel
• 10 Postkarten
• Sticker in jedem Set`,
      },
      ru: {
        name:        'Набор для росписи гипса Mix – Party Box (дизайны-сюрприз)',
        description: `Не можете выбрать? В Mix Party Box — 10 полных наборов для росписи в случайных дизайнах из всей нашей коллекции: единороги, динозавры, осенние и хэллоуинские фигурки и рождественские наборы. Каждый набор — маленький сюрприз, так что открывать коробку уже половина удовольствия.

Party Box создан для дней рождений, семейных встреч, школьных праздников, творческих мастер-классов и любых групповых мероприятий, где каждый должен найти свою любимую фигурку, расписать её и забрать домой.

По CHF 4.90 за набор, Party Box экономит 38% по сравнению с покупкой по одному — лучшая цена для группы.

Что входит (×10 полных наборов, случайные дизайны из всех коллекций):
• гипсовые фигурки, готовые к росписи (1 или 2 в наборе, в зависимости от дизайна)
• краски для каждого набора
• 10 кистей
• 10 открыток
• наклейки в каждом наборе`,
      },
    },
  },

  // ── CANDLE COLLECTION ─────────────────────────────────────────────────

  {
    id:            'candle-frog',
    category:      'candle',
    images:        [
      'images/products/candles/photos/frog-scene-1.webp',
      'images/products/candles/photos/frog-scene-2.webp',
      'images/products/candles/photos/frog-scene-size.webp',
      'images/products/candles/frog3.mp4',
      'images/products/candles/frog_reveal.mp4',
    ],
    price:         39.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 12 × 8 cm',
    // In stock (owner's inventory 13.12.2026); everything beyond this is made to order (CONFIG.madeToOrderScents)
    stock: [
      { scent: 'mulled-wine', qty: 6 },
      { scent: 'winterwald', qty: 4 },
      { scent: 'barberry-candy', qty: 3 },
      { scent: 'lemongrass-ginger', qty: 3 },
      { scent: 'nordic-berry-birch', qty: 1 },
      { scent: 'clean-linen', qty: 1 },
    ],
    translations: {
      en: {
        name: 'Frog Candle',
        description: `A green frog with rosy cheeks and a little golden crown – half fairy tale, half wink. Put him on a shelf, a desk or next to the bathtub and he will make everyone smile.

Each figure is cast in plaster and painted by hand in our studio in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Once the candle has burned down, the frog stays on as decor or a little box for jewellery and odds and ends.

A gift for anyone who loves frogs, fairy tales or simply something special.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 12 × 8 cm
• Soy wax: 70 g, burn time approx. 14 hours
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Grenouille',
        description: `Une grenouille verte aux joues roses et à la petite couronne dorée – moitié conte de fées, moitié clin d'œil. Posée sur une étagère, un bureau ou près de la baignoire, elle fait sourire tout le monde.

Chaque figurine est coulée en plâtre et peinte à la main dans notre atelier en Suisse. La partie supérieure s'enlève : dessous se cache une bougie en cire de soja au parfum de votre choix. Une fois la bougie consumée, la grenouille reste comme décoration ou petite boîte à bijoux.

Un cadeau pour tous ceux qui aiment les grenouilles, les contes ou simplement les belles choses.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 12 × 8 cm
• Cire de soja : 70 g, durée de combustion env. 14 heures
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Frosch-Kerze',
        description: `Ein grüner Frosch mit roten Bäckchen und kleiner goldener Krone – halb Märchen, halb Augenzwinkern. Er sitzt auf dem Regal, auf dem Schreibtisch oder neben der Badewanne und bringt garantiert jeden zum Lächeln.

Die Figur wird in unserem Atelier in der Schweiz aus Gips gegossen und von Hand bemalt. Der obere Teil lässt sich abnehmen: darunter steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Ist die Kerze abgebrannt, bleibt der Frosch als Deko oder kleine Dose für Schmuck und Krimskrams.

Ein Geschenk für alle, die Frösche, Märchen oder einfach etwas Besonderes lieben.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 12 × 8 cm
• Sojawachs: 70 g, Brenndauer ca. 14 Std.
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Лягушка»',
        description: `Зелёная лягушка с румяными щёчками и маленькой золотой короной – наполовину сказка, наполовину шутка. На полке, на рабочем столе или у ванны она поднимает настроение всем, кто её видит.

Каждую фигурку мы отливаем из гипса и расписываем вручную в нашей мастерской в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Когда свеча догорит, лягушка останется украшением или шкатулкой для украшений и мелочей.

Подарок для всех, кто любит лягушек, сказки или просто необычные вещи.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 12 × 8 см
• Соевый воск: 70 г, время горения около 14 часов
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },

  {
    id:            'candle-frog-hat',
    category:      'candle',
    images:        [
      'images/products/candles/photos/frog-hat-scene-1.webp',
      'images/products/candles/photos/frog-hat-scene-size.webp',
      'images/products/candles/froghat3.mp4',
    ],
    price:         39.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 12 × 10 cm',
    translations: {
      en: {
        name: 'Frog in a Hat Candle',
        description: `This frog has dressed up for autumn: a brown hat with a buckle, rosy cheeks and a contented look. A little character for the windowsill, a shelf or the autumn table.

Each figure is cast in plaster and painted by hand in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Once it has burned down, the frog stays on as decor or a storage box.

Perfect for Halloween, for autumn and for anyone who likes a bit of humour on the shelf.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 12 × 10 cm
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Grenouille au Chapeau',
        description: `Cette grenouille s'est faite belle pour l'automne : chapeau brun à boucle, joues roses et air satisfait. Un petit personnage pour le rebord de fenêtre, l'étagère ou la table d'automne.

Chaque figurine est coulée en plâtre et peinte à la main en Suisse. La partie supérieure s'enlève : dessous se cache une bougie en cire de soja au parfum de votre choix. Une fois consumée, la grenouille reste comme décoration ou boîte de rangement.

Idéale pour Halloween, pour l'automne et pour tous ceux qui aiment l'humour sur leurs étagères.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 12 × 10 cm
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Frosch-mit-Hut-Kerze',
        description: `Dieser Frosch hat sich für den Herbst schick gemacht: brauner Hut mit Schnalle, rote Bäckchen, zufriedener Blick. Ein kleiner Charakter für Fensterbank, Regal oder Herbsttisch.

Die Figur wird in der Schweiz aus Gips gegossen und von Hand bemalt. Der obere Teil lässt sich abnehmen: darunter steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Ist die Kerze abgebrannt, bleibt der Frosch als Deko oder Aufbewahrungsdose.

Passt zu Halloween, zum Herbst und zu allen, die Humor im Regal mögen.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 12 × 10 cm
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Лягушка в шляпе»',
        description: `Эта лягушка нарядилась к осени: коричневая шляпа с пряжкой, румяные щёчки и довольный взгляд. Маленький персонаж для подоконника, полки или осеннего стола.

Фигурку мы отливаем из гипса и расписываем вручную в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Когда свеча догорит, лягушка останется украшением или шкатулкой.

Подойдёт к Хэллоуину, к осени и всем, кто любит немного юмора на полке.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 12 × 10 см
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },


  {
    id:            'candle-pumpkin',
    category:      'candle',
    images:        [
      'images/products/candles/photos/pumpkin-scene-1.webp',
      'images/products/candles/photos/pumpkin-scene-2.webp',
      'images/products/candles/photos/pumpkin-scene-size.webp',
      'images/products/candles/pumpkin4.mp4',
      'images/products/candles/pumpkin_making.mp4',
    ],
    price:         44.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 10 × 11 cm',
    translations: {
      en: {
        name: 'Pumpkin Candle',
        description: `A little pumpkin house with a witch's hat, a wooden door and tiny windows – the cosiest resident of your autumn table.

Cast in plaster and painted by hand in our studio in Switzerland. Simply lift off the hat: underneath is a soy wax candle in the scent of your choice. Afterwards the pumpkin house stays on as autumn decor or a box for small things.

Lovely for Halloween, the autumn table or as a little gift.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• The hat lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 10 × 11 cm
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Citrouille',
        description: `Une petite maison-citrouille avec chapeau de sorcière, porte en bois et fenêtres minuscules – l'habitante la plus douillette de votre table d'automne.

Coulée en plâtre et peinte à la main dans notre atelier en Suisse. Il suffit de soulever le chapeau : dessous se cache une bougie en cire de soja au parfum de votre choix. Ensuite, la maison-citrouille reste comme décoration d'automne ou petite boîte.

Parfaite pour Halloween, la table d'automne ou comme petit cadeau.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• Le chapeau s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 10 × 11 cm
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Kürbis-Kerze',
        description: `Ein kleines Kürbishaus mit Hexenhut, Holztür und Fensterchen – der gemütlichste Bewohner Ihres Herbsttisches.

Gegossen aus Gips und von Hand bemalt in unserem Atelier in der Schweiz. Den Hut nehmen Sie einfach ab: darunter steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Danach bleibt das Kürbishaus als Herbstdeko oder Dose für Kleinigkeiten.

Schön zu Halloween, für den Herbsttisch oder als Mitbringsel.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Hut als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 10 × 11 cm
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Тыква»',
        description: `Маленький домик-тыква с ведьминой шляпой, деревянной дверцей и окошками – самый уютный жилец вашего осеннего стола.

Отлит из гипса и расписан вручную в нашей мастерской в Швейцарии. Просто снимите шляпу: под ней свеча из соевого воска с ароматом на ваш выбор. Потом домик останется осенним декором или шкатулкой для мелочей.

Для Хэллоуина, осеннего стола или как небольшой подарок.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Шляпа снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 10 × 11 см
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },

  {
    id:            'candle-carousel',
    category:      'candle',
    images:        [
      'images/products/candles/scenes/carousel-silver-1.webp',
      'images/products/candles/scenes/carousel-silver-2.webp',
      'images/products/candles/scenes/carousel-gold-1.webp',
      'images/products/candles/scenes/carousel-gold-2.webp',
      'images/products/candles/scenes/carousel-red-1.webp',
      'images/products/candles/scenes/carousel-red-2.webp',
      'images/products/candles/scenes/carousel-size.webp',
      'images/products/candles/carousel5.mp4',
      'images/products/candles/carousel_reveal.mp4',
    ],
    price:         49.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 10 × 12 cm',
    // In stock (owner's inventory 13.12.2026); everything beyond this is made to order (CONFIG.madeToOrderScents)
    stock: [
      { scent: 'mulled-wine', color: 'gold', qty: 2 },
      { scent: 'mulled-wine', color: 'silver', qty: 2 },
      { scent: 'winterwald', color: 'gold', qty: 1 },
      { scent: 'barberry-candy', color: 'gold', qty: 1 },
      { scent: 'lemongrass-ginger', color: 'silver', qty: 1 },
      { scent: 'nordic-berry-birch', color: 'silver', qty: 1 },
    ],
    translations: {
      en: {
        name: 'Carousel Candle',
        description: `A carousel with horses in relief and a domed roof with a little spire. The details are hand-painted in silver, red or gold.

Cast in plaster and painted by hand in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Afterwards the carousel stays on as a box for jewellery and small treasures, or as a decoration on the shelf.

A gift for Christmas, a birthday or anyone who loves beautiful handmade things.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Colours: silver, red, gold
• Soy wax candle, scent of your choice (see below)
• Size: approx. 10 × 12 cm
• Soy wax: 153 g, burn time approx. 30 hours
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Carrousel',
        description: `Un carrousel avec des chevaux en relief et un toit en coupole surmonté d'une petite flèche. Les détails sont peints à la main en argent, rouge ou or.

Coulé en plâtre et peint à la main en Suisse. La partie supérieure s'enlève : à l'intérieur, une bougie en cire de soja au parfum de votre choix. Ensuite, le carrousel reste comme boîte à bijoux et petits trésors, ou comme décoration sur une étagère.

Un cadeau pour Noël, un anniversaire ou pour tous ceux qui aiment les belles choses faites main.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Couleurs : argent, rouge, or
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 10 × 12 cm
• Cire de soja : 153 g, durée de combustion env. 30 heures
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Karussell-Kerze',
        description: `Ein Karussell mit Pferdchen im Relief und einem gewölbten Dach mit kleiner Spitze. Die Verzierungen werden von Hand in Silber, Rot oder Gold bemalt.

Gegossen aus Gips und von Hand bemalt in der Schweiz. Der obere Teil lässt sich abnehmen: darin steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Danach bleibt das Karussell als Dose für Schmuck und kleine Schätze oder als Deko im Regal.

Ein Geschenk zu Weihnachten, zum Geburtstag oder für alle, die schöne handgemachte Dinge mögen.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Farben: Silber, Rot, Gold
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 10 × 12 cm
• Sojawachs: 153 g, Brenndauer ca. 30 Std.
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Карусель»',
        description: `Карусель с рельефными лошадками и куполом с маленьким шпилем. Узоры расписаны вручную серебром, красным или золотом.

Отлита из гипса и расписана вручную в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Потом карусель останется шкатулкой для украшений и мелочей или украшением на полке.

Подарок на Рождество, день рождения или для тех, кто любит красивые вещи ручной работы.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Цвета: серебряный, красный, золотой
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 10 × 12 см
• Соевый воск: 153 г, время горения около 30 часов
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },

  {
    id:            'candle-xmas-bauble',
    category:      'candle',
    images:        [
      'images/products/candles/scenes/bauble-gold-1.webp',
      'images/products/candles/scenes/bauble-gold-2.webp',
      'images/products/candles/scenes/bauble-blue-1.webp',
      'images/products/candles/scenes/bauble-blue-2.webp',
      'images/products/candles/scenes/bauble-size.webp',
      'images/products/candles/christmas_bauble4.mp4',
    ],
    price:         29.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 7 × 8 cm',
    // In stock (owner's inventory 13.12.2026); everything beyond this is made to order (CONFIG.madeToOrderScents)
    stock: [
      { scent: 'mulled-wine', color: 'gold', qty: 2 },
      { scent: 'winterwald', color: 'gold', qty: 1 },
      { scent: 'lemongrass-ginger', color: 'blue', qty: 1 },
    ],
    translations: {
      en: {
        name: 'Christmas Bauble Candle',
        description: `A Christmas bauble you don't hang on the tree – you light it. With a snowflake relief, in blue or gold.

Cast in plaster and painted by hand in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Afterwards the bauble stays on as a little box or Christmas decoration.

Ideal for Secret Santa, the Advent calendar or as table decor.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Colours: blue, gold
• Soy wax candle, scent of your choice (see below)
• Size: approx. 7 × 8 cm
• Soy wax: 40 g, burn time approx. 8 hours
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Boule de Noël',
        description: `Une boule de Noël qu'on n'accroche pas au sapin – on l'allume. Avec un relief de flocons de neige, en bleu ou en or.

Coulée en plâtre et peinte à la main en Suisse. La partie supérieure s'enlève : à l'intérieur, une bougie en cire de soja au parfum de votre choix. Ensuite, la boule reste comme petite boîte ou décoration de Noël.

Idéale pour un échange de cadeaux, un calendrier de l'Avent ou comme décoration de table.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Couleurs : bleu, or
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 7 × 8 cm
• Cire de soja : 40 g, durée de combustion env. 8 heures
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Weihnachtskugel-Kerze',
        description: `Eine Christbaumkugel, die man nicht an den Baum hängt, sondern anzündet. Mit Schneeflocken-Relief, in Blau oder Gold.

Gegossen aus Gips und von Hand bemalt in der Schweiz. Der obere Teil lässt sich abnehmen: darin steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Danach bleibt die Kugel als kleine Dose oder Weihnachtsdeko.

Ideal als Wichtelgeschenk, für den Adventskalender oder als Tischdeko.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Farben: Blau, Gold
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 7 × 8 cm
• Sojawachs: 40 g, Brenndauer ca. 8 Std.
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Новогодний шар»',
        description: `Ёлочный шар, который не вешают на ёлку, а зажигают. Со снежинками в рельефе, синий или золотой.

Отлит из гипса и расписан вручную в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Потом шар останется маленькой шкатулкой или ёлочным декором.

Отличный подарок для «Тайного Санты», адвент-календаря или украшение праздничного стола.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Цвета: синий, золотой
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 7 × 8 см
• Соевый воск: 40 г, время горения около 8 часов
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },

  {
    id:            'candle-mouse-king-red',
    category:      'candle',
    images:        [
      'images/products/candles/mouse_king_video.mp4',
      'images/products/candles/scenes/mouse-king-1b.webp',
      'images/products/candles/scenes/mouse-king-2b.webp',
      'images/products/candles/scenes/mouse-king-size-b.webp',
      'images/products/candles/mouse_king_making.mp4',
    ],
    price:         65.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 15 × 20 cm',
    translations: {
      en: {
        name: 'Mouse King Candle — Red',
        description: `The Mouse King from «The Nutcracker» – in a red uniform with golden buttons, a ruff and a crown. At 20 cm our largest piece and a real eye-catcher at Christmas.

Cast in plaster and painted by hand in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Afterwards the Mouse King stays on as a collector's figure.

For anyone who loves The Nutcracker, ballet or unusual Christmas decor.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 15 × 20 cm
• Soy wax: 120 g, burn time approx. 24 hours
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Roi des Souris — Rouge',
        description: `Le Roi des souris de «Casse-Noisette» – en uniforme rouge à boutons dorés, avec fraise et couronne. Avec ses 20 cm, notre plus grande pièce et un vrai point de mire à Noël.

Coulé en plâtre et peint à la main en Suisse. La partie supérieure s'enlève : à l'intérieur, une bougie en cire de soja au parfum de votre choix. Ensuite, le Roi des souris reste comme figurine de collection.

Pour tous ceux qui aiment Casse-Noisette, le ballet ou les décorations de Noël originales.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 15 × 20 cm
• Cire de soja : 120 g, durée de combustion env. 24 heures
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Mäusekönig-Kerze — Rot',
        description: `Der Mäusekönig aus dem «Nussknacker» – in roter Uniform mit goldenen Knöpfen, Halskrause und Krone. Mit 20 cm unser grösstes Stück und ein echter Blickfang zur Weihnachtszeit.

Gegossen aus Gips und von Hand bemalt in der Schweiz. Der obere Teil lässt sich abnehmen: darin steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Danach bleibt der Mäusekönig als Sammlerfigur.

Für alle, die den Nussknacker, das Ballett oder aussergewöhnliche Weihnachtsdeko lieben.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 15 × 20 cm
• Sojawachs: 120 g, Brenndauer ca. 24 Std.
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Мышиный Король» — Красный',
        description: `Мышиный король из «Щелкунчика» – в красном мундире с золотыми пуговицами, жабо и короной. 20 см в высоту – наша самая большая фигурка и главный акцент рождественского интерьера.

Отлит из гипса и расписан вручную в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Потом Мышиный король останется коллекционной фигуркой.

Для всех, кто любит «Щелкунчика», балет или необычный новогодний декор.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 15 × 20 см
• Соевый воск: 120 г, время горения около 24 часов
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },
  {
    id:            'candle-matryoshka',
    category:      'candle',
    images:        [
      'images/products/candles/scenes/nevalyashka-1.webp',
      'images/products/candles/scenes/nevalyashka-2.webp',
      'images/products/candles/scenes/nevalyashka-3.webp',
      'images/products/candles/scenes/nevalyashka-size.webp',
      'images/products/candles/matryoshka_making.mp4',
    ],
    price:         39.00,
    originalPrice: 45.00,
    onSale:        true,
    size: '≈ 10 × 15 cm',
    // In stock (owner's inventory 13.12.2026); everything beyond this is made to order (CONFIG.madeToOrderScents)
    stock: [
      { scent: 'lemongrass-ginger', qty: 4 },
      { scent: 'mulled-wine', qty: 3 },
      { scent: 'library', qty: 2 },
      { scent: 'winterwald', qty: 1 },
    ],
    translations: {
      en: {
        name: 'Roly-Poly Doll Candle',
        description: `Rosy cheeks, big blue eyes and a little heart on her cheek: our roly-poly doll is inspired by the much-loved toy of childhood.

Each doll is cast in plaster and painted by hand in Switzerland – so every one has her own expression. The top part lifts off: inside is a soy wax candle in the scent of your choice. Once it has burned down, the doll stays on as a keepsake box or winter decoration on the windowsill.

A warm, nostalgic gift for Christmas or a new home.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 10 × 15 cm
• Soy wax: 99 g, burn time approx. 20 hours
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Culbuto',
        description: `Joues roses, grands yeux bleus et un petit cœur sur la joue : notre culbuto s'inspire du jouet préféré de l'enfance.

Chaque poupée est coulée en plâtre et peinte à la main en Suisse – chacune a donc son propre visage. La partie supérieure s'enlève : à l'intérieur, une bougie en cire de soja au parfum de votre choix. Une fois consumée, la poupée reste comme boîte à trésors ou décoration d'hiver sur le rebord de fenêtre.

Un cadeau chaleureux et nostalgique pour Noël ou une pendaison de crémaillère.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 10 × 15 cm
• Cire de soja : 99 g, durée de combustion env. 20 heures
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Stehaufmännchen-Kerze',
        description: `Rosige Wangen, grosse blaue Augen und ein kleines Herz auf der Wange: unser Stehaufmännchen ist dem Spielzeug aus Kindertagen nachempfunden.

Jede Puppe wird in der Schweiz aus Gips gegossen und von Hand bemalt – darum hat jede ihren eigenen Gesichtsausdruck. Der obere Teil lässt sich abnehmen: darin steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Ist sie abgebrannt, bleibt die Puppe als Schatzdose oder Winterdeko auf der Fensterbank.

Ein warmes, nostalgisches Geschenk zu Weihnachten oder zum Einzug.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 10 × 15 cm
• Sojawachs: 99 g, Brenndauer ca. 20 Std.
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Неваляшка»',
        description: `Румяные щёки, большие голубые глаза и сердечко на щеке – наша неваляшка навеяна любимой игрушкой из детства.

Каждую куклу мы отливаем из гипса и расписываем вручную в Швейцарии, поэтому у каждой своё выражение лица. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Когда свеча догорит, неваляшка останется шкатулкой для сокровищ или зимним украшением подоконника.

Тёплый ностальгический подарок на Рождество или новоселье.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 10 × 15 см
• Соевый воск: 99 г, время горения около 20 часов
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },
  {
    id:            'candle-hyacinth',
    category:      'candle',
    images:        [
      'images/products/candles/photos/hyacinth-scene-1.webp',
      'images/products/candles/photos/hyacinth-scene-size.webp',
      'images/products/candles/hyacinth4.mp4',
    ],
    price:         29.00,
    originalPrice: null,
    onSale:        false,
    size: '≈ 6 × 9 cm',
    translations: {
      en: {
        name: 'Hyacinth Candle',
        description: `A hyacinth with dense, delicate clusters of blossoms – the first hello of spring for the windowsill, Easter table or bedside.

Cast in plaster and painted by hand in Switzerland. The top part lifts off: inside is a soy wax candle in the scent of your choice. Afterwards the hyacinth stays on as spring decor that never wilts.

A small gift for a birthday, for Easter or just because.

GOOD TO KNOW
• Plaster figure, hand-cast and hand-painted in Switzerland
• Top part lifts off as a lid
• Soy wax candle, scent of your choice (see below)
• Size: approx. 6 × 9 cm
• Every piece is one of a kind, small variations are part of its charm`,
      },
      fr: {
        name: 'Bougie Jacinthe',
        description: `Une jacinthe aux grappes de fleurs denses et délicates – le premier salut du printemps pour le rebord de fenêtre, la table de Pâques ou la table de chevet.

Coulée en plâtre et peinte à la main en Suisse. La partie supérieure s'enlève : à l'intérieur, une bougie en cire de soja au parfum de votre choix. Ensuite, la jacinthe reste comme décoration de printemps qui ne fane jamais.

Un petit cadeau pour un anniversaire, pour Pâques ou simplement pour faire plaisir.

BON À SAVOIR
• Figurine en plâtre, coulée et peinte à la main en Suisse
• La partie supérieure s'enlève comme un couvercle
• Bougie en cire de soja, parfum au choix (voir ci-dessous)
• Taille : env. 6 × 9 cm
• Chaque pièce est unique, de petites variations font partie de son charme`,
      },
      de: {
        name: 'Hyazinthen-Kerze',
        description: `Eine Hyazinthe mit dichten, zarten Blütendolden – der erste Frühlingsgruss für Fensterbank, Ostertisch oder Nachttisch.

Gegossen aus Gips und von Hand bemalt in der Schweiz. Der obere Teil lässt sich abnehmen: darin steckt eine Kerze aus Sojawachs mit dem Duft Ihrer Wahl. Danach bleibt die Hyazinthe als Frühlingsdeko, die nie verblüht.

Ein kleines Geschenk zum Geburtstag, zu Ostern oder einfach so.

GUT ZU WISSEN
• Gipsfigur, von Hand gegossen und bemalt in der Schweiz
• Oberer Teil als abnehmbarer Deckel
• Kerze aus Sojawachs, Duft nach Wahl (siehe unten)
• Grösse: ca. 6 × 9 cm
• Jedes Stück ist ein Unikat, kleine Abweichungen gehören dazu`,
      },
      ru: {
        name: 'Свеча «Гиацинт»',
        description: `Гиацинт с пышными нежными соцветиями – первый привет весны для подоконника, пасхального стола или прикроватной тумбочки.

Отлит из гипса и расписан вручную в Швейцарии. Верхняя часть снимается, а внутри – свеча из соевого воска с ароматом на ваш выбор. Потом гиацинт останется весенним украшением, которое никогда не завянет.

Небольшой подарок на день рождения, на Пасху или просто так.

ПОЛЕЗНО ЗНАТЬ
• Гипсовая фигурка, отлита и расписана вручную в Швейцарии
• Верхняя часть снимается как крышка
• Свеча из соевого воска, аромат на выбор (см. ниже)
• Размер: ок. 6 × 9 см
• Каждая фигурка уникальна, небольшие отличия неизбежны`,
      },
    },
  },

  // ── ADD NEW PRODUCTS BELOW ────────────────────────────────────────────
  //
  // {
  //   id:            'dragon-kit-1',
  //   category:      'dragon',
  //   images:        ['images/dragon1.webp', 'images/dragon2.webp'],
  //   price:         9.00,
  //   originalPrice: null,
  //   onSale:        false,
  //   translations: {
  //     en: { name: 'Dragon Kit', description: '...' },
  //     fr: { name: 'Kit Dragon', description: '...' },
  //     de: { name: 'Drachen-Set', description: '...' },
  //   },
  // },

];
