import { SellersPage } from "@/components/guide-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("zh-hant", "sellers", "sellers");

export default function Page() {
  return <SellersPage locale="zh-hant" />;
}
