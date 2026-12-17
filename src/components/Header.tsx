import { useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/companyProfile';

const NAV_LINKS = [
  { href: '#identiti', label: 'Profil' },
  { href: '#visi-misi', label: 'Visi & Misi' },
  { href: '#produk', label: 'Produk' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#hubungi', label: 'Hubungi' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePrint = () => {
    setMobileMenuOpen(false);
    window.print();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1A1718]/10 bg-[#FAF8F5]/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-[#1A1718] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E0B56]"
        >
          {COMPANY_PROFILE.brandName}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524A4D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#8E0B56] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E0B56]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#8E0B56] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#730845] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56] cursor-pointer"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cetak / Simpan PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#1A1718]/15 text-[#1A1718] md:hidden cursor-pointer hover:bg-[#F2EEE8]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#1A1718]/10 bg-[#FAF8F5] px-6 py-4 md:hidden">
          <nav aria-label="Navigasi mudah alih" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#1A1718] hover:text-[#8E0B56]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handlePrint}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#8E0B56] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
