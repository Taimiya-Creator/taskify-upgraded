"use client";

import { useState, useMemo, useEffect } from "react";
import type { Task, TaskFilterStatus, TaskSortBy } from "@/lib/types";
import { AppHeader } from "@/components/taskify/app-header";
import { TaskFilters } from "@/components/taskify/task-filters";
import { TaskList } from "@/components/taskify/task-list";
import { TaskFormDialog } from "@/components/taskify/task-form-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatBot } from "@/components/taskify/chat-bot";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterStatus, setFilterStatus] = useState<TaskFilterStatus>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<TaskSortBy>("createdAt");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedTasks = localStorage.getItem("tasks");
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks).map((t: Task) => ({
            ...t,
            createdAt: new Date(t.createdAt),
            deadline: t.deadline ? new Date(t.deadline) : null,
        }));
        setTasks(parsedTasks);
      }
    } catch (error) {
        console.error("Failed to parse tasks from localStorage", error);
        setTasks([]);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  const handleAddTask = (task: Omit<Task, "id" | "createdAt" | "completed">) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleEditTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const openEditForm = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const openAddForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const categories = useMemo(
    () => [
      "all",
      ...Array.from(new Set(tasks.map((t) => t.category).filter(Boolean))),
    ],
    [tasks]
  );

  const processedTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filterStatus === "active") return !task.completed;
        if (filterStatus === "completed") return task.completed;
        return true;
      })
      .filter((task) => {
        if (filterCategory === "all") return true;
        return task.category === filterCategory;
      })
      .sort((a, b) => {
        if (sortBy === "deadline") {
          if (a.deadline === b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return a.deadline.getTime() - b.deadline.getTime();
        }
        // Default: createdAt (newest first)
        return b.createdAt.getTime() - a.createdAt.getTime();
      });
  }, [tasks, filterStatus, filterCategory, sortBy]);

  if (!isMounted) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader onAddTaskClick={openAddForm} />
      <main className="container mx-auto max-w-5xl p-4 md:p-6 flex-grow">
        <TaskFilters
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          filterCategory={filterCategory}
          onFilterCategoryChange={setFilterCategory}
          categories={categories}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />

        {processedTasks.length > 0 ? (
          <TaskList
            tasks={processedTasks}
            onEdit={openEditForm}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
          />
        ) : (
          <Card className="mt-6">
            <CardContent className="flex flex-col items-center justify-center p-10 text-center">
              <PlusCircle className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
              <p className="text-muted-foreground mb-4">
                Get started by creating your first task.
              </p>
              <Button onClick={openAddForm}>Create a New Task</Button>
            </CardContent>
          </Card>
        )}

        <TaskFormDialog
          isOpen={isFormOpen}
          onOpenChange={setIsFormOpen}
          onTaskAdd={handleAddTask}
          onTaskEdit={handleEditTask}
          task={editingTask}
        />
      </main>
      <ChatBot />
      <footer className="text-center p-4 text-muted-foreground text-sm">
        Designed by Zenova (Taimiya Amjad)
      </footer>
    </div>
  );
}
