# Quickbites Backend - Sanity CMS

A complete Sanity.io backend setup for the Quickbites recipe application. This backend provides content management for recipes, users, and meal plans.

## 🚀 Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Update `.env.local` with your Sanity project ID and dataset
   - Project ID: `di9wkz97`
   - Dataset: `quickmunch`

3. **Start Sanity Studio:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3333](http://localhost:3333)

## 📁 Project Structure

```
Quickbites_backend/
├── schemas/              # Sanity schema definitions
│   ├── recipe.ts        # Recipe schema (title, slug, image, ingredients, instructions, macros)
│   ├── user.ts          # User schema (name, email)
│   ├── mealPlan.ts      # Meal plan schema (user reference, date, recipes)
│   └── index.ts         # Schema exports
├── lib/                  # Client and query utilities
│   ├── sanity.client.ts # Sanity client configuration
│   └── sanity.queries.ts # GROQ queries for fetching data
├── sanity.config.ts      # Sanity Studio configuration
├── sanity.cli.ts         # Sanity CLI configuration
└── .env.local            # Environment variables
```

## 📚 Documentation

- **`QUICK_START.md`** - Step-by-step guide to getting started
- **`SAMPLE_RECIPES.md`** - 5 complete recipe examples
- **`SAMPLE_USERS.md`** - 5 sample user profiles
- **`SAMPLE_MEAL_PLANS.md`** - 7 sample meal plans

## 🎯 Features

### Recipes
- Title and URL-friendly slug
- Image upload with hotspot support
- Ingredients list (array)
- Step-by-step instructions (array)
- Nutritional macros (calories, protein, carbs, fat)

### Users
- Name and email
- Reference-able for meal plans
- Can be extended for authentication integration

### Meal Plans
- User reference (links to user)
- Date field for organization
- Recipe references (array of recipes)
- Supports multiple recipes per meal plan

## 🔌 API Queries

The backend exposes reusable queries in `lib/sanity.queries.ts`:

```typescript
// Get all recipes
getAllRecipes()

// Get recipe by slug
getRecipeBySlug(slug: string)

// Get all meal plans with user and recipe data
getMealPlans()
```

## 📦 Scripts

- `npm run dev` - Start Sanity Studio in development mode
- `npm run build` - Build Sanity Studio for production
- `npm run deploy` - Deploy Sanity Studio to Sanity hosting
- `npm run start` - Start Sanity Studio in production mode

## 🔗 Frontend Integration

To connect your Next.js frontend:

1. Copy `lib/sanity.client.ts` to your Next.js project
2. Copy `lib/sanity.queries.ts` to your Next.js project
3. Add environment variables to your Next.js `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=di9wkz97
   NEXT_PUBLIC_SANITY_DATASET=quickmunch
   SANITY_API_VERSION=2025-11-10
   ```
4. Install dependencies in your Next.js project:
   ```bash
   npm install @sanity/client next-sanity
   ```
5. Use the queries in your components:
   ```typescript
   import { getAllRecipes, getRecipeBySlug } from '@/lib/sanity.queries';
   
   // In your page/component
   const recipes = await getAllRecipes();
   ```

## 🌐 Environment Variables

Required environment variables in `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=di9wkz97
NEXT_PUBLIC_SANITY_DATASET=quickmunch
SANITY_API_VERSION=2025-11-10
SANITY_STUDIO_PROJECT_ID=di9wkz97
SANITY_STUDIO_DATASET=quickmunch
```

## 📝 Creating Content

### Recommended Order:
1. **Users** - Create user profiles first
2. **Recipes** - Add recipes with ingredients and instructions
3. **Meal Plans** - Link users to recipes (requires users and recipes)

See `QUICK_START.md` for detailed instructions.

## 🚢 Deployment

Deploy Sanity Studio to Sanity hosting:

```bash
npm run deploy
```

This will make your Studio accessible at:
`https://<your-project-id>.sanity.studio`

## 🔍 Schema Details

### Recipe Schema
- **title** (required): Recipe name
- **slug** (required): URL-friendly identifier
- **image**: Recipe image with hotspot
- **ingredients**: Array of ingredient strings
- **instructions**: Array of instruction steps
- **macros**: Object with calories, protein, carbs, fat

### User Schema
- **name**: User's full name
- **email**: User's email address

### Meal Plan Schema
- **user** (reference): Reference to user document
- **date** (required): Date for the meal plan
- **recipes**: Array of recipe references

## 🛠️ Technologies

- **Sanity v3** - Headless CMS
- **TypeScript** - Type safety
- **GROQ** - Query language for Sanity
- **React 18** - Sanity Studio UI

## 📖 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Next.js Sanity Integration](https://www.sanity.io/guides/nextjs-app-router)

## 🤝 Contributing

This is a backend setup for the Quickbites application. To contribute:

1. Create content in Sanity Studio
2. Update schemas as needed
3. Add new queries in `lib/sanity.queries.ts`
4. Test with your Next.js frontend

## 📄 License

This project is part of the Quickbites application.

