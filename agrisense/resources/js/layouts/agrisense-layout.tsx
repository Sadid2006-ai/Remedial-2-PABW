import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Navbar from '@/components/agrisense-navbar';

export default function AgrisenseLayout({ children }: { children: ReactNode }) {
    const { success } = usePage<any>().props;

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            <header className="bg-emerald-800 px-4 py-4 text-white">
                <h1 className="text-lg font-bold">AgriSense – Monitoring Sensor Pertanian Kabupaten Bandung</h1>
            </header>
            <Navbar />
            <main className="mx-auto w-full max-w-5xl flex-1 p-4">
                {success && <p className="mb-4 rounded-md bg-emerald-100 p-3 text-emerald-900">{success}</p>}
                {children}
            </main>
            <footer className="border-t py-4 text-center text-sm text-muted-foreground">© 2025 AgriSense Bandung</footer>
        </div>
    );
}