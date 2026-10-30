import { route as routeFn } from 'ziggy-js';

export interface User {
    id: number;
    name: string;
    email: string;
    total_xp?: number;
    completed_quiz?: boolean;
    explored_careers?: string[];
    completed_activities?: string[];
    email_verified_at?: string | null;
    created_at?: string;
    updated_at?: string;
    [key: string]: unknown;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    appName?: string;
    auth: {
        user: User | null;
    };
    flash?: {
        message?: string | null;
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
};

declare global {
    var route: typeof routeFn;
}
