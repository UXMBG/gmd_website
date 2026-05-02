import AutoServiceSection from '../../../components/sections/AutoServices/AutoServiceSection';

export const metadata = {
  title: "Auto Services",
  description: "GMD Auto Group offers expert mechanical maintenance, oil changes, logbook servicing and more across WA and TAS. Book your auto service today.",
  keywords: ["auto service", "car service WA", "logbook service", "oil change", "mechanical repair"],
  openGraph: {
    title: "Auto Services | GMD Auto Group",
    description: "Expert mechanical maintenance and auto repair across Western Australia and Tasmania.",
    url: "https://www.gmdautogroup.com.au/services/auto-services",
    siteName: "GMD Auto Group",
    type: "website",
  },
};

export default function AutoServicesPage() {
  return (
    <div>
      <AutoServiceSection />
    </div>
  );
}