import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PlasteraLogo from "./PlasteraLogo";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={"site-footer " + s.footer}>
      <div className={s.inner}>
        <div className={s.main}>
          <div className={s.identity}>
            <PlasteraLogo className={s.brand} />
            <p>Machines et matières pour la plasturgie.</p>
          </div>
          <nav className={s.navigation} aria-label="Navigation du pied de page">
            <div className={s.group}>
              <h2 className={s.heading}>Solutions</h2>
              <Link href="/machines">Machines Shibaura</Link>
              <Link href="/matieres-premieres">Matières premières</Link>
            </div>
            <div className={s.group}>
              <h2 className={s.heading}>Plastera</h2>
              <Link href="/applications">Applications</Link>
              <Link href="/expertise">Notre expertise</Link>
            </div>
          </nav>
          <div className={s.contact}>
            <h2 className={s.heading}>Contact</h2>
            <a
              className={s.email}
              href="mailto:contact@plastera-europe.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              contact@plastera-europe.com
            </a>
            <Link className={s.project} href="/contact">
              Présenter votre projet{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={s.bottom}>
          <span>© 2026 Plastera</span>
          <p>Représentant exclusif Shibaura Machine en France</p>
          <Link href="/contact#confidentialite">Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
