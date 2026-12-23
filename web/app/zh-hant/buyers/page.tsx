import { BuyersPage } from "@/components/guide-pages";
import { infoMetadata } from "@/lib/info-metadata";

export const metadata = infoMetadata("zh-hant", "buyers", "buyers");

export default function Page() {
  return <BuyersPage locale="zh-hant" />;
}
