import {defineField, defineType} from "sanity";

export default defineType({
  name: "notePayload",
  title: "Note Payload",
  type: "object",
  fields: [
    defineField({
        name: "text",
        type: "text",
        rows: 6,
        validation: r => r.required()
    }),
    defineField({
        name: "attribution",
        type: "string",
        description: "Ej. Nota de laboratorio, 24/09"
    }),
    defineField({
        name: "ctaLabel",
        type: "string",
        description: "Ej. LEER REFLEXIÓN"
    }),
    defineField({
        name: "ctaHref",
        type: "url"
    }),
  ],
});
