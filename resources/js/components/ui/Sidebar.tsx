import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, MouseEvent } from 'react';
import AppBrand from '../AppBrand';
import NavIcon from './NavIcon';
import type { NavIconName } from './NavIcon';

export interface SidebarLink {
    label: string;
    href: string;
}

export interface SidebarItem extends SidebarLink {
    icon: NavIconName;
    /** Pages under this item: listed below it while one of them is open, otherwise in a flyout beside it. */
    pages?: SidebarLink[];
    /** Highlight only on this exact page, not on the pages below its path. */
    exact?: boolean;
    newTab?: boolean;
}

interface SidebarProps {
    id: string;
    label: string;
    homeHref: string;
    /** Blocks of items, separated by a thin line. Empty blocks are skipped. */
    blocks: SidebarItem[][];
    /** Whether the menu is showing on small screens; it is always visible on large ones. */
    open: boolean;
    onNavigate: () => void;
}

const focusRing = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-400';
const pathOf = (href: string) => href.split(/[?#]/)[0];

/** An item's pages, or none when it has no submenu (an empty list counts as none). */
const pagesOf = (item: SidebarItem) => (item.pages?.length ? item.pages : null);

/**
 * The left-hand menu shared by the workspace and the admin area.
 */
export default function Sidebar({ id, label, homeHref, blocks, open, onNavigate }: SidebarProps) {
    const currentPath = pathOf(usePage().url);
    const [flyout, setFlyout] = useState<{ href: string; style: CSSProperties } | null>(null);
    const flyoutTimer = useRef<number>();
    const visibleBlocks = blocks.filter((block) => block.length > 0);

    const activePath = visibleBlocks.flat()
        .flatMap((item) => pagesOf(item) ?? [item])
        .filter((link: SidebarLink & { exact?: boolean }) => {
            const path = pathOf(link.href);

            return currentPath === path || (path !== '/' && !link.exact && currentPath.startsWith(path + '/'));
        })
        .map((link) => pathOf(link.href))
        .sort((first, second) => second.length - first.length)[0];
    const isActive = (link: SidebarLink) => pathOf(link.href) === activePath;
    const ariaCurrent = (link: SidebarLink) => (currentPath === pathOf(link.href) ? 'page' as const : undefined);

    useEffect(() => () => window.clearTimeout(flyoutTimer.current), []);
    useEffect(() => closeFlyout(), [currentPath]);

    /** Escape closes an open flyout wherever focus is, including one opened by hovering while typing elsewhere. */
    const flyoutIsOpen = flyout !== null;
    useEffect(() => {
        if (!flyoutIsOpen) {
            return;
        }

        const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') { closeFlyout(); } };
        window.addEventListener('keydown', closeOnEscape);

        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [flyoutIsOpen]);

    /** A short wait before switching or closing lets the pointer cross other rows on its way into an open flyout. */
    function afterPause(change: () => void) {
        window.clearTimeout(flyoutTimer.current);
        flyoutTimer.current = window.setTimeout(change, flyout ? 200 : 0);
    }

    function closeFlyout() {
        window.clearTimeout(flyoutTimer.current);
        setFlyout(null);
    }

    /** The menu scrolls, so the flyout is fixed to the window; in the lower half it grows upwards to stay on screen. */
    function openFlyout(href: string, row: HTMLElement) {
        window.clearTimeout(flyoutTimer.current);

        if (!window.matchMedia('(min-width: 1024px)').matches) {
            return;
        }

        const { top, bottom, right } = row.getBoundingClientRect();
        setFlyout({ href, style: { left: right, ...(top > window.innerHeight / 2 ? { bottom: window.innerHeight - bottom } : { top }) } });
    }

    const pageLink = (page: SidebarLink, classes: string) => (
        <li key={page.href}>
            <Link href={page.href} onClick={onNavigate} aria-current={ariaCurrent(page)}
                className={`block rounded-md py-1.5 text-sm transition ${focusRing} ${classes} ${isActive(page) ? 'font-semibold text-slate-50' : 'text-slate-400 hover:text-emerald-300'}`}>
                {page.label}
            </Link>
        </li>
    );

    function renderItem(item: SidebarItem, key: string) {
        const pages = pagesOf(item);
        const holdsCurrentPage = pages ? pages.some(isActive) : isActive(item);
        const flyoutOpen = flyout?.href === item.href && !holdsCurrentPage;
        const classes = `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${focusRing} ${holdsCurrentPage ? 'bg-emerald-500/10 font-semibold text-emerald-300' : `text-slate-300 hover:bg-slate-800 hover:text-slate-50 ${flyoutOpen ? 'bg-slate-800 text-slate-50' : ''}`}`;
        const content = (
            <>
                <NavIcon name={item.icon} className={holdsCurrentPage ? '' : 'text-slate-400'} />
                <span className="min-w-0 flex-1 break-words">{item.label}</span>
            </>
        );

        if (item.newTab) {
            return (
                <li key={key}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={classes}>
                        {content}
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
            );
        }

        if (!pages) {
            return (
                <li key={key}>
                    <Link href={item.href} onClick={onNavigate} aria-current={ariaCurrent(item)} className={classes}>{content}</Link>
                </li>
            );
        }

        /** The section holding the current page already lists its pages, so it never opens a flyout. */
        const flyoutHandlers = holdsCurrentPage ? {} : {
            onMouseEnter: ({ currentTarget }: MouseEvent<HTMLLIElement>) => afterPause(() => openFlyout(item.href, currentTarget)),
            onMouseLeave: () => afterPause(closeFlyout),
            onFocus: (event: FocusEvent<HTMLLIElement>) => { if (!flyoutOpen) { openFlyout(item.href, event.currentTarget); } },
            onBlur: (event: FocusEvent<HTMLLIElement>) => { if (!event.currentTarget.contains(event.relatedTarget)) { closeFlyout(); } },
        };

        return (
            <li key={key} {...flyoutHandlers}>
                <Link href={item.href} onClick={onNavigate} aria-expanded={holdsCurrentPage || flyoutOpen} className={classes}>{content}</Link>
                {holdsCurrentPage && (
                    <ul aria-label={item.label} className="pt-1 pb-2">
                        {pages.map((page) => pageLink(page, 'pr-3 pl-[2.625rem]'))}
                    </ul>
                )}
                {flyoutOpen && (
                    <div style={flyout.style} className="fixed z-40 pl-1.5">
                        <ul aria-label={item.label} className="min-w-48 rounded-lg border border-slate-700 bg-slate-900 p-1.5 shadow-xl">
                            {pages.map((page) => pageLink(page, 'px-3 hover:bg-slate-800'))}
                        </ul>
                    </div>
                )}
            </li>
        );
    }

    return (
        <aside id={id} onScroll={closeFlyout}
            className={`border-b border-slate-800 bg-slate-900/70 px-3 py-4 lg:sticky lg:top-0 lg:z-40 lg:col-start-1 lg:row-span-full lg:block lg:h-screen lg:overflow-y-auto lg:border-r lg:border-b-0 ${open ? 'block' : 'hidden'}`}>
            <Link href={homeHref} onClick={onNavigate} className={`mb-5 hidden rounded-md px-3 py-1 text-lg font-semibold tracking-wide text-emerald-400 lg:block ${focusRing}`}>
                <AppBrand />
            </Link>
            <nav aria-label={label} className="divide-y divide-slate-800">
                {visibleBlocks.map((block, blockIndex) => (
                    <ul key={blockIndex} className="space-y-0.5 py-3 first:pt-0 last:pb-0">
                        {block.map((item, itemIndex) => renderItem(item, `${itemIndex}:${item.href}`))}
                    </ul>
                ))}
            </nav>
        </aside>
    );
}
