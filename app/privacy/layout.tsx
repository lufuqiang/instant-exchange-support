import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "即刻汇率隐私政策 | InstRate: Currency Converter Privacy Policy",
  description:
    "即刻汇率隐私政策。Privacy Policy for InstRate: Currency Converter, available in 16 languages.",
};

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
