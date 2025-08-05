import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { gsap } from 'gsap';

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

const jewelleryItems = [
  {
    image: 'https://finest3djewelleryrendering.com/wp-content/uploads/2020/10/rings-presentation.jpeg',
    title: 'Diamond Ring',
    description: 'Elegant diamond ring with a classic design.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSRSet3lWSZygo8G6ftJF5uxvke5LINlKV7rFAbmXudxDPscMLttw2m7qAiG39vb3giOI&usqp=CAU',
    title: 'Gold Necklace',
    description: '24K gold necklace with intricate patterns.'
  },
  {
    image: 'https://i.pinimg.com/236x/b8/c2/06/b8c2067af89213769bb0a576058628dd.jpg',
    title: 'Emerald Earrings',
    description: 'Stunning emerald earrings for special occasions.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3QDo0hlZQlna64NaJ695hLVJ7d97wwrc6TUpKWOyrpw1WjqVtlQv_RIuE82E5wFKM3Z0&usqp=CAU',
    title: 'Pearl Bracelet',
    description: 'Classic pearl bracelet with a modern twist.'
  },
  {
    image: 'https://5.imimg.com/data5/SELLER/Default/2021/3/EE/FC/QF/73459299/unnamed-jpg-500x500.jpg',
    title: 'Sapphire Pendant',
    description: 'Blue sapphire pendant in a silver setting.'
  },
  {
    image: 'https://cdn0.weddingwire.in/vendor/0265/3_2/960/jpg/40435406-1003131666535824-3608003181268697088-n_15_60265.jpeg',
    title: 'Diamond Ring',
    description: 'Elegant diamond ring with a classic design.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUZ1Gm5wZeZuGKEziiSllvYj0L2SVyEY2f97ZBt-kj9F3qFXsIEQU5tg5HCqbkzET8IE8&usqp=CAU',
    title: 'Gold Necklace',
    description: '24K gold necklace with intricate patterns.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKDaxtEft94G47obICBogiOYRPRLyL_QYjIahl9y52jGAHTTAy-q8tC9liVzqpfIYGrWE&usqp=CAU',
    title: 'Emerald Earrings',
    description: 'Stunning emerald earrings for special occasions.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2CmgJsgXC4LU_f5_iSsh4dvjsx1L9zGky-w&s',
    title: 'Pearl Bracelet',
    description: 'Classic pearl bracelet with a modern twist.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr4Oor0pHKEEKJU0nfBZhxlNttavao2d7BHw&s',
    title: 'Sapphire Pendant',
    description: 'Blue sapphire pendant in a silver setting.'
  },
];

function Features() {
  const diamondRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Animate diamond SVG
    if (diamondRef.current) {
      gsap.to(diamondRef.current, {
        rotate: 360,
        y: 30,
        repeat: -1,
        yoyo: true,
        duration: 8,
        ease: 'sine.inOut',
        transformOrigin: '50% 50%',
      });
    }
  }, []);

  // GSAP entrance for cards
  useEffect(() => {
    cardRefs.current.forEach((el, i) => {
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            delay: 0.2 + i * 0.15,
            ease: 'power3.out',
          }
        );
      }
    });
  }, []);

  return (
    <section className="py-20 px-6 max-w-9xl mx-auto relative overflow-hidden">
      <div className="absolute left-0 top-0 ml-8 mt-4 text-4xl text-white font-edu-cursive z-20 select-none border-2 from-border-white to-border-gray-600 rounded-full px-4 py-2">
        Products
      </div>
      {/* Animated 3D Diamond SVG Accent */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 z-0 pointer-events-none opacity-60 select-none">
        <svg ref={diamondRef} width="320" height="320" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#glow)">
            <polygon points="60,10 110,40 90,110 30,110 10,40" fill="#fff" stroke="#FFD700" strokeWidth="5" />
            <polygon points="60,10 90,110 30,110" fill="#FFD700" opacity="0.5" />
          </g>
          <defs>
            <filter id="glow" x="-20" y="-20" width="160" height="160" filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
      <GradientSeparator />
      <h2 className="text-4xl font-bold mb-10 text-white text-center z-10 relative">Jewellery Collection</h2>
      <Swiper
        modules={[Autoplay, FreeMode]}
        freeMode={true}
        freeModeMomentum={true}
        speed={6000}
        loop={true}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        slidesPerView={2}
        spaceBetween={32}
        grabCursor={true}
        className="pb-8 z-10 relative"
        style={{ paddingBottom: '2rem' }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
      >
        {jewelleryItems.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div
              ref={el => (cardRefs.current[idx] = el)}
              className="min-w-[260px] h-[420px] bg-white/90 text-yellow-900 shadow-xl flex-shrink-0 border-2 border-yellow-400 hover:shadow-yellow-300 hover:shadow-2xl hover:border-yellow-500 hover:scale-105 transition-all duration-500 overflow-hidden group relative rounded-xl"
              style={{ boxShadow: '0 8px 32px 0 #FFD70033' }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-2/3 object-cover z-0 transition duration-500"
                style={{ width: '100%', height: '66%', objectFit: 'cover' }}
              />
              <div className="flex flex-col justify-between h-1/3 p-6">
                <h3 className="text-xl font-bold mb-2 text-yellow-900 drop-shadow">{item.title}</h3>
                <p className="text-yellow-700 text-sm mb-2">{item.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Features;