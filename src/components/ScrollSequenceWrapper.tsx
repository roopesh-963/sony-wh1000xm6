'use client';

import { useRef } from 'react';
import CanvasSequence from './CanvasSequence';
import StoryText from './StoryText';

export default function ScrollSequenceWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full">
      <CanvasSequence containerRef={containerRef} />
      {/* We offset the StoryText upwards so it overlaps the sticky CanvasSequence */}
      <div className="relative -mt-[100vh]">
        <StoryText />
      </div>
    </div>
  );
}
