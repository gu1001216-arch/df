import { XCircle, TrendingDown, Smartphone, Clock } from "lucide-react";

const problems = [
  {
    icon: XCircle,
    title: "Perdendo Clientes",
    description: "Sem site, você perde credibilidade e seus clientes vão para a concorrência que tem presença online.",
    color: "text-red-500",
    bg: "bg-red-50"
  },
  {
    icon: TrendingDown,
    title: "Vendas em Queda",
    description: "72% dos consumidores pesquisam online antes de comprar. Se você não está lá, não existe.",
    color: "text-orange-500",
    bg: "bg-orange-50"
  },
  {
    icon: Smartphone,
    title: "Fora do Celular",
    description: "Mais de 80% das buscas são feitas pelo celular. Sem um site responsivo, você está invisível.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    icon: Clock,
    title: "Tempo Perdido",
    description: "Agências tradicionais demoram meses e cobram uma fortuna. Você não pode esperar tanto.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
];

export function Problems() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-3">
            Por que você precisa de um site?
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Estes problemas te impedem de crescer
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className={`${problem.bg} border-2 border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}
            >
              <problem.icon className={`w-12 h-12 ${problem.color} mb-4`} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl p-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">A solução está aqui 👇</h3>
          <p className="text-emerald-50 text-lg">
            Um site profissional, feito sob medida para o seu negócio, em apenas 48 horas.
          </p>
        </div>
      </div>
    </section>
  );
}