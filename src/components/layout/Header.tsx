import { ExternalLink } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/button";

const SWAGGER_URL = "https://api.bodyvolume.com/swagger/index.html";

export function Header() {
  return (
    <header className="border-b border-border/50 bg-card/80 px-6 py-4 backdrop-blur-md dark:bg-card/90 dark:border-border/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1
              className="text-xl font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              BVI Showcase
            </h1>
            <p className="text-sm text-muted-foreground">
              Body Volume Index API Showcase
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <a
              href={SWAGGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              API Docs
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
