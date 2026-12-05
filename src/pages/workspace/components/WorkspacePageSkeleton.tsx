import { Skeleton } from '@/components/ui/skeleton';

function SkeletonRow() {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <Skeleton className="size-9 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3.5 w-40 max-w-full" />
          <Skeleton className="h-3 w-28 max-w-full" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="ml-auto h-2.5 w-12" />
      </div>
    </div>
  );
}

export function WorkspacePageSkeleton() {
  return (
    <div className="min-w-0 w-full">
      {/* Workspace header */}
      <header className="flex min-h-14 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="size-8 rounded-md md:hidden" />
          <Skeleton className="size-8 rounded-md" />
          <div className="space-y-1.5">
            <Skeleton className="h-2.5 w-16" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-8 w-20 rounded-md" />
        </div>
      </header>

      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Workspace identity and members */}
          <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-64 max-w-full" />
              <Skeleton className="h-4 w-80 max-w-full" />
              <Skeleton className="h-3 w-32" />
            </div>

            <div className="flex -space-x-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="size-8 rounded-full border-2 border-background"
                />
              ))}
            </div>
          </section>

          <div className="border-border/70 border-t" />

          {/* Workspace overview */}
          <section className="flex flex-wrap gap-x-10 gap-y-5">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="size-9 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-5 w-24" />
                </div>
              </div>
            ))}
          </section>

          {/* Tabs */}
          <section className="space-y-5">
            <div className="flex gap-5 border-b">
              <Skeleton className="mb-2 h-7 w-24" />
              <Skeleton className="mb-2 h-7 w-20" />
            </div>

            {/* Member balances */}
            <div className="rounded-lg border p-4 space-y-4">
              <Skeleton className="h-4 w-32" />
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Skeleton className="size-7 rounded-full" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                  <Skeleton className="h-3 w-20" />
                </div>
              ))}
            </div>

            {/* Transactions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-9 w-28 rounded-md" />
              </div>

              <div className="flex gap-2">
                <Skeleton className="h-9 flex-1 rounded-md" />
                <Skeleton className="h-9 w-20 rounded-md" />
              </div>

              <div className="overflow-hidden rounded-lg border">
                {Array.from({ length: 5 }).map((_, index) => (
                  <SkeletonRow key={index} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
