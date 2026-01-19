import React, { useState, useEffect, useRef } from 'react';

const HERO_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC8-_ndQ4k7hk6yjzF4HH3nYg_IxO9UNO7Md3qziZSQRbZGOXbT7u9jAianeWic9TaOgpOe6NqutXLYsSgKZvIo4aNgN1NHlVvmbCNm_y634xXIroQdx6dzqk7aPfHUZeV9XR9w1FftyoQAnCe98C-XD3m8sq0JxtReHglDSrYBNXRf6hhonyxKUe0jH6pDt-z1ZJ4_9cE9iaK-myJE11ge4iC2_xR47CR8_UXrnstzgc-mAv3EsJl3EM7IBUQEQmFxN4cccXkQyHo", // Original
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBlGfp2UsfTInrbG_K6Xc-r34Bll3oF2kyQY0guujKo-cZfy-TeFVCvRVUt3yiirflacj6w5fPCDb0yAisdGrSt4ncEshFamGsG3QvU6R9Wvh-nJV8VE_IiaTVRLV8jDwR-CAsGLW2wamb6D-MlK6gV-62ilM2sBmjr4sNzx3OpAZq8ANdkvSAr1KBX4EZWEas7wEYa1-nTVN6pcXYQC9BU9AIPuYxkbOw8ZuyMMNj6W2eSZQj_S1tucnvthXoNRfBt_lgetWDqdg0", // Define Project
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKz-_baJ1p5U__9eFCFCbtn8ttfO2pIZ2CixydiCGt6YPt0VK-p-IXes_W97unZgMiBBk81tH7-4n_Qa6VZn1avVzK4QIn1R1RFmMMaCkNtYk4_rFBM8yd8RzeR4vdEX4FLQyLk_JiYArk5Gte8Aq8c1woNfFLP7Ix6u859BPPYNl_eenoq6Hua1UbtKf9aeuKILI8RDZw3mq7DvVV4A6ychj8po3CQsILe-hNjNxfOt7CsXlCG5N9Oyj1uEoYEbNsYejOAjHX4eE", // Delasol Project
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC9W2oq-dfnF-s2FnTy5YUA2EvMg4cJ1OVtuoRjh5jHdn3P_lU2rH7C_qSULTV2Pzkyei3rPXR8uEl-eIeEVWgOnjNpwUJy7zpmuQZYQBpgrgR9t6pWQqbw4cr2O5Rklxw1S151wy3_cr3FoZNbooYdasc6EkXs_jx7xTY6J7CMcXisxbi1E6Jt6oVhQ9VRu78wYcMsKS4ySkvsKsdmB8PF9j0df8z9DSFbzDOfwSFwvAYWHuw0SIhV8MZCGJk-ogpTU0JWJDNeCrI", // Duplex Opera
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDDYs-k2QaRpALQ1415hYsk52k_kwxebpH-SnGr8zDe-qwxRlV1Tz9M9cqwWPQATnzNZEHJz-94WM_Uh4MEtV-wPsP7KP5OY3P0jyGUpSglbrxqu8fm1Jle9XJ0wt5zMTy15p7o5sLmGiZA2Ph7z7XDbwNXnenrtIzOO6Ug5wiGLJIw8UDX3YtVcWoLeA55cJwcsmZ34hPTKZkzDUH6Z2Qf2CN_kpfaN5ztaaOIAnz2sfhOUNAsCxD7YfCzRi_b6QLCEPYE74cV73E", // Penthouse
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  
  // Refs for drag/swipe calculation
  const startX = useRef<number>(0);
  const currentX = useRef<number>(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto slide effect
  useEffect(() => {
    if (isDragging) return; // Pause auto-slide while dragging

    const interval = setInterval(() => {
        nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, isDragging]);

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.targetTouches[0].clientX;
    currentX.current = e.targetTouches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    currentX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    handleDragEnd();
  };

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default image drag behavior
    startX.current = e.clientX;
    currentX.current = e.clientX;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    currentX.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    handleDragEnd();
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      handleDragEnd();
    }
  };

  // Common Drag End Logic
  const handleDragEnd = () => {
    const diff = startX.current - currentX.current;
    const threshold = 50; // Minimum distance to trigger slide

    if (diff > threshold) {
      nextSlide();
    } else if (diff < -threshold) {
      prevSlide();
    }
    // Reset refs
    startX.current = 0;
    currentX.current = 0;
  };

  return (
    <section 
        className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden group select-none cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
    >
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full w-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {HERO_IMAGES.map((src, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 relative">
                 <img
                    alt={`Interior Design Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                    src={src}
                    draggable={false}
                />
                {/* Optional dark overlay for better text contrast if needed later */}
                <div className="absolute inset-0 bg-black/10"></div>
            </div>
        ))}
      </div>
      
      {/* Navigation Buttons (Left) */}
      <div className="absolute inset-y-0 left-0 flex items-center px-4 z-10">
        <button 
            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
            className="text-white hover:bg-black/30 p-2 rounded-full transition bg-black/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 duration-300"
            aria-label="Previous Slide"
        >
          <span className="material-icons text-4xl">chevron_left</span>
        </button>
      </div>

      {/* Navigation Buttons (Right) */}
       <div className="absolute inset-y-0 right-0 flex items-center px-4 z-10">
        <button 
            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
            className="text-white hover:bg-black/30 p-2 rounded-full transition bg-black/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 duration-300"
            aria-label="Next Slide"
        >
          <span className="material-icons text-4xl">chevron_right</span>
        </button>
      </div>

      {/* Indicators / Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {HERO_IMAGES.map((_, index) => (
            <button
                key={index}
                onClick={(e) => { e.stopPropagation(); goToSlide(index); }}
                className={`h-2 rounded-full transition-all duration-300 shadow-sm ${
                    index === currentIndex ? "bg-white w-8 opacity-100" : "bg-white/60 w-2 hover:bg-white opacity-70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
            />
        ))}
      </div>
    </section>
  );
};

export default Hero;