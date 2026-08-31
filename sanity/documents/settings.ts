import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "settings",
  type: "document",
  title: "Settings",
  icon: CogIcon,
  fields: [
    defineField({
      name: "header",
      title: "Header",
      type: "object" as const,
      fields: [
        defineField({
          name: "links",
          type: "array" as const,
          title: "Links",
          of: [defineArrayMember({ type: "link" })],
        }),
      ],
    }),
    defineField({
      name: "footer",
      title: "Footer",
      type: "object" as const,
      fields: [
        defineField({
          name: "email",
          type: "string",
          title: "Email",
          validation: (rule) => rule.email(),
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Settings",
      };
    },
  },
});
