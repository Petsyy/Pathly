import './bootstrap';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { GamificationProvider } from '@/Features/Gamification/context/GamificationContext';
import { AudioProvider } from '@/Features/Audio/context/AudioContext';
import { ReactNode } from 'react';

const appName =
    window.document.getElementsByTagName('title')[0]?.innerText ||
    import.meta.env.VITE_APP_NAME ||
    'Pathly';

const defaultLayout = (page: ReactNode) => (
    <GamificationProvider>{page}</GamificationProvider>
);

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: async (name) => {
        const page = await resolvePageComponent<any>(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx'),
        );
        page.default.layout = page.default.layout || defaultLayout;
        return page;
    },
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(
            <AudioProvider>
                <App {...props} />
            </AudioProvider>,
        );
    },
    progress: {
        color: '#8B5CF6',
    },
});
