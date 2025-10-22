import { motion } from "motion/react";

interface ContactModalprops {
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalprops> = ({ onClose }) => {
  return (
    <motion.div
      onClick={onClose}
      initial={{
        backgroundColor: "#0000",
        filter: "blur(0px)",
      }}
      animate={{
        backgroundColor: "#0009",
        backdropFilter: "blur(2px)",
      }}
      exit={{
        backgroundColor: "#0000",
        filter: "blur(0px)",
      }}
      className="fixed  w-full h-dvh grid place-content-center z-9999"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-800 max-w-[500px]"
      >
        <h2>Hola</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore ad
          eum dicta. Odit pariatur nihil cum, placeat, quo perferendis facere
          inventore voluptas deserunt asperiores eius numquam, porro sint?
          Facilis, aperiam?
        </p>
      </motion.div>
    </motion.div>
  );
};
