import { HomeSearchPage } from "@/components/home-search-page";
import { searchMetadata } from "@/lib/search-metadata";

export const metadata = searchMetadata("zh-hant");

export default function Page() {
  return <HomeSearchPage locale="zh-hant" />;
}
