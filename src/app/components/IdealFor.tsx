import { Gavel, Bike, User, Wrench, Scissors, Dumbbell, Home, Coffee } from "lucide-react";

const categories = [
  { icon: Gavel, label: "Advogados", color: "bg-blue-100 text-blue-600" },
  { icon: Bike, label: "Delivery", color: "bg-orange-100 text-orange-600" },
  { icon: User, label: "Dentistas", color: "bg-teal-100 text-teal-600" },
  { icon: Wrench, label: "Serviços", color: "bg-purple-100 text-purple-600" },
  { icon: Scissors, label: "Salões", color: "bg-pink-100 text-pink-600" },
  { icon: Dumbbell, label: "Academias", color: "bg-red-100 text-red-600" },
  { icon: Home, label: "Imobiliárias", color: "bg-indigo-100 text-indigo-600" },
  { icon: Coffee, label: "Cafeterias", color: "bg-amber-100 text-amber-600" },
];

export function IdealFor() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-3">
            Perfeito para qualquer negócio
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Ideal para prestadores de serviços e pequenos negócios
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <div
              key={category.label}
              className={`${category.color} rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 cursor-default`}
            >
              <category.icon className="w-8 h-8 mx-auto mb-3" />
              <p className="font-bold text-sm">{category.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}