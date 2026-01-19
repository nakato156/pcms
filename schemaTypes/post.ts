import { defineField, defineType } from "sanity";

const CARD_VARIANTS = [
  { title: "Featured (hero)", value: "featured" },
  { title: "Standard", value: "standard" },
  { title: "Compact", value: "compact" },
  { title: "Note (text card)", value: "note" },
  { title: "Metric (KPI card)", value: "metric" },
] as const;

export default defineType({
  name: "post",
  title: "Post",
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

    // =========================
    // Taxonomía (ajusta a tu modelo actual)
    // =========================
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: r => r.required(),
      group: "content",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
      group: "content",
    }),

    // =========================
    // Autores (usa tu author.ts tal cual)
    // =========================
    defineField({
      name: "authors",
      type: "array",
      of: [{
        type: "object",
        fields: [
          defineField({ name: "author", type: "reference", to: [{ type: "author" }], validation: r => r.required() }),
          defineField({ name: "role", type: "string" }),
        ],
      }],
    }),
    // =========================
    // Publishing
    // =========================
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      group: "meta",
    }),
    defineField({
      name: "showInFeed",
      title: "Show in /blog feed",
      type: "boolean",
      initialValue: true,
      group: "meta",
    }),
    defineField({
      name: "expiresAt",
      title: "Expires at (optional)",
      type: "datetime",
      description: "Si se define, el frontend puede ocultar la card cuando expire (sin borrar el post).",
      group: "meta",
    }),
    defineField({
      name: "pinned",
      title: "Pinned (optional)",
      type: "boolean",
      initialValue: false,
      group: "meta",
    }),

    // =========================
    // Página del post (detalle)
    // =========================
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
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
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
    }),

    // Adjuntos “fuera” del body (si realmente los necesitas)
    defineField({
      name: "attachments",
      title: "Attachments",
      type: "array",
      of: [
        {
          type: "file",
          fields: [
            defineField({ name: "label", type: "string" }),
          ],
        },
      ],
      group: "content",
    }),

    // Tiempo de lectura: puedes setearlo manual, o calcularlo en frontend.
    defineField({
      name: "readTimeMinutes",
      title: "Read time override (minutes)",
      type: "number",
      description: "Opcional. Si vacío, calcúlalo en frontend a partir del body.",
      group: "meta",
    }),

    // =========================
    // Card / Feed UI (la clave)
    // =========================
    defineField({
      name: "card",
      title: "Card settings",
      type: "object",
      group: "card",
      fields: [
        defineField({
          name: "variant",
          title: "Variant",
          type: "string",
          options: { list: CARD_VARIANTS.map(v => ({ title: v.title, value: v.value })) },
          initialValue: "standard",
          validation: r => r.required(),
        }),

        // toggles de metadatos visibles en la card
        defineField({ name: "showDate", type: "boolean", initialValue: true }),
        defineField({ name: "showReadTime", type: "boolean", initialValue: false }),
        defineField({ name: "showTags", type: "boolean", initialValue: false }),

        // Para cards tipo NOTE (solo presentación; sigue siendo post)
        defineField({
          name: "notePreview",
          title: "Note preview (only for Note variant)",
          type: "object",
          fields: [
            defineField({ name: "text", type: "text", rows: 6 }),
            defineField({ name: "attribution", type: "string", description: "Ej. Nota de laboratorio, 24/09" }),
            defineField({ name: "ctaLabel", type: "string", description: "Ej. LEER REFLEXIÓN" }),
          ],
          hidden: ({ parent }) => parent?.variant !== "note",
        }),

        // Para cards tipo METRIC (solo presentación; sigue siendo post)
        defineField({
          name: "metricPreview",
          title: "Metric preview (only for Metric variant)",
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", description: "Ej. ACCURACY" }),
            defineField({ name: "value", type: "number" }),
            defineField({ name: "unit", type: "string", description: "Ej. %, ms" }),

            defineField({ name: "secondaryLabel", type: "string" }),
            defineField({ name: "secondaryValue", type: "number" }),
            defineField({ name: "secondaryUnit", type: "string" }),
          ],
          hidden: ({ parent }) => parent?.variant !== "metric",
        }),
      ],
    }),

    // =========================
    // SEO mínimo (opcional)
    // =========================
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      group: "meta",
      fields: [
        defineField({ name: "metaTitle", type: "string" }),
        defineField({ name: "metaDescription", type: "text", rows: 3 }),
        defineField({ name: "ogImage", type: "image", options: { hotspot: true } }),
      ],
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "banner",
      cat: "category.title",
      variant: "card.variant",
    },
    prepare({ title, media, cat, variant }) {
      return {
        title,
        subtitle: `${cat ?? "No category"} · ${variant ?? "standard"}`,
        media,
      };
    },
  },
});
