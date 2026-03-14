import { NextRequest, NextResponse } from "next/server";
import { notesStore, nextNoteId } from "@/lib/store";
import { Note } from "@/types";

export async function GET() {
  return NextResponse.json(notesStore);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, content } = body;

  if (!title || !content) {
    return NextResponse.json(
      { error: "Title and content are required" },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const note: Note = {
    id: nextNoteId(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };

  notesStore.push(note);
  return NextResponse.json(note, { status: 201 });
}
