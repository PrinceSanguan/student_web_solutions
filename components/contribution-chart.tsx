'use client';

import { useState } from 'react';

/**
 * The live GitHub contribution graph, drawn by ghchart.rshah.org so it updates by
 * itself every day. If that free service goes down, the chart hides instead of
 * showing a broken image. The ref covers a failure that happens before hydration.
 */
export function ContributionChart({ username }: { username: string }) {
    const [failed, setFailed] = useState(false);

    if (failed) return null;

    return (
        // Right-to-left so a phone, where the year does not fit, opens on the latest days.
        <div dir="rtl" className="overflow-x-auto">
            <img
                src={`https://ghchart.rshah.org/004435/${username}`}
                alt={`Days ${username} pushed code to GitHub in the last year`}
                width={663}
                height={104}
                className="h-auto w-full min-w-[640px]"
                ref={(img) => {
                    if (img?.complete && img.naturalWidth === 0) setFailed(true);
                }}
                onError={() => setFailed(true)}
            />
        </div>
    );
}
