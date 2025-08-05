import React, { useRef, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    spline: 'https://prod.spline.design/uCX21z8LBflH1xse/scene.splinecode',
    title: 'Diamond ',
    description: 'A beautiful handcrafted diamond ring, perfect for special occasions.',
    features: ['18K White Gold', '1.2ct Diamond', 'Handcrafted Design'],
  },
  {
    spline: 'https://prod.spline.design/GDMllA58DvKfr03H/scene.splinecode',
    title: 'Pink Diamond ',
    description: 'A beautiful handcrafted diamond ring, perfect for special occasions.',
    features: ['18K White Gold', '1.2ct Diamond', 'Handcrafted Design'],
  },
  {
    spline:"https://prod.spline.design/6i6sCSqievhxftYU/scene.splinecode",
    title: 'Emerald Pendant',
    description: 'A stunning emerald pendant with a modern twist.',
    features: ['14K Gold', 'Emerald Gemstone', 'Modern Design'],
  },
  // Add more items as needed
];

// GradientSeparator component with GSAP animation
function GradientSeparator() {
  const sepRef = useRef(null);
  useEffect(() => {
    if (sepRef.current) {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo(
          sepRef.current,
          { opacity: 0, scaleX: 0.7 },
          { opacity: 1, scaleX: 1, duration: 1, ease: 'power3.out' }
        );
      });
    }
  }, []);
  return (
    <div
      ref={sepRef}
      className="w-full h-1 mb-10 bg-gradient-to-r from-white/80 via-white to-transparent rounded-full"
      style={{ boxShadow: '0 0 24px 4px #fff8' }}
    />
  );
}

function Hero() {
  const itemRefs = useRef([]);
  const headingRefs = useRef([]);
  const splineContainerRefs = useRef([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Animate each section in
    itemRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
    // Animate headings one by one with glow
    headingRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30, textShadow: '0 0 0px #FFD700' },
          {
            opacity: 1,
            y: 0,
            textShadow: '0 0 24px #FFD700',
            duration: 1,
            delay: 0.2 + i * 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
        gsap.to(el, {
          textShadow: '0 0 32px #FFD700',
          repeat: -1,
          yoyo: true,
          duration: 2,
          ease: 'sine.inOut',
          delay: 1 + i * 0.2,
        });
      }
    });
    // Spline container glow and floating
    splineContainerRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { boxShadow: '0 0 0px ', y: 0 },
          {
            boxShadow: '0 0 0 0 ',
            y: 24,
            repeat: -1,
            yoyo: true,
            duration: 3,
            ease: 'sine.inOut',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
    // Flip animation for cards
    cardRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { rotateY: 90, opacity: 0 },
          {
            rotateY: 0,
            opacity: 1,
            duration: 1.1,
            delay: 0.3 + i * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
  }, []);

  return (
    <section className="py-24 px-4 space-y-32 relative">
      {/* Overview Text */}
      <div className="absolute left-0 top-0 ml-8 mt-4 text-4xl text-white font-edu-cursive z-20 select-none border-2 from-border-white to-border-gray-600 rounded-full px-4 py-2">
        Overview
      </div>
      <GradientSeparator />
      {items.map((item, idx) => (
        <div
          key={idx}
          ref={el => (itemRefs.current[idx] = el)}
          className={`flex flex-col md:flex-row items-center justify-center gap-12 ${
            idx % 2 === 1 ? 'md:flex-row-reverse' : ''
          }`}
        >
          {/* Spline 3D Model */}
          <div
            ref={el => (splineContainerRefs.current[idx] = el)}
            className="flex-1 flex items-center justify-center min-w-[500px] min-h-[500px] transition-shadow duration-700"
          >
            <Spline scene={item.spline} style={{ width: '100%', height: 600, maxWidth: 650 }} />
          </div>
          {/* Details Card */}
          <div className="flex-1 flex items-center justify-center">
            <div
              ref={el => (cardRefs.current[idx] = el)}
              className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-xl p-10 max-w-md w-full animate-pulse"
              style={{ transformStyle: 'preserve-3d', opacity: 0 }}
            >
              <h2
                ref={el => (headingRefs.current[idx] = el)}
                className="text-3xl font-bold mb-4 text-white"
              >
                {item.title}
              </h2>
              <p className="text-white/80 mb-2">{item.description}</p>
              <ul className="text-white/70 mb-4 list-disc list-inside">
                {item.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
              <button className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-semibold shadow-lg hover:scale-105 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Hero;