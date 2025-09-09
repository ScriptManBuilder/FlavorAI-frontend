import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Users, ChefHat, Star, ArrowLeft } from 'lucide-react';
import { useRecipes } from '../contexts/RecipeContext';
import { useAuth } from '../contexts/AuthContext';
import { Recipe } from '../types';

const RecipeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getRecipe, rateRecipe } = useRecipes();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isRating, setIsRating] = useState(false);

  useEffect(() => {
    const loadRecipe = async () => {
      if (id) {
        setIsLoading(true);
        const fetchedRecipe = await getRecipe(id);
        setRecipe(fetchedRecipe);
        setIsLoading(false);
      }
    };
    loadRecipe();
  }, [id, getRecipe]);

  const handleRating = async (rating: number) => {
    if (!recipe || !user || isRating) return;
    
    setIsRating(true);
    try {
      await rateRecipe(recipe.id, rating);
      setUserRating(rating);

      const updatedRecipe = await getRecipe(recipe.id);
      if (updatedRecipe) {
        setRecipe(updatedRecipe);
      }
    } catch (error) {
      console.error('Failed to rate recipe:', error);
    } finally {
      setIsRating(false);
    }
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    const stars = [];
    const displayRating = interactive ? (hoverRating || userRating) : rating;
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-5 w-5 ${
            i <= displayRating
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-300'
          } ${
            interactive 
              ? 'cursor-pointer hover:text-yellow-400 transition-colors' 
              : ''
          }`}
          onClick={interactive ? () => handleRating(i) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(i) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
        />
      );
    }
    return stars;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">Recipe not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-primary-600 hover:text-primary-700"
          >
            Return to recipes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-800 mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </button>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {recipe.image && (
          <div className="aspect-w-16 aspect-h-9">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
              <p className="text-gray-600 text-lg mb-4">{recipe.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <span>By {recipe.authorName}</span>
                <span className="mx-2">•</span>
                <span>{new Date(recipe.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-500">Prep</div>
                <div className="font-medium">{recipe.prepTime} min</div>
              </div>
            </div>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-500">Cook</div>
                <div className="font-medium">{recipe.cookTime} min</div>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-500">Serves</div>
                <div className="font-medium">{recipe.servings}</div>
              </div>
            </div>
            <div className="flex items-center">
              <ChefHat className="h-5 w-5 text-gray-400 mr-2" />
              <div>
                <div className="text-sm text-gray-500">Difficulty</div>
                <div className={`font-medium ${
                  recipe.difficulty === 'Easy' 
                    ? 'text-green-600'
                    : recipe.difficulty === 'Medium'
                    ? 'text-yellow-600'
                    : 'text-red-600'
                }`}>
                  {recipe.difficulty}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center mr-4">
                {renderStars(recipe.averageRating || 0)}
                <span className="ml-2 text-sm text-gray-600">
                  {(recipe.averageRating || 0).toFixed(1)} ({recipe.ratingsCount || 0} reviews)
                </span>
              </div>
              
              {user && user.id !== recipe.authorId && (
                <div className="flex items-center">
                  <span className="text-sm text-gray-600 mr-3">
                    {userRating ? 'Your rating:' : 'Rate this recipe:'}
                  </span>
                  <div className="flex items-center">
                    {renderStars(userRating, true)}
                    {isRating && (
                      <div className="ml-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-700">
                      {typeof ingredient === 'string' 
                        ? ingredient 
                        : `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`
                      }
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-primary-500 text-white text-sm font-medium rounded-full mr-3 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 leading-relaxed">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {recipe.tags && recipe.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;