import { Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ["About us", "Services", "Use Cases", "Pricing", "Blog"];

  return (
    <>
      {/* Top Thin Decorative Bar */}
      <div className="w-full h-2 bg-light" />

      <header className="w-full bg-white border-b border-light sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span className="text-lg font-bold text-black">Positivus</span>
          </div>

          {/* Desktop Nav - Centered */}
          <nav className="hidden md:flex items-center gap-10 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item) => (
              <button
                key={item}
                className="text-sm font-medium text-black hover:text-primary transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="px-8 py-3 rounded-full border-2 border-black bg-white text-black text-sm font-medium hover:bg-black/5 transition-all duration-200">
              Request a quote
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6 text-black" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-light px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item}
                className="block w-full text-left text-sm font-medium text-black hover:text-primary transition-colors duration-200"
              >
                {item}
              </button>
            ))}
            <button className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-black text-sm font-medium hover:bg-black/5 transition-all duration-200">
              Request a quote
            </button>
          </div>
        )}
      </header>
    </>
  );
}
