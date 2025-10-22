import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export const FAQSection = () => {
  const faqs = [
    {
      question: "¿Cómo puedo agendar una sesión?",
      answer:
        "Puedes agendar una sesión enviándome un mensaje por WhatsApp, correo o llamada. Te responderé lo antes posible para coordinar la fecha y hora.",
    },
    {
      question: "¿Ofreces atención online internacional?",
      answer:
        "Sí, todas mis sesiones son online y están disponibles para adultos de habla hispana en cualquier lugar del mundo.",
    },
    {
      question: "¿Cuál es la duración de cada sesión?",
      answer:
        "Cada sesión tiene una duración de 50 minutos, tiempo suficiente para trabajar de manera profunda y segura.",
    },
    {
      question: "¿Qué modalidades de pago aceptas?",
      answer:
        "Acepto pagos por transferencia bancaria, PayPal y otros métodos acordados previamente. Cada caso se coordina de manera personalizada.",
    },
    {
      question: "¿Qué técnicas terapéuticas utilizas?",
      answer:
        "Combino psicoanálisis clínico, hipnosis, PNL, mindfulness y terapias cognitivo-conductuales según las necesidades de cada paciente.",
    },
    {
      question: "¿La confidencialidad está garantizada?",
      answer:
        "Sí, todas las sesiones son 100% confidenciales, siguiendo estrictamente los estándares éticos de la práctica clínica.",
    },
    {
      question: "¿Necesito experiencia previa en terapia?",
      answer:
        "No, cada proceso se adapta al ritmo y nivel de cada persona, sin importar si es la primera vez en terapia o no.",
    },
    {
      question: "¿Puedo cancelar o reprogramar una sesión?",
      answer:
        "Sí, puedes cancelar o reprogramar con aviso previo. Coordinaremos la mejor fecha según tu disponibilidad.",
    },
    {
      question: "¿Es posible combinar diferentes técnicas en una sesión?",
      answer:
        "Sí, cada sesión se adapta a tus necesidades y puede combinar técnicas para lograr un abordaje más integral.",
    },
    {
      question: "¿Cómo puedo prepararme para mi primera sesión?",
      answer:
        "Solo necesitas un espacio tranquilo, buena conexión a internet y disposición para explorar tu mundo interno con confianza.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-5 bg-slate-50">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Preguntas <span className="text-blue-700">frecuentes</span>
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Aquí encontrarás respuestas a las dudas más comunes sobre mi trabajo
            y sesiones.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full flex justify-between items-center px-6 py-6 bg-white text-gray-900 font-medium hover:bg-blue-50 transition-colors text-left cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <FaChevronUp className="text-blue-700 flex-shrink-0 ml-2" />
                ) : (
                  <FaChevronDown className="text-blue-700 flex-shrink-0 ml-2" />
                )}
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-4 text-gray-700 bg-gray-50">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
