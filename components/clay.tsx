interface ClayProps {
    /** File name in `public/assets/clay`: `<name>.webp` is the loop, `<name>-still.webp` the still. */
    name: string;
    /** Leave empty when the text beside it already says the same thing. */
    alt?: string;
    width: number;
    height: number;
    className?: string;
}

/**
 * A looping clay animation. Plain <img> because the image optimizer does not resize animated files.
 *
 * Both versions are in the page and `globals.css` shows one: the still for visitors who turned motion off on
 * their device or ticked "Stop the animations". A lazy image that is not displayed is never downloaded.
 */
export function Clay({ name, alt = '', width, height, className = '' }: ClayProps) {
    const shared = { width, height, loading: 'lazy', decoding: 'async' } as const;

    return (
        <>
            <img {...shared} alt={alt} src={`/assets/clay/${name}.webp`} className={`clay-loop ${className}`} />
            <img {...shared} alt={alt} src={`/assets/clay/${name}-still.webp`} className={`clay-still ${className}`} />
        </>
    );
}
