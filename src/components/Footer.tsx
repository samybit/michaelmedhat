import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Kitchens", href: "/portfolio/kitchens" },
    { name: "Bathrooms", href: "/portfolio/bathrooms" },
    { name: "Apartments", href: "/portfolio/apartments" },
    { name: "Bedrooms", href: "/portfolio/bedrooms" },
    { name: "About & Philosophy", href: "/about" },
    { name: "Get in Touch", href: "/contact" },
  ];

  return (
    <footer className="bg-cream border-t border-rose/10 py-16 md:py-24 px-6 md:px-12 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        
        {/* Brand & Quote */}
        <div className="col-span-1 md:col-span-6 flex flex-col gap-6">
          <Link href="/" className="font-serif text-2xl tracking-wider text-espresso">
            Evelyn Sterling
          </Link>
          <p className="font-serif text-lg md:text-xl font-light text-espresso/70 max-w-sm italic leading-relaxed">
            "A home should be a quiet sensory harbor, curated with patience and natural honesty."
          </p>
          <div className="flex flex-col gap-1 text-sm text-espresso/60 mt-4">
            <span className="font-medium text-espresso/80">Sterling Studio</span>
            <span>Copenhagen / Kyoto</span>
          </div>
        </div>

        {/* Directory Links */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
          <h4 className="text-xs uppercase tracking-widest text-rose font-semibold">Directory</h4>
          <ul className="flex flex-col gap-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-espresso/75 hover:text-sage transition-colors duration-300 flex items-center gap-0.5 group"
                >
                  {link.name}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs">
                    ↳
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Studio Contacts & Socials */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
          <h4 className="text-xs uppercase tracking-widest text-rose font-semibold">Inquiries</h4>
          <div className="flex flex-col gap-4 text-sm">
            <a
              href="mailto:studio@evelynsterling.com"
              className="text-espresso/85 hover:text-sage transition-colors duration-300 font-medium break-all flex items-center gap-1"
            >
              studio@evelynsterling.com
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-xs uppercase tracking-widest text-espresso/40">Connect</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-espresso/75 hover:text-sage transition-colors duration-300 flex items-center gap-1"
              >
                Instagram <ArrowUpRight className="w-3 h-3 text-espresso/45" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="text-espresso/75 hover:text-sage transition-colors duration-300 flex items-center gap-1"
              >
                Pinterest <ArrowUpRight className="w-3 h-3 text-espresso/45" />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto w-full border-t border-espresso/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-wider text-espresso/50">
        <div>
          © {currentYear} Evelyn Sterling Studio. All rights reserved.
        </div>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-espresso transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-espresso transition-colors">Terms of Work</Link>
        </div>
      </div>
    </footer>
  );
}
