"use client";

import Image from "next/image";
import Link from "next/link";

const ServiceCard = ({ title, description, imageSrc, link }) => {
  return (
    <div className="keen-slider__slide">
      <div className="group bg-white overflow-hidden border border-gray-200 hover:border-[#E62600] hover:shadow-lg transition-all duration-300 flex flex-col" style={{ height: '420px' }}>

        {/* Image — fixed height */}
        <div className="relative w-full flex-shrink-0 overflow-hidden" style={{ height: '200px' }}>
          <Image
            src={imageSrc}
            alt={title}
            fill
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Red sliding border */}
        <div className="h-[2px] w-0 bg-[#E62600] group-hover:w-full transition-all duration-500 flex-shrink-0" />

        {/* Content — fills remaining space */}
        <div className="flex flex-col flex-1 p-5 overflow-hidden">
          <h3 className="text-sm font-bold text-black mb-2 uppercase tracking-wide group-hover:text-[#E62600] transition-colors duration-300 flex-shrink-0">
            {title}
          </h3>
          {/* Description clipped at exactly 4 lines */}
          <p className="text-gray-500 text-sm leading-relaxed flex-1 overflow-hidden" style={{
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {description}
          </p>

          {/* Learn More — pinned to bottom */}
          {link && (
            <div className="flex-shrink-0 mt-4 pt-4 border-t border-gray-100">
              <Link
                href={link}
                className="inline-flex items-center gap-2 text-[#E62600] font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all duration-200"
              >
                Learn More
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;