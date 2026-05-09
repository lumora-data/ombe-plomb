"use client";

import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { COMPANY_INFO } from "../constants";
import { useState, type FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState<null | "success">(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("success");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="mb-8 text-4xl font-bold md:text-6xl">
              Contactez <span className="text-primary-600">OUMBE PLOMB</span>
            </h1>
            <p className="mb-12 text-lg text-slate-600 sm:text-xl">
              Besoin d&apos;un dépannage urgent ou d&apos;un devis pour votre projet ?
              Notre équipe est prête à vous répondre.
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-900">Adresse</h4>
                  <p className="text-slate-600">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-900">Téléphone</h4>
                  <p className="text-slate-600">{COMPANY_INFO.phone}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-900">Email</h4>
                  <p className="break-all text-slate-600">{COMPANY_INFO.email}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="mb-1 font-bold text-slate-900">Horaires d&apos;ouverture</h4>
                  <p className="text-slate-600">{COMPANY_INFO.hours.weekdays}</p>
                  <p className="text-slate-600">{COMPANY_INFO.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[40px] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100 sm:p-8 md:p-12">
            <div className="absolute top-0 right-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-primary-50" />

            <h3 className="relative z-10 mb-8 text-2xl font-bold">Envoyer un message</h3>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-green-50 p-8 text-center text-green-700"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Send size={32} />
                </div>
                <h4 className="mb-2 text-xl font-bold">Message envoyé !</h4>
                <p>Merci pour votre demande. Notre équipe vous contactera dans les plus brefs délais.</p>
                <button type="button" onClick={() => setStatus(null)} className="mt-6 text-sm font-bold underline">
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Nom complet</label>
                    <input
                      required
                      type="text"
                      placeholder="Jean Dupont"
                      className="w-full rounded-2xl border border-transparent bg-slate-50 px-6 py-4 outline-none transition-all focus:border-primary-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Téléphone</label>
                    <input
                      required
                      type="tel"
                      placeholder="697 00 00 00"
                      className="w-full rounded-2xl border border-transparent bg-slate-50 px-6 py-4 outline-none transition-all focus:border-primary-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="jean@example.com"
                    className="w-full rounded-2xl border border-transparent bg-slate-50 px-6 py-4 outline-none transition-all focus:border-primary-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Type de service</label>
                  <select className="w-full appearance-none rounded-2xl border border-transparent bg-slate-50 px-6 py-4 outline-none transition-all focus:border-primary-500 focus:bg-white">
                    <option>Installation plomberie</option>
                    <option>Dépannage rapide</option>
                    <option>Installation sanitaire</option>
                    <option>Réseaux hydrauliques</option>
                    <option>Travaux publics</option>
                    <option>Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Décrivez votre besoin..."
                    className="w-full resize-none rounded-2xl border border-transparent bg-slate-50 px-6 py-4 outline-none transition-all focus:border-primary-500 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary-600 py-5 font-bold text-white shadow-xl shadow-primary-500/20 transition-all hover:bg-primary-700"
                >
                  Envoyer la demande
                  <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
