'use client';

import QueryProvider from "./ReactQueryProvider";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <QueryProvider>
            {children}
        </QueryProvider>
    );
}
