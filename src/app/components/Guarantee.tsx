import { Shield, CheckCircle2, RefreshCw, ThumbsUp } from "lucide-react";

export function Guarantee() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mb-6 mx-auto">
            <Shield className="w-12 h-12 text-white" />
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Garantia Total de Satisfação
          </h2>

          <p className="text-blue-50 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Se não gostar do resultado, <span className="font-bold text-white">devolvemos 100% do seu dinheiro</span>. Sem perguntas, sem complicação.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ThumbsUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Você Aprova Primeiro</h3>
            <p className="text-blue-100 leading-relaxed">
              Só fazemos a cobrança depois que você ver e aprovar o site pronto
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Ajustes Ilimitados</h3>
            <p className="text-blue-100 leading-relaxed">
              Fazemos todas as alterações necessárias até ficar exatamente como você quer
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">30 Dias de Garantia</h3>
            <p className="text-blue-100 leading-relaxed">
              Se não ficar satisfeito em até 30 dias, devolvemos seu dinheiro integralmente
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Por que oferecemos essa garantia?
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            Porque estamos <span className="font-bold text-blue-600">100% confiantes</span> na qualidade do nosso trabalho. Em mais de 150 projetos entregues, temos índice de satisfação acima de 98%. Nossa reputação é construída na confiança e nos resultados que entregamos.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="font-semibold">Zero Risco para Você</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="font-semibold">Transparência Total</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="font-semibold">Compromisso com Qualidade</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}