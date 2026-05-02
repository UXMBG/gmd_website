import ClaimForm from '../../components/ClaimForm/ClaimForm';

export const metadata = {
  title: "Make A Claim",
  description: "Submit your insurance or repair claim online with GMD Auto Group. Fast, simple, and hassle-free claims processing for customers in WA and TAS.",
  keywords: ["auto claim", "insurance claim WA", "repair claim Tasmania", "GMD claim form", "car insurance claim"],
  openGraph: {
    title: "Make A Claim | GMD Auto Group",
    description: "Lodge your auto repair or insurance claim easily online with GMD Auto Group.",
    url: "https://www.gmdautogroup.com.au/claim-form",
    siteName: "GMD Auto Group",
    type: "website",
  },
};

export default function ClaimPage() {
  return (
    <div className="dark:bg-white dark:text-black py-4">
      <h1 className="text-3xl font-bold text-center pt-25">Submit Your Claim</h1>
      <ClaimForm />
    </div>
  );
}