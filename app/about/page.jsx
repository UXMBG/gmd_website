import AboutUsSection from '../../components/sections/AboutUs/AboutUsSection';

export const metadata = {
  title: "About",
  description: "Learn about GMD Auto Group — a trusted auto repair and service group operating across Western Australia and Tasmania. Our experienced team is committed to quality and transparency.",
  keywords: ["GMD Auto Group", "about us", "auto repair WA", "car service Tasmania", "Maylands mechanic", "Moonah mechanic"],
  openGraph: {
    title: "About Us | GMD Auto Group",
    description: "Trusted auto repair and servicing across WA and TAS. Meet the GMD Auto Group team.",
    url: "https://www.gmdautogroup.com.au/about",
    siteName: "GMD Auto Group",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div>
      <AboutUsSection />
    </div>
  );
}