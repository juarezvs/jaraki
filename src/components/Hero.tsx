import { ArrowRight, PlayCircle } from "lucide-react";
import { JarakiIcon } from "./JarakiIcon";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#06101f] pt-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(18,103,255,0.35),transparent_33%),linear-gradient(120deg,#06101f_0%,#071a34_55%,#040914_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-grid opacity-30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06101f] to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-8 lg:pb-24">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200">
            Ecossistema de soluções digitais
          </p>

          <h1 className="max-w-3xl text-balance text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Tecnologia que conecta. Soluções que{" "}
            <span className="text-blue-400">transformam.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            A Jaraki desenvolve soluções inteligentes para impulsionar a gestão
            pública e privada, com inovação, segurança e foco em resultados reais.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#solucoes"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Nossas soluções
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
            >
              Conheça a Jaraki
              <PlayCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md justify-center lg:max-w-lg">
          <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur">
            <JarakiIcon className="h-72 w-72 drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
