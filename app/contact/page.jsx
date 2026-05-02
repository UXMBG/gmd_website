import ContactUsSection from '../../components/sections/ContactUs/ContactUsSection';
import ContactForm from '@/components/ContactForm/ContactForm';

export const metadata = {
  title: "Contact",
  description: "Get in touch with GMD Auto Group. Visit us in Maylands WA or Moonah TAS, call us, or send an enquiry online. We're here to help with all your automotive needs.",
  keywords: ["contact GMD Auto Group", "auto repair contact", "Maylands WA mechanic", "Moonah TAS mechanic", "car service enquiry"],
  openGraph: {
    title: "Contact Us | GMD Auto Group",
    description: "Reach out to GMD Auto Group in WA or TAS for all your automotive service needs.",
    url: "https://www.gmdautogroup.com.au/contact",
    siteName: "GMD Auto Group",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div>
      <ContactUsSection />
      <ContactForm />
    </div>
  );
}