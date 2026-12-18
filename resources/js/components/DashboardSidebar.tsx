import { usePage } from '@inertiajs/react';
import type { SharedPageProps } from '../types';
import { adminPermissions } from '../adminNavigation';
import { appNavigation } from '../appNavigation';
import Sidebar from './ui/Sidebar';
import type { SidebarItem } from './ui/Sidebar';

interface DashboardSidebarProps {
    open: boolean;
    onNavigate: () => void;
}

/**
 * The workspace menu: work, links added in Admin → Menus, the person's own account, help, then the admin area.
 */
export default function DashboardSidebar({ open, onNavigate }: DashboardSidebarProps) {
    const { auth, navigation = [], assistantEnabled = false, developerPortalVisible = false } = usePage<SharedPageProps>().props;
    const user = auth.user;
    const hasFullAccount = Boolean(user && !user.is_guest);
    const can = (permission: string) => Boolean(user?.is_super_admin || user?.permissions.includes(permission));

    const blocks: SidebarItem[][] = [
        [
            { label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
            ...appNavigation
                .filter((item) => !item.permission || can(item.permission))
                .map(({ label, href, icon = 'page' }): SidebarItem => ({ label, href, icon })),
            ...(hasFullAccount ? [{ label: 'Teams', href: '/teams', icon: 'users' }, { label: 'Forms', href: '/forms', icon: 'form' }] satisfies SidebarItem[] : []),
        ],
        navigation.map(({ label, href }): SidebarItem => ({ label, href, icon: 'link' })),
        hasFullAccount
            ? [
                { label: 'Account security', href: '/settings/security', icon: 'lock' },
                { label: 'API tokens', href: '/settings/api-tokens', icon: 'key' },
                ...(developerPortalVisible ? [{ label: 'Developer portal', href: '/developers', icon: 'code' }] satisfies SidebarItem[] : []),
            ]
            : [],
        [
            { label: 'Help', href: '/help', icon: 'help' },
            ...(assistantEnabled ? [{ label: 'Assistant', href: '/assistant', icon: 'chat' }] satisfies SidebarItem[] : []),
        ],
        adminPermissions.some(can) ? [{ label: 'Admin', href: '/admin', icon: 'gear' }] : [],
    ];

    return <Sidebar id="dashboard-sidebar" label="Workspace menu" homeHref="/dashboard" blocks={blocks} open={open} onNavigate={onNavigate} />;
}
