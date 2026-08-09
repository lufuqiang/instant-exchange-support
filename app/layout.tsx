import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "即刻汇率技术支持 | Instant Exchange Support",
    description:
      "即刻汇率官方技术支持：查看常见问题或联系支持团队。Official support for Instant Exchange.",
    icons: {
      icon: "/app-icon.png",
      apple: "/app-icon.png",
    },
    openGraph: {
      title: "即刻汇率 · Instant Exchange Support",
      description: "官方技术支持、常见问题与联系方式。",
      type: "website",
      images: [{ url: "/og.png", width: 1733, height: 909, alt: "即刻汇率 · Instant Exchange Support" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "即刻汇率 · Instant Exchange Support",
      description: "官方技术支持、常见问题与联系方式。",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
