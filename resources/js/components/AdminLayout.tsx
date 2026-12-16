import AdminSidebar from './AdminSidebar';
import AppBrand from './AppBrand';
import AssistantBubble from './AssistantBubble';
import BrandFooter from './BrandFooter';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import type { SharedPageProps } from '../types';
import StatusMessage from './ui/StatusMessage';

interface AdminLayoutProps {
    title: string;
    children: ReactNode;
}

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    const { status, branding } = usePage<SharedPageProps>().props;
    const { url } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => setSidebarOpen(false), [url]);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto]" onKeyDown={(event) => { if (event.key === 'Escape') { setSidebarOpen(false); } }}>
            <Head title={`${title} | ${branding.name}`} />
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3 text-sm lg:hidden">
                <button type="button" aria-expanded={sidebarOpen} aria-controls="admin-sidebar" onClick={() => setSidebarOpen((open) => !open)}
                    className="rounded-lg border border-slate-700 px-3 py-2 text-slate-200 focus-visible:outline-2 focus-visible:outline-emerald-400">
                    {sidebarOpen ? 'Close menu' : 'Menu'}
                </button>
                <Link href="/admin" className="min-w-0 font-semibold tracking-wide text-emerald-400"><AppBrand /></Link>
            </div>
            <AdminSidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />

            <main className="mx-auto w-full min-w-0 max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:col-start-2 lg:row-start-1">
                <header className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Admin</p>
                    <h1 className="mt-2 text-2xl font-semibold text-slate-50">{title}</h1>
                </header>

                <StatusMessage message={status} />
                {children}
            </main>
            <BrandFooter className="lg:col-start-2 lg:row-start-2" />
            <AssistantBubble />
        </div>
    );
}
