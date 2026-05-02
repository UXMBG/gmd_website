import { headers } from "next/headers";
import Footer from "./Footer";

export default async function FooterWrapper() {
  let region = "DEFAULT";

  try {
    const headersList = await headers();
    const forwardedIp = headersList.get("x-forwarded-for")?.split(",")[0].trim();

    // In dev, x-forwarded-for is empty — use a real WA IP for testing
    const ip = forwardedIp || (process.env.NODE_ENV === "development" ? "203.0.178.191" : "");

    if (ip) {
      const res = await fetch(`http://ip-api.com/json/${ip}?fields=regionCode`, {
        cache: "no-store",
      });

      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        if (data.regionCode === "WA") region = "WA";
        else if (data.regionCode === "TAS") region = "TAS";
      }
    }
  } catch (err) {
    console.error("IP lookup failed, using DEFAULT:", err);
  }

  return <Footer region={region} />;
}