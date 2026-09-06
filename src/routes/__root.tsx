import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/site/SiteHeader";
import { ScrollProgress } from "../components/site/ScrollProgress";
import { SiteFooter } from "../components/site/SiteFooter";
import { PlayerProvider, PLAYER_BAR_HEIGHT, usePlayer } from "../components/site/PlayerBar";
import { CookieConsent } from "../components/site/CookieConsent";
import { ConsentProvider, useConsent } from "@/lib/consent";
import { NotFoundPage } from "../components/site/NotFoundPage";
import { FEED_URL, SITE_NAME } from "@/lib/seo";



function NotFoundComponent() {
  return <NotFoundPage />;
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Money Playbook Podcast — Real Talk About Money" },
      {
        name: "description",
        content: "Weekly conversations about building, growing, and keeping wealth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        // Narrow axes + weights: much smaller font payload than the full
        // optical-size/width variable ranges, with identical rendering here.
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Outfit:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: SITE_NAME,
        href: FEED_URL,
      },

    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AppLayout() {
  const { current } = usePlayer();
  const { bannerOpen } = useConsent();
  const playerVisible = Boolean(current?.audioUrl);

  // Layout-driven clearance: reserve exactly as much space as the fixed bars
  // that are actually on screen, so nothing is hidden behind them.
  const bottomInset =
    (playerVisible ? PLAYER_BAR_HEIGHT : 0) + (bannerOpen ? 180 : 0);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <SiteHeader />
      <main className="flex-1">
        {/* Required: nested routes render here. */}
        <Outlet />
      </main>
      <SiteFooter />
      <div
        aria-hidden
        style={{ height: bottomInset }}
        className="shrink-0 transition-[height] duration-300"
      />
      <CookieConsent />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ConsentProvider>
        <PlayerProvider>
          <AppLayout />
        </PlayerProvider>
      </ConsentProvider>
    </QueryClientProvider>
  );
}
