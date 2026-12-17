import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COMPANY_PROFILE, ProductCategory, ProductImage } from '../data/companyProfile';

type CategoryFilter = 'semua' | ProductCategory['id'];

const PRODUCT_FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'semua', label: 'Semua Kategori' },
  { id: 'jeans', label: 'Koleksi Jeans Wanita' },
  { id: 'pakaian', label: 'Koleksi Pakaian Wanita' },
  { id: 'tambahan', label: 'Produk Fesyen Tambahan' },
];

export function ProductsServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('semua');
  const [lightboxImage, setLightboxImage] = useState<ProductImage | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section id="produk" className="border-b border-[#1A1718]/10 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
              05. Penawaran Produk & Perkhidmatan
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
              Senarai Produk Yang Ditawarkan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3F393B] md:text-base">
              {COMPANY_PROFILE.products.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tapis kategori produk"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#1A1718]/10 bg-[#FAF8F5] p-1 self-start lg:self-end print:hidden"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#8E0B56] text-white'
                      : 'text-[#524A4D] hover:bg-white hover:text-[#1A1718]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMPANY_PROFILE.products.categories.map((category) => {
            const isVisible = selectedCategory === 'semua' || selectedCategory === category.id;
            return (
              <article
                key={category.id}
                className={`flex flex-col justify-between rounded-xl border border-[#1A1718]/10 bg-[#FAF8F5] p-6 md:p-7 ${
                  isVisible ? 'flex' : 'hidden print:flex'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#1A1718]/10 pb-3">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#8E0B56]">
                      {category.index}.
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#635B5E]">
                      {category.items.length} Jenis Produk
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#1A1718]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#635B5E]">
                    {category.subtitle}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {category.images.map((image) => (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => setLightboxImage(image)}
                        aria-label={`Lihat imej ${image.alt}`}
                        className="group aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#1A1718]/10 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56] cursor-pointer"
                      >
                        {!failedSrcs[image.src] ? (
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() => markFailed(image.src)}
                            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
                              image.objectPosition === 'top' ? 'object-top' : 'object-center'
                            }`}
                          />
                        ) : (
                          <div className="h-full w-full bg-[#F2EEE8]" />
                        )}
                      </button>
                    ))}
                  </div>

                  <ul className="mt-5 divide-y divide-[#1A1718]/10 border-t border-b border-[#1A1718]/10 bg-white px-4">
                    {category.items.map((item) => (
                      <li key={item} className="py-3 text-sm font-medium text-[#1A1718]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#524A4D]">
          {COMPANY_PROFILE.products.closing}
        </p>

        <div id="perkhidmatan" className="mt-16 border-t border-[#1A1718]/10 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#635B5E]">
              Saluran Jualan & Sokongan Pelanggan
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1718] md:text-3xl">
              Perkhidmatan Yang Disediakan
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3F393B] md:text-base">
              {COMPANY_PROFILE.services.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY_PROFILE.services.list.map((service) => (
              <div
                key={service.index}
                className="rounded-xl border border-[#1A1718]/10 bg-white p-6"
              >
                <div className="font-mono text-xs font-medium tabular-nums text-[#8E0B56]">
                  {service.index}.
                </div>
                <h4 className="mt-2 font-serif text-lg font-semibold text-[#1A1718]">
                  {service.title}
                </h4>
                <ul className="mt-4 space-y-2.5 border-t border-[#1A1718]/10 pt-4 text-sm leading-relaxed text-[#524A4D]">
                  {service.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col justify-center rounded-xl border border-[#8E0B56]/20 bg-[#FAF8F5] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8E0B56]">
                Komitmen Perkhidmatan
              </p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-[#1A1718]">
                {COMPANY_PROFILE.services.closing}
              </p>
            </div>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Paparan imej produk"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1718]/90 p-4 backdrop-blur-xs print:hidden"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxImage(null);
            }}
            aria-label="Tutup paparan imej"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[90vw] items-center justify-center"
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[88vh] max-w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
