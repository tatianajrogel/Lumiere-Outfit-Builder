import { Link } from "wouter";

function BotanicalMark() {
  return (
    <svg width="10" height="15" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="inline-block">
      <path d="M7 1C7 1 1 5.5 1 10.5C1 14.09 3.69 17 7 17C10.31 17 13 14.09 13 10.5C13 5.5 7 1 7 1Z" stroke="currentColor" strokeWidth="0.75" fill="none" />
      <line x1="7" y1="17" x2="7" y2="20" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-surfacedark text-petal py-14 px-6 md:px-12 text-sm border-t border-ivory/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <BotanicalMark />
            <h3 className="font-serif text-xl text-ivory tracking-[0.1em]">Lumière</h3>
          </div>
          <p className="opacity-70 leading-relaxed max-w-sm font-light text-sm">
            A garment becomes a point of entry through which a version of you comes into light.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="uppercase tracking-[0.2em] text-[10px] text-ivory/60 mb-1">Explore</h4>
          <Link href="/builder" className="hover:text-ivory transition-colors duration-300 w-fit">The Studio</Link>
          <Link href="/shop" className="hover:text-ivory transition-colors duration-300 w-fit">The Edit</Link>
          <Link href="/occasions" className="hover:text-ivory transition-colors duration-300 w-fit">Occasions</Link>
          <Link href="/lookbook" className="hover:text-ivory transition-colors duration-300 w-fit">SS26 Lookbook</Link>
          <Link href="/about" className="hover:text-ivory transition-colors duration-300 w-fit">Maison</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="uppercase tracking-[0.2em] text-[10px] text-ivory/60 mb-1">Atelier</h4>
          <p className="opacity-70 font-light leading-relaxed">8560 Sunset Blvd<br />West Hollywood, CA 90069</p>
          <a
            href="mailto:studio@lumiere.com"
            className="hover:text-ivory transition-colors duration-300 w-fit underline underline-offset-4 decoration-petal/20 hover:decoration-ivory"
          >
            studio@lumiere.com
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-petal/8 text-[10px] opacity-50 flex justify-between uppercase tracking-wider">
        <span>© {new Date().getFullYear()} Lumière Los Angeles</span>
        <span className="flex gap-6">
          <span>Terms / Privacy</span>
          <Link href="/admin" className="opacity-40 hover:opacity-70 transition-opacity">Admin</Link>
        </span>
      </div>
    </footer>
  );
}
