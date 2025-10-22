import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import profile_pic from "../assets/profile_pic.jpg";

export const Header = () => {
  return (
    <header className="relative bg-gradient-to-br from-[#0a1a3f] via-[#0f245c] to-[#07102a] py-20 md:py-32 px-5 overflow-hidden">
      {/* Elementos decorativos de fondo */}

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 justify-center items-center">
          <div className="relative group">
            <div className="relative">
              <img
                src={profile_pic}
                alt="Raul - Psicoanalista y hipnoterapeuta"
                className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-full  shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />

              {/* Badge de disponibilidad */}
              <div className="absolute bottom-6 right-6 bg-green-500 size-10 rounded-full border-4 border-[#0a1a3f] shadow-lg">
                <div className="w-full h-full bg-green-400 rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          </div>

          <div className="max-w-2xl flex flex-col gap-1 text-center lg:text-left">
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <div className="h-px w-8 bg-blue-400/50"></div>
              <p className="text-blue-200 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                Hola, soy Raul
                <span className="text-2xl animate-wave inline-block origin-bottom-right">
                  👋
                </span>
              </p>
            </div>

            <h1 className="font-semibold text-4xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-white ">
              Psicoanalista y hipnoterapeuta
            </h1>

            {/* Línea decorativa */}
            <div className="flex items-center gap-3 my-2">
              <div className="h-px flex-grow bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"></div>
            </div>

            {/* Descripción mejorada */}
            <p className="text-blue-100 text-md">
              Para mí, el malestar no es algo que haya que eliminar a toda
              costa: muchas veces es una forma de{" "}
              <span className="font-bold text-white relative inline-block">
                hablar del alma
                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-500/30 blur-sm"></span>
              </span>
              . Mi trabajo es escuchar —de verdad— lo que no se dice, y caminar
              contigo hasta que ese dolor encuentre palabras… y sentido.
            </p>

            {/* Botones mejorados */}
            <div className="flex flex-col sm:flex-row gap-2 mt-4 justify-center lg:justify-start">
              <a
                href="tel:+5594981260943"
                className="group flex items-center justify-center gap-3 border-2 border-blue-500/50 hover:border-blue-400 bg-transparent hover:bg-blue-500/10 px-8 py-3 rounded-full text-blue-200 hover:text-white uppercase text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-blue-500/20 hover:shadow-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-500/10 to-blue-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <FaPhoneAlt
                  size={16}
                  className="relative z-10 group-hover:animate-bounce"
                />
                <span className="relative z-10">Llamar</span>
              </a>

              <a
                href="https://wa.me/5594981260943"
                className="group flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-full text-white uppercase text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-blue-500/40 hover:shadow-xl hover:scale-105 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <FaWhatsapp size={20} className="relative z-10" />
                <span className="relative z-10">Mensaje</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
