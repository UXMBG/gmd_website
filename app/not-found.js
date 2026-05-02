import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@300;400&display=swap');
        .display-font { font-family: 'Barlow Condensed', sans-serif; }
        .body-font { font-family: 'Barlow', sans-serif; }
      `}</style>

      {/* Big 404 */}
      <div className="relative mb-6">
        <span
          className="display-font text-[160px] sm:text-[220px] font-900 leading-none select-none"
          style={{
            WebkitTextStroke: "2px #e5e5e5",
            color: "transparent",
          }}
        >
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="display-font text-[160px] sm:text-[220px] font-900 leading-none text-[#f5f5f5] select-none -z-10">
            404
          </div>
        </div>
      </div>

      {/* Red accent */}
      <div className="w-12 h-[3px] bg-[#E62600] mb-6" />

      {/* Heading */}
      <h1 className="display-font text-3xl sm:text-5xl font-900 uppercase text-black mb-4">
        Page Not Found
      </h1>

      {/* Subtitle */}
      <p className="body-font text-gray-500 text-base sm:text-lg max-w-md mb-10 leading-relaxed font-300">
        Looks like this page took a wrong turn. The page you're looking for doesn't exist or has been moved.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="bg-[#E62600] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 hover:bg-black transition-colors duration-300"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="border border-gray-300 text-black text-xs font-bold uppercase tracking-widest px-8 py-4 hover:border-[#E62600] hover:text-[#E62600] transition-colors duration-300"
        >
          Contact Us
        </Link>
      </div>

      {/* Bottom label */}
      <p className="body-font text-gray-300 text-xs uppercase tracking-widest mt-16">
        GMD Auto Group · Driven By Excellence
      </p>
    </div>
  );
}