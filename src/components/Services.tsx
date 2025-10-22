import {
  FaBrain,
  FaComments,
  FaRegLightbulb,
  FaHandsHelping,
  FaLaptop,
  FaBook,
} from "react-icons/fa";

export const ServicesSection = () => {
  const services = [
    {
      icon: <FaBrain size={32} className="text-blue-700" />,
      title: "Psicoanálisis Clínico",
      description:
        "Acompañamiento profundo de los procesos psíquicos para transformar el sufrimiento en comprensión y sentido.",
    },
    {
      icon: <FaComments size={32} className="text-blue-700" />,
      title: "Hipnosis Clínica",
      description:
        "Uso de técnicas de hipnosis para acceder al inconsciente y generar cambios positivos y duraderos.",
    },
    {
      icon: <FaRegLightbulb size={32} className="text-blue-700" />,
      title: "PNL y Mindfulness",
      description:
        "Integración de Programación Neurolingüística y mindfulness para mejorar la conciencia y la gestión emocional.",
    },
    {
      icon: <FaHandsHelping size={32} className="text-blue-700" />,
      title: "Terapia Individual",
      description:
        "Procesos terapéuticos personalizados, respetando los tiempos y necesidades de cada persona.",
    },
    {
      icon: <FaLaptop size={32} className="text-blue-700" />,
      title: "Atención Online",
      description:
        "Consultas seguras y confidenciales desde cualquier lugar del mundo, en español, inglés y portugués.",
    },
    {
      icon: <FaBook size={32} className="text-blue-700" />,
      title: "Asesoría Literaria y Reflexiva",
      description:
        "Acompañamiento en procesos de escritura y reflexión sobre experiencias personales y subjetividad.",
    },
  ];

  return (
    <section className="py-20 px-5 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block mb-1">
            <span className="text-blue-700 text-sm font-semibold tracking-wider uppercase bg-blue-50 px-4 py-2 rounded-full">
              Lo que ofrezco
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-1">
            Mis <span className="text-blue-700">servicios</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Descubre cómo puedo acompañarte en tu proceso de transformación
            interior.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 relative">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-5 bg-white p-7 rounded-2xl shadow-lg relative overflow-hidden"
            >
              <div className="flex justify-center items-center gap-3 relative">
                <div className="size-20 bg-blue-50 rounded-2xl flex items-center justify-center ">
                  {service.icon}
                </div>
                <h3 className="font-title text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
                  {service.title}
                </h3>
              </div>

              <hr className="text-slate-200 h-1 w-full" />

              <div className="flex flex-col gap-3 text-start">
                <p className="text-gray-700 text-md text-pretty">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA mejorado */}
      </div>
    </section>
  );
};
