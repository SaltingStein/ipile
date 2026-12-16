/**
 * Line icons for the sidebars, drawn on a 24px grid in the current text colour. Decorative: the label sits next to them.
 */
const iconPaths = {
    arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
    chat: 'M4 5h16v11H10l-4 4v-4H4z',
    code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    dashboard: 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z',
    external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    folder: 'M3 6h6l2 2h10v11H3z',
    form: 'M5 3h14v18H5zM8.5 8h7M8.5 12h7M8.5 16h4',
    gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
    help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.1',
    key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l9-9M16 7l3 3',
    link: 'M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7L12 17',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    megaphone: 'M4 10v4h4l9 5V5l-9 5zM8 14l1 6h3l-1-4.3M20 10v4',
    page: 'M6 3h8l4 4v14H6zM14 3v4h4',
    palette: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.5.3-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10M7.5 12v.1M9.5 8v.1M14.5 8v.1',
    pencil: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
    plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    scales: 'M12 4v16M8 20h8M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',
    shield: 'M12 3l8 3v6c0 4.5-3.3 7.7-8 9-4.7-1.3-8-4.5-8-9V6zM9 12l2 2 4-4',
    users: 'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M2.5 20a6.5 6.5 0 0 1 13 0M16 5.3a3.5 3.5 0 0 1 0 6.4M18 14.3a6.5 6.5 0 0 1 3.5 5.7',
} as const;

export type NavIconName = keyof typeof iconPaths;

export default function NavIcon({ name, className = '' }: { name: NavIconName; className?: string }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`h-[1.125rem] w-[1.125rem] shrink-0 ${className}`}>
            <path d={iconPaths[name]} />
        </svg>
    );
}
