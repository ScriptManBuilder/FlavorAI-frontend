import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Recipe, RecipeState, RecipeFilter } from '../types';
import { useAuth } from './AuthContext';
import { apiService } from '../services/api';

interface RecipeContextType extends RecipeState {
  addRecipe: (recipe: Omit<Recipe, 'id' | 'authorId' | 'authorName' | 'createdAt' | 'updatedAt' | 'averageRating' | 'ratingsCount'>) => Promise<boolean>;
  updateRecipe: (id: string, recipe: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;
  rateRecipe: (recipeId: string, rating: number) => void;
  getRecipe: (id: string) => Promise<Recipe | null>;
  setFilters: (filters: Partial<RecipeFilter>) => void;
  clearFilters: () => void;
  getFilteredRecipes: () => Recipe[];
  addNoteToRecipe: (recipeId: string, note: string) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

type RecipeAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_RECIPES'; payload: Recipe[] }
  | { type: 'ADD_RECIPE'; payload: Recipe }
  | { type: 'UPDATE_RECIPE'; payload: { id: string; recipe: Partial<Recipe> } }
  | { type: 'DELETE_RECIPE'; payload: string }
  | { type: 'SET_CURRENT_RECIPE'; payload: Recipe | null }
  | { type: 'SET_FILTERS'; payload: Partial<RecipeFilter> }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'RATE_RECIPE'; payload: { recipeId: string; rating: number } };

const recipeReducer = (state: RecipeState, action: RecipeAction): RecipeState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_RECIPES':
      return { ...state, recipes: action.payload, isLoading: false };
    case 'ADD_RECIPE':
      return {
        ...state,
        recipes: [...state.recipes, action.payload],
        userRecipes: [...state.userRecipes, action.payload],
      };
    case 'UPDATE_RECIPE':
      const updatedRecipes = state.recipes.map(recipe =>
        recipe.id === action.payload.id
          ? { ...recipe, ...action.payload.recipe, updatedAt: new Date() }
          : recipe
      );
      return {
        ...state,
        recipes: updatedRecipes,
        userRecipes: updatedRecipes.filter(r => r.authorId === state.userRecipes[0]?.authorId),
      };
    case 'DELETE_RECIPE':
      return {
        ...state,
        recipes: state.recipes.filter(recipe => recipe.id !== action.payload),
        userRecipes: state.userRecipes.filter(recipe => recipe.id !== action.payload),
      };
    case 'SET_CURRENT_RECIPE':
      return { ...state, currentRecipe: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'CLEAR_FILTERS':
      return { ...state, filters: {} };
    case 'RATE_RECIPE':
      const ratedRecipes = state.recipes.map(recipe => {
        if (recipe.id === action.payload.recipeId) {
          const newRatingsCount = recipe.ratingsCount + 1;
          const newAverageRating = ((recipe.averageRating * recipe.ratingsCount) + action.payload.rating) / newRatingsCount;
          return {
            ...recipe,
            averageRating: Math.round(newAverageRating * 10) / 10,
            ratingsCount: newRatingsCount,
          };
        }
        return recipe;
      });
      return { ...state, recipes: ratedRecipes };
    default:
      return state;
  }
};

const initialState: RecipeState = {
  recipes: [],
  userRecipes: [],
  currentRecipe: null,
  filters: {},
  isLoading: false,
  error: null,
};

interface RecipeProviderProps {
  children: ReactNode;
}

export const RecipeProvider: React.FC<RecipeProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(recipeReducer, initialState);
  const { user } = useAuth();

  useEffect(() => {
    const loadRecipes = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        const response = await apiService.getRecipes();
        
        if (response.success && response.data) {
          dispatch({ type: 'SET_RECIPES', payload: response.data });
        } else {
          dispatch({ type: 'SET_ERROR', payload: 'Failed to load recipes' });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load recipes' });
        console.error('Error loading recipes:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadRecipes();
  }, []);

  useEffect(() => {
    if (user) {
      dispatch({ type: 'SET_RECIPES', payload: state.recipes });
    }
  }, [user, state.recipes]);

  const addRecipe = async (recipeData: Omit<Recipe, 'id' | 'authorId' | 'authorName' | 'createdAt' | 'updatedAt' | 'averageRating' | 'ratingsCount'>): Promise<boolean> => {
    if (!user) return false;

    try {
      const response = await apiService.createRecipe(recipeData);
      
      
      const recipesResponse = await apiService.getRecipes();
      
      if (recipesResponse.success && recipesResponse.data) {
        dispatch({ type: 'SET_RECIPES', payload: recipesResponse.data });
      }
      
      return true;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to create recipe' });
      console.error('Error creating recipe:', error);
      return false;
    }
  };

  const updateRecipe = async (id: string, recipeUpdate: Partial<Recipe>) => {
    try {
      const response = await apiService.updateRecipe(id, recipeUpdate);
      if (response.success && response.data) {
        dispatch({ type: 'UPDATE_RECIPE', payload: { id, recipe: response.data } });
      } else {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to update recipe' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update recipe' });
      console.error('Error updating recipe:', error);
    }
  };

  const deleteRecipe = async (id: string) => {
    try {
      await apiService.deleteRecipe(id);
      dispatch({ type: 'DELETE_RECIPE', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete recipe' });
      console.error('Error deleting recipe:', error);
    }
  };

  const rateRecipe = async (recipeId: string, rating: number) => {
    try {
      const response = await apiService.rateRecipe(recipeId, rating);
      if (response.success) {
        const recipesResponse = await apiService.getRecipes();
        if (recipesResponse.success && recipesResponse.data) {
          dispatch({ type: 'SET_RECIPES', payload: recipesResponse.data });
        }
      } else {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to rate recipe' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to rate recipe' });
    }
  };

  const getRecipe = async (id: string): Promise<Recipe | null> => {
    try {
      const response = await apiService.getRecipe(id);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    } catch (error) {
      console.error('Error fetching recipe:', error);
      return null;
    }
  };

  const setFilters = (filters: Partial<RecipeFilter>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const getFilteredRecipes = (): Recipe[] => {
    let filtered = state.recipes;

    if (state.filters.search) {
      const searchLower = state.filters.search.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.title?.toLowerCase().includes(searchLower) ||
        recipe.description?.toLowerCase().includes(searchLower) ||
        recipe.ingredients?.some(ing => ing?.name?.toLowerCase().includes(searchLower))
      );
    }

    if (state.filters.cuisine) {
      filtered = filtered.filter(recipe => recipe.cuisine === state.filters.cuisine);
    }

    if (state.filters.difficulty) {
      filtered = filtered.filter(recipe => recipe.difficulty === state.filters.difficulty);
    }

    if (state.filters.maxPrepTime && typeof state.filters.maxPrepTime === 'number') {
      filtered = filtered.filter(recipe => 
        recipe.prepTime && recipe.prepTime <= state.filters.maxPrepTime!
      );
    }

    if (state.filters.authorId) {
      filtered = filtered.filter(recipe => recipe.authorId === state.filters.authorId);
    }

    if (state.filters.ingredients && state.filters.ingredients.length > 0) {
      filtered = filtered.filter(recipe =>
        state.filters.ingredients!.some(filterIng =>
          recipe.ingredients?.some(recipeIng =>
            recipeIng?.name?.toLowerCase().includes(filterIng.toLowerCase())
          )
        )
      );
    }

    return filtered;
  };

  const addNoteToRecipe = async (recipeId: string, note: string) => {
    try {
      const response = await apiService.addRecipeNote(recipeId, note);
      if (response.success) {
        
      } else {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to add note' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add note' });
    }
  };

  const value: RecipeContextType = {
    ...state,
    userRecipes: state.recipes.filter(recipe => recipe.authorId === user?.id),
    addRecipe,
    updateRecipe,
    deleteRecipe,
    rateRecipe,
    getRecipe,
    setFilters,
    clearFilters,
    getFilteredRecipes,
    addNoteToRecipe,
  };

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
};

export const useRecipes = (): RecipeContextType => {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};
