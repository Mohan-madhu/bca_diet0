import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { apps } from "@/lib/apps-config";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

export async function generateStaticParams() {
  return apps.map((app) => ({
    slug: app.slug,
  }));
}

export default function AppContainerPage({
  params,
}: {
  params: { slug: string };
}) {
  const app = apps.find((a) => a.slug === params.slug);

  if (!app) {
    notFound();
  }

  return (
    <div className="flex h-full flex-col">
      <header className="bg-background/95 backdrop-blur-sm sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b px-4 md:px-8">
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <div className="flex items-center gap-3">
            <app.icon className="h-6 w-6 text-primary" />
            <h1 className="font-headline text-xl font-semibold text-primary">
              {app.name}
            </h1>
          </div>
        </div>
        <Button asChild variant="outline" size="sm">
          <a href={app.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-2" />
            Open in new tab
          </a>
        </Button>
      </header>
      <main className="flex-1 overflow-hidden">
        <iframe
          src={app.url}
          title={app.name}
          className="h-full w-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
        />
      </main>
      <footer className="flex items-center justify-center p-2 border-t text-center text-xs text-muted-foreground">
        <p>
          Displaying{" "}
          <code className="rounded bg-muted px-1 font-code">{app.url}</code>.
          This app is running in a sandboxed environment.
        </p>
      </footer>
    </div>
  );
}
