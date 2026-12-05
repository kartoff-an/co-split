import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSkeleton() {
  return (
    <div className="bg-background min-h-screen min-w-0">
      {/* Header */}
      <header className="flex min-h-14 items-center justify-between px-4 sm:px-6">
        <Skeleton className="h-8 w-8 md:hidden" />
        <Skeleton className="ml-auto h-9 w-32 rounded-md" />
      </header>

      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-7">
          {/* Welcome */}
          <section className="space-y-3">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </section>

          {/* Overview */}
          <section className="flex flex-wrap gap-10">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-6 w-12" />
                </div>
              </div>
            ))}
          </section>

          {/* Workspace heading */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-56 max-w-full" />
              </div>
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>

            {/* Workspace cards */}
            <div className="flex flex-col gap-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-lg" />

                    <div className="flex-1 space-y-2">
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

                  <div className="flex items-center justify-between border-t pt-2 sm:w-36 sm:justify-end sm:border-0 sm:pt-0">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="size-4 rounded-sm" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
