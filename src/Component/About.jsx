import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Lenis from '@studio-freight/lenis';

function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const iconRefs = useRef([]);
  const diamondRef = useRef(null);
  const btnRef = useRef(null);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      direction: 'vertical',
      gestureOrientation: 'vertical',
      smoothTouch: false,
      touchMultiplier: 2,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, delay: 0.3, ease: 'back.out(1.7)' }
    );
    iconRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.7 + i * 0.15, ease: 'power2.out' }
        );
      }
    });
    if (diamondRef.current) {
      gsap.to(diamondRef.current, {
        rotate: 360,
        repeat: -1,
        duration: 8,
        ease: 'linear',
        transformOrigin: '50% 50%',
      });
    }
    if (btnRef.current) {
      gsap.fromTo(
        btnRef.current,
        { opacity: 0, y: 40, scale: 0.7 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', delay: 1.2 }
      );
    }
  }, []);

  const handleGoToMain = () => {
    const main = document.querySelector('main, #mainpage, .mainpage');
    if (main) {
      main.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-6 max-w-3xl mx-auto text-center relative">
      <div className="absolute left-0 top-0 ml-8 mt-4 text-4xl text-white font-edu-cursive z-20 select-none border-2 from-border-white to-border-gray-600 rounded-full px-4 py-2">
        About Us
      </div>
      <GradientSeparator />
      <div className="backdrop-blur-lg bg-gradient-to-br from-white/10 via-yellow-100/10 to-yellow-400/10 border border-yellow-200/30 rounded-3xl shadow-2xl p-10 mx-auto max-w-2xl relative overflow-hidden">
        {/* 3D Diamond SVG */}
        <div className="absolute left-1/2 -top-24 -translate-x-1/2 z-10 pointer-events-none">
          <svg ref={diamondRef} width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#glow)">
              <polygon points="60,10 110,40 90,110 30,110 10,40" fill="#fff" stroke="#FFD700" strokeWidth="3" />
              <polygon points="60,10 90,110 30,110" fill="#FFD700" opacity="0.5" />
            </g>
            <defs>
              <filter id="glow" x="-20" y="-20" width="160" height="160" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>
        </div>
        <h2 ref={headingRef} className="text-4xl font-bold mb-4 text-yellow-200 font-edu-cursive drop-shadow-lg">SaturnJewels</h2>
        <p className="text-lg text-white/80 mb-6">
          Saturn Jewels crafts timeless luxury with a modern touch. Our mission is to bring brilliance and elegance to every moment, blending tradition with innovation in every piece.
        </p>
        <ul className="text-yellow-100/90 mb-6 list-disc list-inside text-left mx-auto max-w-md">
          <li ref={el => (iconRefs.current[0] = el)} className="flex items-center gap-2"><span className="text-yellow-300">◆</span> Handcrafted gold & diamond jewelry</li>
          <li ref={el => (iconRefs.current[1] = el)} className="flex items-center gap-2"><span className="text-yellow-300">◆</span> Bespoke design & personalization</li>
          <li ref={el => (iconRefs.current[2] = el)} className="flex items-center gap-2"><span className="text-yellow-300">◆</span> 3D previews & AR try-on experience</li>
        </ul>
        <div className="flex justify-center gap-6 mt-6">
          {/* Social Media Icons */}
          <a ref={el => (iconRefs.current[3] = el)} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
            <svg width="28" height="28" fill="currentColor" className="text-yellow-200 hover:text-yellow-400" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.425 3.678 1.406c-.98.98-1.274 2.092-1.334 3.374C2.013 5.668 2 6.077 2 12c0 5.923.013 6.332.072 7.612.06 1.282.354 2.394 1.334 3.374.98.98 2.092 1.274 3.374 1.334C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.282-.06 2.394-.354 3.374-1.334.98-.98 1.274-2.092 1.334-3.374.059-1.28.072-1.689.072-7.612 0-5.923-.013-6.332-.072-7.612-.06-1.282-.354-2.394-1.334-3.374-.98-.98-2.092-1.274-3.374-1.334C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>
          </a>
          <a ref={el => (iconRefs.current[4] = el)} href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
            <svg width="28" height="28" fill="currentColor" className="text-yellow-200 hover:text-yellow-400" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg>
          </a>
          <a ref={el => (iconRefs.current[5] = el)} href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
            <svg width="28" height="28" fill="currentColor" className="text-yellow-200 hover:text-yellow-400" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 4.991 3.657 9.128 8.438 10.093-.117-.858-.223-2.178.047-3.118.242-.828 1.557-5.28 1.557-5.28s-.396-.792-.396-1.963c0-1.838 1.067-3.212 2.396-3.212 1.13 0 1.676.849 1.676 1.868 0 1.139-.726 2.841-1.099 4.426-.312 1.322.663 2.399 1.963 2.399 2.355 0 3.941-3.021 3.941-6.594 0-2.726-1.841-4.77-5.184-4.77-3.771 0-6.004 2.826-6.004 5.977 0 1.089.418 2.259.941 2.894.104.126.119.236.087.362-.095.396-.308 1.259-.35 1.434-.055.228-.18.277-.418.168-1.563-.646-2.537-2.67-2.537-4.302 0-3.5 2.85-7.692 8.495-7.692 4.527 0 7.5 3.271 7.5 6.785 0 4.67-2.597 8.154-6.44 8.154-1.289 0-2.5-.697-2.914-1.484l-.793 3.021c-.287 1.09-1.066 2.453-1.591 3.283C9.293 23.965 10.624 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
          </a>
        </div>
      </div>
      {/* Floating Button */}
      <button
        ref={btnRef}
        onClick={handleGoToMain}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-50 border-4 border-yellow-200/30"
        aria-label="Go to MainPage"
      >
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </section>
  );
}

// GradientSeparator component with GSAP animation
function GradientSeparator() {
  const sepRef = useRef(null);
  useEffect(() => {
    gsap.fromTo(
      sepRef.current,
      { opacity: 0, scaleX: 0.7 },
      { opacity: 1, scaleX: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);
  return (
    <div
      ref={sepRef}
      className="w-full h-1 mb-10 bg-gradient-to-r from-yellow-200/80 via-yellow-100 to-transparent rounded-full"
      style={{ boxShadow: '0 0 24px 4px #fff8' }}
    />
  );
}

export default About;