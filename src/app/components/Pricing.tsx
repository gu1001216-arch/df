import { CheckCircle2, Sparkles, MessageCircle, Shield } from "lucide-react";

const features = [
  "Design 100% personalizado",
  "Responsivo (celular, tablet, desktop)",
  "Otimizado para Google (SEO básico)",
  "Botão de WhatsApp integrado",
  "Formulário de contato",
  "Hospedagem grátis por 1 ano",
  "Domínio grátis (.com.br)",
  "SSL/HTTPS (site seguro)",
  "Ajustes ilimitados até aprovar",
  "Suporte por 30 dias após entrega"
];

const bonuses = [
  "🎁 Logo profissional (se não tiver)",
  "🎁 Cartão digital interativo",
  "🎁 Tutorial de uso completo"
];

export function Pricing() {
  return (
    <section id="precos" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <p className="text-emerald-400 font-bold text-sm uppercase tracking-wider mb-3">
            Oferta Especial
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Investimento que cabe no seu bolso
          </h2>
          <p className="text-gray-300 text-lg">
            Até 60% mais barato que agências tradicionais
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border-2 border-emerald-500/50 rounded-3xl p-8 md:p-12 relative">
          {/* Popular Badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
            <Sparkles className="w-4 h-4" />
            Mais Popular
          </div>

          <div className="text-center mb-8">
            <p className="text-gray-400 text-sm mb-2">Sem site profissional</p>
            <p className="text-2xl text-gray-400 line-through mb-4">R$ 2.500,00</p>
            
            <div className="mb-4">
              <p className="text-gray-300 text-lg mb-2">Com a DevSites 48h:</p>
              <div className="flex items-end justify-center gap-2">
                <span className="text-xl text-gray-400">R$</span>
                <span className="text-6xl md:text-7xl font-black text-emerald-400">499</span>
                <span className="text-2xl text-gray-400 mb-2">,00</span>
              </div>
            </div>

            <p className="text-emerald-300 font-semibold text-lg mb-2">
              Pagamento único • Sem mensalidades escondidas
            </p>
            <p className="text-gray-400 text-sm">
              Ou parcele em até 12x no cartão
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">O que está incluído:</h3>
              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-200">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                Bônus Exclusivos:
              </h3>
              <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl p-6 mb-6">
                <ul className="space-y-3">
                  {bonuses.map((bonus) => (
                    <li key={bonus} className="text-white font-medium">
                      {bonus}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
                <Shield className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm mb-1">Garantia Total</p>
                  <p className="text-gray-300 text-sm">
                    Se não gostar, fazemos ajustes até ficar perfeito. Só paga quando aprovar!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/554884217984?text=Quero meu site por R$ 499! Vamos começar?"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-2xl"
            >
              <MessageCircle className="w-6 h-6" />
              Garantir Meu Site Agora
            </a>
            <p className="text-gray-400 text-sm mt-4">
              🔒 Pagamento 100% seguro • Resposta imediata
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            ⚡ Vagas limitadas • Apenas 10 sites por mês para garantir qualidade máxima
          </p>
        </div>
      </div>
    </section>
  );
}