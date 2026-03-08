const DIABLO_VERSIONS = [
  {
    id: "diablo1",
    title: "Diablo",
    year: 1996,
    developer: "Blizzard North",
    platforms: ["PC", "Mac", "PlayStation"],
    icon: "🔥",
    description:
      "Le jeu original qui a fondé la licence. Descendez dans les profondeurs du donjon sous la ville de Tristram pour affronter le Seigneur de la Terreur.",
    acts: 1,
    maps: [
      {
        id: "d1_tristram",
        name: "Tristram",
        type: "Ville",
        description:
          "La ville maudite de Tristram, point de départ de l'aventure. Seuls quelques survivants y errent encore.",
      },
      {
        id: "d1_cathedral",
        name: "Cathédrale",
        type: "Donjon",
        description:
          "Les niveaux 1 à 4. La cathédrale abandonnée qui cache l'entrée du donjon menant aux profondeurs de l'enfer.",
      },
      {
        id: "d1_catacombs",
        name: "Catacombes",
        type: "Donjon",
        description:
          "Les niveaux 5 à 8. Des galeries souterraines infestées de morts-vivants et de démons.",
      },
      {
        id: "d1_caves",
        name: "Grottes",
        type: "Donjon",
        description:
          "Les niveaux 9 à 12. Des cavernes naturelles envahies par les forces des Enfers.",
      },
      {
        id: "d1_hell",
        name: "L'Enfer",
        type: "Donjon",
        description:
          "Les niveaux 13 à 16. Le repaire de Diablo lui-même, au plus profond des Enfers.",
      },
    ],
  },
  {
    id: "diablo2",
    title: "Diablo II",
    year: 2000,
    developer: "Blizzard North",
    platforms: ["PC", "Mac"],
    icon: "💀",
    description:
      "Suite du jeu original. Pourchassez le Seigneur des Enfers à travers quatre actes épiques, de Tristram jusqu'aux déserts de l'Acte II et au-delà.",
    acts: 4,
    maps: [
      {
        id: "d2_rogue_encampment",
        name: "Camp des Renégatesses",
        type: "Ville / Acte I",
        description:
          "Le camp de base de l'Acte I, situé dans les plaines sauvages de l'Ouest. Refuge des Renégatesses.",
      },
      {
        id: "d2_cold_plains",
        name: "Plaines Froides",
        type: "Zone extérieure / Acte I",
        description:
          "Des plaines glaciales hantées par des démons. Contient la grotte de la Caverne Froide.",
      },
      {
        id: "d2_tristram",
        name: "Tristram",
        type: "Zone secrète / Acte I",
        description:
          "Les ruines de la ville de Tristram, accessible via un portail rouge. Aïden doit être sauvé.",
      },
      {
        id: "d2_lut_gholein",
        name: "Lut Gholein",
        type: "Ville / Acte II",
        description:
          "Cité marchande du désert de l'Acte II. Point de départ de la quête vers la Tombe de Tal Rasha.",
      },
      {
        id: "d2_kurast",
        name: "Quais de Kurast",
        type: "Ville / Acte III",
        description:
          "La cité corrompue de Kurast dans les jungles tropicales. Infestée par la corruption du Prime Evil.",
      },
      {
        id: "d2_pandemonium",
        name: "Forteresse du Pandémonium",
        type: "Zone / Acte IV",
        description:
          "La forteresse céleste envahie par les forces des Enfers. Mephisto et Diablo y règnent.",
      },
    ],
  },
  {
    id: "diablo2lod",
    title: "Diablo II: Lord of Destruction",
    year: 2001,
    developer: "Blizzard North",
    platforms: ["PC", "Mac"],
    icon: "⚡",
    description:
      "Extension de Diablo II ajoutant un cinquième acte dans les Hautes Steppes d'Harrogath, deux nouvelles classes (Assassin, Druide) et du contenu de fin de jeu.",
    acts: 5,
    maps: [
      {
        id: "d2lod_harrogath",
        name: "Harrogath",
        type: "Ville / Acte V",
        description:
          "La dernière ville humaine au pied du Mont Arreat. Les Barbares y résistent à l'assaut de Baal.",
      },
      {
        id: "d2lod_bloody_foothills",
        name: "Contreforts Sanglants",
        type: "Zone / Acte V",
        description:
          "Les environs montagneux autour d'Harrogath, jonchés de cadavres de barbares tombés au combat.",
      },
      {
        id: "d2lod_arreat_plateau",
        name: "Plateau d'Arreat",
        type: "Zone / Acte V",
        description:
          "Les plateaux enneigés menant au sommet du Mont Arreat, gardés par les sbires de Baal.",
      },
      {
        id: "d2lod_worldstone_keep",
        name: "Enceinte de la Pierre du Monde",
        type: "Donjon / Acte V",
        description:
          "Le cœur du Mont Arreat abritant la Pierre du Monde. Lieu du combat final contre Baal.",
      },
    ],
  },
  {
    id: "diablo2r",
    title: "Diablo II: Resurrected",
    year: 2021,
    developer: "Vicarious Visions / Blizzard Entertainment",
    platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X/S", "Switch"],
    icon: "✨",
    description:
      "Remaster HD de Diablo II et Lord of Destruction avec graphismes modernes (4K, 60fps), tout en conservant le gameplay et les données originales.",
    acts: 5,
    maps: [
      {
        id: "d2r_rogue_encampment",
        name: "Camp des Renégatesses",
        type: "Ville / Acte I",
        description:
          "Le Camp des Renégatesses revisité avec des graphismes entièrement remastérisés en 4K.",
      },
      {
        id: "d2r_stony_field",
        name: "Champ de Pierres",
        type: "Zone / Acte I",
        description:
          "Un champ parsemé de menhirs mystérieux. Le portail vers Tristram s'y ouvre.",
      },
      {
        id: "d2r_tal_rasha_tomb",
        name: "Tombe de Tal Rasha",
        type: "Donjon / Acte II",
        description:
          "Les sept tombes de Tal Rasha dans le désert, l'une d'elles contenant le sorcier emprisonné.",
      },
      {
        id: "d2r_travincal",
        name: "Travincal",
        type: "Zone / Acte III",
        description:
          "Temple du Conseil, gardé par les membres corrompus du Khalim. Accès aux Catacombes de Kurast.",
      },
    ],
  },
  {
    id: "diablo3",
    title: "Diablo III",
    year: 2012,
    developer: "Blizzard Entertainment",
    platforms: ["PC", "Mac", "PS3", "PS4", "Xbox 360", "Xbox One", "Switch"],
    icon: "🌋",
    description:
      "Le troisième opus principal de la saga. Un ange déchu s'écrase sur la Nouvelle Tristram, déclenchant une invasion démonique. Inclus les extensions Reaper of Souls et Rise of the Necromancer.",
    acts: 4,
    maps: [
      {
        id: "d3_new_tristram",
        name: "Nouvelle Tristram",
        type: "Ville / Acte I",
        description:
          "Ville reconstruite près des ruines de l'ancienne Tristram. Voisine du Cimetière de la Vieille Cathédrale.",
      },
      {
        id: "d3_cathedral",
        name: "Cathédrale",
        type: "Donjon / Acte I",
        description:
          "La cathédrale en ruines infestée de morts-vivants et de démons. Plusieurs niveaux à explorer.",
      },
      {
        id: "d3_caldeum",
        name: "Caldeum",
        type: "Ville / Acte II",
        description:
          "Joyau de l'Empire de Kéjistan, la cité commerciale la plus riche du monde. Sous l'emprise de Belial.",
      },
      {
        id: "d3_bastion_keep",
        name: "Forteresse Bastion",
        type: "Zone / Acte III",
        description:
          "Dernière grande forteresse humaine défendant contre les hordes d'Azmodan qui envahissent l'Arreat.",
      },
      {
        id: "d3_silver_spire",
        name: "Flèche d'Argent",
        type: "Zone / Acte IV",
        description:
          "Les hauteurs célestes du Havre des Anges, sanctuaire angélique envahi par Diablo.",
      },
      {
        id: "d3_westmarch",
        name: "Westmarch",
        type: "Ville / Acte V (RoS)",
        description:
          "Grande cité humaine de l'Acte V (Reaper of Souls), assiégée par Malthael l'Ange de la Mort.",
      },
    ],
  },
  {
    id: "diablo4",
    title: "Diablo IV",
    year: 2023,
    developer: "Blizzard Entertainment",
    platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X/S"],
    icon: "🩸",
    description:
      "Le quatrième opus principal, en monde ouvert. Lilith, la Fille de la Haine, est ressuscitée sur Sanctuaire. Le jeu propose un monde ouvert avec cinq grandes régions et des saisons régulières.",
    acts: 6,
    maps: [
      {
        id: "d4_fractured_peaks",
        name: "Cimes Fracturées",
        type: "Région",
        description:
          "Montagnes enneigées et austères où débute l'aventure. Peuplées de cultistes et de morts-vivants. Ville principale : Kyovashad.",
      },
      {
        id: "d4_scosglen",
        name: "Scosglen",
        type: "Région",
        description:
          "Forêts celtiques brumeuses du nord-ouest, territoire des Druides et des druidesses d'Umbaru.",
      },
      {
        id: "d4_dry_steppes",
        name: "Steppes Arides",
        type: "Région",
        description:
          "Désert rocailleux et terres désolées au centre de Sanctuaire. Factions rivales et bandits s'y affrontent.",
      },
      {
        id: "d4_kehjistan",
        name: "Kéjistan",
        type: "Région",
        description:
          "Terres orientales arides, berceau de la magie et siège de l'Église de Lucion. Vestiges d'une civilisation ancienne.",
      },
      {
        id: "d4_hawezar",
        name: "Hawezar",
        type: "Région",
        description:
          "Marécages empoisonnés du sud, domaine de Lilith. Serpents géants, magie vénéneuse et ruines maudites.",
      },
      {
        id: "d4_nahantu",
        name: "Nahantu",
        type: "Région (Extension)",
        description:
          "Région de jungle introduite dans l'extension Vessel of Hatred (2024). Territoire des Unama et terrain de chasse de Mephisto.",
      },
    ],
  },
];
