import SectionHeading from "../SectionHeading";
import IconCard from "./IconCard";

const ChoosingUsSection = () => {
  return (
    <section className="bg-white py-20 px-4">
      <SectionHeading
        sectiontitle="Why Choose Us"
        subtitle="You and your car are important to us — we're committed to delivering the best automotive service possible."
      />
      <IconCard />
    </section>
  );
};

export default ChoosingUsSection;