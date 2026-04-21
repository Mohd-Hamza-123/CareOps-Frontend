
import Link from "next/link";
import { FiLogOut } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">

      {/* NAVBAR */}
      <header className="h-16 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 flex items-center justify-between">
        
        {/* LEFT */}
        <div className="flex items-center gap-6">
          <Link href="/workspaces">
            <h1 className="text-xl font-bold tracking-tight hover:opacity-80 transition">
              CareOps
            </h1>
          </Link>

          <span className="text-sm text-muted-foreground hidden sm:block">
            Workspaces
          </span>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            className="hover:bg-destructive/10 hover:text-destructive transition"
          >
            <FiLogOut />
          </Button>
        </div>
      </header>

      {/* PAGE WRAPPER */}
      <div className="max-w-6xl w-full mx-auto px-6 py-6 space-y-6">
        {/* CONTENT */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}