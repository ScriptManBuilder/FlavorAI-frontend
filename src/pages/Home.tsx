import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useRecipes } from '../contexts/RecipeContext';
import RecipeCard from '../components/Recipe/RecipeCard';
import { ChefHat, Star, Clock, Users } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();
  const { recipes } = useRecipes();

  const featuredRecipes = recipes
    .filter(recipe => recipe.averageRating > 4)
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, 3);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
    
        <div className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <div className="flex justify-center mb-8">
                <ChefHat className="h-20 w-20 text-primary-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
                Welcome to <span className="text-primary-600">FlavorAI</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Discover amazing recipes, create your own culinary masterpieces, and get personalized 
                recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
                >
                  Get Started for Free
                </Link>
                <Link
                  to="/login"
                  className="bg-white hover:bg-gray-50 text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-primary-600 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>

      
        <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose FlavorAI?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Transform your cooking experience with our intelligent recipe platform
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
                <p className="text-gray-600">
                  Get personalized recipe suggestions based on your preferences and cooking history.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick & Easy</h3>
                <p className="text-gray-600">
                  Find recipes that match your available time and cooking skill level.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Driven</h3>
                <p className="text-gray-600">
                  Share your recipes and discover amazing dishes from fellow food enthusiasts.
                </p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="py-24 bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Cooking?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of home cooks who are already discovering amazing recipes with FlavorAI.
            </p>
            <Link
              to="/register"
              className="bg-white hover:bg-gray-100 text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
            >
              Create Your Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg p-6 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-primary-100 text-lg">
          Ready to discover some delicious recipes today?
        </p>
      </div>

     
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/recipes"
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Star className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Browse Recipes</h3>
            <p className="text-sm text-gray-600 mt-1">Discover new favorites</p>
          </div>
        </Link>

        <Link
          to="/add-recipe"
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <ChefHat className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Add Recipe</h3>
            <p className="text-sm text-gray-600 mt-1">Share your creation</p>
          </div>
        </Link>

        <Link
          to="/my-recipes"
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="text-center">
            <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">My Recipes</h3>
            <p className="text-sm text-gray-600 mt-1">View your collection</p>
          </div>
        </Link>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Quick Cook</h3>
            <p className="text-sm text-gray-600 mt-1">15-minute meals</p>
          </div>
        </div>
      </div>

     
      {featuredRecipes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Featured Recipes</h2>
            <Link
              to="/recipes"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View all →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      )}


      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Cooking Journey</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{recipes.length}</div>
            <div className="text-sm text-gray-600">Total Recipes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {recipes.filter(r => r.authorId === user.id).length}
            </div>
            <div className="text-sm text-gray-600">Your Recipes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {recipes.filter(r => r.averageRating > 4).length}
            </div>
            <div className="text-sm text-gray-600">Highly Rated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Array.from(new Set(recipes.map(r => r.cuisine).filter(Boolean))).length}
            </div>
            <div className="text-sm text-gray-600">Cuisines</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
