import { ArrowRight } from "lucide-react";
import { solutions } from "@/lib/data";

export function Solutions() {
  return (
    <section id="solucoes" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-blue-600">
              Nosso ecossistema
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Soluções completas para diferentes setores
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600 lg:justify-self-end">
            Tecnologia especializada para atender às necessidades específicas de
            cada setor com eficiência, segurança e inovação.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <article
                key={solution.name}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                <div className={`mb-6 inline-flex rounded-2xl ${solution.bg} p-4`}>
                  <Icon className={`h-10 w-10 ${solution.color}`} />
                </div>
                <h3 className="text-xl font-black text-slate-950">
                  {solution.name.split(" ")[0]}{" "}
                  <span className={solution.color}>{solution.name.split(" ").slice(1).join(" ")}</span>
                </h3>
                <p className="mt-4 min-h-24 text-sm leading-6 text-slate-600">
                  {solution.description}
                </p>
                <a
                  href="#contato"
                  className={`mt-5 inline-flex items-center gap-2 text-sm font-black ${solution.color}`}
                >
                  Acessar perfil
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
