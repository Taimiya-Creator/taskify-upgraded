import type { TaskFilterStatus, TaskSortBy } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

type TaskFiltersProps = {
  filterStatus: TaskFilterStatus;
  onFilterStatusChange: (status: TaskFilterStatus) => void;
  filterCategory: string;
  onFilterCategoryChange: (category: string) => void;
  categories: string[];
  sortBy: TaskSortBy;
  onSortByChange: (sortBy: TaskSortBy) => void;
};

export function TaskFilters({
  filterStatus,
  onFilterStatusChange,
  filterCategory,
  onFilterCategoryChange,
  categories,
  sortBy,
  onSortByChange,
}: TaskFiltersProps) {
  return (
    <Card className="p-3 mb-6">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Tabs
          value={filterStatus}
          onValueChange={(value) => onFilterStatusChange(value as TaskFilterStatus)}
        >
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex-grow w-full sm:w-auto">
          <Select
            value={filterCategory}
            onValueChange={onFilterCategoryChange}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by category..." />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-full sm:w-auto">
          <Select
            value={sortBy}
            onValueChange={(value) => onSortByChange(value as TaskSortBy)}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt">Newest First</SelectItem>
              <SelectItem value="deadline">By Deadline</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
