import { metrics } from "@/lib/data";

export function Metrics() {
  return (
    <section id="segmentos" className="bg-slate-50 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl bg-[#061a33] p-8 text-white shadow-2xl shadow-slate-900/10 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.value} className="flex items-center gap-5 lg:border-r lg:border-white/10 last:lg:border-r-0">
                <div className="rounded-2xl bg-blue-600/20 p-3">
                  <Icon className="h-9 w-9 text-blue-400" />
                </div>
                <div>
                  <strong className="block text-3xl font-black">{metric.value}</strong>
                  <span className="mt-1 block text-sm leading-5 text-slate-300">{metric.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
