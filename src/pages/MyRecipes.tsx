import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useRecipes } from '../contexts/RecipeContext';
import RecipeCard from '../components/Recipe/RecipeCard';
import { PlusCircle, ChefHat } from 'lucide-react';

const MyRecipes: React.FC = () => {
  const { user } = useAuth();
  const { userRecipes } = useRecipes();

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to view your recipes.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
 
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Recipes</h1>
          <p className="text-gray-600 mt-2">
            {userRecipes.length} recipe{userRecipes.length !== 1 ? 's' : ''} in your collection
          </p>
        </div>
        <Link
          to="/add-recipe"
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          Add New Recipe
        </Link>
      </div>

     
      {userRecipes.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} showAuthor={false} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="bg-primary-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <ChefHat className="h-10 w-10 text-primary-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No recipes yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start building your recipe collection by adding your first recipe. 
            Share your favorite dishes with the FlavorAI community!
          </p>
          <Link
            to="/add-recipe"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            <PlusCircle className="h-5 w-5 mr-2" />
            Add Your First Recipe
          </Link>
        </div>
      )}

  
      {userRecipes.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Recipe Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">{userRecipes.length}</div>
              <div className="text-sm text-gray-600">Total Recipes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {userRecipes.reduce((sum, r) => sum + r.ratingsCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Ratings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {userRecipes.length > 0 
                  ? (userRecipes.reduce((sum, r) => sum + r.averageRating, 0) / userRecipes.length).toFixed(1)
                  : '0'
                }
              </div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Array.from(new Set(userRecipes.map(r => r.cuisine).filter(Boolean))).length}
              </div>
              <div className="text-sm text-gray-600">Cuisines</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;
