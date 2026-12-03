"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { materialGroups, materials } from "@/data/catalog";
import { resolveMaterialSelection } from "@/lib/materialSelection";
import s from "@/app/matieres-premieres/materials.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function MaterialExplorer() {
  const root = useRef<HTMLElement>(null);
  const [activeFamily, setActiveFamily] = useState<string>(
    materialGroups[0].id,
  );
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const restore = () => {
      const fragment = window.location.hash;
      const material = resolveMaterialSelection(materials, fragment);
      if (!material) {
        setSelectedMaterial(null);
        return;
      }
      const familyLink = materialGroups.some(
        (family) => "#" + family.id === fragment,
      );
      setActiveFamily(material.category);
      setSelectedMaterial(familyLink ? null : material.id);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document
          .getElementById(familyLink ? material.category : material.id)
          ?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    };
    restore();
    window.addEventListener("hashchange", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActiveFamily(entry.target.id);
      },
      { rootMargin: "-120px 0px -50% 0px", threshold: 0 },
    );
    node
      .querySelectorAll("[data-material-family]")
      .forEach((family) => observer.observe(family));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        node
          .querySelectorAll<HTMLElement>("[data-material-family]")
          .forEach((family) => {
            gsap.from(family.querySelectorAll("[data-material-card]"), {
              y: 18,
              opacity: 0,
              duration: 0.5,
              stagger: 0.035,
              ease: "power3.out",
              scrollTrigger: { trigger: family, start: "top 95%", once: true },
            });
          });
      }, node);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    if (window.location.hash !== "#" + id)
      window.history.pushState(null, "", "#" + id);
    setActiveFamily(id);
    setSelectedMaterial(null);
    document.getElementById(id + "-title")?.focus({ preventScroll: true });
    document.getElementById(id)?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  return (
    <section
      ref={root}
      id="material-library"
      className={s.explorer}
      aria-labelledby="catalogue-title"
    >
      <header className={s.intro}>
        <span className="eyebrow">Notre offre matières</span>
        <h2 id="catalogue-title">Deux familles. Votre matière.</h2>
        <p>
          Les essentiels de la transformation et les polymères techniques,
          réunis pour votre production.
        </p>
      </header>
      <nav className={s.familyNav} aria-label="Familles de matières">
        {materialGroups.map((family) => (
          <a
            key={family.id}
            href={"#" + family.id}
            aria-current={activeFamily === family.id ? "location" : undefined}
            onClick={(event) => navigate(event, family.id)}
          >
            {family.shortLabel}
          </a>
        ))}
      </nav>
      {materialGroups.map((family) => (
        <section
          key={family.id}
          id={family.id}
          className={s.family}
          data-material-family
          data-tone={family.id === "commodite" ? "essential" : "technical"}
          aria-labelledby={family.id + "-title"}
        >
          <header className={s.familyHeader}>
            <h3 id={family.id + "-title"} tabIndex={-1}>
              {family.label}
            </h3>
            <p>{family.description}</p>
          </header>
          <div className={s.materialGrid}>
            {materials
              .filter((material) => material.category === family.id)
              .map((material) => (
                <article
                  key={material.id}
                  id={material.id}
                  className={s.materialCard}
                  data-material-card
                  data-selected={selectedMaterial === material.id}
                >
                  <Link
                    className={s.cardLink}
                    href={
                      "/contact?type=matiere&material=" +
                      encodeURIComponent(material.code + " / " + material.name)
                    }
                    aria-label={
                      "Demander un devis pour " +
                      material.code +
                      ", " +
                      material.name
                    }
                  >
                    <span
                      className={s.code}
                      data-paired={material.code.includes(" / ")}
                    >
                      {material.code}
                    </span>
                    <h4>{material.name}</h4>
                    {material.types &&
                      material.types !== "Grades selon application" && (
                        <p className={s.types}>{material.types}</p>
                      )}
                    <span className={s.cardAction}>
                      Devis <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </article>
              ))}
          </div>
        </section>
      ))}
    </section>
  );
}
