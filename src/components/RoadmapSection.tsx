import { useState } from 'react';
import { COMPANY_PROFILE, RoadmapPhase } from '../data/companyProfile';

type PhaseFilter = 'semua' | RoadmapPhase['id'];

const FILTER_OPTIONS: { id: PhaseFilter; label: string }[] = [
  { id: 'semua', label: 'Semua Fasa' },
  { id: 'pendek', label: '01. Jangka Pendek' },
  { id: 'sederhana', label: '02. Jangka Sederhana' },
  { id: 'panjang', label: '03. Jangka Panjang' },
];

export function RoadmapSection() {
  const [selectedPhase, setSelectedPhase] = useState<PhaseFilter>('semua');

  return (
    <section id="hala-tuju" className="border-b border-[#1A1718]/10 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
              04. Strategi Pertumbuhan
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
              Hala Tuju dan Perancangan Perniagaan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3F393B] md:text-base">
              {COMPANY_PROFILE.roadmap.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tapis fasa perancangan perniagaan"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#1A1718]/10 bg-white p-1 self-start lg:self-end print:hidden"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedPhase === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedPhase(option.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#8E0B56] text-white'
                      : 'text-[#524A4D] hover:bg-[#FAF8F5] hover:text-[#1A1718]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMPANY_PROFILE.roadmap.phases.map((phase) => {
            const isVisible = selectedPhase === 'semua' || selectedPhase === phase.id;
            return (
              <article
                key={phase.id}
                className={`flex flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7 ${
                  isVisible ? 'flex' : 'hidden print:flex'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#1A1718]/10 pb-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#8E0B56]">
                      {phase.index}.
                    </span>
                    <span className="text-xs text-[#635B5E] text-right">{phase.horizon}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#1A1718]">
                    {phase.title}
                  </h3>

                  <ul className="mt-5 divide-y divide-[#1A1718]/10 border-t border-[#1A1718]/10">
                    {phase.items.map((item) => (
                      <li key={item} className="py-3 text-sm leading-relaxed text-[#3F393B]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl border border-[#1A1718]/10 bg-white p-6 md:p-7">
          <p className="max-w-4xl text-sm leading-relaxed text-[#2F2A2C] md:text-base">
            {COMPANY_PROFILE.roadmap.closing}
          </p>
        </div>
      </div>
    </section>
  );
}
