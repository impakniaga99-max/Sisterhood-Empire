import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_IMAGES, GalleryImage } from '../data/companyProfile';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const landscapeImages = GALLERY_IMAGES.filter((img) => img.orientation === 'landscape');
  const portraitImages = GALLERY_IMAGES.filter((img) => img.orientation === 'portrait');

  const activeImage: GalleryImage | null =
    activeIndex !== null ? GALLERY_IMAGES[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  const openLightbox = (src: string) => {
    const idx = GALLERY_IMAGES.findIndex((item) => item.src === src);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  return (
    <section id="galeri" className="border-b border-[#1A1718]/10 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20 print:py-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8E0B56]">
            07. Dokumentasi Visual
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1718]">
            Galeri Premis, Operasi & Koleksi
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 print:grid-cols-3 print:gap-3">
          {landscapeImages.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => openLightbox(image.src)}
              aria-label={`Lihat imej ${image.alt}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#1A1718]/10 bg-[#FAF8F5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56] cursor-pointer"
            >
              {!failedSrcs[image.src] ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(image.src)}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#F2EEE8] p-4" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 print:grid-cols-4 print:gap-3">
          {portraitImages.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => openLightbox(image.src)}
              aria-label={`Lihat imej ${image.alt}`}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#1A1718]/10 bg-[#FAF8F5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56] cursor-pointer"
            >
              {!failedSrcs[image.src] ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(image.src)}
                  className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
                    image.objectPosition === 'top' ? 'object-top' : 'object-center'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#F2EEE8] p-4" />
              )}
            </button>
          ))}
        </div>
      </div>

      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Paparan imej penuh"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1718]/90 p-4 backdrop-blur-xs print:hidden"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(null);
            }}
            aria-label="Tutup paparan imej"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
              );
            }}
            aria-label="Imej sebelumnya"
            className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[90vw] items-center justify-center"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[88vh] max-w-full rounded-lg object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_IMAGES.length);
            }}
            aria-label="Imej seterusnya"
            className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
