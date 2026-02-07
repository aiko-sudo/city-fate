import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "城市命盘 - 玄学城市推荐系统",
  description: "基于八字命理与性格测试的城市推荐系统，结合九紫离火运为您定制最适合的发展城市",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
