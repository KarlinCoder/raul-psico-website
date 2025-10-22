import { FaRegCheckCircle, FaSchool } from "react-icons/fa";

export const CertificatesSection = () => {
  const certificates = [
    {
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400",
      title: "Psicoanálisis Clínico",
      institution: "Universidade Brasileira de Psicanálise",
    },
    {
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400",
      title: "Hipnosis Clínica",
      institution: "Universidade Brasileira de Hipnose",
    },
    {
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400",
      title: "Programación Neurolingüística (PNL)",
      institution: "Instituto de PNL Brasil",
    },
    {
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400",
      title: "Mindfulness y Terapias Cognitivo-Conductuales",
      institution: "Centro de Terapias Integradas",
    },
  ];

  return (
    <section className="py-20 pb-0 px-5 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block mb-1">
            <span className="text-blue-700 text-sm font-semibold tracking-wider uppercase bg-blue-50 px-4 py-2 rounded-full">
              Formación Profesional
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-1">
            Mis <span className="text-blue-700">certificados</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Una muestra de la formación y credenciales que respaldan mi práctica
            profesional.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group flex flex-col bg-white rounded-2xl shadow-md overflow-hidden "
            >
              <div className="relative overflow-hidden h-70">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col gap-1 flex-grow">
                <h3 className="text-xl font-title font-semibold text-gray-900 leading-snug group-hover:text-blue-700 transition-colors duration-300">
                  {cert.title}
                </h3>

                <div className="flex items-start gap-2 mt-auto">
                  <FaSchool color="#1447e6" size={20} />
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {cert.institution}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-700 to-blue-500"></div>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <FaRegCheckCircle size={25} color="#1447e6 " />
              </div>
              <div className="flex-grow">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Cada certificado refleja mi compromiso con la excelencia y la
                  actualización constante en el campo del psicoanálisis y la
                  hipnosis clínica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
