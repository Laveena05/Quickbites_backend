import { defineType, defineField } from 'sanity';

export const mealPlan = defineType({
  name: 'mealPlan',
  title: 'Meal Plan',
  type: 'document',
  fields: [
    defineField({
      name: 'user',
      title: 'User',
      type: 'reference',
      to: [{ type: 'user' }],
      description: 'Reference to the user this meal plan belongs to. You can replace this with your auth system later.',
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'recipes',
      title: 'Recipes',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'recipe' }] }],
    }),
  ],
  preview: {
    select: {
      userName: 'user.name',
      date: 'date',
      recipeCount: 'recipes',
    },
    prepare({ userName, date, recipeCount }) {
      const recipeCountNum = recipeCount ? recipeCount.length : 0;
      const recipeText = recipeCountNum === 1 ? 'recipe' : 'recipes';
      
      const title = userName 
        ? `${userName}'s Meal Plan` 
        : date 
          ? `Meal Plan - ${date}` 
          : 'Meal Plan';
      
      const subtitle = date 
        ? `${date} • ${recipeCountNum} ${recipeText}`
        : `${recipeCountNum} ${recipeText}`;
      
      return {
        title,
        subtitle,
      };
    },
  },
});
