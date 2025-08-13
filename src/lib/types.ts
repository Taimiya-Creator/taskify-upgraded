export type Task = {
  id: string;
  description: string;
  deadline: Date | null;
  category: string;
  completed: boolean;
  createdAt: Date;
};

export type TaskFilterStatus = "all" | "active" | "completed";
export type TaskSortBy = "deadline" | "createdAt";
