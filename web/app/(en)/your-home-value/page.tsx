import { HomeValuePage } from "@/components/info-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("en", "homeValue", "your-home-value");

export default function Page() {
  return <HomeValuePage locale="en" />;
}
