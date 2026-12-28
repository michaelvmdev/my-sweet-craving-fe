import DinnerCards from "@/components/DinnerCards";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "./navidad.module.css";

export const metadata: Metadata = {
  title: "Cenas navideñas",
  description: "Elige entre cuatro cenas de pollo al horno o asado con guarniciones y haz tu pedido por WhatsApp en Mi Dulce Antojo.",
};

const flyer = "/cenas-navidad.jpg";
export default function NavidadPage() {
  return (
    <div className="bg-[#fff8e9] text-[#123f32]">
      <section className={styles.hero}>
        <div className="max-w-6xl mx-auto px-5 sm:px-10 pt-20 pb-14 grid md:grid-cols-2 items-center gap-10">
          <div className="text-center md:text-left">
            <p className="uppercase tracking-[.22em] text-xs font-semibold text-[#ffdb96]">
              <span aria-hidden="true">✦ </span> Mi Dulce Antojo
            </p>
            <h1 className="font-serif font-bold text-[clamp(3rem,8vw,6.5rem)] leading-[1.03] mt-4">
              Cenas <em className="block text-[#ffdb96]">Navideñas</em>
            </h1>
            <p className="max-w-md mx-auto md:mx-0 mt-6 text-base lg:text-lg leading-relaxed">
              Esta Nochebuena, nosotros cocinamos. Elige entre cuatro cenas con pollo al horno o asado y pide por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5 justify-center md:justify-start text-sm font-semibold">
              <a href="#cenas" className="bg-[#b82032] hover:bg-[#981729] rounded-full border border-[#efbb76] px-6 py-3.5">
                Ver las 4 cenas <span aria-hidden="true">↓</span>
              </a>
              <a href={flyer} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Ampliar flyer ↗
              </a>
            </div>
          </div>
          <a href={flyer} target="_blank" rel="noopener noreferrer" className="mx-auto block max-w-[416px] md:rotate-2 rounded-2xl border-4 border-[#ffe0a1] overflow-hidden shadow-2xl">
            <Image src={flyer} width={1199} height={1312} sizes="(max-width: 480px) 90vw, 416px" priority alt="Abrir flyer completo de las cuatro cenas navideñas de Mi Dulce Antojo" />
          </a>
        </div>
      </section>

      <section id="cenas" className="christmas-corners scroll-mt-20 px-4 pb-24 pt-14 lg:pt-16">
        <div className="text-center mb-9">
          <p aria-hidden="true" className="text-[#b82032] tracking-[.5em]">✦ ❄ ✦</p>
          <h2 className="mt-2 font-serif font-bold text-4xl lg:text-5xl">Elige tu cena</h2>
          <p className="mt-4 text-sm sm:text-base">Consulta precios y disponibilidad por WhatsApp al 967 636 632.</p>
        </div>
        <DinnerCards flyer={flyer} />
      </section>
    </div>
  );
}
