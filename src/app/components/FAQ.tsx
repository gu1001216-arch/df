import { motion } from "motion/react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Realmente fica pronto em 48 horas?",
    answer: "Sim! Após a reunião inicial e recebimento de todos os materiais (textos, imagens, logo), entregamos seu site em até 48 horas úteis. É nosso compromisso."
  },
  {
    question: "E se eu não gostar do resultado?",
    answer: "Você só paga quando aprovar! Fazemos todos os ajustes necessários até o site ficar exatamente como você quer. Sua satisfação é nossa prioridade."
  },
  {
    question: "Preciso pagar mensalidade de hospedagem?",
    answer: "Não! A hospedagem está incluída gratuitamente por 1 ano. Após esse período, você pode continuar com a gente por apenas R$ 29,90/mês ou migrar para onde quiser."
  },
  {
    question: "O site funciona bem no celular?",
    answer: "Com certeza! Todos os nossos sites são 100% responsivos, ou seja, se adaptam perfeitamente a celulares, tablets e computadores."
  },
  {
    question: "Vocês fazem sites de vendas/e-commerce?",
    answer: "Fazemos landing pages de vendas e páginas de produtos. Para lojas virtuais completas (com carrinho, pagamento, etc), temos pacotes específicos. Fale conosco!"
  },
  {
    question: "Como funciona o pagamento?",
    answer: "Você pode pagar em até 12x no cartão ou à vista via PIX/transferência. O pagamento é feito após você aprovar o site pronto."
  },
  {
    question: "Vocês criam o conteúdo do site?",
    answer: "Ajudamos com a estrutura e sugestões, mas o ideal é você fornecer os textos sobre seu negócio (ou podemos criar por um valor adicional). Imagens profissionais nós fornecemos!"
  },
  {
    question: "Terei suporte após a entrega?",
    answer: "Sim! Você terá 30 dias de suporte gratuito para tirar dúvidas e fazer pequenos ajustes. Após isso, oferecemos planos de manutenção."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-3"
          >
            Perguntas Frequentes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
          >
            Dúvidas? A gente responde
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border-2 border-gray-100 rounded-xl overflow-hidden hover:border-emerald-200 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 text-gray-600 leading-relaxed bg-gray-50">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-600 mb-6">
            Fale com a gente no WhatsApp e tire todas as suas dúvidas
          </p>
          <a
            href="https://wa.me/554884217984?text=Tenho algumas dúvidas sobre o serviço"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full font-bold transition-all"
          >
            Tirar Dúvidas Agora
          </a>
        </motion.div>
      </div>
    </section>
  );
}
