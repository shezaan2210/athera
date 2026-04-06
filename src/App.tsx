import React, { useEffect, useRef } from 'react';

const App: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;
    const fadeDuration = 0.8; // Lengthened for a smoother transition

    const checkTime = () => {
      if (!video.duration) {
        animationFrameId = requestAnimationFrame(checkTime);
        return;
      }

      const currentTime = video.currentTime;
      const duration = video.duration;
      let targetOpacity = 1;

      if (currentTime < fadeDuration) {
        targetOpacity = currentTime / fadeDuration;
      } else if (currentTime > duration - fadeDuration) {
        targetOpacity = (duration - currentTime) / fadeDuration;
      }

      video.style.opacity = targetOpacity.toString();
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch((err) => console.error(err));
      }, 100);
    };

    video.addEventListener('ended', handleEnded);
    video.play().catch((err) => console.error(err));
    animationFrameId = requestAnimationFrame(checkTime);

    return () => {
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-background font-body text-primary selection:bg-primary selection:text-white">
      
      {/* 1. Immersive Video Background 
        Spans the full screen, but uses a gradient mask to fade beautifully into the white top.
      */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          muted
          playsInline
          className="w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: 0 }} 
        />
        {/* Seamless blend from white to transparent */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-transparent" />
        {/* Bottom fade to ensure it ends cleanly */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* 2. Floating Glassmorphic Navigation
        Detached from the top to feel like a premium app interface.
      */}
      <div className="fixed top-6 left-0 right-0 z-50 px-6 flex justify-center animate-reveal">
        <nav className="w-full max-w-7xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-full px-6 py-4 flex justify-between items-center transition-all duration-300">
          <div className="font-display text-2xl tracking-tight text-primary mt-1">
            Aethera<sup className="text-[10px] ml-0.5">®</sup>
          </div>
          
          <ul className="hidden md:flex space-x-10 text-sm font-medium">
            <li className="text-primary cursor-pointer">Home</li>
            <li className="text-secondary hover:text-primary cursor-pointer transition-colors duration-300">Studio</li>
            <li className="text-secondary hover:text-primary cursor-pointer transition-colors duration-300">About</li>
            <li className="text-secondary hover:text-primary cursor-pointer transition-colors duration-300">Journal</li>
            <li className="text-secondary hover:text-primary cursor-pointer transition-colors duration-300">Reach Us</li>
          </ul>

          <button className="group relative flex items-center justify-center gap-2 bg-primary text-white rounded-full px-6 py-2.5 text-sm font-medium overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <span className="relative z-10">Begin Journey</span>
          </button>
        </nav>
      </div>

      {/* 3. Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-screen pt-24 pb-40">
        
        {/* Eyebrow text for extra polish */}
        <span className="uppercase tracking-widest text-xs font-semibold text-secondary/70 mb-6 animate-reveal-delay-1">
          A New Digital Epoch
        </span>

        {/* Massive, tight typography */}
        <h1 className="font-display text-6xl sm:text-7xl md:text-[7rem] lg:text-[8.5rem] max-w-[90rem] font-normal text-primary leading-[0.9] tracking-[-0.04em] animate-reveal-delay-1">
          Beyond <span className="italic text-secondary/90 pr-2">silence,</span><br className="hidden md:block" /> we build <span className="italic text-secondary/90 pr-2">the eternal.</span>
        </h1>
        
        <p className="text-base sm:text-lg max-w-xl mt-10 leading-relaxed text-secondary animate-reveal-delay-2 font-light">
          Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
        </p>
        
        {/* Premium Button with Hover Arrow */}
        <button className="group flex items-center gap-3 bg-primary text-white rounded-full pl-8 pr-6 py-4 text-base mt-12 transition-all duration-300 hover:bg-black/80 hover:shadow-xl hover:-translate-y-1 animate-reveal-delay-3">
          <span>Begin Journey</span>
          <div className="bg-white/20 rounded-full p-2 transition-transform duration-300 group-hover:translate-x-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </div>
        </button>
        
      </main>

    </div>
  );
};

export default App;