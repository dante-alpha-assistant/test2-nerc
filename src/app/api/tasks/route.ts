import { NextRequest, NextResponse } from "next/server";
import { tasksStore, nextTaskId } from "@/lib/store";
import { Task } from "@/types";

export async function GET() {
  return NextResponse.json(tasksStore);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, description, status, priority } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const now = new Date().toISOString();
  const task: Task = {
    id: nextTaskId(),
    title,
    description: description ?? "",
    status: status ?? "todo",
    priority: priority ?? "normal",
    createdAt: now,
    updatedAt: now,
  };

  tasksStore.push(task);
  return NextResponse.json(task, { status: 201 });
}
