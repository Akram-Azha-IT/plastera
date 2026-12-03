import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, Download } from "lucide-react";
import { machines } from "@/data/catalog";
import MachineSpecifications from "@/components/MachineSpecifications";
import s from "./machine.module.css";

export function generateStaticParams() {
  return machines.map((machine) => ({ slug: machine.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const machine = machines.find((item) => item.slug === slug);
  return {
    title: machine ? machine.name + " | Plastera" : "Machine non trouvée",
    description: machine?.description,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const machine = machines.find((item) => item.slug === slug);
  if (!machine) notFound();

  return (
    <div className={"shell " + s.page}>
      <Link href="/machines#catalogue-machines" className={s.back}>
        <ArrowLeft size={16} aria-hidden="true" /> Toutes les machines
      </Link>
      <div className={s.overview}>
        <div className={s.visual}>
          <Image
            src={machine.image}
            alt={"Machine de moulage par injection Shibaura " + machine.name}
            fill
            preload
            sizes="(max-width: 800px) 100vw, 50vw"
            className={s.photo}
          />
        </div>
        <div className={s.intro}>
          <span className="eyebrow">Machines entièrement électriques</span>
          <h1>{machine.name}</h1>
          <p>{machine.description}</p>
          <div className={s.tags}>
            <span>Série {machine.series}</span>
            <span>Contrôleur {machine.controller}</span>
          </div>
          <Link className="button button-dark" href={"/contact?machine=" + encodeURIComponent(machine.name)}>
            Parler de ce modèle <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <section className={s.technical} aria-labelledby="specifications-title">
        <header>
          <span className="eyebrow">Les spécifications</span>
          <h2 id="specifications-title">Les caractéristiques de votre machine.</h2>
          <p>Valeurs métriques publiées par Shibaura Machine pour le modèle {machine.name}.</p>
        </header>
        <MachineSpecifications machine={machine} />
        <p className={s.note}>
          La capacité d’injection est exprimée en grammes de polystyrène (PS).
          La plage indiquée dépend de la configuration de l’unité d’injection.
        </p>
        <div className={s.documents}>
          {machine.specificationPdf && (
            <a href={machine.specificationPdf} target="_blank" rel="noopener noreferrer">
              <Download size={18} aria-hidden="true" /> Spécifications (PDF)
            </a>
          )}
          <a href={machine.sourceUrl} target="_blank" rel="noopener noreferrer">
            Fiche Shibaura en français <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
