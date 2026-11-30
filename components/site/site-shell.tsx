"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/site/header";
import { SidebarNav } from "@/components/site/sidebar-nav";
import { siteConfig } from "@/lib/site-config";
import type { LibraryEntry } from "@/lib/library";
import { PanelResizeHandle } from "@/components/site/panel-resize-handle";
import { SearchDialog } from "@/components/site/search-modal";

const minSidebarWidth = 220;
const maxSidebarWidth = 460;

export function SiteShell({ children, library }: { children: React.ReactNode; library: LibraryEntry[] }) {
  const pathname = usePathname();
  const isIndex = pathname === "/";
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [sidebarWidth, setSidebarWidth] = useState(240);
  useEffect(() => {
    const closeDrawer = () => drawerRef.current?.close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    window.addEventListener("orbit:navigate", closeDrawer);
    desktop.addEventListener("change", closeDrawer);
    return () => {
      window.removeEventListener("orbit:navigate", closeDrawer);
      desktop.removeEventListener("change", closeDrawer);
    };
  }, []);

  useEffect(() => drawerRef.current?.close(), [pathname]);

  return (
    <div className="flex min-h-full flex-col bg-background">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-foreground">Skip to content</a>
      <SearchDialog library={library} />
      <Header onMenuClick={() => drawerRef.current?.showModal()} />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {!isIndex && <aside style={{ width: sidebarWidth }} className="relative hidden shrink-0 border-r border-border bg-background lg:block">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
            <SidebarNav specs={library} />
          </div>
          <PanelResizeHandle min={minSidebarWidth} max={maxSidebarWidth} value={sidebarWidth} label="Resize library sidebar" className="-right-1 top-0 h-full" onResize={(delta) => setSidebarWidth((width) => Math.min(maxSidebarWidth, Math.max(minSidebarWidth, width + delta)))} />
        </aside>}

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>

        <dialog
          ref={drawerRef}
          aria-label="Library navigation"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="orbit-dialog fixed inset-y-0 left-0 h-dvh max-h-none w-72 max-w-[calc(100%-2rem)] border-r border-border bg-background text-foreground"
        >
          <div className="h-full overflow-y-auto overscroll-contain">
            <div className="flex justify-end border-b border-border px-4 py-2">
              <button type="button" onClick={() => drawerRef.current?.close()} className="orbit-control">Close menu</button>
            </div>
            <SidebarNav specs={library} onNavigate={() => drawerRef.current?.close()} />
          </div>
        </dialog>
      </div>

      <footer className="border-t border-border px-4 py-5 font-mono text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-medium text-foreground/80">{siteConfig.name}</span>
          <span>MIT License</span>
          <span className="hidden sm:inline">Built with Next.js · motion · Tailwind CSS</span>
          {siteConfig.github && (
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}
