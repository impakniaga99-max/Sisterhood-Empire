import { useState } from 'react';
import { Check, Copy, Mail, Phone, Printer } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/companyProfile';
import { SocialButtons } from './SocialButtons';

export function ContactFooterSection() {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopyAllContact = async () => {
    const summaryText = [
      `${COMPANY_PROFILE.brandName} (${COMPANY_PROFILE.operatingName})`,
      `Nama untuk dihubungi: ${COMPANY_PROFILE.contact.person} (${COMPANY_PROFILE.owner.role})`,
      `No. Telefon: ${COMPANY_PROFILE.contact.phone}`,
      `Emel: ${COMPANY_PROFILE.contact.email}`,
      `Alamat Berdaftar: ${COMPANY_PROFILE.registeredAddress.fullText}`,
      `Alamat Operasi: ${COMPANY_PROFILE.operationalAddress.fullText}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <>
      <section id="hubungi" className="border-b border-[#1A1718]/10 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
                08. Maklumat Untuk Dihubungi
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
                Hubungi Pihak Pengurusan Syarikat
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#524A4D]">
                Untuk sebarang pertanyaan rasmi, urusan pembekalan, kerjasama perniagaan, atau
                tempahan pakaian wanita dan bersaiz besar (plus size), sila hubungi wakil rasmi
                syarikat.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={handleCopyAllContact}
                  className="inline-flex items-center gap-2 rounded-md border border-[#1A1718]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm font-medium text-[#1A1718] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8E0B56]/40 hover:text-[#8E0B56] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-[#8E0B56]" aria-hidden="true" />
                      <span>Butiran Lengkap Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Ringkasan Hubungan</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8E0B56] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#730845] cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Cetak / Muat Turun PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#1A1718]/10 bg-[#FAF8F5] p-6 md:p-8">
                <dl className="divide-y divide-[#1A1718]/10 text-sm">
                  <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-3">
                    <dt className="font-medium text-[#635B5E]">Nama Untuk Dihubungi</dt>
                    <dd className="font-semibold text-[#1A1718] sm:col-span-2">
                      {COMPANY_PROFILE.contact.person} · {COMPANY_PROFILE.owner.role}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                    <dt className="font-medium text-[#635B5E]">No. Telefon</dt>
                    <dd className="sm:col-span-2">
                      <a
                        href={COMPANY_PROFILE.contact.phoneHref}
                        className="inline-flex items-center gap-2 font-mono font-medium tabular-nums text-[#1A1718] hover:text-[#8E0B56]"
                      >
                        <Phone className="h-4 w-4 text-[#8E0B56]" aria-hidden="true" />
                        <span>{COMPANY_PROFILE.contact.phone}</span>
                      </a>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                    <dt className="font-medium text-[#635B5E]">Emel Rasmi</dt>
                    <dd className="sm:col-span-2">
                      <a
                        href={COMPANY_PROFILE.contact.emailHref}
                        className="inline-flex items-center gap-2 font-medium text-[#1A1718] hover:text-[#8E0B56]"
                      >
                        <Mail className="h-4 w-4 text-[#8E0B56]" aria-hidden="true" />
                        <span>{COMPANY_PROFILE.contact.email}</span>
                      </a>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                    <dt className="font-medium text-[#635B5E]">Premis Operasi</dt>
                    <dd className="leading-relaxed text-[#1A1718] sm:col-span-2">
                      {COMPANY_PROFILE.operationalAddress.fullText}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                    <dt className="font-medium text-[#635B5E]">Alamat Berdaftar</dt>
                    <dd className="leading-relaxed text-[#1A1718] sm:col-span-2">
                      {COMPANY_PROFILE.registeredAddress.fullText}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3 sm:items-start">
                    <dt className="font-medium text-[#635B5E] sm:pt-1.5">Media Sosial Rasmi</dt>
                    <dd className="sm:col-span-2">
                      <SocialButtons accounts={COMPANY_PROFILE.socialAccounts} />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#FAF8F5]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 py-10 text-xs text-[#635B5E] md:flex-row md:items-center">
          <div>
            <div className="font-serif text-base font-semibold text-[#1A1718]">
              {COMPANY_PROFILE.brandName}
            </div>
            <p className="mt-1">
              {COMPANY_PROFILE.operatingName} · Bertam Perdana, Kepala Batas, Pulau Pinang
            </p>
          </div>

          <nav
            aria-label="Navigasi kaki halaman"
            className="flex flex-wrap items-center gap-6 font-medium text-[#524A4D] print:hidden"
          >
            <a href="#identiti" className="hover:text-[#8E0B56]">
              Identiti
            </a>
            <a href="#pemilik" className="hover:text-[#8E0B56]">
              Pemilik
            </a>
            <a href="#visi-misi" className="hover:text-[#8E0B56]">
              Visi & Misi
            </a>
            <a href="#hala-tuju" className="hover:text-[#8E0B56]">
              Hala Tuju
            </a>
            <a href="#produk" className="hover:text-[#8E0B56]">
              Produk
            </a>
            <a href="#operasi" className="hover:text-[#8E0B56]">
              Operasi
            </a>
            <a href="#galeri" className="hover:text-[#8E0B56]">
              Galeri
            </a>
          </nav>

          <div className="text-left md:text-right">
            © {new Date().getFullYear()} {COMPANY_PROFILE.brandName}
          </div>
        </div>
      </footer>
    </>
  );
}
