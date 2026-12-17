import { useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/companyProfile';
import { SocialButtons } from './SocialButtons';

export function IdentitySection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="identiti" className="border-b border-[#1A1718]/10 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
              01. Identiti Korporat
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
              Maklumat Pendaftaran, Alamat & Saluran Rasmi
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#524A4D]">
              Butiran lengkap lokasi berdaftar, premis operasi fizikal di Bertam Perdana, serta
              rangkaian akaun media sosial rasmi milik {COMPANY_PROFILE.brandName}.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-[#FAF8F5] p-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#635B5E]">
                    {COMPANY_PROFILE.registeredAddress.label}
                  </p>
                  <address className="mt-3 not-italic text-sm leading-relaxed text-[#1A1718]">
                    {COMPANY_PROFILE.registeredAddress.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy('registered', COMPANY_PROFILE.registeredAddress.fullText)
                  }
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#8E0B56] hover:underline cursor-pointer print:hidden"
                >
                  {copiedKey === 'registered' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Alamat berdaftar disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin alamat berdaftar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-[#FAF8F5] p-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#635B5E]">
                    {COMPANY_PROFILE.operationalAddress.label}
                  </p>
                  <div className="mt-3 text-sm font-semibold text-[#1A1718]">
                    {COMPANY_PROFILE.operationalAddress.outletName}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#8E0B56]">
                    {COMPANY_PROFILE.operationalAddress.landmark}
                  </div>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-[#1A1718]">
                    {COMPANY_PROFILE.operationalAddress.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy('operational', COMPANY_PROFILE.operationalAddress.fullText)
                  }
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#8E0B56] hover:underline cursor-pointer print:hidden"
                >
                  {copiedKey === 'operational' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Alamat operasi disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin alamat operasi</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-[#1A1718]/10 pt-8">
              <h3 className="text-sm font-semibold text-[#1A1718]">
                Perhubungan Rasmi & Akaun Media Sosial Syarikat
              </h3>

              <dl className="mt-4 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 text-sm">
                <div className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-3">
                  <dt className="font-medium text-[#635B5E]">Emel Syarikat</dt>
                  <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                    <a
                      href={COMPANY_PROFILE.contact.emailHref}
                      className="inline-flex items-center gap-2 font-medium text-[#1A1718] hover:text-[#8E0B56]"
                    >
                      <Mail className="h-4 w-4 text-[#8E0B56]" aria-hidden="true" />
                      <span>{COMPANY_PROFILE.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', COMPANY_PROFILE.contact.email)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#635B5E] hover:text-[#8E0B56] cursor-pointer print:hidden"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8E0B56]" aria-hidden="true" />
                          <span>Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-3">
                  <dt className="font-medium text-[#635B5E]">No. Telefon / Nama Hubungan</dt>
                  <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                    <a
                      href={COMPANY_PROFILE.contact.phoneHref}
                      className="inline-flex items-center gap-2 font-mono font-medium tabular-nums text-[#1A1718] hover:text-[#8E0B56]"
                    >
                      <Phone className="h-4 w-4 text-[#8E0B56]" aria-hidden="true" />
                      <span>
                        {COMPANY_PROFILE.contact.phone} · {COMPANY_PROFILE.contact.person}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', COMPANY_PROFILE.contact.phone)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#635B5E] hover:text-[#8E0B56] cursor-pointer print:hidden"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8E0B56]" aria-hidden="true" />
                          <span>Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-3 sm:items-start">
                  <dt className="font-medium text-[#635B5E] sm:pt-1.5">Akaun TikTok Rasmi</dt>
                  <dd className="sm:col-span-2">
                    <SocialButtons
                      accounts={COMPANY_PROFILE.socialAccounts.filter(
                        (s) => s.platform === 'TikTok'
                      )}
                    />
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-3 sm:items-start">
                  <dt className="font-medium text-[#635B5E] sm:pt-1.5">
                    Facebook, Instagram & Threads
                  </dt>
                  <dd className="sm:col-span-2">
                    <SocialButtons
                      accounts={COMPANY_PROFILE.socialAccounts.filter(
                        (s) => s.platform !== 'TikTok'
                      )}
                    />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
