import React, { useEffect } from 'react';
import Lenis from 'lenis';
import MainPage from './Component/MainPage';
import Hero from './Component/Hero';
import Features from './Component/Features';
import RoadMap from './Component/RoadMap';
import About from './Component/About';
import './App.css';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <ShaderGradientCanvas
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <ShaderGradient 
          cDistance={3}
          cAzimuthAngle={180}
          cPolarAngle={80}
          position={[0, 0, 0]}
          rotation={[50, 0, -60]}
          fov={45}
          color1="#606080"
          color2="#8d7dca"
          color3="#212121"
          grain={true}
          environment={true}
          brightness={0.8}
          customBackground={true}
        />
      </ShaderGradientCanvas>
      <div className="relative z-10">
        <MainPage />
        <Hero />
        <Features />
        <RoadMap />
        <About />
      </div>
    </div>
  );
}

export default App;
