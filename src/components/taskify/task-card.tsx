"use client";

import type { Task } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { CalendarDays, Pencil, Tag, Trash2 } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
};

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
}: TaskCardProps) {
  const isOverdue = task.deadline && !task.completed && task.deadline < new Date();

  return (
    <Card
      className={cn(
        "transition-all duration-300 ease-in-out hover:shadow-md hover:border-primary/50",
        task.completed ? "bg-card/50" : "bg-card"
      )}
    >
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <div className="flex-none pt-1">
          <Checkbox
            id={`task-${task.id}`}
            checked={task.completed}
            onCheckedChange={() => onToggleComplete(task.id)}
            aria-label={`Mark task as ${task.completed ? "incomplete" : "complete"}`}
          />
        </div>
        <div className="flex-grow">
          <CardTitle
            className={cn(
              "text-base font-medium leading-snug",
              task.completed && "line-through text-muted-foreground"
            )}
          >
            {task.description}
          </CardTitle>
          <CardDescription className="text-xs mt-1">
            Created {formatDistanceToNow(task.createdAt, { addSuffix: true })}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pl-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {task.category && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Tag className="h-4 w-4" />
              <Badge variant="secondary">{task.category}</Badge>
            </div>
          )}
          {task.deadline && (
            <div
              className={cn(
                "flex items-center gap-1.5 text-muted-foreground",
                isOverdue && "text-destructive"
              )}
            >
              <CalendarDays className="h-4 w-4" />
              <span className="font-medium">
                {format(task.deadline, "MMM d, yyyy")}
              </span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="pl-12 flex justify-end gap-2">
        <Button variant="ghost" size="icon" onClick={() => onEdit(task)}>
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit Task</span>
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete Task</span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this task.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive hover:bg-destructive/90"
                onClick={() => onDelete(task.id)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
