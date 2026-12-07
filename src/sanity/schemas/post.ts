import { defineArrayMember, defineField, defineType } from "sanity";
import { CATEGORIES } from "./categories";

export { CATEGORIES };

/* Blog post — every post has a Spanish and an English version. */

const bilingual = (name: string, title: string, type: "string" | "text", opts: { rows?: number; required?: boolean; description?: string } = {}) =>
  defineField({
    name,
    title,
    type: "object",
    description: opts.description,
    fields: [
      defineField({ name: "es", title: "Español", type, ...(type === "text" ? { rows: opts.rows ?? 3 } : {}), validation: opts.required ? (r) => r.required() : undefined }),
      defineField({ name: "en", title: "English", type, ...(type === "text" ? { rows: opts.rows ?? 3 } : {}), validation: opts.required ? (r) => r.required() : undefined }),
    ],
  });

const bodyBlocks = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "H2", value: "h2" },
      { title: "H3", value: "h3" },
      { title: "Quote", value: "blockquote" },
    ],
    lists: [
      { title: "Bullet", value: "bullet" },
      { title: "Numbered", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Strong", value: "strong" },
        { title: "Emphasis", value: "em" },
        { title: "Code", value: "code" },
      ],
      annotations: [
        {
          name: "link",
          type: "object",
          title: "Link",
          fields: [
            defineField({ name: "href", type: "string", title: "URL", description: "Full URL, or a site path like /services/seo (the language prefix is added automatically)." }),
          ],
        },
      ],
    },
  }),
  defineArrayMember({
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({ name: "alt", type: "string", title: "Alt text", validation: (r) => r.required() }),
      defineField({ name: "caption", type: "string", title: "Caption" }),
    ],
  }),
];


export const postSchema = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    bilingual("title", "Title", "string", { required: true }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Same URL for both languages: /blog/slug and /en/blog/slug.",
      options: { source: "title.es", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "publishedAt", title: "Published at", type: "datetime", validation: (r) => r.required() }),
    defineField({ name: "updatedAt", title: "Updated at", type: "datetime" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: CATEGORIES.map((c) => ({ title: c.es, value: c.value })) },
      validation: (r) => r.required(),
    }),
    bilingual("excerpt", "Excerpt", "text", { rows: 3, required: true, description: "1–2 sentences. Used in the blog list and as the Google description." }),
    bilingual("seoTitle", "SEO title (optional)", "string", { description: "Overrides the title in Google. Max ~60 characters." }),
    defineField({
      name: "coverImage",
      title: "Cover image (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "object",
      fields: [
        defineField({ name: "es", title: "Español", type: "array", of: bodyBlocks }),
        defineField({ name: "en", title: "English", type: "array", of: bodyBlocks }),
      ],
    }),
  ],
  orderings: [{ title: "Published, newest", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title.es", subtitle: "publishedAt" },
  },
});
