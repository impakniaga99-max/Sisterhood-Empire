/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { OwnerHistorySection } from './components/OwnerHistorySection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ProductsServicesSection } from './components/ProductsServicesSection';
import { OperationsSection } from './components/OperationsSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1718]">
      <Header />
      <main>
        <HeroSection />
        <IdentitySection />
        <OwnerHistorySection />
        <VisionMissionSection />
        <RoadmapSection />
        <ProductsServicesSection />
        <OperationsSection />
        <GallerySection />
      </main>
      <ContactFooterSection />
    </div>
  );
}
