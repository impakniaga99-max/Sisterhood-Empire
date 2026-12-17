import { COMPANY_PROFILE } from '../data/companyProfile';

export function OperationsSection() {
  return (
    <section id="operasi" className="border-b border-[#1A1718]/10 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
            06. Infrastruktur, Tenaga Kerja & Rangkaian
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
            Kawasan Operasi dan Liputan Perkhidmatan
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#3F393B] md:text-base">
            {COMPANY_PROFILE.operationsCoverage.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPANY_PROFILE.operationsCoverage.areas.map((area) => (
            <div
              key={area.index}
              className="rounded-xl border border-[#1A1718]/10 bg-white p-6"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium tabular-nums text-[#8E0B56]">
                  {area.index}.
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1A1718]">
                  {area.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#524A4D]">{area.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#524A4D]">
          {COMPANY_PROFILE.operationsCoverage.closing}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#1A1718]/10 pt-12 lg:grid-cols-12">
          <div className="rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#635B5E]">
              Organisasi & Sumber Manusia
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1718]">
              Bilangan Pekerja
            </h3>

            <div className="mt-5 flex items-baseline gap-3 border-t border-b border-[#1A1718]/10 py-4">
              <span className="font-mono text-4xl font-semibold tabular-nums text-[#8E0B56]">
                {COMPANY_PROFILE.workforce.totalCount}
              </span>
              <span className="text-sm font-medium text-[#1A1718]">
                Orang Kakitangan Pengurusan & Operasi
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#524A4D]">
              {COMPANY_PROFILE.workforce.intro}
            </p>

            <ul className="mt-5 divide-y divide-[#1A1718]/10 border-t border-[#1A1718]/10 text-sm text-[#1A1718]">
              {COMPANY_PROFILE.workforce.roles.map((role, idx) => (
                <li key={role} className="grid grid-cols-[2rem_1fr] items-baseline gap-2 py-3">
                  <span className="font-mono text-xs tabular-nums text-[#8E0B56]">
                    0{idx + 1}.
                  </span>
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7 lg:col-span-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#635B5E]">
                  Infrastruktur Premis & Digital
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1718]">
                  Kemudahan dan Aset Syarikat
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#635B5E]">
                {COMPANY_PROFILE.facilitiesAndAssets.length} Aset Utama
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#524A4D]">
              Bagi memastikan kelancaran operasi harian, syarikat mempunyai kemudahan dan aset
              perniagaan seperti berikut:
            </p>

            <ol className="mt-5 grid grid-cols-1 gap-x-8 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 sm:grid-cols-2">
              {COMPANY_PROFILE.facilitiesAndAssets.map((asset, idx) => (
                <li
                  key={asset}
                  className="grid grid-cols-[2rem_1fr] items-baseline gap-2 py-3.5 text-sm text-[#1A1718]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#8E0B56]">
                    0{idx + 1}.
                  </span>
                  <span>{asset}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#635B5E]">
              Keupayaan Jualan & Logistik
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1718]">
              Kapasiti Operasi Syarikat
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#524A4D]">
              {COMPANY_PROFILE.operationalCapacity.intro}
            </p>

            <ul className="mt-5 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10">
              {COMPANY_PROFILE.operationalCapacity.capabilities.map((cap, idx) => (
                <li
                  key={cap}
                  className="grid grid-cols-[2rem_1fr] items-baseline gap-2 py-3.5 text-sm text-[#1A1718]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#8E0B56]">
                    0{idx + 1}.
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm leading-relaxed text-[#524A4D]">
              {COMPANY_PROFILE.operationalCapacity.closing}
            </p>
          </div>

          <div className="rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#635B5E]">
              Rantaian Bekalan & Ekosistem Perniagaan
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1718]">
              Rakan Strategik atau Pembekal Utama
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#524A4D]">
              {COMPANY_PROFILE.strategicPartners.intro}
            </p>

            <ol className="mt-5 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10">
              {COMPANY_PROFILE.strategicPartners.partners.map((partner, idx) => (
                <li
                  key={partner}
                  className="grid grid-cols-[2rem_1fr] items-baseline gap-2 py-3.5 text-sm text-[#1A1718]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#8E0B56]">
                    0{idx + 1}.
                  </span>
                  <span>{partner}</span>
                </li>
              ))}
            </ol>

            <p className="mt-4 text-sm leading-relaxed text-[#524A4D]">
              {COMPANY_PROFILE.strategicPartners.closing}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
