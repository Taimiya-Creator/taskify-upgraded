// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, LayoutDashboard, LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/components/taskify/auth-provider";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <Link href="/" className="flex items-center gap-2">
              <LayoutDashboard className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Taskify</span>
            </Link>
          </div>
           {!user && (
            <Button asChild>
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Link>
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1">
        <section className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter">
              Organize Your Life,
              <br />
              <span className="text-primary">One Task at a Time.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Taskify is the only tool you need to manage your daily tasks,
              streamline your workflow, and boost your productivity. Powered by AI,
              built for efficiency.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href={user ? "/tasks" : "/signup"}>
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://placehold.co/600x400.png"
              alt="Taskify App Screenshot"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl shadow-primary/20"
              data-ai-hint="productivity app dashboard"
            />
          </div>
        </section>

        <section className="bg-muted/40 py-20">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Taskify?
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
              Discover the features that make Taskify the perfect choice for
              managing your personal and professional life.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-lg shadow-md">
                <CheckCircle className="w-12 h-12 text-primary" />
                <h3 className="text-xl font-semibold">AI-Powered</h3>
                <p className="text-muted-foreground">
                  Let our smart AI categorize your tasks and help you stay
                  organized.
                </p>
              </div>
              <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-lg shadow-md">
                <CheckCircle className="w-12 h-12 text-primary" />
                <h3 className="text-xl font-semibold">Intuitive UI</h3>
                <p className="text-muted-foreground">
                  A clean and beautiful interface that is easy to use and a
                  joy to look at.
                </p>
              </div>
              <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-lg shadow-md">
                <CheckCircle className="w-12 h-12 text-primary" />
                <h3 className="text-xl font-semibold">Always Synced</h3>
                <p className="text-muted-foreground">
                  Your tasks are saved in your browser, always available when
                  you are.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container py-6 text-center text-muted-foreground">
          <p>Designed by Zenova (Taimiya Amjad)</p>
        </div>
      </footer>
    </div>
  );
}
