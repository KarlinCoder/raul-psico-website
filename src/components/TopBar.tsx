import { MdEmail } from "react-icons/md";

const subTextClasses = "text-white/80 text-xs font-[Inter]";

export const TopBar = () => {
  return (
    <div className="bg-slate-800 py-2 flex items-center gap-8 justify-start px-50">
      <div className={`flex items-center gap-1 ${subTextClasses}`}>
        <MdEmail size={14} />
        <p>rawlyperez@gmail.com</p>
      </div>

      <p className={subTextClasses}>Pais, Provincia</p>
      <p className={`ml-auto ${subTextClasses}`}>Raul Pérez | Psicoanalista</p>
    </div>
  );
};
