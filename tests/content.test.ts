import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Checks the CMS content files, including ones created through /outstatic, so a bad
// entry is caught by CI instead of by a failed deploy.

const CONTENT = path.join(process.cwd(), "outstatic/content");
const collections = readdirSync(CONTENT, { withFileTypes: true }).filter((entry) => entry.isDirectory());

function frontmatter(file: string): Record<string, string> {
    const match = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const fields: Record<string, string> = {};
    for (const line of (match?.[1] ?? "").split(/\r?\n/)) {
        const field = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
        if (field) fields[field[1]] = field[2].replace(/^"(.*)"$/, "$1");
    }
    return fields;
}

const documents = collections.flatMap((collection) =>
    readdirSync(path.join(CONTENT, collection.name))
        .filter((name) => /\.mdx?$/.test(name))
        .map((name) => ({
            collection: collection.name,
            name,
            slug: name.replace(/\.mdx?$/, ""),
            file: path.join(CONTENT, collection.name, name),
        })),
);

describe("CMS content", () => {
    it("finds content to check", () => {
        expect(documents.length).toBeGreaterThan(0);
    });

    it.each(documents.map((doc) => [`${doc.collection}/${doc.name}`, doc] as const))(
        "%s has a title, a matching slug and a valid status",
        (_label, doc) => {
            const data = frontmatter(doc.file);
            expect(data.title, "title").toBeTruthy();
            if (doc.collection !== "_singletons") expect(data.slug, "slug should match the file name").toBe(doc.slug);
            expect(["published", "draft"], "status").toContain(data.status);
        },
    );

    it.each(documents.filter((doc) => doc.collection === "events").map((doc) => [doc.name, doc] as const))(
        "event %s has a readable date and a valid recurrence",
        (_label, doc) => {
            const data = frontmatter(doc.file);
            expect(Number.isNaN(new Date(data.eventDate).getTime()), "eventDate is missing or not a date").toBe(false);
            if (data.recurrence) expect(["weekly", "monthly"], "recurrence").toContain(data.recurrence.trim().toLowerCase());
            if (data.recurrenceDays) expect(data.recurrence, "recurrenceDays needs recurrence: weekly").toBeTruthy();
        },
    );
});
