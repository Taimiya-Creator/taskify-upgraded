import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

type AppHeaderProps = {
  onAddTaskClick: () => void;
};

export function AppHeader({ onAddTaskClick }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
         <div className="flex gap-2 items-center">
            <SidebarTrigger className="md:hidden"/>
            <h1 className="text-2xl font-bold text-primary">My Tasks</h1>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button onClick={onAddTaskClick}>
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>
    </header>
  );
}
