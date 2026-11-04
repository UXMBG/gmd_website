"use client";

import Link from "next/link";
import { useState } from "react";

const FOOTER_DETAILS = {
  WA: {
    address: "50 Sussex St, Maylands WA 6051",
    phone: "08 6377 3774",
    email: "workshopwa@gmdautogroup.com.au",
  },
  TAS: {
    address: "66 Charles St, Moonah TAS 7009",
    phone: "03 6146 2220",
    email: "workshoptas@gmdautogroup.com.au",
  },
  DEFAULT: {
    address: "Australia",
    phone: "1300 029 187",
    email: "info@gmdautogroup.com.au",
  },
};

const services = [
  { title: "Auto Services", href: "/services/auto-services" },
  { title: "Body Works", href: "/services/body-works" },
  { title: "Towing Services", href: "/services/towing-services" },
  { title: "Rental Services", href: "/services/rental-services" },
  { title: "Windscreen Replacement", href: "/services/wind-screen-replacement" },
];

export default function Footer({ region }) {
  const [showTerms, setShowTerms] = useState(false);

  const state = ["WA", "TAS"].includes(region) ? region : "DEFAULT";
  const details = FOOTER_DETAILS[state];

  return (
    <>
      <footer className="bg-[#0a0a0a] text-white">

        {/* Top CTA Strip */}
        <div className="border-b border-white/10 py-6 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400 text-center sm:text-left w-full">
              Need help with your vehicle? Our team is ready to assist.
            </p>
            <Link
              href="/claim-form"
              className="w-full rounded-md sm:w-auto text-center flex-shrink-0 bg-[#E62600] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-white hover:text-[#E62600] transition-all duration-300"
            >
              Make A Claim
            </Link>
          </div>
        </div>

        {/* Logo — always centered on mobile, left on desktop */}
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-10 flex flex-col items-center lg:hidden text-center">
          <Link href="/" className="inline-block mb-4">
            <div className="text-[#E62600] text-2xl font-bold">GMD Auto Group</div>
            <div className="text-gray-500 text-[8px] font-bold uppercase tracking-widest mt-0.5">
              Driven By Excellence
            </div>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
            Trusted automotive repair and servicing across Western Australia and Tasmania. Quality work, honest pricing.
          </p>
          <div className="w-10 h-[2px] bg-[#E62600] mt-5" />
        </div>

        {/* Links Grid — 2 col on mobile/md, hidden logo col */}
        <div className="max-w-7xl mx-auto px-4 pb-10 grid grid-cols-2 gap-8 lg:hidden">

          {/* Services */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((s, i) => (
                <li key={i}>
                  <Link href={s.href} className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { title: "Home", href: "/" },
                { title: "About Us", href: "/about" },
                { title: "Contact Us", href: "/contact" },
                { title: "Make A Claim", href: "/claim-form" },
              ].map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200">
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — full width centered */}
          <div className="col-span-2 flex flex-col items-center text-center pb-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="text-sm text-gray-400">{details.address}</li>
              <li>
                <span
                  className="text-sm text-gray-400 hover:text-[#E62600] cursor-pointer transition-colors duration-200"
                  onClick={() => window.location.href = `tel:${details.phone}`}
                >
                  {details.phone}
                </span>
              </li>
              <li>
                <span
                  className="text-sm text-gray-400 hover:text-[#E62600] cursor-pointer transition-colors duration-200 break-all"
                  onClick={() => window.location.href = `mailto:${details.email}`}
                >
                  {details.email}
                </span>
              </li>
              <li className="text-sm text-gray-400">
                <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
                <p>Sat – Sun: Closed</p>
              </li>
            </ul>
          </div>

        </div>

        {/* Desktop Grid — 4 cols, only visible on lg+ */}
        <div className="hidden lg:grid max-w-7xl mx-auto px-4 py-16 grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <div className="text-[#E62600] text-2xl font-bold">GMD Auto Group</div>
              <div className="text-gray-500 text-[8px] font-bold uppercase tracking-widest mt-0.5">
                Driven By Excellence
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Trusted automotive repair and servicing across Western Australia and Tasmania. Quality work, honest pricing.
            </p>
            <div className="w-10 h-[2px] bg-[#E62600] mt-6" />
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((s, i) => (
                <li key={i}>
                  <Link href={s.href} className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#E62600] flex-shrink-0" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { title: "Home", href: "/" },
                { title: "About Us", href: "/about" },
                { title: "Contact Us", href: "/contact" },
                { title: "Make A Claim", href: "/claim-form" },
              ].map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#E62600] flex-shrink-0" />
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-[#E62600] mt-0.5 flex-shrink-0">📍</span>
                <span className="text-sm text-gray-400 leading-relaxed">{details.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#E62600] flex-shrink-0">📞</span>
                <span
                  className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = `tel:${details.phone}`}
                >
                  {details.phone}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#E62600] flex-shrink-0">✉️</span>
                <span
                  className="text-sm text-gray-400 hover:text-[#E62600] transition-colors duration-200 break-all cursor-pointer"
                  onClick={() => window.location.href = `mailto:${details.email}`}
                >
                  {details.email}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#E62600] flex-shrink-0">🕐</span>
                <div className="text-sm text-gray-400">
                  <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
                  <p>Sat – Sun: Closed</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 px-4 py-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <p className="text-center">
              © {new Date().getFullYear()} GMD Auto Group. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <span onClick={() => setShowTerms(true)} className="hover:text-[#E62600] cursor-pointer transition-colors duration-200">
                Terms & Conditions
              </span>
              <span className="hover:text-[#E62600] cursor-pointer transition-colors duration-200">Help</span>
              <span className="hover:text-[#E62600] cursor-pointer transition-colors duration-200">FAQs</span>
            </div>
          </div>
        </div>

      </footer>

      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="bg-white text-black w-full max-w-3xl p-6 md:p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-center mb-4">Privacy Policy & Terms</h2>
            <div className="overflow-y-auto max-h-[70vh] space-y-4 text-sm md:text-base">
              <p className="font-semibold text-red-600 text-center">
                Any person who visits our website is deemed to have agreed to our Privacy Policy and Terms & Conditions.
              </p>
              <p>Protecting your privacy is essential to GMD Auto Group ABN: 91 670 233 422.</p>
              <p className="text-center font-semibold">Email: info@gmdautogroup.com.au</p>
            </div>
            <button
              onClick={() => setShowTerms(false)}
              className="mt-6 bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-[#E62600] transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}