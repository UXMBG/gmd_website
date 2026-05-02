import Hero from '../../components/sections/Hero';
import OurServiceSection from '../../components/sections/OurServices/OurServiceSection';

export const metadata = {
  title: "Services",
  description: "Explore the full range of automotive services offered by GMD Auto Group — from mechanical repairs and logbook servicing to insurance claims and inspections across WA and TAS.",
  keywords: ["auto services WA", "car repair Tasmania", "logbook service", "mechanical repair Maylands", "GMD services", "insurance repair"],
  openGraph: {
    title: "Our Services | GMD Auto Group",
    description: "Quality auto services across Western Australia and Tasmania. Book your service with GMD Auto Group today.",
    url: "https://www.gmdautogroup.com.au/services",
    siteName: "GMD Auto Group",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div>
      <Hero
        Heading="We Provide Best Services"
        subtitle="All the services are given below please check it"
      />
      <OurServiceSection />
    </div>
  );
}