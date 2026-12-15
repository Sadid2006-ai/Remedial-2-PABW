import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';
import AgrisenseLayout from './layouts/agrisense-layout';

const appPages = import.meta.glob('./pages/**/*.tsx');
const modulePages = import.meta.glob('../../Modules/*/resources/js/pages/**/*.tsx');

createInertiaApp({
    title: (title) => (title ? `${title} - AgriSense` : 'AgriSense'),
    resolve: async (name) => {
        // "Sensor::index" -> Modules/Sensor/resources/js/pages/index.tsx
        const [a, b] = name.split('::');
        const loader = b
            ? modulePages[`../../Modules/${a}/resources/js/pages/${b}.tsx`]
            : appPages[`./pages/${a}.tsx`];
        if (!loader) throw new Error(`Halaman tidak ditemukan: ${name}`);

        const page: any = await loader();
        if (b || name === 'dashboard') {
            page.default.layout ??= (content: ReactNode) => <AgrisenseLayout>{content}</AgrisenseLayout>;
        }
        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#059669' },
});

initializeTheme();