"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SkeletonLoaderProps = {
    variant?: "full" | "grid-two-column" | "grid-four-cards";
    count?: number;
    className?: string;
};

export const SkeletonLoader = ({
    variant = "full",
    count = 3,
    className,
}: SkeletonLoaderProps) => {
    if (variant === "full") {
        return (
            <div className={cn("flex flex-col gap-4 w-full", className)}>
                {Array.from({ length: count }).map((_, i) => (
                    <Skeleton key={i} className="h-6 w-full rounded-md bg-[#1a1d23]" />
                ))}
            </div>
        );
    }

    if (variant === "grid-two-column") {
        return (
            <div
                className={cn(
                    "grid grid-cols-1 sm:grid-cols-2 gap-6 w-full",
                    className
                )}
            >
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="flex flex-col gap-3 bg-[#0b0c12] p-4 rounded-xl border border-[#1f1f25]"
                    >
                        <Skeleton className="h-48 w-full rounded-lg bg-[#1a1d23]" />
                        <Skeleton className="h-5 w-2/3 bg-[#1a1d23]" />
                        <Skeleton className="h-4 w-1/2 bg-[#1a1d23]" />
                    </div>
                ))}
            </div>
        );
    }

    if (variant === "grid-four-cards") {
        return (
            <div
                className={cn(
                    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full",
                    className
                )}
            >
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="flex flex-col gap-3 bg-[#0b0c12] p-4 rounded-2xl border border-[#1f1f25]"
                    >
                        <Skeleton className="h-48 w-full rounded-xl bg-[#1a1d23]" />
                        <Skeleton className="h-5 w-3/4 bg-[#1a1d23]" />
                        <Skeleton className="h-4 w-1/2 bg-[#1a1d23]" />
                    </div>
                ))}
            </div>
        );
    }

    return null;
};
