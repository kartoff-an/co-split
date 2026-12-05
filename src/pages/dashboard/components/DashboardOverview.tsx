import { Skeleton } from '@/components/ui/skeleton';
import { WalletIcon, UsersThreeIcon } from '@phosphor-icons/react';

interface DashboardOverviewProps {
  totalWorkspaces: number;
  ownedWorkspaces: number;
  loading: boolean;
}

export function DashboardOverview({ totalWorkspaces, ownedWorkspaces, loading }: DashboardOverviewProps) {
  const stats = [
    {
      label: 'Total workspaces',
      value: totalWorkspaces,
      icon: WalletIcon,
    },
    {
      label: 'Workspaces you own',
      value: ownedWorkspaces,
      icon: UsersThreeIcon,
    },
  ];

  return (
    <section className="flex flex-wrap items-center gap-x-10 gap-y-5">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div key={stat.label} className="flex items-center gap-3">
            <div className="text-muted-foreground">
              <Icon size={22} weight="duotone" />
            </div>

            <div className="space-y-1">
              <p className="text-muted-foreground text-xs">{stat.label}</p>

              {loading ? (
                <Skeleton className="h-6 w-10" />
              ) : (
                <p className="text-xl font-semibold tabular-nums">{stat.value}</p>
              )}
            </div>

            {index === 0 && <div className="bg-border ml-4 hidden h-10 w-px sm:block" />}
          </div>
        );
      })}
    </section>
  );
}
