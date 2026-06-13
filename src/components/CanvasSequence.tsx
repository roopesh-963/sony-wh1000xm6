'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValue, useSpring, motion, AnimatePresence } from 'framer-motion';

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [color, setColor] = useState<'headphone1' | 'headphone2'>('headphone1');
  
  const [currentIndex, setCurrentIndex] = useState(1);
  const currentFrameCount = color === 'headphone1' ? 240 : 150;

  const { scrollYProgress } = useScroll();
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, currentFrameCount]);

  // 3D Parallax logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(springY, [-1, 1], [5, -5]); 
  const rotateY = useTransform(springX, [-1, 1], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    return frameIndex.on("change", (latest) => {
      const index = Math.round(latest);
      if (index !== currentIndex && index > 0 && index <= currentFrameCount) {
        setCurrentIndex(index);
        if (images[index - 1] && images[index - 1].complete) {
          requestAnimationFrame(() => drawFrame(images[index - 1]));
        }
      }
    });
  }, [frameIndex, currentIndex, currentFrameCount, images]);

  // Preload images on mount and when color changes
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    const currentFrameCount = color === 'headphone1' ? 240 : 150;

    for (let i = 1; i <= currentFrameCount; i++) {
      const img = new Image();
      // Using padding for filenames like 001.jpg
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/${color}/ezgif-frame-${paddedIndex}.jpg?v=2`;
      
      img.onload = () => {
        loadedCount++;
        // If it's the current image, draw it immediately to avoid a blank canvas
        if (i === currentIndex) {
          drawFrame(img);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [color]);

  const drawFrame = (image: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use device pixel ratio for sharper rendering
    const dpr = window.devicePixelRatio || 1;
    
    // Set actual size in memory (scaled to account for extra pixel density).
    // Assuming 1920x1080 source frames
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Normalize coordinate system to use css pixels.
    ctx.scale(dpr, dpr);

    // Enable high-quality image smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Calculate aspect ratio covering
    const imgRatio = image.width / image.height;
    const canvasRatio = rect.width / rect.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image
      drawWidth = rect.width;
      drawHeight = rect.width / imgRatio;
      offsetX = 0;
      offsetY = (rect.height - drawHeight) / 2;
    } else {
      // Canvas is taller than image
      drawHeight = rect.height;
      drawWidth = rect.height * imgRatio;
      offsetX = (rect.width - drawWidth) / 2;
      offsetY = 0;
    }

    // Fill background to match dark theme
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, rect.width, rect.height);
    
    // Draw the scaled and centered image
    ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (images[currentIndex - 1] && images[currentIndex - 1].complete) {
        drawFrame(images[currentIndex - 1]);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex, images]);

  return (
    <div className="fixed inset-0 w-full h-screen z-0 bg-brand-dark overflow-hidden" style={{ perspective: '1000px' }}>
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          rotateX,
          rotateY,
          scale: 1.02, // slightly scaled to hide edges when tilting
          y: 20 // move it down slightly so the navbar doesn't cover the top of the model
        }}
        className="relative w-full h-full origin-center"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{ filter: 'contrast(1.1) saturate(1.1) brightness(1.05)' }}
        />
      </motion.div>
      {/* Subtle vignette/gradient overlay to blend edges */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-brand-dark/80"></div>

      {/* Color Toggle UI */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/20"
        onClick={(e) => e.stopPropagation()} // Prevent click from triggering the animation when changing colors
      >
        <button
          onClick={() => {
            if (color !== 'headphone1') {
              setColor('headphone1');
              setCurrentIndex(1);
            }
          }}
          className={`relative flex items-center justify-center h-8 rounded-full transition-all duration-300 ${
            color === 'headphone1' ? 'w-36 bg-black/40 shadow-[0_0_15px_rgba(0,214,255,0.3)]' : 'w-8 hover:bg-white/5'
          }`}
          aria-label="Select Midnight Black"
        >
          <div className={`w-6 h-6 rounded-full bg-black border border-white/20 transition-transform ${color === 'headphone1' ? 'scale-100 absolute left-1 border-[#00D6FF]' : 'scale-90 hover:scale-100'}`} />
          <AnimatePresence mode="popLayout">
            {color === 'headphone1' && (
              <motion.span 
                initial={{ opacity: 0, x: -5, filter: 'blur(2px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 5, filter: 'blur(2px)' }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="ml-6 text-xs font-semibold tracking-tight text-white whitespace-nowrap"
              >
                Midnight Black
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          onClick={() => {
            if (color !== 'headphone2') {
              setColor('headphone2');
              setCurrentIndex(1);
            }
          }}
          className={`relative flex items-center justify-center h-8 rounded-full transition-all duration-300 ${
            color === 'headphone2' ? 'w-36 bg-black/40 shadow-[0_0_15px_rgba(0,80,255,0.3)]' : 'w-8 hover:bg-white/5'
          }`}
          aria-label="Select Platinum Silver"
        >
          <div className={`w-6 h-6 rounded-full bg-[#e3e1df] border border-white/20 transition-transform ${color === 'headphone2' ? 'scale-100 absolute left-1 border-[#0050FF]' : 'scale-90 hover:scale-100'}`} />
          <AnimatePresence mode="popLayout">
            {color === 'headphone2' && (
              <motion.span 
                initial={{ opacity: 0, x: -5, filter: 'blur(2px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 5, filter: 'blur(2px)' }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="ml-6 text-xs font-semibold tracking-tight text-white whitespace-nowrap"
              >
                Platinum Silver
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
