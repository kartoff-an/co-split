import type { WorkspaceListItem } from '@/api/types';
import { WorkspaceCard } from './WorkspaceCard';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

import { TrayIcon } from '@phosphor-icons/react';
import { Skeleton } from '@/components/ui/skeleton';

interface WorkspaceListProps {
  workspaces: WorkspaceListItem[];
  userId: string;
  loading: boolean;
  onOpen: (id: string) => void;
}

function WorkspaceListSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-label="Loading workspaces">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Skeleton className="size-9 shrink-0 rounded-lg" />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-3.5 w-36 max-w-full" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:w-64">
            <div className="space-y-2">
              <Skeleton className="h-2.5 w-20" />
              <Skeleton className="h-3.5 w-24" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-2.5 w-20" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-2 sm:w-36 sm:justify-end sm:border-t-0 sm:pt-0">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="size-4 rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorkspaceList({ workspaces, userId, loading, onOpen }: WorkspaceListProps) {
  return (
    <section id="workspaces" className="min-w-0 scroll-mt-20 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight">Your workspaces</h2>
          <p className="text-muted-foreground text-xs">Manage and view your group expenses.</p>
        </div>

        {loading ? (
          <Skeleton className="h-5 w-14 rounded-full" />
        ) : (
          <Badge variant="outline" className="text-[10px]">
            {workspaces.length} total
          </Badge>
        )}
      </div>

      {loading ? (
        <WorkspaceListSkeleton />
      ) : workspaces.length === 0 ? (
        <Card className="border-dashed shadow-none">
          <CardContent className="flex min-h-56 flex-col items-center justify-center gap-4 text-center">
            <div className="bg-muted flex size-12 items-center justify-center rounded-full">
              <TrayIcon size={24} weight="duotone" className="text-muted-foreground" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-semibold">No workspaces yet</h3>
              <p className="text-muted-foreground max-w-sm text-xs">
                Create a workspace for your group or join one using an invitation code.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {workspaces.map((workspace) => (
            <WorkspaceCard key={workspace.id} workspace={workspace} userId={userId} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  );
}
