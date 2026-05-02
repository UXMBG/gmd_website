"use client";

const IntroStatsSection = ({
  eyebrow = "Who We Are",
  heading = (
    <>
      Precision Automotive Services <br className="hidden md:block" />
      You Can Trust
    </>
  ),
  description = (
    <>
      At <strong>GMD Auto Group</strong>, we provide comprehensive automotive
      solutions designed with our customers in mind. From regular servicing to
      accident repair, our team of skilled technicians ensures your vehicle is in
      safe, reliable hands.
    </>
  ),
  stats = [
    { value: "4+", label: "Years Experience" },
    { value: "5,000+", label: "Vehicles Serviced" },
    { value: "100%", label: "Certified Technicians" },
    { value: "95%", label: "Customer Satisfaction" },
  ],
}) => {
  return (
    <section className="bg-white py-20 px-4">

      {/* INTRO */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E62600]">
          {eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 mb-6 leading-tight text-black">
          {heading}
        </h2>
        <div className="w-12 h-[3px] bg-[#E62600] mx-auto mb-6" />
        <p className="text-gray-500 text-base md:text-lg leading-relaxed">
          {description}
        </p>
      </div>

      {/* STATS */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-200 border border-gray-200">
        {stats.map((item, i) => (
          <div
            key={i}
            className="group flex flex-col items-center justify-center py-10 px-6 text-center hover:bg-[#E62600] transition-all duration-300"
          >
            <h3 className="text-4xl md:text-5xl font-extrabold text-[#E62600] group-hover:text-white transition-colors duration-300">
              {item.value}
            </h3>
            <p className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-white/80 mt-2 transition-colors duration-300">
              {item.label}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default IntroStatsSection;