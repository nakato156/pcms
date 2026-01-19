import {defineField, defineType} from "sanity";

export default defineType({
  name: "metricPayload",
  title: "Metric Payload",
  type: "object",
  fields: [
    defineField({
        name: "label", 
        type: "string",
        description: "Ej. ACCURACY, LATENCY"
    }),
    defineField({
        name: "value", 
        type: "number", 
        validation: r => r.required()
    }),
    defineField({
        name: "unit", 
        type: "string", 
        description: "Ej. %, ms, pts"
    }),
    defineField({
        name: "secondaryLabel", 
        type: "string"
    }),
    defineField({
        name: "secondaryValue", 
        type: "number"
    }),
    defineField({
        name: "secondaryUnit", 
        type: "string"
    }),
  ],
});
