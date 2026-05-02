import { headers } from "next/headers";
import Footer from "./Footer";

export default async function FooterWrapper() {
  let region = "DEFAULT";

  try {
    const headersList = await headers();
    const forwardedIp = headersList.get("x-forwarded-for")?.split(",")[0].trim();

    const isLocalhost = !forwardedIp || forwardedIp === "::1" || forwardedIp === "127.0.0.1";

    const ip = isLocalhost
      ? (process.env.NODE_ENV === "development" ? process.env.TEST_IP || "203.0.178.191" : "")
      : forwardedIp;

    if (ip) {
      const res = await fetch(
        `http://ip-api.com/json/${ip}?fields=status,region`,
        { cache: "no-store" }
      );

      const data = await res.json();

      if (data.status === "success") {
        const r = data.region || "";
        console.log("📍 Region from API:", r);

        // ✅ match both short code AND full name just in case
        if (r === "WA" || r === "Western Australia") region = "WA";
        else if (r === "TAS" || r === "Tasmania") region = "TAS";
      }
    }
  } catch (err) {
    console.error("❌ IP lookup failed:", err);
  }

  console.log("✅ Final region:", region);
  return <Footer region={region} />;
}