import { MessageCircle, ArrowRight, Clock, Award, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in">
              <Clock className="w-4 h-4" />
              Entrega Garantida em 48 Horas
            </div>

            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-[1.1] animate-fade-in-up">
              Seu negócio merece um site que{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
                vende de verdade
              </span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Chega de perder clientes por não ter presença digital. Criamos sites profissionais, rápidos e responsivos que transformam visitantes em clientes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <a
                href="https://wa.me/554884217984?text=Olá! Quero um site profissional para meu negócio"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl group"
              >
                <MessageCircle className="w-5 h-5" />
                Pedir Meu Site Agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-xl text-lg font-bold transition-all"
              >
                Ver Exemplos
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div>
                <div className="flex items-center gap-2 text-emerald-400 text-2xl font-bold mb-1">
                  <Clock className="w-6 h-6" />
                  48h
                </div>
                <p className="text-gray-400 text-sm">Entrega rápida</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-emerald-400 text-2xl font-bold mb-1">
                  <Award className="w-6 h-6" />
                  100%
                </div>
                <p className="text-gray-400 text-sm">Satisfação</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-emerald-400 text-2xl font-bold mb-1">
                  <Users className="w-6 h-6" />
                  150+
                </div>
                <p className="text-gray-400 text-sm">Clientes</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur-2xl opacity-30"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1540397106260-e24a507a08ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtzcGFjZSUyMGxhcHRvcCUyMGNvZGV8ZW58MXx8fHwxNzcwOTM4Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Workspace"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}