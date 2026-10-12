import { readdir } from "node:fs/promises";
import path from "node:path";

export interface CarouselImage {
    src: string;
    alt: string;
}

const CAROUSEL_DIR = path.join(process.cwd(), "public", "carousel");
const IMAGE_EXTENSIONS = /\.(jpe?g|png|webp|avif)$/i;

/** "01-civic-award-winners.jpg" -> "Civic award winners" */
function altFromFilename(filename: string): string {
    const words = filename
        .replace(IMAGE_EXTENSIONS, "")
        .replace(/^\d+[-_.\s]*/, "")
        .replace(/[-_]+/g, " ")
        .trim();
    return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Happy Homes Community";
}

/**
 * Reads every image in `public/carousel/` (sorted by filename) so new slides
 * need no code change. Runs on the server at build / revalidation time.
 * A missing folder gives an empty list; any other error is thrown so a bad
 * revalidation keeps serving the last good page instead of dropping the carousel.
 */
export async function getCarouselImages(): Promise<CarouselImage[]> {
    let files: string[];
    try {
        files = await readdir(CAROUSEL_DIR);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        throw error;
    }

    return files
        .filter((file) => IMAGE_EXTENSIONS.test(file))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((file) => ({ src: `/carousel/${encodeURIComponent(file)}`, alt: altFromFilename(file) }));
}
