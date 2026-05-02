"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Suleman Yousaf",
    quote: "Did my car service, experience was great and prices are very economical as well.",
    rating: 5,
  },
  {
    name: "Mary Yram",
    quote: "I'd like to extend my sincere thanks to the team at GMD Smash and Auto Repair for the excellent service and care in repairing my vehicle. The work was completed efficiently and to a high standard. I truly appreciate your professionalism and attention to detail. I would highly recommend this workshop.",
    rating: 5,
  },
  {
    name: "Naveen Dhull",
    quote: "Thanks all staff. Great workshop with good management. I had an accident, car was damaged — they fixed it very quickly and to a committed timeline. Thanks.",
    rating: 5,
  },
];

function StarRating({ count = 5 }) {
  return (
    <div className="flex justify-center gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#E62600] fill-[#E62600]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slides: { perView: 1, spacing: 0 },
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
  });

  useEffect(() => {
    slider.current?.update();
  }, [slider]);

  return (
    <div className="w-full px-4 py-6">
      <div className="relative max-w-2xl mx-auto">

        {/* Slider */}
        <div ref={sliderRef} className="keen-slider">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="keen-slider__slide flex flex-col items-center text-center px-4 sm:px-10 py-6"
            >
              {/* Quote mark */}
              <div className="text-[#E62600] text-6xl font-serif leading-none mb-2 select-none">"</div>

              {/* Quote */}
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
                {t.quote}
              </p>

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Avatar + Name */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#E62600] relative">
                  <Image
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=E62600&color=fff&size=128`}
                    alt={t.name}
                    fill
                    className="object-cover"
                    unoptimized  // external URL — Next.js can't optimize 3rd party without config
                  />
                </div>
                <div>
                  <p className="font-bold text-black text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Buttons */}
        <button
          onClick={() => slider.current?.prev()}
          aria-label="Previous"
          className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow hover:border-[#E62600] hover:text-[#E62600] transition text-gray-500 text-sm"
        >
          ‹
        </button>
        <button
          onClick={() => slider.current?.next()}
          aria-label="Next"
          className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow hover:border-[#E62600] hover:text-[#E62600] transition text-gray-500 text-sm"
        >
          ›
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => slider.current?.moveToIdx(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === idx
                ? "bg-[#E62600] w-6"
                : "bg-gray-300 w-2 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}