import { AlertsPage } from "@/components/info-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("en", "alerts", "property-alert");

export default function Page() {
  return <AlertsPage locale="en" />;
}
