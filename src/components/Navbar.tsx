"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setShowDropdown(false);
  }, [pathname]);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const categories = [
    { name: "Kitchens", href: "/portfolio/kitchens" },
    { name: "Bathrooms", href: "/portfolio/bathrooms" },
    { name: "Apartments", href: "/portfolio/apartments" },
    { name: "Bedrooms", href: "/portfolio/bedrooms" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500">
      <nav
        className={`w-full max-w-6xl mx-4 md:mx-8 transition-all duration-700 ${
          isScrolled
            ? "glass-panel shadow-diffused rounded-full mt-4 py-3 px-6 md:px-8 border-rose/10"
            : "bg-transparent rounded-none mt-0 py-6 px-4 md:px-8 border-transparent"
        } flex items-center justify-between`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-lg md:text-xl tracking-wider font-medium text-espresso hover:text-sage transition-colors duration-500"
        >
          Evelyn Sterling
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider text-charcoal">
          {/* Portfolio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="flex items-center gap-1 py-2 text-espresso/80 hover:text-espresso transition-colors duration-300">
              Portfolio
              <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${showDropdown ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
                  className="absolute left-0 mt-1 w-48 glass-panel shadow-diffused rounded-2xl py-3 border-rose/10"
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className={`block px-5 py-2 text-xs tracking-widest uppercase hover:bg-cream/50 transition-colors duration-300 ${
                        pathname === cat.href ? "text-sage font-semibold" : "text-espresso/70 hover:text-espresso"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 transition-colors duration-300 ${
                pathname === link.href ? "text-sage" : "text-espresso/70 hover:text-espresso"
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div
                  layoutId="active-nav-dot"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sage"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}

          <Link
            href="/contact"
            className="px-5 py-2.5 bg-espresso text-alabaster text-xs uppercase tracking-widest rounded-full hover:bg-sage transition-all duration-500 hover:shadow-diffused"
          >
            Inquire
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-espresso hover:text-sage transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed inset-0 top-[88px] z-40 bg-alabaster/98 backdrop-blur-lg flex flex-col justify-between p-8 border-t border-rose/10 md:hidden"
          >
            <div className="flex flex-col gap-6 mt-4">
              <span className="text-xs uppercase tracking-widest text-rose font-medium">Curated Spaces</span>
              <div className="flex flex-col gap-4 pl-2 border-l border-cream">
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className={`text-xl font-serif font-light transition-colors ${
                      pathname === cat.href ? "text-sage" : "text-espresso/70"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <div className="h-px bg-cream my-2" />

              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-2xl font-serif font-light transition-colors ${
                      pathname === link.href ? "text-sage" : "text-espresso"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 mb-8">
              <Link
                href="/contact"
                className="w-full text-center py-4 bg-espresso text-alabaster uppercase tracking-widest text-xs rounded-full hover:bg-sage transition-colors duration-500"
              >
                Inquire
              </Link>
              <div className="text-center text-xs tracking-wider text-espresso/40">
                © {new Date().getFullYear()} Evelyn Sterling. All rights reserved.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
