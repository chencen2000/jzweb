import { SellersPage } from "@/components/guide-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("en", "sellers", "sellers");

export default function Page() {
  return <SellersPage locale="en" />;
}
