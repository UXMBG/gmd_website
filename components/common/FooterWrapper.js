import { headers } from "next/headers";
import Footer from "./Footer";

export default async function FooterWrapper() {
  let region = "DEFAULT";

  try {
    const headersList = await headers();

    // FIX 1: Get IP from multiple possible headers (production-safe)
    const forwardedIp =
      headersList.get("x-forwarded-for")?.split(",")[0].trim() ||
      headersList.get("x-real-ip") ||
      headersList.get("cf-connecting-ip") ||
      "";

    const isLocalhost =
      !forwardedIp ||
      forwardedIp === "::1" ||
      forwardedIp === "127.0.0.1";

    // FIX 2: Don’t blank IP in production
    const ip = isLocalhost
      ? (process.env.TEST_IP || "203.0.178.191")
      : forwardedIp;

    if (ip) {
      // FIX 3: Use better API (ipapi instead of ip-api)
      const res = await fetch(
        `https://ipapi.co/${ip}/json/`,
        { cache: "no-store" }
      );

      const data = await res.json();

      // FIX 4: Updated response structure
      if (data.region) {
        const r = data.region;
        console.log("Region from API:", r);

        if (r === "Western Australia") region = "WA";
        else if (r === "Tasmania") region = "TAS";
      }
    }
  } catch (err) {
    console.error("IP lookup failed:", err);
  }

  console.log("Final region:", region);

  return <Footer region={region} />;
}