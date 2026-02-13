import { MessageCircle, Palette, Rocket, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Você entra em contato",
    description: "Basta enviar uma mensagem no WhatsApp. Respondemos na hora e agendamos uma conversa rápida de 15 minutos.",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    number: "02",
    icon: Palette,
    title: "Criamos seu site",
    description: "Nossa equipe desenvolve seu site personalizado com design moderno e focado em conversão. Tudo em 48 horas.",
    color: "from-blue-500 to-blue-600"
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Você aprova",
    description: "Enviamos o site pronto para você revisar. Fazemos ajustes até ficar perfeito. Só paga quando aprovar!",
    color: "from-purple-500 to-purple-600"
  },
  {
    number: "04",
    icon: Rocket,
    title: "Seu site está no ar",
    description: "Publicamos seu site e você já pode começar a receber clientes. Simples assim!",
    color: "from-orange-500 to-orange-600"
  },
];

export function Process() {
  return (
    <section id="processo" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-3">
            Como funciona
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Do pedido ao site pronto em 4 passos
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Sem complicação, sem burocracia. É mais rápido do que você imagina.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-emerald-200 via-blue-200 via-purple-200 to-orange-200 mx-20"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-4 relative z-10`}>
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div className="text-5xl font-black text-gray-100 absolute top-4 right-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/554884217984?text=Oi! Quero saber mais sobre o processo"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
}