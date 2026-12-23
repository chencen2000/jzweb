import { HomePage } from "@/components/home-page";
import { localeMetadata } from "@/lib/metadata";

export const metadata = localeMetadata("zh-hant");

export default function Page() {
  return <HomePage locale="zh-hant" />;
}
