import { Link, useLocation } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: '/builder',   label: 'Studio' },
  { href: '/shop',      label: 'Shop' },
  { href: '/occasions', label: 'Occasions' },
  { href: '/lookbook',  label: 'Lookbook' },
  { href: '/about',     label: 'Maison' },
];

function BotanicalMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="20"
      viewBox="0 0 14 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 1C7 1 1 5.5 1 10.5C1 14.09 3.69 17 7 17C10.31 17 13 14.09 13 10.5C13 5.5 7 1 7 1Z"
        stroke="currentColor"
        strokeWidth="0.75"
        fill="none"
      />
      <line x1="7" y1="17" x2="7" y2="20" stroke="currentColor" strokeWidth="0.75" />
      <line x1="7" y1="7" x2="7" y2="14" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
      <path d="M7 10 C4.5 12 2.5 13 1.5 13.5" stroke="currentColor" strokeWidth="0.65" opacity="0.35" />
      <path d="M7 10 C9.5 12 11.5 13 12.5 13.5" stroke="currentColor" strokeWidth="0.65" opacity="0.35" />
    </svg>
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full z-50 mix-blend-difference text-ivory pointer-events-none">
        <div className="flex items-center justify-between px-6 py-5 md:px-12 md:py-7 pointer-events-auto">
          {/* Brand mark + name */}
          <Link href="/" className="group flex items-center gap-2.5 hover:opacity-75 transition-opacity duration-500">
            <BotanicalMark className="opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="font-serif text-xl tracking-[0.18em] uppercase">
              Lumière
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.18em]">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:opacity-70 transition-opacity duration-300 ${
                  location === link.href ? 'border-b border-current pb-0.5' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-1 pointer-events-auto"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-[0.5px] bg-current transition-transform duration-300 origin-center ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-5 h-[0.5px] bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[0.5px] bg-current transition-transform duration-300 origin-center ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-charcoal/70 z-40 md:hidden backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 bottom-0 w-72 bg-ivory z-50 flex flex-col pt-24 pb-10 px-10 md:hidden"
            >
              <button
                className="absolute top-6 right-6 text-smoke/40 hover:text-charcoal text-2xl font-light leading-none"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
              <div className="flex items-center gap-2 mb-10">
                <BotanicalMark className="text-charcoal opacity-60" />
                <span className="font-serif text-sm tracking-[0.18em] uppercase text-charcoal">Lumière</span>
              </div>
              <nav className="flex flex-col gap-5">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-serif text-3xl text-charcoal hover:text-rouge transition-colors duration-300 ${
                      location === link.href ? 'text-rouge' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-smoke/30">Lumière Atelier</p>
                <p className="text-[10px] text-smoke/20">Los Angeles, California</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
