import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { ProductExperience } from "./components/ProductExperience";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { InteractiveDemo } from "./components/InteractiveDemo";
import { WhyDifferent } from "./components/WhyDifferent";
import { DownloadSection } from "./components/DownloadSection";
import { FeedbackSection } from "./components/FeedbackSection";
import { Footer } from "./components/Footer";
import { useTheme } from "./lib/useTheme";

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.dataset.pageHidden = document.hidden ? "true" : "false";
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#FF5911] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content" className="overflow-x-clip">
        <HeroSection />
        <MarqueeStrip />
        <ProductExperience />
        <FeatureShowcase />
        <InteractiveDemo />
        <WhyDifferent />
        <DownloadSection />
        <FeedbackSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}
