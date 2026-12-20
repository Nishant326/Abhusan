import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { UnveilingScrollytelling } from "./components/UnveilingScrollytelling";
import { CollectionsSection } from "./components/CollectionsSection";
import { SignatureJewellery } from "./components/SignatureJewellery";
import { CraftsmanshipSection } from "./components/CraftsmanshipSection";
import { EmotionalCampaign } from "./components/EmotionalCampaign";
import { GiftingSection } from "./components/GiftingSection";
import { Footer } from "./components/Footer";
import {
  BagDrawer,
  ConciergeModal,
  PieceQuickView,
  SearchOverlay,
} from "./components/AtelierDrawers";
import { type JewelleryPiece } from "./data/aurelle";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [bagItems, setBagItems] = useState<JewelleryPiece[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<JewelleryPiece | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [conciergeMode, setConciergeMode] = useState<"appointment" | "account" | null>(
    null
  );

  // Brief luxury preloader lift
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  // Initialize smooth Lenis scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const handleAddToBag = (piece: JewelleryPiece) => {
    setBagItems((prev) => {
      if (prev.some((p) => p.id === piece.id)) return prev;
      return [...prev, piece];
    });
    setBagOpen(true);
  };

  const handleRemoveFromBag = (id: string) => {
    setBagItems((prev) => prev.filter((p) => p.id !== id));
  };

  const handleExploreCategory = (category: string) => {
    setActiveFilter(category);
    const target = document.getElementById("signature");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#F8F5EF] text-[#30251F]">
        <Preloader visible={loading} />

        <Navbar
          bagCount={bagItems.length}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onOpenAccount={() => setConciergeMode("account")}
        />

        <main>
          <HeroSection ready={!loading} />
          <UnveilingScrollytelling />
          <CollectionsSection onExploreCategory={handleExploreCategory} />
          <SignatureJewellery
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onSelectPiece={setSelectedPiece}
            onAddToBag={handleAddToBag}
          />
          <CraftsmanshipSection />
          <EmotionalCampaign
            onBookAppointment={() => setConciergeMode("appointment")}
          />
          <GiftingSection
            onOpenGiftInquiry={() => setConciergeMode("appointment")}
          />
        </main>

        <Footer />

        {/* Refined Frontend-Only Interactive Overlays */}
        <PieceQuickView
          piece={selectedPiece}
          onClose={() => setSelectedPiece(null)}
          onAddToBag={handleAddToBag}
        />
        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectPiece={setSelectedPiece}
        />
        <BagDrawer
          open={bagOpen}
          items={bagItems}
          onClose={() => setBagOpen(false)}
          onRemove={handleRemoveFromBag}
        />
        <ConciergeModal
          mode={conciergeMode}
          onClose={() => setConciergeMode(null)}
        />
      </div>
    </MotionConfig>
  );
}
