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