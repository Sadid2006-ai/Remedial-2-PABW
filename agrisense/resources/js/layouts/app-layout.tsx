import type { ReactNode } from 'react';
import AgrisenseLayout from '@/layouts/agrisense-layout';

export default function AppLayout({ children }: { children: ReactNode; breadcrumbs?: unknown }) {
    return <AgrisenseLayout>{children}</AgrisenseLayout>;
}