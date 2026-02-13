import { MessageCircle, Zap, Clock } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-600 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-bold">Últimas Vagas Disponíveis</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            Está pronto para ter um site profissional e começar a vender mais?
          </h2>

          <p className="text-emerald-50 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Não perca mais tempo. Quanto mais você espera, mais clientes a concorrência está ganhando.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="https://wa.me/554884217984?text=Quero meu site profissional agora! Vamos começar?"
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-emerald-600 px-10 py-5 rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-2xl"
            >
              <MessageCircle className="w-6 h-6" />
              Sim, Quero Meu Site!
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-emerald-50">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">48h de entrega</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-emerald-300 rounded-full"></div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Atendimento imediato</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-emerald-300 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              <span className="text-sm font-medium">Garantia total</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}