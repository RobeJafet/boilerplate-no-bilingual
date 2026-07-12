import { defineField, defineType } from "sanity";


export default defineType({
  name: "home",
  type: "document",
  title: "Home Page",
  fields: [
    defineField({
      name: "metadata",
      type: "metadata",
      title: "Metadata",
    }),
  ],
  preview: {
    select: {
      media: "ogImage",
    },
    prepare({ media }) {
      return {
        title: `Home`,
        media: media,
      };
    },
  },
});