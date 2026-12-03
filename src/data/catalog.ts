export type MachineSpecification = {
  key: string;
  label: string;
  value: string;
  unit: string;
};

export type InjectionMachine = {
  slug: string;
  name: string;
  size: string;
  series: "SXII" | "SXIII";
  controller: "V50" | "V70";
  image: string;
  description: string;
  sourceUrl: string;
  specificationPdf: string | null;
  specifications: MachineSpecification[];
};

export const manufacturerSource = "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/";
// Metric values transcribed from the French Shibaura pages, checked 2026-12-03.
export const machines: InjectionMachine[] = [
  {
    "slug": "ec30sxiiv50",
    "name": "EC30SXIIV50",
    "size": "Petit tonnage",
    "series": "SXII",
    "controller": "V50",
    "image": "/images/machines/ec30sxiiv50.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXII, équipée du contrôleur V50.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec30sxiiv50/",
    "specificationPdf": "https://shibaura-machine.ca/media/a5wnpsx2/ec30sxii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "30",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "320 x 290",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "440 x 420",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "13 to 45",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec55sxiiiv70",
    "name": "EC55SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec55sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec55sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/bzzlfnyc/ec55sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "50",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "410 x 360",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "510 x 460",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "29 to 63",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec85sxiiiv70",
    "name": "EC85SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec85sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec85sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/vclhdw2l/ec85sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "75",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "410 x 360",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "580 x 530",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "35 to 120",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec110sxiiiv70",
    "name": "EC110SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec110sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec110sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/t1fpazp2/ec110sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "100",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "460 x 410",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "660 x 610",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "72 to 230",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec140sxiiiv70",
    "name": "EC140SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec140sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec140sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/tcljjbmu/ec140sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "130",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "510 x 460",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "720 x 670",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "72 to 230",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec200sxiiiv70",
    "name": "EC200SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec200sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec200sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/1qyloebg/ec200sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "180",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "560 x 510",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "790 x 740",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "145 to 437",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec250sxiiiv70",
    "name": "EC250SXIIIV70",
    "size": "Petit tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec250sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec250sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/ghngl3ci/ec250sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "230",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "610 x 560",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "880 x 830",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "145 to 1063",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec310sxiiiv70",
    "name": "EC310SXIIIV70",
    "size": "Moyen tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec310sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec310sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/v2ej3v1o/ec310sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "280",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "730 x 660",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1030 x 960",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "365 to 1063",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec390sxiiiv70",
    "name": "EC390SXIIIV70",
    "size": "Moyen tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec390sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec390sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/edvjgbml/ec390sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "350",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "820 x 740",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1110 x 1030",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "365 to 1610",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec500sxiiiv70",
    "name": "EC500SXIIIV70",
    "size": "Moyen tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec500sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec500sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/ju5fggrl/ec500sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "450",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "870 x 810",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1230 x 1160",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "542 to 2190",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec610sxiiiv70",
    "name": "EC610SXIIIV70",
    "size": "Moyen tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec610sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec610sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/x12bvjjl/ec610sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "550",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "970 x 910",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1365 x 1300",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "1230 to 3542",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec720sxiiiv70",
    "name": "EC720SXIIIV70",
    "size": "Fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec720sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec720sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/lokgs1tc/ec720sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "650",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "1060 x 960",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1500 x 1400",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "2900 to 5200",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec950sxiiiv70",
    "name": "EC950SXIIIV70",
    "size": "Fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec950sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec950sxiiiv70/",
    "specificationPdf": null,
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "850",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "1320 x 1320",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1790 x 1790",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "2900 to 7141",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec1100sxiiiv70",
    "name": "EC1100SXIIIV70",
    "size": "Fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec1100sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec1100sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/k00p4gzs/ec1100sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "1000",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "1300 х 1300",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "1790 x 1790",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "2898 to 5198",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec1450sxiiiv70",
    "name": "EC1450SXIIIV70",
    "size": "Très fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec1450sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec1450sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/3xcf2kll/ec1450sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "1300",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "1400 x 1400",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "2000 x 2000",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "6044 to 10900",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec1950sxiiiv70",
    "name": "EC1950SXIIIV70",
    "size": "Très fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec1950sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec1950sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/hhrpzazm/ec1950sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "1800",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "1850 x 1660",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "2600 x 2350",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "6044 to 10900",
        "unit": "g"
      }
    ]
  },
  {
    "slug": "ec2750sxiiiv70",
    "name": "EC2750SXIIIV70",
    "size": "Très fort tonnage",
    "series": "SXIII",
    "controller": "V70",
    "image": "/images/machines/ec2750sxiiiv70.jpg",
    "description": "Machine de moulage par injection entièrement électrique de la série SXIII, équipée du contrôleur V70.",
    "sourceUrl": "https://shibaura-machine.ca/fr/machines-de-moulage-par-injection/les-specifications/machines-entierement-electriques/sxiii/ec2750sxiiiv70/",
    "specificationPdf": "https://shibaura-machine.ca/media/2u0fn13x/ec2750sxiii_spec-sheet_03-26-2020.pdf",
    "specifications": [
      {
        "key": "tonnage",
        "label": "Tonnage",
        "value": "2500",
        "unit": "Tonnes métriques"
      },
      {
        "key": "tieBars",
        "label": "Distance entre les colonnes (H x V)",
        "value": "2145 x 1795",
        "unit": "mm"
      },
      {
        "key": "platens",
        "label": "Dimensions du plateau (H x V)",
        "value": "3000 x 2350",
        "unit": "mm"
      },
      {
        "key": "injection",
        "label": "Capacité d’injection (PS)",
        "value": "10890 to 14230",
        "unit": "g"
      }
    ]
  }
];

export const materialGroups = [
  {
    id: "commodite",
    label: "Matières de commodité",
    shortLabel: "Commodité",
    description:
      "Les familles essentielles pour vos besoins de transformation.",
  },
  {
    id: "plastiques-techniques",
    label: "Matières techniques",
    shortLabel: "Techniques",
    description:
      "Des polymères techniques pour les exigences de vos applications industrielles.",
  },
] as const;

type Material = {
  id: string;
  category: (typeof materialGroups)[number]["id"];
  code: string;
  name: string;
  types?: string;
  description?: string;
  uses?: string;
};

export const materials: Material[] = [
  {
    id: "polyethylene",
    category: "commodite",
    code: "PE",
    name: "Polyéthylène",
    types: "PEHD, PEBD, PEBDL",
    description:
      "Des solutions pour le soufflage, l’extrusion et l’injection. Le grade se choisit selon la rigidité, la fluidité et l’usage de la pièce.",
    uses: "Films, contenants, pièces injectées",
  },
  {
    id: "polypropylene",
    category: "commodite",
    code: "PP",
    name: "Polypropylène",
    types: "Homopolymères et copolymères",
    description:
      "Du choix du grade à vos besoins d’approvisionnement, nous vous accompagnons dans vos applications en polypropylène.",
    uses: "Emballages, pièces techniques, biens de consommation",
  },
  {
    id: "pet",
    category: "commodite",
    code: "PET",
    name: "Polyéthylène téréphtalate",
    types: "Grades selon application",
    description:
      "Des résines pour les projets d’emballage et de transformation exigeant transparence et tenue mécanique, selon le grade retenu.",
    uses: "Préformes, bouteilles, emballages",
  },
  {
    id: "pvc",
    category: "commodite",
    code: "PVC",
    name: "Polychlorure de vinyle",
    types: "Grades selon application",
    description:
      "Des grades de PVC pour vos procédés de transformation, sélectionnés en fonction de l’usage final et des propriétés attendues.",
  },
  {
    id: "pa6-pa66",
    category: "plastiques-techniques",
    code: "PA6 / PA66",
    name: "Polyamides",
  },
  {
    id: "pps-ppa",
    category: "plastiques-techniques",
    code: "PPS / PPA",
    name: "PPS et PPA",
  },
  {
    id: "pbt-pet",
    category: "plastiques-techniques",
    code: "PBT / PET",
    name: "Polyesters techniques",
  },
  {
    id: "abs",
    category: "plastiques-techniques",
    code: "ABS",
    name: "Acrylonitrile butadiène styrène",
  },
  {
    id: "pc-abs",
    category: "plastiques-techniques",
    code: "PC / ABS",
    name: "Alliages PC/ABS",
  },
  {
    id: "gpps",
    category: "plastiques-techniques",
    code: "GPPS",
    name: "Polystyrène cristal",
  },
  {
    id: "hips",
    category: "plastiques-techniques",
    code: "HIPS",
    name: "Polystyrène choc",
  },
  {
    id: "san",
    category: "plastiques-techniques",
    code: "SAN",
    name: "Styrène acrylonitrile",
  },
  {
    id: "tpv",
    category: "plastiques-techniques",
    code: "TPV",
    name: "Élastomères thermoplastiques vulcanisés",
  },
];
export const sectors = [
  {
    name: "Automobile & mobilité",
    image: "/images/application-automotive-factory.jpg",
    imageAlt:
      "Robots assemblant une carrosserie sur une chaîne de production automobile",
    imagePosition: "50% 52%",
    text: "Pièces techniques, composants fonctionnels et exigences de répétabilité.",
  },
  {
    name: "Emballage & consommation",
    image: "/images/application-packaging-line.jpg",
    imageAlt:
      "Bouteille en plastique sur un convoyeur de conditionnement en usine",
    imagePosition: "40% 48%",
    text: "Choix du procédé et de la matière selon la géométrie, l’usage et les cadences visées.",
  },
  {
    name: "Industrie & pièces techniques",
    image: "/images/application-components-factory.jpg",
    imageAlt: "Outil de fraisage usinant une pièce métallique en atelier",
    imagePosition: "48% 65%",
    text: "Des projets soumis à des contraintes mécaniques, thermiques et dimensionnelles.",
  },
];
