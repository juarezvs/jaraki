import { ArrowRight, MessageCircle } from "lucide-react";

export function CallToAction() {
  return (
    <section id="contato" className="bg-slate-50 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 rounded-3xl bg-blue-600 p-8 text-white shadow-2xl shadow-blue-600/20 md:flex-row md:items-center md:justify-between lg:p-10">
          <div className="flex items-start gap-5">
            <div className="rounded-2xl bg-white/15 p-4">
              <MessageCircle className="h-9 w-9" />
            </div>
            <div>
              <h2 className="text-2xl font-black">Pronto para transformar sua gestão?</h2>
              <p className="mt-2 text-blue-100">
                Fale com um especialista e descubra como podemos ajudar.
              </p>
            </div>
          </div>
          <a
            href="mailto:contato@jaraki.com.br"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-black text-blue-700 transition hover:bg-blue-50"
          >
            Fale conosco
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
