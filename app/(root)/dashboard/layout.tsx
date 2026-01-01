import type { Metadata } from "next";
import dashboardMetaData from "@/lib/metadata/dashboard";

export const metadata: Metadata = dashboardMetaData;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
