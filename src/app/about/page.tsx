// src/app/about/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/components/taskify/auth-provider";

export default function AboutPage() {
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
        <section className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
                Our Mission:
                <br />
                <span className="text-primary">Simplify Your Productivity</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                Taskify was born from a simple idea: task management should be smart, fast, and beautiful. We got tired of clunky, over-complicated apps and decided to build the tool we always wanted.
              </p>
              <p className="text-lg text-muted-foreground">
                We focus on a streamlined user experience, powered by intelligent AI to help you focus on what truly matters. Whether you're managing a complex project or just your daily errands, Taskify is here to bring clarity and calm to your workflow.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="https://placehold.co/500x500.png"
                alt="Our Team"
                width={500}
                height={500}
                className="rounded-xl shadow-2xl shadow-primary/20"
                data-ai-hint="team collaboration office"
              />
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
