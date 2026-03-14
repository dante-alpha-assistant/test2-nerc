import { NextRequest, NextResponse } from "next/server";
import { tasksStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = tasksStore.find((t) => t.id === id);
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  return NextResponse.json(task);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = tasksStore.findIndex((t) => t.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  const body = await request.json();
  const { title, description, status, priority } = body;

  tasksStore[index] = {
    ...tasksStore[index],
    title: title ?? tasksStore[index].title,
    description: description ?? tasksStore[index].description,
    status: status ?? tasksStore[index].status,
    priority: priority ?? tasksStore[index].priority,
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json(tasksStore[index]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = tasksStore.findIndex((t) => t.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  tasksStore.splice(index, 1);
  return NextResponse.json({ success: true });
}
