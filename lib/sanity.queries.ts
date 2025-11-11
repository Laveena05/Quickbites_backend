import { groq } from 'next-sanity';
import { sanityClient } from './sanity.client';

const recipeFields = `
  _id,
  title,
  "slug": slug.current,
  "image": image.asset->url,
  ingredients,
  instructions,
  macros
`;

export const recipesQuery = groq`
  *[_type == "recipe"] | order(_createdAt desc) {
    ${recipeFields}
  }
`;

export const recipeBySlugQuery = groq`
  *[_type == "recipe" && slug.current == $slug][0] {
    ${recipeFields}
  }
`;

export const mealPlansQuery = groq`
  *[_type == "mealPlan"] | order(date desc) {
    _id,
    date,
    user->{
      _id,
      name,
      email
    },
    recipes[]->{
      ${recipeFields}
    }
  }
`;

export async function getAllRecipes() {
  return sanityClient.fetch(recipesQuery);
}

export async function getRecipeBySlug(slug: string) {
  return sanityClient.fetch(recipeBySlugQuery, { slug });
}

export async function getMealPlans() {
  return sanityClient.fetch(mealPlansQuery);
}
