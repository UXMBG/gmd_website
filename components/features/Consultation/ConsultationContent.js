"use client"
import { Key, Car } from 'lucide-react';
import Link from 'next/link';

const ConsultationContent = () => {
  return (
    <div className="space-y-8 bg-[#f9f9f9] p-6 md:p-10 border border-gray-200">

      {/* Header */}
      <div>
        <div className="w-10 h-[3px] bg-[#E62600] mb-4" />
        <h5 className="text-2xl md:text-3xl font-bold text-gray-800">
          If You Are Not At Fault?
        </h5>
        <h5 className="text-2xl md:text-3xl font-bold text-[#E62600] mb-4">
          Not At Fault Claims
        </h5>
        <p className="text-base text-gray-600 leading-relaxed">
          Did you know that you don't need to go through your current insurer and pay their excess if you weren't at fault?
        </p>
      </div>

      {/* Option 1: Loan car */}
      <div className="flex items-start gap-5 bg-white border border-gray-100 hover:border-[#E62600] p-6 transition-all duration-300 hover:shadow-md group">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-[#E62600] text-[#E62600] group-hover:bg-[#E62600] group-hover:text-white transition-all duration-300">
          <Key size={22} />
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-1">No Cost Loan Car</h4>
          <p className="text-gray-500 text-sm leading-relaxed">
            A whole fleet of loan vehicles for you to choose from, while your vehicle is under repairs.
          </p>
        </div>
      </div>

      {/* Option 2: Pickup/Delivery */}
      <div className="flex items-start gap-5 bg-white border border-gray-100 hover:border-[#E62600] p-6 transition-all duration-300 hover:shadow-md group">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-[#E62600] text-[#E62600] group-hover:bg-[#E62600] group-hover:text-white transition-all duration-300">
          <Car size={22} />
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-1">Free Pick up + Delivery</h4>
          <p className="text-gray-500 text-sm leading-relaxed">
            Free pick‑up and/or drop off around Perth Metro area when delivering or collecting your car.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div>
        <Link
          href="/claim-form"
          className="inline-flex rounded-sm items-center gap-2 bg-[#E62600] text-white font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-black transition-colors duration-300"
        >
          Make A Claim
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

    </div>
  );
};

export default ConsultationContent;