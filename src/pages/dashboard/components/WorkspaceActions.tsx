import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { NotificationBell } from '@/components/layout/NotificationBell';

import { PlusIcon, SignInIcon } from '@phosphor-icons/react';

import { CreateWorkspaceDialog } from './CreateWorkspaceDialog';
import { JoinWorkspaceDialog } from './JoinWorkspaceDialog';

interface WorkspaceActionsProps {
  userId: string;
  loading: boolean;
  onCreate: (name: string) => Promise<string | null>;
  onJoin: (id: string) => Promise<string | null>;
}

export function WorkspaceActions({ userId, loading, onCreate, onJoin }: WorkspaceActionsProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <>
      <div className="flex flex-nowrap items-center justify-end gap-2">
        <NotificationBell userId={userId} />

        <Button
          variant="outline"
          size="sm"
          className="h-9 shrink-0 gap-1.5 px-3 text-xs sm:text-sm"
          onClick={() => setJoinOpen(true)}
        >
          <SignInIcon data-icon="inline-start" />
          Join
        </Button>

        <Button size="sm" className="h-9 shrink-0 gap-1.5 px-3 text-xs sm:text-sm" onClick={() => setCreateOpen(true)}>
          <PlusIcon data-icon="inline-start" />
          Create
        </Button>
      </div>

      <JoinWorkspaceDialog open={joinOpen} onOpenChange={setJoinOpen} loading={loading} onJoin={onJoin} />

      <CreateWorkspaceDialog open={createOpen} onOpenChange={setCreateOpen} loading={loading} onCreate={onCreate} />
    </>
  );
}
