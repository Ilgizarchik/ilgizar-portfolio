import React from 'react';

interface TechBadgeProps {
    technology: string;
}

export function TechBadge({ technology }: TechBadgeProps) {
    return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-black/60 text-white/90 border border-white/10 transition-colors hover:border-white/20 hover:bg-black/80">
            {technology}
        </span>
    );
}
