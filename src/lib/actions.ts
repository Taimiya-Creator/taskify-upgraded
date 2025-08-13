"use server";

import { categorizeTask } from "@/ai/flows/categorize-task";

export async function getCategorySuggestion(taskDescription: string) {
  if (!taskDescription) {
    return { error: "Task description cannot be empty." };
  }
  try {
    const result = await categorizeTask({ taskDescription });
    return { category: result.category };
  } catch (error) {
    console.error("AI category suggestion failed:", error);
    return { error: "Failed to get category suggestion. Please try again." };
  }
}
