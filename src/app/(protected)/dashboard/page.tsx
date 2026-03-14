import Link from "next/link";
import { FileText, CheckSquare, Clock, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/stats-card";
import { notesStore, tasksStore } from "@/lib/store";

export default function DashboardPage() {
  const totalNotes = notesStore.length;
  const totalTasks = tasksStore.length;
  const completedTasks = tasksStore.filter((t) => t.status === "done").length;
  const pendingTasks = tasksStore.filter((t) => t.status !== "done").length;

  const recentNotes = [...notesStore]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to test2</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard label="Total Notes" value={totalNotes} icon={FileText} />
        <StatsCard label="Total Tasks" value={totalTasks} icon={CheckSquare} />
        <StatsCard
          label="Completed Tasks"
          value={completedTasks}
          icon={CheckCheck}
          description="Tasks marked as done"
        />
        <StatsCard
          label="Pending Tasks"
          value={pendingTasks}
          icon={Clock}
          description="Todo + in progress"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Notes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Notes</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/notes">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentNotes.length === 0 ? (
              <p className="text-sm text-muted-foreground">No notes yet.</p>
            ) : (
              <ul className="space-y-3">
                {recentNotes.map((note) => (
                  <li key={note.id} className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{note.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(note.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" asChild className="shrink-0">
                      <Link href={`/notes/${note.id}/edit`}>Edit</Link>
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button asChild>
              <Link href="/notes/new">
                <FileText className="mr-2 h-4 w-4" />
                New Note
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/tasks/new">
                <CheckSquare className="mr-2 h-4 w-4" />
                New Task
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/notes">View Notes</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/tasks">View Tasks</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
