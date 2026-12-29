import { defineField, defineType } from "sanity";

export default defineType({
    name: "event",
    title: "Event",
    type: "document",
    groups: [
        { name: "content", title: "Content" },
        { name: "card", title: "Card (Feed UI)" },
        { name: "meta", title: "Meta / Publishing" },
    ],

    fields: [
        // =========================
        // Core routing
        // =========================
        defineField({
            name: "title",
            type: "string",
            validation: r => r.required(),
            group: "content",
        }),
        defineField({
            name: "slug",
            type: "slug",
            options: { source: "title", maxLength: 96 },
            validation: r => r.required(),
            group: "meta",
        }),
        defineField({
            name: "excerpt",
            title: "Excerpt",
            type: "text",
            rows: 3,
            group: "content",
        }),
        defineField({
            name: "publishedAt",
            title: "Published at",
            type: "datetime",
            group: "meta",
        }),
        defineField({
            name: "startDate",
            title: "Inicio",
            type: "datetime",
            options: { displayTimeZone: "America/Lima" },
            description: "Hora de Lima. Si el evento es en otra zona, cámbiala en el selector (en Inicio y en Fin) antes de elegir la hora. Déjalo vacío si es recurrente.",
            group: "content",
        }),
        defineField({
            name: "endDate",
            title: "Fin",
            type: "datetime",
            options: { displayTimeZone: "America/Lima" },
            group: "content",
            validation: rule => [
                rule.custom((end, { document }) => {
                    if (!end) return true;
                    const start = document?.startDate as string | undefined;
                    if (!start) return "Indica también el inicio";
                    return new Date(end) > new Date(start) || "El fin debe ser posterior al inicio";
                }),
                rule.custom((end, { document }) =>
                    !!end || !document?.startDate || !document?.registrationUrl
                        || "Sin fin, el botón de registro desaparece al empezar el evento"
                ).warning(),
            ],
        }),
        defineField({
            name: "timezone",
            title: "Zona horaria",
            type: "string",
            description: "Nombre IANA, por ejemplo America/Lima",
            group: "content",
            validation: rule => rule.custom((zone, { document }) => {
                if (!zone) return document?.startDate ? "Indica la zona horaria" : true;
                try {
                    new Intl.DateTimeFormat("es", { timeZone: zone });
                    return true;
                } catch {
                    return "Zona horaria no válida";
                }
            }),
        }),
        defineField({
            name: "location",
            title: "Lugar",
            type: "string",
            description: "Dirección o «En línea»",
            group: "content",
        }),
        defineField({
            name: "registrationUrl",
            title: "Enlace de registro",
            type: "url",
            group: "content",
            validation: rule => rule.uri({ scheme: ["https"] }),
        }),
        defineField({
            name: "banner",
            title: "Banner image",
            type: "image",
            options: { hotspot: true },
            fields: [
                defineField({ name: "alt", type: "string", title: "Alt text" }),
                defineField({ name: "caption", type: "string", title: "Caption" }),
            ],
            group: "content",
        }),
        defineField({
            name: "body",
            title: "Body",
            type: "array",
            of: [
                { type: "block" },
                {
                    type: "image",
                    options: { hotspot: true },
                    fields: [
                        defineField({ name: "alt", type: "string", title: "Alt text" }),
                        defineField({ name: "caption", type: "string", title: "Caption" }),
                    ],
                },
                // Opcional: bloques útiles para tu estilo técnico
                {
                    name: "codeBlock",
                    title: "Code",
                    type: "object",
                    fields: [
                        defineField({ name: "language", type: "string", initialValue: "python" }),
                        defineField({ name: "code", type: "text" }),
                        defineField({ name: "filename", type: "string" }),
                    ],
                },
                {
                    name: "callout",
                    title: "Callout",
                    type: "object",
                    fields: [
                        defineField({
                            name: "tone",
                            type: "string",
                            options: { list: ["info", "warning", "success", "danger"] },
                            initialValue: "info",
                        }),
                        defineField({ name: "text", type: "text", rows: 4 }),
                    ],
                },
            ],
            group: "content",
        })
    ]
})