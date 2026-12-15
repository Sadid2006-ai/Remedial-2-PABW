import { Link, usePage } from '@inertiajs/react';
import { Moon, Sun } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';

export default function Navbar() {
    const { url, props } = usePage<any>();
    const { appearance, updateAppearance } = useAppearance();
    const dark =
        appearance === 'dark' ||
        (appearance === 'system' &&
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);
    const menu = [
        ['Dashboard', '/dashboard'],
        ['Sensor', '/sensor'],
        ['Laporan', '/laporan'],
        ['Profile', '/settings/profile'],
    ];

    return (
        <nav className="flex flex-wrap items-center gap-1 border-b bg-card px-4 py-2">
            {menu.map(([label, href]) => (
                <Link key={href} href={href}
                    className={`rounded-md px-3 py-1.5 text-sm ${url.startsWith(href) ? 'bg-emerald-600 text-white' : 'hover:bg-muted'}`}>
                    {label}
                </Link>
            ))}
            <span className="ml-auto text-sm text-muted-foreground">{props.auth.role}</span>
            <button onClick={() => updateAppearance(dark ? 'light' : 'dark')} aria-label="Ganti tema" className="p-2">
                {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link href="/logout" method="post" as="button" className="rounded-md px-3 py-1.5 text-sm text-red-600">
                Logout
            </Link>
        </nav>
    );
}