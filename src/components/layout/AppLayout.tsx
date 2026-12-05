import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuth } from '@/auth/useAuth';
import { useDashboard } from '@/hooks/useDashboard';

import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

import { Spinner } from '@/components/Spinner';
import { DashboardSkeleton } from '@/pages/dashboard/components/DashboardSkeleton';

import { Footer } from '../Footer';

export function AppLayout() {
  const { user, profile, loading, signOut } = useAuth();
  const location = useLocation();

  const isDashboard = location.pathname === '/dashboard';

  const { workspaces, loadingWorkspaces } = useDashboard(user?.id);

  if (!loading && !user) {
    const redirectTo = `${location.pathname}${location.search}${location.hash}`;

    return <Navigate to="/" replace state={{ from: redirectTo }} />;
  }

  // Authentication/profile is not ready yet.
  if (loading || !user || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar profile={profile} workspaces={workspaces} onSignOut={signOut} loadingWorkspaces={loadingWorkspaces} />

      <SidebarInset className="flex min-h-svh min-w-0 flex-col">
        <main className="flex min-w-0 flex-1 flex-col">
          {isDashboard && loadingWorkspaces ? <DashboardSkeleton /> : <Outlet />}
        </main>

        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
