import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

export default function ServiceCard({ title, description, icon: Icon, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 100, damping: 15 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[32px] border border-slate-100 bg-white p-8 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(8,112,184,0.07)]"
    >
      <div className="absolute top-0 right-0 -mr-6 -mt-6 h-32 w-32 scale-0 rounded-full bg-primary-50 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:rotate-6 group-hover:bg-primary-600 group-hover:text-white">
          <Icon size={28} />
        </div>
        <h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-slate-500">{description}</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary-600 underline decoration-primary-200 decoration-2 underline-offset-4 transition-all hover:gap-3 hover:decoration-primary-600"
        >
          En savoir plus
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
