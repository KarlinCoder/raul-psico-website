export const Footer = () => {
  return (
    <footer className="bg-[#0a1a3f] text-blue-100 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-5 gap-4">
        {/* Información */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} Raúl Pérez. Todos los derechos
          reservados.
        </p>

        {/* Contacto */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-center md:text-left">
          <p>
            Email:{" "}
            <a
              href="mailto:rawlyperez@gmail.com"
              className="underline hover:text-white"
            >
              rawlyperez@gmail.com
            </a>
          </p>
          <p>
            WhatsApp:{" "}
            <a
              href="https://wa.me/5594981260943"
              className="underline hover:text-white"
            >
              +55 (94) 98126-0943
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
