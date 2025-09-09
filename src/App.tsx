import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { RecipeProvider } from './contexts/RecipeContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Recipes from './pages/Recipes';
import MyRecipes from './pages/MyRecipes';
import AddRecipe from './pages/AddRecipe';
import RecipeDetails from './pages/RecipeDetails';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <RecipeProvider>
        <Router>
          <div className="App">
            <Routes>
       
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
           
              <Route path="/" element={
                <Layout>
                  <Home />
                </Layout>
              } />
              
              <Route path="/recipes" element={
                <ProtectedRoute>
                  <Layout>
                    <Recipes />
                  </Layout>
                </ProtectedRoute>
              } />
              
              <Route path="/my-recipes" element={
                <ProtectedRoute>
                  <Layout>
                    <MyRecipes />
                  </Layout>
                </ProtectedRoute>
              } />
              
              <Route path="/add-recipe" element={
                <ProtectedRoute>
                  <Layout>
                    <AddRecipe />
                  </Layout>
                </ProtectedRoute>
              } />
              
              <Route path="/recipe/:id" element={
                <ProtectedRoute>
                  <Layout>
                    <RecipeDetails />
                  </Layout>
                </ProtectedRoute>
              } />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </RecipeProvider>
    </AuthProvider>
  );
}

export default App;
