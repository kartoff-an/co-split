import type { ReactNode } from 'react';

import type { MemberBalance } from '@/api/types';

import { Skeleton } from '@/components/ui/skeleton';
import { formatCurrency } from '@/lib/currency';
import { useWorkspaceContext } from '@/contexts/WorkspaceContext';

interface WorkspaceTransactionTabProps {
  balances: MemberBalance[];
  currentUserId?: string;
  transactions: ReactNode;
  loading: boolean;
}

export function WorkspaceTransactionTab({
  balances,
  currentUserId,
  transactions,
  loading,
}: WorkspaceTransactionTabProps) {
  const { members, currency } = useWorkspaceContext();

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.55fr)]">
      {/* Member balances */}
      <section className="bg-card border-border/80 order-1 min-w-0 rounded-lg border p-4 lg:order-2">
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold tracking-tight">Member balances</h3>
          </div>

          {loading ? (
            <div className="flex flex-col gap-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Skeleton className="size-7 rounded-full" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                  <Skeleton className="h-3 w-20" />
                </div>
              ))}
            </div>
          ) : balances.length === 0 ? (
            <p className="text-muted-foreground py-4 text-center text-xs">No balances available yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {balances.map((balance) => {
                const member = members.find((item) => item.id === balance.user_id);

                const netBalance = Number(balance.net_balance);
                const positive = netBalance > 0;
                const negative = netBalance < 0;

                return (
                  <div key={balance.user_id} className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      {member?.avatar_url ? (
                        <img src={member.avatar_url} alt="" className="size-7 rounded-full object-cover" />
                      ) : (
                        <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-full text-[10px] font-semibold">
                          {member?.display_name?.slice(0, 1).toUpperCase() ?? '?'}
                        </div>
                      )}

                      <p className="truncate text-xs font-medium">
                        {member?.display_name ?? 'Unknown member'}
                        {balance.user_id === currentUserId ? ' (You)' : ''}
                      </p>
                    </div>

                    <p
                      className={`shrink-0 text-xs font-semibold tabular-nums ${
                        positive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : negative
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-muted-foreground'
                      }`}
                    >
                      {positive ? '+' : negative ? '-' : ''}
                      {formatCurrency(Math.abs(netBalance), currency)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Transaction history */}
      <section className="order-2 min-w-0 space-y-3 lg:order-1">{transactions}</section>
    </div>
  );
}
