import React from 'react';
import { Link } from 'react-router-dom';
import { Recipe } from '../../types';
import { Clock, Star, Users, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  showAuthor?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, showAuthor = true }) => {
  const totalTime = recipe.prepTime + recipe.cookTime;

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
      );
    }

    for (let i = stars.length; i < 5; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-w-16 aspect-h-9 bg-gray-200">
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
            <ChefHat className="h-12 w-12 text-primary-400" />
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            <Link
              to={`/recipe/${recipe.id}`}
              className="hover:text-primary-600 transition-colors"
            >
              {recipe.title}
            </Link>
          </h3>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            recipe.difficulty === 'Easy' 
              ? 'bg-green-100 text-green-800'
              : recipe.difficulty === 'Medium'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {recipe.difficulty}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {recipe.description}
        </p>

        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{totalTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {renderStars(recipe.averageRating || 0)}
            </div>
            <span className="text-sm text-gray-600">
              {(recipe.averageRating || 0).toFixed(1)} ({recipe.ratingsCount || 0})
            </span>
          </div>
          
          {showAuthor && (
            <span className="text-xs text-gray-500">
              by {recipe.authorName || 'Unknown'}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          {recipe.cuisine && (
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded">
              {recipe.cuisine}
            </span>
          )}
          
          <div className="flex flex-wrap gap-1">
            {recipe.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="inline-block bg-primary-100 text-primary-700 px-2 py-1 text-xs rounded"
              >
                {tag}
              </span>
            ))}
            {recipe.tags.length > 2 && (
              <span className="inline-block text-gray-500 px-1 py-1 text-xs">
                +{recipe.tags.length - 2}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
