"use client";

import { useEffect } from "react";
import Hero from "../Hero";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

const stats = [
  { value: "2023", label: "Founded" },
  { value: "500+", label: "Vehicles Repaired" },
  { value: "2", label: "Locations" },
  { value: "100%", label: "Australian Owned" },
];

const values = [
  {
    icon: "⬡",
    title: "Integrity",
    desc: "We operate with strong ethical standards — honesty, transparency, and trust in every service.",
  },
  {
    icon: "⬡",
    title: "Customer-Focused",
    desc: "Genuine relationships built through open communication and understanding your needs.",
  },
  {
    icon: "⬡",
    title: "Innovation",
    desc: "Continuously improving our tools, processes, and skills to deliver smarter solutions.",
  },
  {
    icon: "⬡",
    title: "Excellence",
    desc: "A dedicated team bringing professionalism and full commitment to every vehicle.",
  },
];

const AboutUsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="bg-white text-black overflow-hidden" suppressHydrationWarning>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@300;400;500&display=swap');

        .about-page { font-family: 'Barlow', sans-serif; }
        .display-font { font-family: 'Barlow Condensed', sans-serif; }

        .red-line::before {
          content: '';
          display: block;
          width: 48px;
          height: 3px;
          background: #dc2626;
          margin-bottom: 16px;
        }

        .stat-card {
          border-left: 1px solid #e5e5e5;
          padding: 24px 32px;
          transition: border-color 0.3s;
        }
        .stat-card:hover { border-color: #dc2626; }
        .stat-card:first-child { border-left: none; }

        .value-card {
          background: #f9f9f9;
          border: 1px solid #e5e5e5;
          padding: 32px;
          border-radius: 2px;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
          position: relative;
          overflow: hidden;
        }
        .value-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 0;
          background: #dc2626;
          transition: height 0.4s ease;
        }
        .value-card:hover::before { height: 100%; }
        .value-card:hover {
          border-color: #d1d1d1;
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.08);
        }

        .diagonal-section {
          clip-path: polygon(0 5%, 100% 0, 100% 95%, 0 100%);
        }

        .img-frame {
          position: relative;
        }
        .img-frame::after {
          content: '';
          position: absolute;
          bottom: -12px;
          right: -12px;
          width: 100%;
          height: 100%;
          border: 2px solid #dc2626;
          border-radius: 4px;
          z-index: 0;
          transition: all 0.3s;
        }
        .img-frame:hover::after {
          bottom: -16px;
          right: -16px;
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #dc2626;
          color: white;
          padding: 16px 40px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border: 2px solid #dc2626;
          transition: background 0.3s, color 0.3s;
        }
        .cta-btn:hover {
          background: transparent;
          color: #dc2626;
        }
        .cta-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: #111;
          padding: 16px 40px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border: 2px solid #ccc;
          transition: border-color 0.3s, color 0.3s;
        }
        .cta-btn-outline:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .noise-bg {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="about-page">

        {/* HERO */}
        <Hero
          Heading="Complete Auto Care You Can Trust"
          subtitle="Smash Repairs, Vehicle Servicing & Expert Support for Fault and Not-At-Fault Insurance Claims"
          backgroundImage="/images/Hero/HeroThree.jpg"
        />

        {/* STATS BAR */}
        <div className="bg-[#f5f5f5] border-y border-[#e5e5e5]">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="stat-card" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="display-font text-4xl md:text-5xl font-900 text-black leading-none">
                  {s.value}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-widest mt-2 font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WHO WE ARE */}
        <section className="max-w-6xl mx-auto px-6 py-28">
          <div className="grid md:grid-cols-2 gap-20 items-center">

            <div data-aos="fade-right">
              <div className="red-line">
                <span className="display-font text-sm font-700 tracking-[0.2em] uppercase text-red-600">
                  Our Story
                </span>
              </div>
              <h2 className="display-font text-5xl md:text-6xl font-900 uppercase leading-tight mb-8 mt-2 text-black">
                Who We Are<br />
                <span className="text-red-600">&</span> What We Do
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6 text-lg font-300">
                Founded in 2023, GMD Auto Group has quickly established itself as a trusted leader in the Australian automotive industry. With years of combined experience, we provide comprehensive solutions including mechanical and collision repairs, insurance services, towing, and vehicle rentals.
              </p>
              <p className="text-gray-500 leading-relaxed text-lg font-300">
                We are proud to be an Australian company committed to supporting local communities — always following Australian standards to ensure every repair meets the highest levels of safety and quality.
              </p>
              <div className="flex flex-wrap gap-4 mt-10">
                <Link href="/contact" className="cta-btn rounded-sm">Get In Touch →</Link>
                <Link href="/claim-form" className="cta-btn-outline rounded-sm">Make A Claim</Link>
              </div>
            </div>

            {/* IMAGE 1 */}
            <div data-aos="fade-left" className="img-frame" suppressHydrationWarning>
              <div
                className="relative w-full rounded overflow-hidden bg-gray-50"
                style={{ height: "480px", zIndex: 1 }}
                suppressHydrationWarning
              >
                <Image
                  src="/images/about/Image Front Door3.png"
                  alt="GMD Auto Group workshop"
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="diagonal-section noise-bg bg-[#f7f7f7] py-36 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16" data-aos="fade-up">
              <span className="display-font text-sm font-700 tracking-[0.2em] uppercase text-red-600">
                What Drives Us
              </span>
              <h2 className="display-font text-5xl md:text-6xl font-900 uppercase mt-3 text-black">
                Our Core Values
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {values.map((v, i) => (
                <div
                  key={i}
                  className="value-card"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <div className="text-red-600 text-3xl mb-4">{v.icon}</div>
                  <h3 className="display-font text-2xl font-800 uppercase mb-3 text-black">
                    {v.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-300">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="max-w-6xl mx-auto px-6 py-28">
          <div className="grid md:grid-cols-2 gap-20 items-center">

            {/* IMAGE 2 */}
            <div data-aos="fade-right" className="img-frame" suppressHydrationWarning>
              <div
                className="relative w-full rounded overflow-hidden bg-gray-50"
                style={{ height: "480px", zIndex: 1 }}
                suppressHydrationWarning
              >
                <Image
                  src="/images/about/Image Front Door4.png"
                  alt="GMD Auto Group team"
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-center"
                />
              </div>
            </div>

            <div data-aos="fade-left">
              <div className="red-line">
                <span className="display-font text-sm font-700 tracking-[0.2em] uppercase text-red-600">
                  Why GMD
                </span>
              </div>
              <h2 className="display-font text-5xl md:text-6xl font-900 uppercase leading-tight mb-8 mt-2 text-black">
                Built on<br />
                <span className="text-red-600">Trust &</span><br />
                Reliability
              </h2>

              <div className="space-y-5">
                {[
                  "Australian owned and operated since 2023",
                  "Full collision, mechanical & insurance repair services",
                  "Transparent pricing with no hidden costs",
                  "Servicing WA & TAS with local expertise",
                  "Every repair meets Australian safety standards",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4"
                    data-aos="fade-left"
                    data-aos-delay={i * 80}
                  >
                    <span className="w-6 h-6 flex-shrink-0 flex items-center justify-center border border-red-600 text-red-600 text-xs mt-0.5">
                      ✓
                    </span>
                    <span className="text-gray-500 font-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="relative py-28 px-6 text-center overflow-hidden bg-black">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                repeating-linear-gradient(90deg, #E62600 0px, #E62600 1px, transparent 1px, transparent 80px),
                repeating-linear-gradient(0deg, #E62600 0px, #E62600 1px, transparent 1px, transparent 80px)
              `,
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-20 blur-[100px]"
            style={{ background: "#E62600" }}
          />
          <div className="relative z-10 max-w-3xl mx-auto" data-aos="fade-up">
            <span className="display-font text-sm font-700 tracking-[0.2em] uppercase text-[#E62600]">
              Ready to Get Started?
            </span>
            <h2 className="display-font text-5xl md:text-7xl font-900 uppercase leading-tight mt-3 mb-6 text-white">
              Book With<br />Confidence
            </h2>
            <div className="w-12 h-[3px] bg-[#E62600] mx-auto mb-6" />
            <p className="text-gray-400 text-lg mb-10 font-300">
              From smash repairs to mechanical servicing, GMD Auto Group delivers dependable automotive solutions across WA & TAS.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="cta-btn rounded-sm">Contact Us →</Link>
              <Link
                href="/claim-form"
                className="cta-btn-outline rounded-sm"
                style={{ color: "white", borderColor: "#555" }}
              >
                Make A Claim
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default AboutUsSection;