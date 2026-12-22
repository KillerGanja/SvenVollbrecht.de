export const site = "https://svenvollbrecht.de";
export const artist = { "@type":"Person", "@id":site+"/#artist", name:"Sven Vollbrecht", url:site+"/" };
export function profile(en: boolean) {
    return {
        ...artist,
        jobTitle: en ? "Conceptual artist" : "Konzeptkünstler",
        description: en
            ? "Sven Vollbrecht is a Berlin-based conceptual artist working with everyday objects, sculpture, video installations and participatory art."
            : "Sven Vollbrecht ist Konzeptkünstler in Berlin. Er arbeitet mit Alltagsobjekten, Skulptur, Videoinstallation und partizipativer Kunst.",
        workLocation: { "@type":"City", name:"Berlin" },
        sameAs: [
            "https://de.wikipedia.org/wiki/Sven_Vollbrecht",
            "https://www.instagram.com/thevollbrecht/",
            "https://www.youtube.com/@thevollbrecht",
            "https://artfacts.net/artist/sven-vollbrecht-de",
            "https://www.creative-city-berlin.de/de/network/people/thevollbrecht/"
        ]
    };
}
// Escaping the HTML delimiter also protects script blocks containing CMS content.
export function jsonLd(data: object) {
    return JSON.stringify({"@context":"https://schema.org",...data}).replace(/</g,"\\u003c");
}
