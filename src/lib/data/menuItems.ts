// lib/data/menuItems.ts
export interface MenuItem {
    path: string;
    label: string;
}

export const menuItems: MenuItem[] = [
    { path: '/about', label: 'About' },
    { path: '/learn', label: 'Learn' },
    { path: '/events', label: 'Events' },
    { path: '/resources', label: 'Resources' },
];