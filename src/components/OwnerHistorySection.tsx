import { COMPANY_PROFILE } from '../data/companyProfile';

export function OwnerHistorySection() {
  const { owner } = COMPANY_PROFILE;

  return (
    <section id="pemilik" className="border-b border-[#1A1718]/10 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
              02. Profil Pemilik & Latar Belakang
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
              {owner.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#635B5E]">{owner.role}</p>

            <dl className="mt-6 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 bg-white px-5 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#635B5E]">Nama Pemilik</dt>
                <dd className="font-semibold text-[#1A1718] text-right">{owner.displayName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#635B5E]">Jawatan Dalam Syarikat</dt>
                <dd className="font-medium text-[#1A1718] text-right">{owner.role}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#635B5E]">Umur Pemilik</dt>
                <dd className="font-mono font-medium tabular-nums text-[#1A1718] text-right">
                  {owner.age}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#635B5E]">Tahap Pendidikan</dt>
                <dd className="font-medium text-[#1A1718] text-right">{owner.education}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#635B5E]">
              Latar Belakang Pemilik & Penubuhan Syarikat
            </h3>

            <div className="mt-5 max-w-prose space-y-4 text-base leading-[1.75] text-[#2F2A2C]">
              {owner.bioParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#8E0B56]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#1A1718]/10 pt-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#635B5E]">
                Rekod Pengalaman Keusahawanan
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1718]">
                Garis Masa Pengalaman Berniaga (2017 – 2026)
              </h3>
            </div>
            <span className="text-xs font-mono text-[#635B5E] tabular-nums">
              4 Fasa Perkembangan Perniagaan
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {owner.milestones.map((milestone) => (
              <div
                key={milestone.period}
                className="flex flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-white p-6"
              >
                <div>
                  <div className="font-mono text-sm font-medium tabular-nums text-[#8E0B56]">
                    {milestone.period}
                  </div>
                  <h4 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#1A1718]">
                    {milestone.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#524A4D]">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
