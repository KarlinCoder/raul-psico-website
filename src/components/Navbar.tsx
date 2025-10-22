import { useState, useEffect } from "react";
import profile_pic from "../assets/profile_pic.jpg";

const links = [
  { link: "#inicio", text: "Inicio" },
  { link: "#sobremi", text: "Sobre mí" },
  { link: "#experiencia", text: "Experiencia" },
  { link: "#servicios", text: "Servicios" },
  { link: "#certificados", text: "Certificados" },
];

interface NavbarProps {
  onShowModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onShowModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-white shadow-md shadow-black/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex justify-between items-center py-3 md:py-4">
          <a
            href="#inicio"
            className="flex gap-3 items-center group cursor-pointer"
          >
            <div className="relative">
              <img
                src={profile_pic}
                alt="Raul Pérez - Logo"
                className="relative w-11 h-11 md:w-12 md:h-12 rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col">
              <h2 className="font-bold text-lg md:text-xl text-gray-900 leading-tight group-hover:text-blue-700 transition-colors duration-300">
                Raul Pérez
              </h2>
              <p className="text-xs md:text-sm text-gray-600">Psicoanalista</p>
            </div>
          </a>

          {/* Links de navegación - Desktop */}
          <ul className="hidden lg:flex gap-1 items-center">
            {links.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  className="relative inline-block px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-700 group transition-colors duration-300"
                >
                  {item.text}
                  <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={onShowModal}
            className="hidden cursor-pointer lg:inline-flex items-center gap-2 rounded-full border-2 border-blue-600 bg-transparent hover:bg-blue-600/30 px-6 py-2 text-sm font-semibold text-blue-700 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Contacto
          </button>

          {/* Botón hamburguesa - Mobile */}
          <button
            onClick={toggleMenu}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Menú móvil desplegable */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-2 pt-2">
            {links.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  onClick={closeMenu}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300 group"
                >
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {item.text}
                </a>
              </li>
            ))}

            {/* Botón de contacto en móvil */}
            <li className="mt-2 px-4">
              <a
                href="#contacto"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Overlay para cerrar menú en móvil */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
          onClick={closeMenu}
        ></div>
      )}
    </nav>
  );
};
