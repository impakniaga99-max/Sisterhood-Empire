import { COMPANY_PROFILE } from '../data/companyProfile';

export function VisionMissionSection() {
  return (
    <section id="visi-misi" className="border-b border-[#1A1718]/10 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
            03. Teras Halatuju Korporat
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
            Visi, Misi & Objektif Syarikat
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl bg-[#8E0B56] p-8 text-white lg:col-span-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                Visi Syarikat
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                Jenama Fesyen Wanita Berdaya Saing Di Malaysia
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/95 md:text-base">
                {COMPANY_PROFILE.vision.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/20 pt-4 text-xs text-white/85">
              Fokus Utama · Pakaian Berkualiti, Moden & Mampu Milik (Plus Size)
            </div>
          </div>

          <div className="rounded-xl border border-[#1A1718]/10 bg-[#FAF8F5] p-8 lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#635B5E]">
              Misi Syarikat
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1718]">
              Lima Komitmen Teras Pelaksanaan
            </h3>

            <ol className="mt-6 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10">
              {COMPANY_PROFILE.mission.map((item, idx) => (
                <li key={item} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-3 py-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#8E0B56]">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm leading-relaxed text-[#2F2A2C] md:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1A1718]/10 pt-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#635B5E]">
                Sasaran Operasi & Pertumbuhan
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1718]">
                Objektif Syarikat
              </h3>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#635B5E]">
              {COMPANY_PROFILE.objectives.length} Objektif Utama
            </span>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-x-10 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 md:grid-cols-2">
            {COMPANY_PROFILE.objectives.map((objective, idx) => (
              <li
                key={objective}
                className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 py-4"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-[#8E0B56]">
                  0{idx + 1}.
                </span>
                <span className="text-sm leading-relaxed text-[#2F2A2C]">{objective}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
