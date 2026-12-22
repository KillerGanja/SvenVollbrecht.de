import orderData from "../../../content/ui/works-order.json";
import { isPart, slugSet } from "../../../utils/series";

// Load entries (skeletons)
const worksEntries = Object.entries(
    import.meta.glob<any>("../../../content/works/*.md", {
        eager: true,
    }),
);

// Reihenfolge aus dem Admin ("Reihenfolge der Arbeiten"): Liste von Werk-Titeln.
// Verglichen wird ohne Groß-/Kleinschreibung und ohne Leerzeichen am Rand.
// Zur Sicherheit passen auch Slug und Dateiname, falls die Liste so befüllt wurde.
const norm = (value: unknown) => String(value ?? "").trim().toLowerCase();
const orderedKeys: string[] = (orderData?.works ?? []).map(norm);
const position = new Map<string, number>();
orderedKeys.forEach((key, i) => {
    if (!position.has(key)) position.set(key, i);
});

// Serienteile (z. B. die 8 Arbeiten von "Albtraum") erscheinen nicht einzeln in der Uebersicht,
// sondern nur auf der Seite ihres Hauptwerks.
const allSlugs = slugSet(worksEntries.map(([, entry]) => entry.frontmatter));

export const archive = worksEntries
    .filter(([, entry]) => !isPart(entry.frontmatter, allSlugs))
    .map(([path, entry]) => {
        const fileId = path.split("/").pop()?.replace(/\.md$/, "");
        const candidates = [
            entry.frontmatter.title,
            entry.frontmatter.slug,
            fileId,
        ].map(norm);
        const pos = candidates
            .map((key) => position.get(key))
            .find((p) => p !== undefined);
        return {
            ...entry.frontmatter,
            title: entry.frontmatter.title,
            pos,
        };
    })
    .sort((a, b) => {
        const posA = a.pos;
        const posB = b.pos;
        // Beide in der Liste: Reihenfolge der Liste
        if (posA !== undefined && posB !== undefined) return posA - posB;
        // Neues Werk (nicht in der Liste) steht vor allen sortierten Werken
        if (posA === undefined && posB !== undefined) return -1;
        if (posA !== undefined && posB === undefined) return 1;
        // Beide neu: Fallback wie bisher (order, dann Jahr absteigend)
        const orderA = a.order ?? 9999;
        const orderB = b.order ?? 9999;
        if (orderA !== orderB) return orderA - orderB;
        return (Number(b.year) || 0) - (Number(a.year) || 0);
    });

