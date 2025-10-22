import { ExperienceSection } from "./components/Experience";
import { AboutMeSection } from "./components/AboutMe";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { ServicesSection } from "./components/Services";
import { TopBar } from "./components/TopBar";
import { CertificatesSection } from "./components/Certificates";
import { Footer } from "./components/Footer";
import { FAQSection } from "./components/Faq";
import { CTASection } from "./components/CTA";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { ContactModal } from "./components/ContactModal";

function App() {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => {
    setShowModal(false);
  };

  const handleShow = () => {
    setShowModal(true);
  };

  return (
    <div className="h-dvh overflow-y-scroll">
      <AnimatePresence>
        {showModal && <ContactModal onClose={handleClose} />}
      </AnimatePresence>

      <TopBar />
      <Navbar onShowModal={handleShow} />
      <Header />
      <AboutMeSection />
      <ExperienceSection />
      <ServicesSection />
      <CTASection />
      <CertificatesSection />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default App;
