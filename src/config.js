// ─────────────────────────────────────────────────────────────
//  TEMPLATE SETTINGS: edit this file for each new wedding.
//  (Names, parents, venue text etc. live in src/locales/<Language>/*.json)
// ─────────────────────────────────────────────────────────────

export const config = {
    // Ceremony start (local time). Month is 0-based: 0 = Jan ... 11 = Dec.
    // Used by the countdown timer.
    wedding: { year: 2027, month: 1, day: 20, hour: 11, minute: 30 },

    // Phone numbers are shown until this moment, then masked. (Day after the wedding.)
    contactExpiry: { year: 2027, month: 1, day: 21, hour: 0, minute: 0 },

    // "Add to Google Calendar" button
    calendar: {
        title: "Aarav & Ananya Wedding",
        details: "Shubh Vivah of Aarav and Ananya",
        location: "Andheri West, Mumbai",
        // UTC times in YYYYMMDDTHHMMSSZ format (11:30 IST = 06:00 UTC)
        start: "20270220T060000Z",
        end: "20270220T083000Z",
    },

    // Used for Google Maps embed + directions link
    venueAddress: "Sample Garden Banquet Hall, 100 Demo Street, Near Sample Landmark, Andheri West, Mumbai, Maharashtra, India",

    // Footer credit. Leave url empty ("") to show the name without a link.
    credit: { url: "https://antric.in" },
};

export const weddingDateTime = () => {
    const w = config.wedding;
    return new Date(w.year, w.month, w.day, w.hour, w.minute, 0);
};

export const contactExpiryDateTime = () => {
    const c = config.contactExpiry;
    return new Date(c.year, c.month, c.day, c.hour, c.minute, 0);
};
