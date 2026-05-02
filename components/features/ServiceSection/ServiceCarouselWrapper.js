"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useState } from "react";

export default function ServicesCarousel({ children }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 1.2, spacing: 16 },
      },
      "(min-width: 768px)": {
        slides: { perView: 2, spacing: 20 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 3, spacing: 24 },
      },
    },
    slides: { perView: 1, spacing: 12 },
  });

  const total = Array.isArray(children) ? children.length : 1;

  return (
    <div className="relative px-0">

      {/* Slider */}
      <div ref={sliderRef} className="keen-slider py-8">
        {children}
      </div>

      {loaded && (
        <div className="flex items-center justify-between mt-6">

          {/* Left button */}
          <button
            onClick={() => slider.current?.prev()}
            aria-label="Previous"
            className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 hover:border-[#E62600] hover:text-[#E62600] text-gray-500 text-xl transition-all duration-200"
          >
            ←
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-2">
            {Array.from({ length: total }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => slider.current?.moveToIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-[3px] transition-all duration-300 ${
                  currentSlide === idx
                    ? "bg-[#E62600] w-8"
                    : "bg-gray-300 w-4 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          {/* Right button */}
          <button
            onClick={() => slider.current?.next()}
            aria-label="Next"
            className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 hover:border-[#E62600] hover:text-[#E62600] text-gray-500 text-xl transition-all duration-200"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}