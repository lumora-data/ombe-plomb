"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone, CheckCircle2, Star, Users, Droplets } from "lucide-react";
import { SERVICES, COMPANY_INFO, TESTIMONIALS } from "../constants";
import ServiceCard from "../components/ServiceCard";

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-hidden">
      <section className="relative flex min-h-screen items-center px-4 pt-20 sm:px-6">
        <div className="absolute inset-0 -z-10 bg-slate-50">
          <div className="absolute top-0 right-0 hidden h-full w-1/2 translate-x-20 -skew-x-12 bg-primary-900/5 lg:block" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-primary-100 opacity-60 blur-[120px]" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
              </span>
              Disponible à Yaoundé • 24/7
            </div>

            <h1 className="mb-8 text-4xl font-black leading-[1] tracking-tighter sm:text-5xl md:text-7xl lg:text-8xl">
              OUMBE PLOMB <span className="block text-primary-600 lg:inline">SARL</span>
            </h1>

            <p className="mb-10 max-w-xl text-lg font-medium leading-relaxed text-slate-500 sm:text-xl">
              Entreprise leader de{" "}
              <span className="text-slate-900 underline decoration-primary-500/30 decoration-4 underline-offset-4">
                plomberie et travaux publics
              </span>{" "}
              à Yaoundé. Des installations fiables, une équipe d&apos;experts.
            </p>

            <div className="mb-12 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary-600 px-8 py-4 font-bold text-white shadow-2xl shadow-primary-500/20 transition-all hover:translate-x-1 hover:bg-primary-700 sm:w-auto sm:px-10 sm:py-5"
              >
                Demander un devis
                <ArrowRight size={20} />
              </Link>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-8 py-4 font-bold text-slate-900 transition-all hover:border-primary-500 hover:bg-slate-50 sm:w-auto sm:px-10 sm:py-5"
              >
                <Phone size={20} className="text-primary-600" />
                Intervention rapide
              </a>
            </div>

            <div className="flex items-center gap-6 sm:gap-10">
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-900 sm:text-3xl">10+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-500">Ans expertise</span>
              </div>
              <div className="h-12 w-px bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-2xl font-black text-slate-900 sm:text-3xl">500+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-500">Chantiers</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden rounded-[56px] bg-slate-200 shadow-2xl sm:rounded-[80px]">
              <Image
                src="/images/image.webp"
                alt="Installation de plomberie OUMBE PLOMB SARL à Yaoundé"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary-600/30 to-slate-900/60" />
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 text-center sm:p-12">
                <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-[32px] border border-white/20 bg-white/10 backdrop-blur-xl sm:h-32 sm:w-32 sm:rounded-[40px]">
                  <Droplets size={48} className="text-primary-400 sm:h-[60px] sm:w-[60px]" />
                </div>
                <h2 className="text-3xl font-display font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                  Expertise terrain <br /> Yaoundé
                </h2>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-10 top-1/4 z-20 hidden items-center gap-4 rounded-[28px] border border-white/40 p-5 shadow-2xl glass sm:flex lg:-left-16"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary-600">Garantie</p>
                <p className="text-base font-black text-slate-900">Qualité certifiée</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-6 bottom-1/4 z-20 hidden items-center gap-4 rounded-[28px] border border-white/40 p-5 shadow-2xl glass sm:flex"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                <Users size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Équipe</p>
                <p className="text-base font-black text-slate-900">Ingénierie pro</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex h-full flex-col justify-center rounded-[40px] border border-slate-100 bg-slate-50 p-8 sm:p-12"
            >
              <h2 className="mb-10 text-3xl font-black leading-[1.1] tracking-tight md:text-6xl">
                Confiez vos chantiers à une <span className="italic text-primary-600">équipe active</span>
              </h2>
              <p className="mb-10 text-lg font-medium leading-relaxed text-slate-500 sm:text-xl">
                Particuliers, entreprises ou institutionnels : nous transformons vos contraintes techniques en solutions durables. À Yaoundé, OUMBE Plomb SARL est synonyme de rigueur.
              </p>
              <div className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
                {[
                  "Maisons individuelles haut standing",
                  "Immeubles et copropriétés",
                  "Grands chantiers publics",
                  "Maintenance industrielle"
                ].map((item) => (
                  <div key={item} className="group flex items-center gap-4 font-bold text-slate-900">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600 transition-transform group-hover:scale-110">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex h-full flex-col items-center justify-center rounded-[40px] bg-primary-600 px-8 py-16 text-center text-white"
            >
              <Star size={52} className="mb-8 text-primary-200" />
              <h3 className="mb-4 text-3xl font-black">
                Satisfaction <br /> garantie
              </h3>
              <p className="font-medium opacity-80">
                Nous accompagnons chaque projet avec un suivi personnalisé et rigoureux.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="section-padding relative overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 -mr-48 -mt-48 h-96 w-96 rounded-full bg-primary-100/30 blur-[150px]" />

        <div className="relative z-10 mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mb-8 text-4xl font-black tracking-tighter sm:text-5xl md:text-7xl">Nos expertises</h2>
            <p className="text-lg font-medium text-slate-500 sm:text-xl">
              Une ingénierie hydraulique de pointe au service du bâtiment camerounais.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.id} index={idx} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>
      </section>

      <section className="section-padding bg-white relative">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 flex flex-col items-center text-center">
            <div className="mb-8 h-1 w-16 rounded-full bg-primary-600" />
            <h2 className="text-4xl font-black tracking-tight md:text-6xl">Ils nous font confiance</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center rounded-[40px] border border-slate-100 bg-slate-50 p-10 text-center"
              >
                <div className="mb-6 flex gap-1 text-primary-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mb-8 text-slate-600 italic font-medium leading-relaxed">&quot;{testimonial.content}&quot;</p>
                <span className="w-full border-t border-slate-200 pt-4 font-black text-slate-900">— {testimonial.author}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 pb-32 sm:px-6">
        <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[48px] bg-slate-900 p-8 text-white sm:p-12 md:rounded-[64px] md:p-20">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_30%_20%,#0284c71a_0%,transparent_50%)]" />
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-600/10 blur-[120px] transition-transform duration-1000 group-hover:scale-125" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="mb-8 text-3xl font-black leading-[1] tracking-tighter sm:text-4xl md:text-7xl">
                Votre projet mérite <br /> la <span className="text-primary-500">perfection</span>
              </h2>
              <p className="mb-10 max-w-md text-lg font-medium text-slate-300 sm:text-xl">
                Intervention immédiate ou étude complexe, nous sommes à votre écoute à Yaoundé.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-3 rounded-3xl bg-primary-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-primary-500/20 transition-all hover:bg-primary-700 sm:w-auto sm:px-12 sm:py-6"
                >
                  Contact direct
                  <ArrowRight size={24} />
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex w-full items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-8 py-4 text-lg font-black text-white backdrop-blur-sm transition-all hover:bg-white/10 sm:w-auto sm:px-12 sm:py-6"
                >
                  <Phone size={24} className="text-primary-400" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Réactivité", val: "15min" },
                { label: "Finitions", val: "Premium" },
                { label: "Suivi", val: "Garanti" },
                { label: "Expérience", val: "Expert" }
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center justify-center rounded-[28px] border border-white/5 bg-white/5 p-5 text-center backdrop-blur-sm sm:p-8"
                >
                  <span className="mb-2 text-[10px] font-black uppercase tracking-widest text-primary-500">{item.label}</span>
                  <span className="text-xl font-black sm:text-2xl">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
