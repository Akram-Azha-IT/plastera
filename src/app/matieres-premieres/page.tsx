import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import IndustrialPage from "@/components/IndustrialPage";
import MaterialExplorer from "@/components/MaterialExplorer";
import s from "./materials.module.css";

export const metadata = {
  title: "Matières premières plasturgie en France | Plastera",
  description:
    "Matières de commodité : PE, PP, PET, PVC. Matières techniques : PA6, PA66, PPS, PPA, PBT, PET, ABS, PC/ABS, GPPS, HIPS, SAN et TPV. Sélection selon votre application.",
};

export default function Page() {
  return (
    <IndustrialPage
      theme="materials"
      eyebrow="Matières premières pour la plasturgie"
      title="La bonne matière."
      accent="Pour votre production."
      description="Des commodités aux polymères techniques, nous vous accompagnons dans le choix du grade et l’approvisionnement de vos matières premières."
      image="/images/materials-editorial.png"
      position="65% 55%"
      mobilePosition="65% 60%"
      action="Découvrir les familles"
      contentId="catalogue"
    >
      <div className={"shell " + s.content}>
        <MaterialExplorer />
        <section className={s.project} aria-labelledby="material-project-title">
          <div>
            <span className="eyebrow">
              Votre application donne la direction
            </span>
            <h2 id="material-project-title">
              Le grade adapté à votre cahier des charges.
            </h2>
            <p>
              Procédé, propriétés recherchées et volumes : notre équipe vous
              accompagne dans votre sélection et votre approvisionnement.
            </p>
          </div>
          <Link href="/contact?type=matiere" className="button button-dark">
            Parler de mon besoin matière{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </IndustrialPage>
  );
}
