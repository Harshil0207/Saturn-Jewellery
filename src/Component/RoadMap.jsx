import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import Lenis from '@studio-freight/lenis';

function RoadMap() {
  const stepRefs = useRef([]);
  const markerRefs = useRef([]);
  const sectionRef = useRef(null);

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

  // GSAP entrance and marker animations
  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );
    stepRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -60 : 60 },
          { opacity: 1, x: 0, duration: 1, delay: 0.3 + i * 0.2, ease: 'power3.out' }
        );
      }
    });
    markerRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { scale: 0.7, boxShadow: '0 0 0px #FFD700' },
          { scale: 1, boxShadow: '0 0 24px 6px #FFD70088', duration: 1, delay: 0.5 + i * 0.2, ease: 'elastic.out(1, 0.5)' }
        );
      }
    });
  }, []);

  const steps = [
    {
      title: 'Launch Signature Collection',
      desc: 'Unveil our first line of handcrafted gold and diamond jewelry.',
      color: 'bg-yellow-400',
    },
    {
      title: 'Open Flagship Boutique',
      desc: 'Establish our luxury store in the heart of the city.',
      color: 'bg-pink-300',
    },
    {
      title: 'Introduce AR Try-On',
      desc: 'Let customers virtually try jewelry with augmented reality.',
      color: 'bg-blue-300',
    },
    {
      title: 'Global Online Launch',
      desc: 'Expand our reach with a premium e-commerce experience.',
      color: 'bg-green-300',
    },
    {
      title: 'Bespoke Design Studio',
      desc: 'Offer custom jewelry design and 3D previews.',
      color: 'bg-purple-300',
    },
  ];

  return (
    <section ref={sectionRef} id="roadmap" className="py-20 px-6 max-w-4xl mx-auto">
      <div className="absolute left-0 top-0 ml-8 mt-4 text-4xl text-white font-edu-cursive z-20 select-none border-2 from-border-white to-border-gray-600 rounded-full px-4 py-2">
        Journey
      </div>
      <GradientSeparator />
      <h2 className="text-4xl font-bold mb-8 text-yellow-200 text-center drop-shadow-lg">Saturn Roadmap</h2>
      <ol className="relative border-l-4 border-yellow-200/30 ml-4">
        {steps.map((step, i) => (
          <li
            key={i}
            ref={el => (stepRefs.current[i] = el)}
            className="mb-12 ml-6 relative"
          >
            <span
              ref={el => (markerRefs.current[i] = el)}
              className={`absolute -left-5 flex items-center justify-center w-8 h-8 ${step.color} rounded-full ring-8 ring-yellow-100/20 shadow-lg border-2 border-yellow-200 animate-pulse`}
              style={{ boxShadow: '0 0 24px 6px #FFD70088' }}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" stroke="#fff" strokeWidth="2" fill="none" /><circle cx="10" cy="10" r="4" fill="#fff" /></svg>
            </span>
            <h3 className="font-semibold text-yellow-100 text-2xl mb-1 drop-shadow-lg">{step.title}</h3>
            <p className="text-yellow-50/80 text-lg">{step.desc}</p>
          </li>
        ))}
      </ol>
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

export default RoadMap;