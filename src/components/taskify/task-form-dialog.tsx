"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { Task } from "@/lib/types";
import { getCategorySuggestion } from "@/lib/actions";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DatePicker } from "./date-picker";
import { Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  description: z.string().min(3, "Description must be at least 3 characters."),
  category: z.string().min(1, "Category is required."),
  deadline: z.date().nullable(),
});

type TaskFormValues = z.infer<typeof formSchema>;

type TaskFormDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onTaskAdd: (task: Omit<Task, "id" | "createdAt" | "completed">) => void;
  onTaskEdit: (task: Task) => void;
  task: Task | null;
};

export function TaskFormDialog({
  isOpen,
  onOpenChange,
  onTaskAdd,
  onTaskEdit,
  task,
}: TaskFormDialogProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      category: "",
      deadline: null,
    },
  });

  useEffect(() => {
    if (task) {
      form.reset({
        description: task.description,
        category: task.category,
        deadline: task.deadline,
      });
    } else {
      form.reset({
        description: "",
        category: "",
        deadline: null,
      });
    }
  }, [task, form, isOpen]);

  const handleSuggestCategory = () => {
    const description = form.getValues("description");
    if (!description) {
      toast({
        title: "No Description",
        description: "Please enter a description to suggest a category.",
        variant: "destructive",
      });
      return;
    }

    startTransition(async () => {
      const result = await getCategorySuggestion(description);
      if (result.category) {
        form.setValue("category", result.category, { shouldValidate: true });
        toast({
          title: "Category Suggested!",
          description: `We've set the category to "${result.category}".`,
        });
      } else {
        toast({
          title: "Suggestion Failed",
          description: result.error,
          variant: "destructive",
        });
      }
    });
  };

  const onSubmit = (values: TaskFormValues) => {
    if (task) {
      onTaskEdit({ ...task, ...values });
    } else {
      onTaskAdd(values);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{task ? "Edit Task" : "Add New Task"}</DialogTitle>
          <DialogDescription>
            {task ? "Update the details of your task." : "Fill in the details for your new task."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Finish project report" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <div className="flex items-center gap-2">
                    <FormControl>
                      <Input placeholder="e.g., Work" {...field} />
                    </FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={handleSuggestCategory}
                      disabled={isPending}
                      aria-label="Suggest Category"
                    >
                      {isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="deadline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deadline</FormLabel>
                  <DatePicker value={field.value} onChange={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{task ? "Save Changes" : "Add Task"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
