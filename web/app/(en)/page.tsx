import { HomePage } from "@/components/home-page";
import { localeMetadata } from "@/lib/metadata";

export const metadata = localeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
