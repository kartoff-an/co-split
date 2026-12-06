import { ArrowLeftIcon, GearSixIcon, UserPlusIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { useWorkspaceContext } from '@/contexts/WorkspaceContext';

interface WorkspaceHeaderProps {
  userId: string;
  isOwner: boolean;
  onBack: () => void;
  onInvite: () => void;
  onSettings: () => void;
}

export function WorkspaceHeader({ userId, isOwner, onBack, onInvite, onSettings }: WorkspaceHeaderProps) {
  const { workspace } = useWorkspaceContext();

  return (
    <header className="bg-background/90 border-border/50 sticky top-0 z-40 flex min-h-14 items-center justify-between gap-2 border-b px-3 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>

        <Button variant="ghost" size="icon" className="size-8 shrink-0" onClick={onBack} aria-label="Back to dashboard">
          <ArrowLeftIcon size={17} />
        </Button>

        <div className="min-w-0">
          <p className="text-muted-foreground text-[10px] leading-none">Workspace</p>
          <h1 className="truncate text-sm font-semibold tracking-tight">{workspace.name}</h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <NotificationBell userId={userId} />

        <Button size="sm" className="h-8 shrink-0 gap-1.5 px-2.5 text-xs sm:px-3" onClick={onInvite}>
          <UserPlusIcon size={15} />
          <span>Invite</span>
        </Button>

        {isOwner && (
          <Button
            variant="outline"
            size="icon"
            className="size-8 shrink-0"
            onClick={onSettings}
            aria-label="Workspace settings"
          >
            <GearSixIcon size={16} />
          </Button>
        )}
      </div>
    </header>
  );
}
