"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isIntro = pathname === "/";

  return (
    <div className="site-shell" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      {!isIntro && <Header />}
      <PageTransition>
        <div
          className="page-root"
          style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}
        >
          {children}
        </div>
      </PageTransition>
      {!isIntro && <Footer />}
    </div>
  );
}
