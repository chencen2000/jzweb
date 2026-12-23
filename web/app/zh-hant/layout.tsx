import { RootShell } from "@/components/root-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="zh-hant">{children}</RootShell>;
}
