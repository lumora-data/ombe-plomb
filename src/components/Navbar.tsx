"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { COMPANY_INFO } from "../constants";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: "À propos", path: "/about" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-sm py-3" : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Logo OUMBE PLOMB SARL"
            width={62}
            height={62}
            priority
            className="h-12 w-auto sm:h-14"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block text-xl font-display font-bold text-primary-900">OUMBE PLOMB</span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-primary-600">
              SARL Yaoundé
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                pathname === link.path ? "text-primary-600" : "text-slate-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/30"
          >
            <Phone size={16} />
            {COMPANY_INFO.phone}
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-slate-900 md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Ouvrir le menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-lg font-medium ${
                    pathname === link.path ? "text-primary-600" : "text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-4 font-bold text-white"
              >
                <Phone size={18} />
                Appeler : {COMPANY_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
