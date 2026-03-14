import { Note, Task } from "@/types";

// In-memory store for demo purposes
export const notesStore: Note[] = [
  {
    id: "1",
    title: "Welcome to Notes",
    content:
      "This is your first note. You can create, edit, and delete notes from the Notes page.",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "2",
    title: "Getting Started",
    content:
      "Use the sidebar to navigate between Dashboard, Notes, and Tasks. Create tasks to track your work.",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const tasksStore: Task[] = [
  {
    id: "1",
    title: "Set up the project",
    description: "Initialize the Next.js project with all required dependencies.",
    status: "done",
    priority: "high",
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: "2",
    title: "Design the UI",
    description: "Create wireframes and design the user interface.",
    status: "in-progress",
    priority: "normal",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "3",
    title: "Write documentation",
    description: "Document the API endpoints and components.",
    status: "todo",
    priority: "low",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

let noteCounter = 3;
let taskCounter = 4;

export function nextNoteId(): string {
  return String(noteCounter++);
}

export function nextTaskId(): string {
  return String(taskCounter++);
}
