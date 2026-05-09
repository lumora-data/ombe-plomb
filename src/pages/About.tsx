"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Shield, Target, Eye, Star, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20 lg:mb-32">
          <div>
            <h1 className="mb-8 text-4xl font-bold leading-tight md:text-6xl">
              À propos de <span className="text-primary-600">OUMBE Plomb SARL</span>
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-slate-600 sm:text-xl">
              OUMBE Plomb SARL est une entreprise basée à Yaoundé spécialisée dans les travaux de plomberie,
              les installations sanitaires et les travaux publics.
            </p>
            <p className="mb-10 text-lg leading-relaxed text-slate-600">
              Depuis sa création, l&apos;entreprise s&apos;appuie sur une équipe jeune et dynamique capable
              d&apos;intervenir sur différents types de projets de construction et de maintenance. Nous mettons
              un point d&apos;honneur à fournir des installations fiables, un travail soigné et des solutions durables.
            </p>

            <div className="rounded-[40px] border border-slate-100 bg-slate-50 p-8 italic font-medium text-slate-700">
              &quot;Notre mission est d&apos;aider particuliers et professionnels à disposer d&apos;installations performantes et sécurisées.&quot;
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8 sm:pt-12">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-primary-600 shadow-xl">
                <Image
                  src="/images/image.webp"
                  alt="Intervention plomberie professionnelle"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex aspect-square items-center justify-center rounded-3xl bg-slate-900 p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-400">
                Durabilité
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100 shadow-xl">
                <Image
                  src="/images/image.webp"
                  alt="Réseau sanitaire en chantier"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-primary-50 p-6 text-center text-lg font-bold text-primary-600">
                Qualité de service
              </div>
            </div>
          </div>
        </div>

        <div className="mb-24 lg:mb-32">
          <h2 className="mb-12 text-center text-3xl font-bold sm:mb-16">Nos valeurs fondamentales</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-5 md:gap-8">
            {[
              { name: "Qualité", icon: Shield },
              { name: "Professionnalisme", icon: Star },
              { name: "Rapidité", icon: Target },
              { name: "Satisfaction client", icon: Shield },
              { name: "Rigueur", icon: CheckCircle2 }
            ].map((value, idx) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-slate-100 bg-white p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <value.icon size={24} />
                </div>
                <p className="text-sm font-bold text-slate-900">{value.name}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[48px] bg-slate-900 p-8 text-center text-white sm:p-12 md:rounded-[60px] md:p-24">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-500/10 blur-[120px]" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mx-auto mb-10 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-primary-400">
              <Eye size={32} />
            </div>
            <h2 className="mb-8 text-3xl font-bold md:text-5xl">Notre vision</h2>
            <p className="text-lg font-medium leading-relaxed opacity-90 md:text-2xl">
              Devenir une référence en plomberie et travaux techniques à Yaoundé grâce à la qualité
              de nos prestations et à la confiance de nos clients.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
