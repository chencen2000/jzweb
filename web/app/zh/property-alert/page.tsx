import { AlertsPage } from "@/components/info-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("zh", "alerts", "property-alert");

export default function Page() {
  return <AlertsPage locale="zh" />;
}
