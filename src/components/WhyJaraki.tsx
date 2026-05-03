import { Quote } from "lucide-react";
import { benefits } from "@/lib/data";
import { JarakiIcon } from "./JarakiIcon";

export function WhyJaraki() {
  return (
    <section id="sobre" className="bg-slate-50 pb-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-black uppercase tracking-widest text-blue-600">
            Por que escolher a Jaraki?
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Inovação com propósito. Resultados que fazem a diferença.
          </h2>
          <div className="mt-5 h-1 w-12 rounded-full bg-blue-600" />
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
            Unimos tecnologia, experiência e compromisso para entregar soluções
            que geram impacto real na vida das pessoas e no desempenho das organizações.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-950">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <div className="relative min-h-[410px] bg-[radial-gradient(circle_at_50%_15%,rgba(18,103,255,0.28),transparent_35%),linear-gradient(135deg,#071a34,#0a1d3d_55%,#f8fafc_56%,#ffffff)] p-8">
              <div className="absolute right-8 top-8 rounded-2xl bg-white/90 p-5 shadow-xl">
                <JarakiIcon className="h-28 w-28" />
              </div>

              <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-[#061a33] p-7 text-white shadow-2xl">
                <Quote className="mb-4 h-7 w-7 text-blue-400" />
                <p className="text-xl font-black leading-8">
                  Mais do que tecnologia, entregamos transformação.
                </p>
                <p className="mt-2 text-slate-300">
                  Parcerias de confiança para um futuro melhor.
                </p>
              </div>

              <div className="absolute bottom-36 left-8 grid w-64 grid-cols-3 gap-3 opacity-70">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-4 rounded bg-blue-400/40" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
