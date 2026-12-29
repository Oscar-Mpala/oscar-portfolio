import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'researchNote',
  title: 'Research Note / Monograph',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'domain', type: 'string', title: 'Engineering Domain' }),
    defineField({ name: 'publishedAt', type: 'date', title: 'Published Date' }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({ name: 'role', type: 'string', title: 'Your Role / Ownership' }),
    defineField({ name: 'supervision', type: 'string', title: 'Lab / Supervision' }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'pdfFile',
      type: 'file',
      title: 'Full Report PDF',
      options: { accept: 'application/pdf' },
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'object',
          name: 'mathBlock',
          title: 'LaTeX Equation',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'latex', type: 'text', rows: 2 },
            { name: 'note', type: 'string' },
          ],
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', type: 'string' }],
        },
      ],
    }),
  ],
});
