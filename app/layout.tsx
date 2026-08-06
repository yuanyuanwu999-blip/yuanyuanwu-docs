import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "公司内部教程资料",
  description: "公司教程、操作指南与相关资料统一查阅入口",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
