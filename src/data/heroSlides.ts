export const heroSlides = [
  {
    id: "injection",
    nav: "Injection",
    label: "Presses à injecter Shibaura Machine",
    title: "Presses à injecter",
    accent: "entièrement électriques.",
    description:
      "Les presses à injecter entièrement électriques EC-SXIII associent une unité de fermeture à genouillères et une unité d’injection à entraînement électrique.",
    details: [
      {
        label: "À l’image",
        value: "Atelier d’injection équipé de presses Shibaura",
      },
      {
        label: "Votre projet",
        value: "Du choix de la presse à son équipement",
      },
    ],
    image: "/images/hero-injection-production.jpg",
    visual: "machine",
    position: "64% 50%",
    mobilePosition: "67% 42%",
    href: "/machines?famille=injection-plastique",
    action: "Découvrir les presses à injecter",
  },
  {
    id: "robotique",
    nav: "Robotique",
    label: "Robots industriels Shibaura Machine",
    title: "Automatiser",
    accent: "vos opérations.",
    description:
      "Des robots SCARA, articulés et cartésiens pour la manutention, l’assemblage et le chargement de vos équipements.",
    details: [
      { label: "À l’image", value: "Robots SCARA Shibaura, série THE" },
      { label: "Applications", value: "Manipulation, assemblage, chargement" },
    ],
    image: "/images/hero-robotics-cell.jpg",
    visual: "robot",
    position: "68% 50%",
    mobilePosition: "72% 45%",
    href: "/machines?famille=robotique-industrielle",
    action: "Découvrir les robots industriels",
  },
  {
    id: "polymere",
    nav: "Matières",
    label: "Matières premières pour la plasturgie",
    title: "Polymères",
    accent: "pour vos pièces.",
    description:
      "Des matières de commodité aux polymères techniques, nous sélectionnons avec vous les grades adaptés à votre procédé et aux exigences de vos pièces.",
    details: [
      { label: "Commodité", value: "PE, PP, PET, PVC" },
      {
        label: "Techniques",
        value: "PA6 / PA66, ABS, PC / ABS et autres familles",
      },
    ],
    image: "/images/hero-polypropylene.jpg",
    visual: "material",
    position: "60% 55%",
    mobilePosition: "67% 50%",
    href: "/matieres-premieres",
    action: "Parcourir les matières premières",
  },
] as const;
