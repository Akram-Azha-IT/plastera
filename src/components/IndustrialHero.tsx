"use client";

import { useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { heroSlides } from "@/data/heroSlides";
import s from "./IndustrialHero.module.css";

export default function IndustrialHero() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % heroSlides.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + heroSlides.length) % heroSlides.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = heroSlides.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      className={s.hero}
      aria-label="Nos solutions pour votre production"
    >
      <div className={s.tabs} role="tablist" aria-label="Choisir une activité">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {slide.nav}
          </button>
        ))}
      </div>
      <div className={s.stage}>
        <div className={s.media} aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={s.photoLayer}
              data-active={active === index}
              style={
                {
                  "--focal": slide.position,
                  "--mobile-focal": slide.mobilePosition,
                } as CSSProperties
              }
            >
              <Image
                src={slide.image}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className={s.photo}
              />
            </div>
          ))}
        </div>
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            hidden={active !== index}
            tabIndex={0}
            className={s.panel}
          >
            <div className={s.copy}>
              <p className={s.label}>{slide.label}</p>
              <h1>
                {slide.title}
                <br />
                {slide.accent}
              </h1>
              <p className={s.description}>{slide.description}</p>
              <Link className={s.action} href={slide.href}>
                {slide.action} <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
