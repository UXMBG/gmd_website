import { Handshake, Award, ShieldCheck, HardHat, DoorOpen, PersonStanding } from "lucide-react";

const items = [
  {
    icon: Handshake,
    label: "Friendly & Honest",
    desc: "We treat every customer with respect and transparency — no hidden costs, no surprises.",
  },
  {
    icon: Award,
    label: "Certified & Skilled Team",
    desc: "Our technicians hold industry certifications and bring years of hands-on experience.",
  },
  {
    icon: ShieldCheck,
    label: "Reliable & Trusted Service",
    desc: "Thousands of vehicles serviced with consistent quality you can count on every time.",
  },
  {
    icon: HardHat,
    label: "Professional Technicians",
    desc: "Every job is handled by trained professionals using the latest tools and techniques.",
  },
  {
    icon: DoorOpen,
    label: "24/7 Towing Service",
    desc: "Stuck on the road? Our towing team is available around the clock to get you moving.",
  },
  {
    icon: PersonStanding,
    label: "Clients Trust Us",
    desc: "Built on years of loyal relationships — our customers keep coming back for a reason.",
  },
];

const IconCard = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative flex flex-col items-start p-8 rounded-2xl bg-[#f9f9f9] border border-[#ececec] hover:border-[#E62600] hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Red corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#E62600] opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-bl-full" />

              {/* Icon container */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-red-50 group-hover:bg-[#E62600] transition-colors duration-300 mb-5">
                <Icon
                  className="text-[#E62600] group-hover:text-white transition-colors duration-300"
                  size={28}
                />
              </div>

              {/* Label */}
              <h3 className="text-black font-bold text-lg mb-2 leading-snug">
                {item.label}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Bottom red line on hover */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E62600] group-hover:w-full transition-all duration-500 rounded" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IconCard;