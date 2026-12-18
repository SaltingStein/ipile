import type { NavIconName } from './components/ui/NavIcon';
import { productAdminNavigation } from './productAdminNavigation';

/**
 * Ìpìlẹ̀'s admin pages grouped by purpose, followed by your product's pages from productAdminNavigation.ts.
 * Shared by the admin sidebar, the admin overview and the workspace sidebar so all three stay in sync.
 * Each page lists the permissions that open it; the routes enforce the same rules.
 */
export interface AdminSection {
    title: string;
    href: string;
    description: string;
}

/**
 * Where a group sits in the admin menu; a thin line separates the blocks. Product groups always come last.
 */
export type AdminBlock = 'content' | 'site' | 'system' | 'product';

export interface AdminGroup {
    title: string;
    description: string;
    icon: NavIconName;
    block: AdminBlock;
    sections: AdminSection[];
}

export interface AdminSectionDefinition extends AdminSection {
    permissions: string[];
}

export interface AdminGroupDefinition {
    title: string;
    description: string;
    /** An icon from components/ui/NavIcon.tsx; a folder when left out. */
    icon?: NavIconName;
    sections: AdminSectionDefinition[];
}

/**
 * Ìpìlẹ̀'s admin groups, which products can add pages to by name.
 */
export type IpileAdminGroup = 'Appearance' | 'Post manager' | 'Forms' | 'Campaigns' | 'Security' | 'Platform' | 'Developers' | 'Legal & privacy';

/**
 * An entry in productAdminNavigation.ts: a new group, or pages added to the end of one of Ìpìlẹ̀'s groups.
 */
export type ProductAdminEntry = AdminGroupDefinition | { group: IpileAdminGroup; sections: AdminSectionDefinition[] };

const ipileAdminGroups: (AdminGroupDefinition & { title: IpileAdminGroup; block: AdminBlock })[] = [
    {
        title: 'Post manager',
        description: 'News, stories and announcements.',
        icon: 'pencil',
        block: 'content',
        sections: [
            { title: 'Blog', href: '/admin/blog', description: 'Switch the blog on or off, sort posts into categories and write, schedule and publish them.', permissions: ['manage_blog'] },
        ],
    },
    {
        title: 'Forms',
        description: 'Collect sign-ups, registrations and feedback without code.',
        icon: 'form',
        block: 'content',
        sections: [
            { title: 'Forms', href: '/admin/forms', description: 'Drag-and-drop site forms and extra sign-up questions.', permissions: ['manage_forms'] },
        ],
    },
    {
        title: 'Campaigns',
        description: 'Landing pages for launches, events and promotions.',
        icon: 'megaphone',
        block: 'content',
        sections: [
            { title: 'Campaign pages', href: '/admin/campaigns', description: 'Build landing pages from a template with banners, videos, buttons and forms.', permissions: ['manage_campaigns'] },
            { title: 'Marketing page', href: '/admin/marketing', description: 'Enable the free Ìpìlẹ̀ community homepage and set its GitHub link.', permissions: ['manage_settings'] },
        ],
    },
    {
        title: 'Appearance',
        description: 'How your site looks, what people see in the menu and which languages it speaks.',
        icon: 'palette',
        block: 'site',
        sections: [
            { title: 'Branding', href: '/admin/branding', description: 'App name, logo, version, launch date and the public About page.', permissions: ['manage_settings'] },
            { title: 'Themes', href: '/admin/theme', description: 'Site-wide colours and the landing page layout.', permissions: ['manage_settings'] },
            { title: 'Menus', href: '/admin/navigation', description: 'Public site menu links and extra workspace sidebar links.', permissions: ['manage_settings'] },
            { title: 'Languages', href: '/admin/languages', description: 'Offer your public pages in other languages, with automatic or hand-written translations.', permissions: ['manage_translations'] },
        ],
    },
    {
        title: 'Legal & privacy',
        description: 'Public policies and visitor consent.',
        icon: 'scales',
        block: 'site',
        sections: [
            { title: 'Legal pages', href: '/admin/legal', description: 'Privacy, Terms and Cookie Policy drafts, publishing and history.', permissions: ['edit_legal_content', 'publish_legal_content'] },
            { title: 'Consent notices', href: '/admin/consent', description: 'Cookie, NDPR and GDPR notices and visitor preferences.', permissions: ['manage_settings', 'edit_legal_content'] },
        ],
    },
    {
        title: 'Security',
        description: 'Who can sign in, what they can do, and Aegis threat monitoring.',
        icon: 'shield',
        block: 'system',
        sections: [
            { title: 'Roles & permissions', href: '/admin/access', description: 'Assign roles to users and choose what each role can do.', permissions: ['manage_access'] },
            { title: 'Sign-in & 2FA', href: '/admin/authentication', description: 'Registration, two-factor rules, trusted devices, API token lifetimes and social sign-in.', permissions: ['manage_settings'] },
            { title: 'Threat monitoring', href: '/admin/security', description: 'Aegis incidents and recent high-risk events.', permissions: ['view_security', 'manage_security'] },
            { title: 'Incidents', href: '/admin/security/incidents', description: 'Every incident, including site assistant violations: review, restore suspended accounts and resolve.', permissions: ['view_security', 'manage_security'] },
            { title: 'Monitoring settings', href: '/admin/security/settings', description: 'Aegis mode, response thresholds, scope, data retention and the AI analyst.', permissions: ['manage_security'] },
            { title: 'Monitoring guide', href: '/admin/security/guide', description: 'How Aegis works, the server checklist and setup steps.', permissions: ['view_security', 'manage_security'] },
        ],
    },
    {
        title: 'Platform',
        description: 'Connected services, outgoing messages and the site assistant.',
        icon: 'plug',
        block: 'system',
        sections: [
            { title: 'Integrations', href: '/admin/integrations', description: 'Payments, SMS, email, analytics and AI providers.', permissions: ['manage_integrations'] },
            { title: 'Notifications', href: '/admin/notifications', description: 'Email and SMS for sign-ups, security alerts, invitations and payments.', permissions: ['manage_settings'] },
            { title: 'Site assistant', href: '/admin/assistant', description: 'The AI help assistant for signed-in people, its staff modes, the business figures it may read, and its fixed guard rails.', permissions: ['manage_settings'] },
            { title: 'Assistant activity', href: '/admin/assistant/activity', description: 'Every assistant request: who asked, what they were allowed, the tools used and the outcome.', permissions: ['view_ai_activity'] },
        ],
    },
    {
        title: 'Developers',
        description: 'API access for apps and integrations, and the developer documentation.',
        icon: 'code',
        block: 'system',
        sections: [
            { title: 'API documentation', href: '/admin/api-docs', description: 'Who can open the API docs (/docs/api) and developer portal (/developers).', permissions: ['manage_settings'] },
        ],
    },
];

const adminGroupDefinitions = productAdminNavigation.reduce<(AdminGroupDefinition & { block: AdminBlock })[]>(
    (groups, entry) => 'group' in entry
        ? groups.map((group) => (group.title === entry.group ? { ...group, sections: [...group.sections, ...entry.sections] } : group))
        : [...groups, { ...entry, block: 'product' }],
    ipileAdminGroups,
);

/**
 * Every permission that opens at least one admin page.
 */
export const adminPermissions = [...new Set(adminGroupDefinitions.flatMap((group) => group.sections.flatMap((section) => section.permissions)))];

/**
 * The groups and pages the current user may open. Groups with no allowed pages are left out.
 */
export function adminNavigation(can: (permission: string) => boolean): AdminGroup[] {
    return adminGroupDefinitions
        .map(({ title, description, icon = 'folder', block, sections }) => ({
            title,
            description,
            icon,
            block,
            sections: sections
                .filter((section) => section.permissions.some(can))
                .map(({ title: sectionTitle, href, description: sectionDescription }) => ({ title: sectionTitle, href, description: sectionDescription })),
        }))
        .filter((group) => group.sections.length > 0);
}
