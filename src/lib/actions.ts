"use server";

import { categorizeTask } from "@/ai/flows/categorize-task";
import { chat, type ChatInput } from "@/ai/flows/chat";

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

export async function getChatbotResponse(input: ChatInput) {
    try {
        const result = await chat(input);
        return { response: result.response };
    } catch (error) {
        console.error("Chatbot failed:", error);
        return { error: "I'm sorry, I'm having trouble responding right now. Please try again later." };
    }
}
