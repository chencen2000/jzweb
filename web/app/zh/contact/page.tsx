import { ContactPage } from "@/components/info-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("zh", "contact", "contact");

export default function Page() {
  return <ContactPage locale="zh" />;
}
