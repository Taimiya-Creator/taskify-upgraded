import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, LayoutDashboard, Sparkles, Tags, Timer } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Categorization",
    description: "Describe your task, and our intelligent AI will automatically suggest the best category, saving you time and keeping you organized.",
  },
  {
    icon: Tags,
    title: "Flexible Filtering",
    description: "Easily filter your tasks by status or category. Find what you need to focus on in seconds, no matter how long your to-do list is.",
  },
  {
    icon: Timer,
    title: "Deadline Tracking",
    description: "Never miss a deadline again. Assign due dates to your tasks and sort them to prioritize your most urgent work.",
  },
  {
    icon: Check,
    title: "Simple & Clean UI",
    description: "Enjoy a beautiful, clutter-free interface that makes task management a pleasure, not a chore. Built with performance in mind.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">Taskify</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/about">About</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/features">Features</Link>
            </Button>
            <Button asChild>
              <Link href="/tasks">Go to App</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
            Features Built for
            <span className="text-primary"> Peak Performance</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            Taskify is packed with powerful features designed to make you more
            efficient and organized.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 text-left">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-card/50 hover:bg-card/90 transition-colors">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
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
