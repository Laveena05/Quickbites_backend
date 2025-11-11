import { defineType, defineField } from 'sanity';

export const recipe = defineType({
  name: 'recipe',
  title: 'Recipe',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [
        defineField({
          name: 'ingredient',
          title: 'Ingredient',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'instructions',
      title: 'Instructions',
      type: 'array',
      of: [
        defineField({
          name: 'step',
          title: 'Step',
          type: 'text',
        }),
      ],
    }),
    defineField({
      name: 'macros',
      title: 'Macros',
      type: 'object',
      fields: [
        defineField({
          name: 'calories',
          title: 'Calories',
          type: 'number',
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'protein',
          title: 'Protein (g)',
          type: 'number',
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'carbs',
          title: 'Carbs (g)',
          type: 'number',
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'fat',
          title: 'Fat (g)',
          type: 'number',
          validation: (Rule) => Rule.min(0),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      calories: 'macros.calories',
    },
    prepare(selection) {
      const { title, media, calories } = selection;
      return {
        title,
        subtitle: calories ? `${calories} kcal` : undefined,
        media,
      };
    },
  },
});
