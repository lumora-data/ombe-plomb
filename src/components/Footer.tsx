import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import { COMPANY_INFO } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pb-10 pt-20 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-4">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="mb-6 flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="Logo OUMBE PLOMB SARL"
              width={74}
              height={74}
              className="h-16 w-auto"
            />
            <div>
              <span className="block text-lg font-display font-bold leading-tight text-white underline decoration-primary-500 decoration-4 underline-offset-4">
                OUMBE PLOMB
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-widest text-slate-400">
                SARL Yaoundé
              </span>
            </div>
          </Link>
          <p className="mb-6 text-sm leading-relaxed">
            Entreprise spécialisée dans les travaux de plomberie, installations sanitaires et travaux publics à Yaoundé.
          </p>
          <div className="flex gap-4">
            <a href="#" className="rounded-lg bg-slate-800 p-2 transition-colors hover:bg-primary-600" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="#" className="rounded-lg bg-slate-800 p-2 transition-colors hover:bg-primary-600" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-white">Entreprise</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-primary-400">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/services" className="transition-colors hover:text-primary-400">
                Nos services
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-primary-400">
                À propos
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-primary-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-white">Services populaires</h4>
          <ul className="space-y-4 text-sm">
            <li>Installation plomberie</li>
            <li>Dépannage rapide</li>
            <li>Réseaux hydrauliques</li>
            <li>Travaux publics</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-white">Nous contacter</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3 text-slate-300">
              <MapPin size={18} className="shrink-0 text-primary-500" />
              <span>{COMPANY_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <Phone size={18} className="shrink-0 text-primary-500" />
              <span>{COMPANY_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <Mail size={18} className="shrink-0 text-primary-500" />
              <span className="break-all">{COMPANY_INFO.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-800 px-6 pt-8 md:flex-row">
        <p className="text-center text-xs md:text-left">
          © {new Date().getFullYear()} {COMPANY_INFO.name}. Tous droits réservés.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs italic opacity-50 md:justify-end">
          <span>Rigueur</span>
          <span>Professionnalisme</span>
          <span>Qualité</span>
        </div>
      </div>
    </footer>
  );
}
