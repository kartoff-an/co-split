import type { ReactNode } from 'react';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export type WorkspaceTab = 'transactions' | 'settlements';

interface WorkspaceTabNavigationProps {
  value: WorkspaceTab;
  onValueChange: (value: WorkspaceTab) => void;
  suggestedSettlementCount: number;
  children: ReactNode;
}

export function WorkspaceTabNavigation({
  value,
  onValueChange,
  suggestedSettlementCount,
  children,
}: WorkspaceTabNavigationProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(nextValue) => {
        if (nextValue === 'transactions' || nextValue === 'settlements') {
          onValueChange(nextValue);
        }
      }}
      className="w-full"
    >
      <TabsList variant="line" className="h-10 w-full justify-start gap-5 rounded-none bg-transparent p-0">
        <TabsTrigger
          value="transactions"
          className="h-10 flex-none rounded-none px-1 text-xs data-active:font-semibold"
        >
          Transactions
        </TabsTrigger>
        <TabsTrigger
          value="settlements"
          className="h-10 flex-none gap-2 rounded-none px-1 text-xs data-active:font-semibold"
        >
          Settlements
          {suggestedSettlementCount > 0 && (
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px] font-semibold"
            >
              {suggestedSettlementCount}
            </Badge>
          )}
        </TabsTrigger>
      </TabsList>

      {children}
    </Tabs>
  );
}
