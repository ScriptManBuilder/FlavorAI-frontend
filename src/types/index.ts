export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences?: {
    cuisines: string[];
    dietaryRestrictions: string[];
    favoriteIngredients: string[];
  };
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image?: string;
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number; 
  cookTime: number; 
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine?: string;
  tags: string[];
  authorId: string;
  authorName: string;
  createdAt: Date;
  updatedAt: Date;
  averageRating: number;
  ratingsCount: number;
  notes?: string; // Private notes for the user
}

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
}

export interface Rating {
  id: string;
  recipeId: string;
  userId: string;
  rating: number; 
  comment?: string;
  createdAt: Date;
}

export interface RecipeFilter {
  search?: string;
  cuisine?: string;
  difficulty?: string;
  maxPrepTime?: number;
  ingredients?: string[];
  tags?: string[];
  authorId?: string; 
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface RecipeState {
  recipes: Recipe[];
  userRecipes: Recipe[];
  currentRecipe: Recipe | null;
  filters: RecipeFilter;
  isLoading: boolean;
  error: string | null;
}
