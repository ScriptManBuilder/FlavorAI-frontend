const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  token?: string;
}

class ApiService {
  private getAuthHeader(): HeadersInit {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }
    
    return response.json();
  }


  async login(credentials: LoginRequest): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return this.handleResponse(response);
  }

  async register(userData: RegisterRequest): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    
    return this.handleResponse(response);
  }

  async getCurrentUser(): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });
    return this.handleResponse(response);
  }

  async logout(): Promise<void> {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        ...this.getAuthHeader(),
      },
    });
    localStorage.removeItem('token');
    localStorage.removeItem('flavorai_user');
  }


  async getRecipes(params?: {
    search?: string;
    cuisine?: string;
    difficulty?: string;
    tags?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<any>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (key === 'difficulty' && typeof value === 'string') {
            searchParams.append(key, value.toUpperCase());
          } else {
            searchParams.append(key, value.toString());
          }
        }
      });
    }
    
    const url = `${API_BASE_URL}/recipes${searchParams.toString() ? `?${searchParams}` : ''}`;
    const response = await fetch(url);
    const data = await this.handleResponse(response) as any;
    
    const transformedRecipes = (data.recipes || []).map((recipe: any) => ({
      ...recipe,
      averageRating: recipe.avgRating || 0,
      authorName: recipe.author?.name || 'Unknown',
      image: recipe.imageUrl || recipe.image || null,
    }));
    
    return {
      success: true,
      data: transformedRecipes,
    } as ApiResponse<any>;
  }

  async getRecipe(id: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`);
    const data = await this.handleResponse(response) as any;
    
    const transformedRecipe = {
      ...data,
      averageRating: data.avgRating || 0,
      authorName: data.author?.name || 'Unknown',
      image: data.imageUrl || data.image || null,
    };
    
    return {
      success: true,
      data: transformedRecipe,
    } as ApiResponse<any>;
  }

  async createRecipe(recipe: any): Promise<ApiResponse<any>> {
    const transformedRecipe = {
      ...recipe,
      difficulty: recipe.difficulty?.toUpperCase() || 'MEDIUM',
      ingredients: recipe.ingredients?.map((ing: any) => {
        if (typeof ing === 'string') return ing;
        return `${ing.amount} ${ing.unit} ${ing.name}`;
      }) || [],
      instructions: recipe.instructions || [],
      tags: recipe.tags || [],
    };
    
    if (!transformedRecipe.cuisine || transformedRecipe.cuisine === undefined || (typeof transformedRecipe.cuisine === 'string' && transformedRecipe.cuisine.trim() === '')) {
      delete transformedRecipe.cuisine;
    }

    if (transformedRecipe.image) {
      transformedRecipe.imageUrl = transformedRecipe.image;
      delete transformedRecipe.image;
    }

    const response = await fetch(`${API_BASE_URL}/recipes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(transformedRecipe),
    });
    
    const data = await this.handleResponse(response);
    return {
      success: true,
      data: data
    } as ApiResponse<any>;
  }

  async updateRecipe(id: string, recipe: any): Promise<ApiResponse<any>> {
    const transformedRecipe = {
      ...recipe,
      difficulty: recipe.difficulty?.toUpperCase() || 'MEDIUM',
      ingredients: recipe.ingredients?.map((ing: any) => {
        if (typeof ing === 'string') return ing;
        return `${ing.amount} ${ing.unit} ${ing.name}`;
      }) || [],
    };

    if (transformedRecipe.image) {
      transformedRecipe.imageUrl = transformedRecipe.image;
      delete transformedRecipe.image;
    }

    if (!transformedRecipe.imageUrl || transformedRecipe.imageUrl.trim() === '') {
      delete transformedRecipe.imageUrl;
    }
    if (!transformedRecipe.cuisine || transformedRecipe.cuisine.trim() === '') {
      delete transformedRecipe.cuisine;
    }

    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(transformedRecipe),
    });
    return this.handleResponse(response);
  }

  async deleteRecipe(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'DELETE',
      headers: {
        ...this.getAuthHeader(),
      },
    });
    if (!response.ok) {
      throw new Error('Failed to delete recipe');
    }
  }

  async getUserRecipes(userId: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipes/user/${userId}`);
    return this.handleResponse(response);
  }

 
  async rateRecipe(recipeId: string, rating: number, comment?: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipes/${recipeId}/ratings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ rating, comment }),
    });
    return this.handleResponse(response);
  }

  async getRecipeRatings(recipeId: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipes/${recipeId}/ratings`);
    return this.handleResponse(response);
  }

  
  async addRecipeNote(recipeId: string, note: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipe-notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ recipeId, note }),
    });
    return this.handleResponse(response);
  }

  async getRecipeNotes(recipeId: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipe-notes/recipe/${recipeId}`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });
    return this.handleResponse(response);
  }

  async updateRecipeNote(noteId: string, note: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${API_BASE_URL}/recipe-notes/${noteId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ note }),
    });
    return this.handleResponse(response);
  }

  async deleteRecipeNote(noteId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/recipe-notes/${noteId}`, {
      method: 'DELETE',
      headers: {
        ...this.getAuthHeader(),
      },
    });
    if (!response.ok) {
      throw new Error('Failed to delete note');
    }
  }

  
  async uploadImage(file: File): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE_URL}/uploads/image`, {
      method: 'POST',
      body: formData,
    });
    return this.handleResponse(response);
  }
}

export const apiService = new ApiService();
export default apiService;
