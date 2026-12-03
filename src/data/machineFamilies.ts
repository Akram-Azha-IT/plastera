export const machineFamilies = [
  {
    slug: "injection-plastique",
    title: "Moulage par injection",
    shortTitle: "Injection",
    image: "/images/shibaura-injection.jpg",
    alt: "Outillage de moulage par injection Shibaura Machine",
    intro: "Transformer le polymère en pièce finie.",
    description:
      "Des presses à injecter entièrement électriques pour la production de pièces techniques, d’emballages et de biens de consommation.",
    source: "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/",
    sourceLabel: "Gamme injection Shibaura Machine",
    ranges: [
      {
        name: "Presses entièrement électriques EC-SXIII",
        description:
          "Des presses définies par leur force de fermeture et leur unité d’injection. Le choix tient compte de la matière, du moule et des pièces à produire.",
      },
      {
        name: "Commande INJECTVISOR V70",
        description:
          "Un système de commande pour le réglage des paramètres de moulage et le suivi de la production.",
      },
    ],
    needs:
      "Matière, masse et géométrie des pièces, nombre d’empreintes, dimensions du moule et temps de cycle visé.",
  },
  {
    slug: "fonderie-sous-pression",
    title: "Moulage sous pression",
    shortTitle: "Fonderie",
    image: "/images/shibaura-die-casting.jpg",
    alt: "Équipement de fonderie sous pression Shibaura Machine",
    intro: "Donner forme aux alliages métalliques.",
    description:
      "Des machines à couler sous pression à chambre froide pour la production de pièces en alliages d’aluminium ou de magnésium.",
    source: "https://shibaura-machine.com/die-casting-machines/",
    sourceLabel: "Gamme fonderie Shibaura Machine",
    ranges: [
      {
        name: "Machines de petit tonnage",
        description:
          "Des machines à couler sous pression pour les applications de petit tonnage.",
      },
      {
        name: "Machines de moyen tonnage",
        description:
          "Des machines à couler sous pression sélectionnées selon l’alliage, le moule et les exigences de production.",
      },
      {
        name: "Machines de fort tonnage",
        description:
          "Des solutions pour les projets nécessitant une force de fermeture et un volume d’injection plus importants.",
      },
      {
        name: "Série E",
        description:
          "Les machines à couler sous pression de la série E pour vos applications industrielles.",
      },
    ],
    needs:
      "Alliage, dimensions et masse de la pièce, empreintes, outillage et cadence attendue.",
  },
  {
    slug: "machines-outils",
    title: "Machines-outils",
    shortTitle: "Usinage",
    image: "/images/shibaura-machine-tools.jpg",
    alt: "Opération d’usinage sur machine-outil Shibaura Machine",
    intro: "L’exigence de précision, dans la matière.",
    description:
      "Alésage, tournage et centres d’usinage : les technologies Shibaura Machine pour vos pièces et vos outillages de précision.",
    source: "https://shibaura-machine.com/machine-tools/",
    sourceLabel: "Gamme machines-outils Shibaura Machine",
    ranges: [
      {
        name: "Aléseuses horizontales",
        description:
          "Des aléseuses horizontales pour l’alésage et l’usinage de vos pièces industrielles.",
      },
      {
        name: "Tours verticaux",
        description:
          "Une architecture verticale pour vos opérations de tournage et d’alésage.",
      },
      {
        name: "Centres d’usinage à portique",
        description:
          "Des architectures à double colonne pour les projets de pièces et d’outillages de grandes dimensions.",
      },
      {
        name: "Centres d’usinage horizontaux",
        description:
          "Des centres d’usinage horizontaux pour les opérations et l’organisation de votre production.",
      },
      {
        name: "Centres d’usinage de haute précision",
        description:
          "Une gamme destinée aux applications d’usinage aux exigences de précision élevées.",
      },
    ],
    needs:
      "Plan de pièce, matière, dimensions, opérations, tolérances et organisation de la production.",
  },
  {
    slug: "robotique-industrielle",
    title: "Robotique industrielle",
    shortTitle: "Robotique",
    image: "/images/shibaura-robotics.jpg",
    alt: "Robot industriel Shibaura Machine TV800 en application",
    intro: "Le geste juste, au cœur de votre ligne.",
    description:
      "Robots SCARA, polyarticulés et cartésiens pour la manipulation de pièces et l’automatisation de votre atelier.",
    source: "https://www.tmrobotics.com/",
    sourceLabel: "Robotique Shibaura Machine avec TM Robotics",
    ranges: [
      {
        name: "Robots SCARA",
        description:
          "Des robots SCARA pour vos opérations de manipulation et d’assemblage.",
      },
      {
        name: "Robots à six axes",
        description:
          "Des robots polyarticulés à six axes pour la manutention, l’assemblage et le chargement de machines.",
      },
      {
        name: "Robots cartésiens",
        description:
          "Des robots à mouvements linéaires pour le transfert et la manipulation de vos pièces.",
      },
    ],
    needs:
      "Tâche à automatiser, charge utile, portée, trajectoire, temps de cycle et interfaces de la ligne.",
  },
];

// References published in the French Canadian SXIII catalogue, checked 2026-12-03.
// EC30SXIIV50 remains an SXII machine with a V50 controller.
export const injectionLineupSource = "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/";
export const injectionModelGroups = [
  {
    "label": "Petit tonnage",
    "models": [
      "EC30SXIIV50",
      "EC55SXIIIV70",
      "EC85SXIIIV70",
      "EC110SXIIIV70",
      "EC140SXIIIV70",
      "EC200SXIIIV70",
      "EC250SXIIIV70"
    ]
  },
  {
    "label": "Moyen tonnage",
    "models": [
      "EC310SXIIIV70",
      "EC390SXIIIV70",
      "EC500SXIIIV70",
      "EC610SXIIIV70"
    ]
  },
  {
    "label": "Fort tonnage",
    "models": [
      "EC720SXIIIV70",
      "EC950SXIIIV70",
      "EC1100SXIIIV70"
    ]
  },
  {
    "label": "Très fort tonnage",
    "models": [
      "EC1450SXIIIV70",
      "EC1950SXIIIV70",
      "EC2750SXIIIV70"
    ]
  }
];
