import stockImage from "../assets/profile_pic_alt1.jpg";

export const AboutMeSection = () => {
  return (
    <section className="flex justify-center items-center py-20 px-5 bg-slate-50">
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full">
        <img
          src={stockImage}
          alt="Raúl Pérez"
          className="aspect-square w-[340px] md:w-[420px] object-cover rounded-2xl shadow-lg"
        />

        <div className="flex flex-col gap-3 text-center md:text-left">
          <h2 className="text-5xl font-bold font-title text-gray-900 leading-tight">
            Sobre mí <br />
          </h2>

          <div className="space-y-4 text-gray-700 font-text">
            <p>
              Soy psicoanalista clínico, hipnoterapeuta y escritor, con
              experiencia en acompañar a adultos de habla hispana desde Brasil y
              a nivel internacional. Mi trabajo se basa en escuchar lo que no
              siempre se dice, entendiendo los síntomas como un lenguaje del
              inconsciente que busca ser comprendido.
            </p>

            <p>
              Me formé en Psicoanálisis Clínico con 880 horas de estudio,
              complementadas con disciplinas como PNL, Mindfulness, Hipnosis
              Clínica, Terapia Cognitivo-Conductual y Psicoanálisis Humanista,
              Infantil y de la Mujer. Actualmente continúo mi formación de
              posgrado como Master Practitioner en Hipnosis Clínica.
            </p>

            <p>
              Mi enfoque combina rigor clínico y mirada ética y poética, creando
              un espacio seguro y personalizado donde cada proceso terapéutico
              se adapta a tu ritmo y necesidades. Cada acompañamiento busca
              transformar el malestar en sentido y ofrecer un camino hacia el
              autoconocimiento.
            </p>
          </div>

          <button className="self-center md:self-start mt-4 px-6 py-3 bg-blue-700 text-white font-medium rounded-full shadow-md hover:bg-blue-800 transition-all duration-200">
            Conocer mis servicios
          </button>
        </div>
      </div>
    </section>
  );
};
