import { usePage } from '@inertiajs/react';
import type { SharedPageProps } from '../types';
import { adminNavigation } from '../adminNavigation';
import type { AdminBlock } from '../adminNavigation';
import Sidebar from './ui/Sidebar';
import type { SidebarItem } from './ui/Sidebar';

interface AdminSidebarProps {
    open: boolean;
    onNavigate: () => void;
}

const blockOrder: AdminBlock[] = ['content', 'site', 'system', 'product'];

/**
 * The admin menu. A group with one page links straight to it under the page's own name.
 */
export default function AdminSidebar({ open, onNavigate }: AdminSidebarProps) {
    const { auth } = usePage<SharedPageProps>().props;
    const groups = adminNavigation((permission) => Boolean(auth.user?.is_super_admin || auth.user?.permissions.includes(permission)));

    const blocks: SidebarItem[][] = [
        [{ label: 'Overview', href: '/admin', icon: 'dashboard', exact: true }],
        ...blockOrder.map((block) => groups
            .filter((group) => group.block === block)
            .map(({ title, icon, sections }): SidebarItem => sections.length === 1
                ? { label: sections[0].title, href: sections[0].href, icon }
                : { label: title, href: sections[0].href, icon, pages: sections.map((section) => ({ label: section.title, href: section.href })) })),
        [
            { label: 'Back to dashboard', href: '/dashboard', icon: 'arrowLeft' },
            { label: 'View site', href: '/', icon: 'external', newTab: true },
        ],
    ];

    return <Sidebar id="admin-sidebar" label="Admin menu" homeHref="/admin" blocks={blocks} open={open} onNavigate={onNavigate} />;
}
