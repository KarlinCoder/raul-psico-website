import stockImage from "../assets/profile_pic_alt1.jpg";

export const ExperienceSection = () => {
  return (
    <section className="flex justify-center items-center py-20 px-5 pb-0 bg-slate-50">
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full">
        {/* Contenido */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold font-title text-gray-900 leading-tight">
            Mi
            <span className="text-blue-700"> experiencia.</span>
          </h2>

          <div className="space-y-4 text-gray-700 font-text">
            <div>
              <h3 className="text-lg font-semibold text-blue-600">
                Formación y trayectoria
              </h3>
              <p>
                Soy psicoanalista clínico, hipnoterapeuta y escritor, formado
                con 880 horas de estudio en Psicoanálisis Clínico, incluyendo
                disciplinas como PNL, Mindfulness, Hipnosis Clínica,
                Psicossomática, Terapia Cognitivo-Conductual, Psicoanálisis
                Humanista, Infantil y de la Mujer. Además, continúo mi posgrado
                como Master Practitioner en Hipnosis Clínica en la Universidade
                Brasileira de Hipnose.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-blue-600">
                Compromiso y calidad
              </h3>
              <p>
                Mi práctica se basa en una atención rigurosa y personalizada,
                entendiendo el síntoma como un lenguaje del inconsciente. Cada
                proceso terapéutico se adapta a la singularidad de cada
                paciente, respetando sus tiempos y creando un espacio seguro
                donde el sufrimiento pueda transformarse en sentido.
              </p>
            </div>
          </div>

          <button className="self-center md:self-start mt-4 px-6 py-3 bg-blue-700 text-white font-medium rounded-full shadow-md hover:bg-blue-800 transition-all duration-200">
            Mis servicios
          </button>
        </div>

        {/* Imagen */}
        <img
          src={stockImage}
          alt="Raúl Pérez, psicoanalista"
          className="aspect-square w-[340px] md:w-[420px] object-cover rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
};
