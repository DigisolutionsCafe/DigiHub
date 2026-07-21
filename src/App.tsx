/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import ShowcaseGallery from './components/ShowcaseGallery';
import FeatureSplit from './components/FeatureSplit';
import StatsCounter from './components/StatsCounter';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';
import { useLenis } from './hooks/useLenis';

export default function App() {
  // Initialize smooth inertia scrolling for desktop browsers
  useLenis();

  return (
    <div className="bg-[#0D0D0F] min-h-screen text-white antialiased selection:bg-white selection:text-black">
      {/* 1. Global film grain texture */}
      <GrainOverlay />

      {/* 2. Global fluid custom cursor */}
      <CustomCursor />

      {/* 3. Sticky glass blur navigation bar */}
      <Navbar />

      {/* 4. Scrollable sections wrapper */}
      <main>
        {/* Dynamic character-figurine hero carousel */}
        <Hero />

        {/* Dynamic horizontal text ticker marquee */}
        <MarqueeStrip />

        {/* Scroll-pinned horizontal projects list */}
        <ShowcaseGallery />

        {/* Alternating design feature split blocks */}
        <FeatureSplit />

        {/* Continuous scroll numerical increment counter */}
        <StatsCounter />

        {/* Interactive progress pipeline step timeline */}
        <ProcessTimeline />

        {/* Auto rotating reviews card deck */}
        <Testimonials />

        {/* Color-shifting magnetic CTA panel */}
        <CTABanner />
      </main>

      {/* 5. Parallax closing footer */}
      <Footer />
    </div>
  );
}
