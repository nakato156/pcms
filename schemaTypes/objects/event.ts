import {defineField, defineType} from "sanity";

export default defineType({
  name: "eventPayload",
  title: "Event Payload",
  type: "object",
  fields: [
    defineField({
        name: "location",
        type: "string"
    }),
    defineField({
        name: "start",
        type: "datetime"
    }),
    defineField({
        name: "end",
        type: "datetime"
    }),
    defineField({
        name: "ctaLabel",
        type: "string"
    }),
    defineField({
        name: "ctaHref",
        type: "url"
    }),
  ],
});
