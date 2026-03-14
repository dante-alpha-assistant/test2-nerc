import { NextRequest, NextResponse } from "next/server";
import { notesStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const note = notesStore.find((n) => n.id === id);
  if (!note) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }
  return NextResponse.json(note);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = notesStore.findIndex((n) => n.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  const body = await request.json();
  const { title, content } = body;

  notesStore[index] = {
    ...notesStore[index],
    title: title ?? notesStore[index].title,
    content: content ?? notesStore[index].content,
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json(notesStore[index]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = notesStore.findIndex((n) => n.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  notesStore.splice(index, 1);
  return NextResponse.json({ success: true });
}
