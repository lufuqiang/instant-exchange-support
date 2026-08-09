import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "即刻汇率隐私政策 | Instant Exchange Privacy Policy",
  description:
    "即刻汇率隐私政策：了解应用如何处理权限、设备端数据、汇率请求和支持邮件。Privacy Policy for Instant Exchange.",
};

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
