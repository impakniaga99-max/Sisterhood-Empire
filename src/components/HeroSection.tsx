import { useState } from 'react';
import { ArrowDownRight, PhoneCall } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/companyProfile';

export function HeroSection() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="top" className="border-b border-[#1A1718]/10 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-20 print:py-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#635B5E]">
                Profil Syarikat Rasmi · Ditubuhkan {COMPANY_PROFILE.foundedYear} · Bertam, Pulau Pinang
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.3vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-[#1A1718]">
                {COMPANY_PROFILE.brandName}
              </h1>

              <p className="mt-3 font-serif text-lg italic text-[#8E0B56] md:text-xl">
                “{COMPANY_PROFILE.tagline}”
              </p>

              <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[#3F393B]">
                <p>
                  Perniagaan fesyen dan pakaian wanita yang berpusat di Pusat Bandar Bertam Perdana,
                  Kepala Batas, Pulau Pinang dengan pengkhususan dalam koleksi jeans dan pakaian
                  wanita bersaiz besar (plus size) yang selesa, berkualiti, moden serta mampu milik.
                </p>
                <p>
                  Beroperasi secara bersepadu melalui premis kedai fizikal{' '}
                  <span className="font-semibold text-[#1A1718]">
                    {COMPANY_PROFILE.operatingName}
                  </span>{' '}
                  serta saluran jualan digital TikTok Shop dan media sosial bagi memenuhi permintaan
                  pelanggan di seluruh Malaysia.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 print:hidden">
              <a
                href="#identiti"
                className="inline-flex items-center gap-2 rounded-md bg-[#8E0B56] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#730845] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56]"
              >
                <span>Terokai Profil Lengkap</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#hubungi"
                className="inline-flex items-center gap-2 rounded-md border border-[#1A1718]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#1A1718] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8E0B56]/40 hover:text-[#8E0B56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56]"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hubungi Pengarah</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-8">
              <div className="flex flex-1 items-center justify-center rounded-lg bg-[#F5F1EB] p-6">
                {!logoError ? (
                  <img
                    src={COMPANY_PROFILE.logoPath}
                    alt="Logo Rasmi Sisterhood Empire — Confidence In Every Curve Small To Plussize 2022"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="max-h-72 w-auto rounded-lg object-contain"
                  />
                ) : (
                  <div className="flex h-64 w-64 flex-col items-center justify-center rounded-full border-2 border-[#8E0B56]/30 bg-white p-6 text-center">
                    <span className="font-serif text-xl font-semibold text-[#8E0B56]">
                      Sisterhood Empire
                    </span>
                    <span className="mt-2 text-xs text-[#635B5E]">
                      Confidence In Every Curve · 2022
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-[#1A1718]/10 pt-4 text-xs text-[#635B5E]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-[#1A1718]">Nama Operasi Kedai</span>
                  <span className="text-right">{COMPANY_PROFILE.operatingName}</span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <span className="font-medium text-[#1A1718]">Pengarah Syarikat</span>
                  <span className="text-right">{COMPANY_PROFILE.owner.fullName}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 bg-white md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="p-5 md:p-6">
            <div className="font-mono text-2xl font-medium tabular-nums text-[#8E0B56]">
              {COMPANY_PROFILE.foundedYear}
            </div>
            <div className="mt-1 text-xs font-medium text-[#635B5E]">Tahun Penubuhan Syarikat</div>
          </div>
          <div className="p-5 md:p-6">
            <div className="font-mono text-2xl font-medium tabular-nums text-[#1A1718]">
              {COMPANY_PROFILE.workforce.totalCount} Orang
            </div>
            <div className="mt-1 text-xs font-medium text-[#635B5E]">Tenaga Kerja Pengurusan & Operasi</div>
          </div>
          <div className="p-5 md:p-6">
            <div className="font-mono text-2xl font-medium tabular-nums text-[#1A1718]">
              2017 – 2026
            </div>
            <div className="mt-1 text-xs font-medium text-[#635B5E]">Pengalaman Keusahawanan Pemilik</div>
          </div>
          <div className="p-5 md:p-6">
            <div className="font-serif text-xl font-semibold text-[#1A1718]">
              Seluruh Malaysia
            </div>
            <div className="mt-1 text-xs font-medium text-[#635B5E]">Liputan Jualan Digital & Kurier</div>
          </div>
        </div>
      </div>
    </section>
  );
}
