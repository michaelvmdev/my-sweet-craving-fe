import type { Metadata } from "next";
import Image from "next/image";
import DinnerCards from "@/components/DinnerCards";
import styles from "./anionuevo.module.css";

const flyer = "/cenas-anionuevo.png";

export const metadata: Metadata = {
  title: "Cenas de Año Nuevo",
  description: "Elige tu cena de Año Nuevo en Mi Dulce Antojo. Cuatro opciones de pollo al horno o asado con guarniciones para pedir por WhatsApp.",
};

export default function NewYearPage() {
  return (
    <div className="bg-[#fffaef] text-[#10294f]">
      <section className={styles.hero}>
        <div className="max-w-6xl mx-auto px-5 sm:px-10 py-14 lg:py-20 grid md:grid-cols-2 items-center gap-10">
          <div className="text-center md:text-left">
            <p className="uppercase tracking-[.24em] text-xs font-semibold text-[#ffdb96]">
              <span aria-hidden="true">✦ </span> Mi Dulce Antojo
            </p>
            <h1 className="font-serif font-bold text-[clamp(2.8rem,7.6vw,6.25rem)] leading-[1.08] mt-5">
              Cenas de <em className="block text-[#ffdb96]">Año Nuevo</em>
            </h1>
            <p className="max-w-md mx-auto md:mx-0 mt-6 text-base lg:text-lg leading-relaxed">
              Despide el año en familia. Elige pollo al horno o asado con tus guarniciones favoritas y haz tu pedido por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5 justify-center md:justify-start text-sm font-semibold">
              <a href="#cenas" className="bg-[#ffdb96] text-[#0a1c3c] hover:bg-[#ffe9bc] rounded-full px-6 py-3.5">
                Ver las 4 cenas <span aria-hidden="true">↓</span>
              </a>
              <a href={flyer} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Ampliar flyer ↗
              </a>
            </div>
          </div>
          <a href={flyer} target="_blank" rel="noopener noreferrer" className="mx-auto block max-w-[416px] md:rotate-2 rounded-2xl border-2 border-[#ffe0a1] overflow-hidden shadow-2xl">
            <Image src={flyer} width={1199} height={1312} sizes="(max-width: 480px) 90vw, 416px" priority alt="Abrir flyer de las cuatro cenas de Año Nuevo de Mi Dulce Antojo" />
          </a>
        </div>
      </section>
      <section id="cenas" className="scroll-mt-20 px-4 pb-24 pt-12">
        <div className="text-center mb-9">
          <p aria-hidden="true" className="text-[#a47a31] tracking-[.5em]">✧ ✦ ✧</p>
          <h2 className="mt-2 font-serif font-bold text-4xl lg:text-5xl">Elige tu cena</h2>
          <p className="mt-4 text-sm sm:text-base">
            Consulta precios y disponibilidad por WhatsApp al{" "}
            <a className="whitespace-nowrap font-semibold underline underline-offset-4" href="https://wa.me/51967636632?text=Hola%2C%20quisiera%20consultar%20las%20cenas%20de%20A%C3%B1o%20Nuevo." target="_blank" rel="noopener noreferrer">967 636 632</a>.
          </p>
        </div>
        <DinnerCards flyer={flyer} newYear />
      </section>
    </div>
  );
}
