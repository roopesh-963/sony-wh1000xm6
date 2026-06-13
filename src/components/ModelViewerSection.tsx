import ModelCanvas from './ModelCanvas';

export default function ModelViewerSection() {
  return (
    <div className="w-full bg-brand-dark relative z-10">
      
      {/* Gaming Headphone Section */}
      <section className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 md:px-24 py-20 border-t border-white/10">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-12 text-left mb-12 lg:mb-0">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Next-Gen Gaming Audio
          </h2>
          <div className="space-y-6 text-lg text-white/60">
            <p>
              Experience spatial audio like never before. Pinpoint every footstep and gunshot with absolute precision.
            </p>
            <p>
              Crafted with memory foam ear cushions for marathon gaming sessions. The ultra-low latency connection ensures you never miss a beat.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/80 font-medium">
              <li>360° Spatial Sound</li>
              <li>Flip-to-mute microphone</li>
              <li>40-hour battery life</li>
            </ul>
          </div>
          <p className="mt-8 text-sm text-white/40 uppercase tracking-widest font-semibold animate-pulse">
            Click & drag to explore 3D model
          </p>
        </div>
        
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-[80vh] bg-gradient-to-tr from-purple-900/20 to-transparent rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative">
          <ModelCanvas 
            modelPath="/3dmodels/gaming_headphone.glb" 
            scale={1.5}
            position={[0, -1, 0]}
          />
        </div>
      </section>

      {/* MDR-7506 Studio Monitor Section */}
      <section className="min-h-screen flex flex-col-reverse lg:flex-row items-center justify-between px-8 md:px-24 py-20 border-t border-white/10">
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-[80vh] bg-gradient-to-tr from-[#00D6FF]/10 to-transparent rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative mt-12 lg:mt-0">
          <ModelCanvas 
            modelPath="/3dmodels/sony_mdr-7506_headphones.glb" 
            scale={2.5}
            position={[0, -1.5, 0]}
            rotation={[0, -Math.PI / 4, 0]}
          />
        </div>

        <div className="w-full lg:w-1/2 pl-0 lg:pl-20 text-left">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">
            Studio Legend:<br/>
            <span className="text-[#00D6FF]">Sony MDR-7506</span>
          </h2>
          <div className="space-y-6 text-lg text-white/60">
            <p>
              The industry standard for professional studio monitoring. Trusted by sound engineers and musicians worldwide for its pristine, uncolored sound reproduction.
            </p>
            <p>
              Featuring 40mm drivers with neodymium magnets, these headphones deliver exceptional power handling and transparent highs.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/80 font-medium">
              <li>Closed-ear design for isolation</li>
              <li>Rugged, foldable construction</li>
              <li>Gold-plated connectors</li>
            </ul>
          </div>
          <p className="mt-8 text-sm text-white/40 uppercase tracking-widest font-semibold animate-pulse">
            Click & drag to explore 3D model
          </p>
        </div>
      </section>

    </div>
  );
}
