import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { apps } from "@/lib/apps-config";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-background/95 backdrop-blur-sm sticky top-0 z-10 flex h-16 items-center gap-4 border-b px-4 md:px-8">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        <div>
          <h1 className="text-xl font-bold text-primary">Dashboard</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="mb-8">
          <h2 className="text-4xl font-headline font-bold text-primary">
            Welcome to NutriCentral
          </h2>
          <p className="mt-2 text-muted-foreground">
            Your central hub for nutrition management applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {apps.map((app) => (
            <Link
              href={`/apps/${app.slug}`}
              key={app.slug}
              className="group"
              aria-label={`Launch ${app.name}`}
            >
              <Card className="flex h-full flex-col transition-all duration-300 ease-in-out group-hover:border-accent group-hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-accent/10 p-3">
                      <app.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="font-headline text-xl">
                      {app.name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between">
                  <CardDescription>{app.description}</CardDescription>
                  <div className="mt-4 flex items-center font-medium text-accent group-hover:underline">
                    Launch App
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
