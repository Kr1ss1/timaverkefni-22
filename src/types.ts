export interface Recipe {
  id: number;
  name: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  image: string;
  rating: number;
  reviewCount: number;
}

export interface RecipesResponse {
  recipes: Recipe[];
  total: number;
}
