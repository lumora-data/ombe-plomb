"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES } from "../constants";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <h1 className="mb-8 text-4xl font-bold md:text-6xl">
            Nos services et <span className="text-primary-600">expertise</span>
          </h1>
          <p className="text-lg leading-relaxed text-slate-600 sm:text-xl">
            De l&apos;installation résidentielle aux chantiers de construction industrielle,
            OUMBE Plomb SARL assure un service technique de haute qualité à Yaoundé.
          </p>
        </div>

        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:mb-28">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.id} index={idx} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>

        <div className="relative overflow-hidden rounded-[48px] bg-slate-900 p-8 text-white sm:p-12 md:rounded-[60px] md:p-20">
          <Image
            src="/images/image.webp"
            alt="Réalisations OUMBE PLOMB"
            fill
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

          <div className="relative z-10">
            <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-5xl">Nos réalisations</h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                "Installation plomberie résidentielle",
                "Réseaux sanitaires",
                "Chantier bâtiment",
                "Installation d'équipements sanitaires",
                "Maintenance technique",
                "Travaux hydrauliques"
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:bg-white/10 sm:p-8"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/20 text-primary-400">
                    <CheckCircle2 size={24} />
                  </div>
                  <span className="mt-2 font-bold text-white">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center sm:mt-20">
              <p className="mx-auto mb-8 max-w-xl text-xl font-bold leading-relaxed text-white sm:text-2xl">
                Vous avez un projet de plomberie ou de construction à Yaoundé ?
                Notre équipe est prête à vous accompagner.
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-primary-600 px-8 py-4 font-bold text-white shadow-xl shadow-primary-500/20 transition-all hover:bg-primary-700 sm:w-auto sm:px-10 sm:py-5"
              >
                Parlons de votre projet
                <ArrowRight size={24} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
