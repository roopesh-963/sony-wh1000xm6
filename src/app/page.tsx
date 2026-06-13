import CanvasSequence from "@/components/CanvasSequence";
import StoryText from "@/components/StoryText";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-brand-dark overflow-x-hidden">
      {/* 
        The CanvasSequence component is sticky and spans 400vh.
        It uses Framer Motion to map scroll progress to image frames.
      */}
      <CanvasSequence />
      
      {/* 
        The StoryText component is absolutely positioned over the canvas area,
        with pointer-events-none so it doesn't block scrolling. 
        It contains 100vh sections that snap into place (or just scroll naturally).
      */}
      <StoryText />

      {/* 
        A concluding footer section below the 400vh sequence 
      */}
      <footer className="h-screen bg-[#020202] flex items-center justify-center relative z-20">
        <div className="text-center text-white/40 text-sm">
          <p>© 2026 Sony Corporation. All rights reserved.</p>
          <p className="mt-2">Not an actual Sony product page. Concept UI only.</p>
        </div>
      </footer>
    </main>
  );
}
