import { useState, useEffect } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isScrolled ? "bg-emerald-500" : "bg-white"
            }`}>
              <Code2 className={`w-6 h-6 ${isScrolled ? "text-white" : "text-emerald-500"}`} />
            </div>
            <span className={`text-xl font-bold ${isScrolled ? "text-gray-900" : "text-white"}`}>
              DevSites<span className="text-emerald-500">48h</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("portfolio")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-emerald-500" : "text-white hover:text-emerald-400"
              }`}
            >
              Portfólio
            </button>
            <button
              onClick={() => scrollToSection("processo")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-emerald-500" : "text-white hover:text-emerald-400"
              }`}
            >
              Processo
            </button>
            <button
              onClick={() => scrollToSection("precos")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-emerald-500" : "text-white hover:text-emerald-400"
              }`}
            >
              Preços
            </button>
            <a
              href="https://wa.me/554884217984"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold transition-all"
            >
              Começar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden ${isScrolled ? "text-gray-900" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-3 bg-white rounded-lg mt-4 shadow-lg px-4">
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="block w-full text-left text-gray-700 hover:text-emerald-500 font-medium py-2"
                >
                  Portfólio
                </button>
                <button
                  onClick={() => scrollToSection("processo")}
                  className="block w-full text-left text-gray-700 hover:text-emerald-500 font-medium py-2"
                >
                  Processo
                </button>
                <button
                  onClick={() => scrollToSection("precos")}
                  className="block w-full text-left text-gray-700 hover:text-emerald-500 font-medium py-2"
                >
                  Preços
                </button>
                <a
                  href="https://wa.me/554884217984"
                  className="block text-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold"
                >
                  Começar
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
