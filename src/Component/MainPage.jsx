import React, { useRef, useEffect } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import * as reactSpring from '@react-spring/three';
import Spline from '@splinetool/react-spline';
import { gsap } from 'gsap';

function MainPage() {
  const lineRefs = useRef([]);
  useEffect(() => {
    if (lineRefs.current.length) {
      gsap.set(lineRefs.current, { opacity: 0, x: -80 });
      gsap.to(lineRefs.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.25,
        delay: 0.2
      });
    }
  }, []);
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-3 bg-gradient-to-r rounded-b-2xl shadow-lg z-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-gray-200 to-gray-400 rounded-full flex items-center justify-center">
            {/* Placeholder for logo icon */}
            <span className="font-bold text-lg text-black"></span>
          </div>
          <span className="ml-2 font-bold text-white text-xl font-edu-cursive">Saturn</span>
        </div>
        {/* Nav Links */}
        <div className="flex gap-8">
          <a href="#overview" className="text-white font-medium hover:text-gray-300 transition underline-animate">Overview</a>
          <a href="#features" className="text-white font-medium hover:text-gray-300 transition underline-animate">Features</a>
          <a href="#roadmap" className="text-white font-medium hover:text-gray-300 transition underline-animate">Roadmap</a>
          <a href="#faq" className="text-white font-medium hover:text-gray-300 transition underline-animate">FAQ</a>
          <a href="#about" className="text-white font-medium hover:text-gray-300 transition underline-animate">About Saturn</a>
        </div>
        {/* Get Started Button */}
        <a href="#features" className="bg-gradient-to-r from-orange-400 via-blue-700 to-blue-900 text-white font-semibold px-6 py-2 rounded-full shadow-md flex items-center gap-2 hover:scale-105 transition">
          Get Started <span className="text-lg">→</span>
        </a>
      </nav>
      {/* Content Row */}
      <div className="relative z-10 flex flex-row items-center justify-between w-full h-screen px-16">
        {/* Left Side Animated Text */}
        <div className="flex-1 flex flex-col items-start justify-center h-full">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight font-edu-cursive">
            <span ref={el => lineRefs.current[0] = el} style={{display: 'block', opacity: 0}}>
              Sites beyond imagination,
            </span>
            <span ref={el => lineRefs.current[1] = el} style={{display: 'block', opacity: 0}}>
              one prompt away.
            </span>
          </h1>
        </div>
        {/* Right Side Spline */}
        <div className="flex-1 flex items-center justify-center h-full -mt-48">
          <Spline scene="https://prod.spline.design/uCX21z8LBflH1xse/scene.splinecode" style={{ width: '100%', height: '80vh' }} />
        </div>
      </div>
    </div>
  );
}

export default MainPage;
