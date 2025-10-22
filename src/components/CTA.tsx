import { FaHeartbeat } from "react-icons/fa";

export const CTASection = () => {
  return (
    <div className="w-full">
      <div className="bg-gradient-to-br from-[#0a1a3f] via-[#0f245c] to-[#07102a] shadow-xl p-10 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-block mb-4">
            <div className="size-20 bg-white/20 rounded-full flex items-center justify-center mx-auto">
              <FaHeartbeat color="#fff" size={30} />
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            ¿Listo para comenzar tu transformación?
          </h3>

          <p className="text-blue-50 mb-6 text-lg leading-relaxed max-w-2xl mx-auto">
            Si sientes que es momento de dar un paso hacia tu bienestar, no
            esperes más.
          </p>

          <a
            href="tel:+5594981260943"
            className="inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-blue-700 font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Llama ahora
          </a>

          <p className="text-blue-100 text-sm mt-4">
            Atención confidencial y profesional
          </p>
        </div>
      </div>
    </div>
  );
};
