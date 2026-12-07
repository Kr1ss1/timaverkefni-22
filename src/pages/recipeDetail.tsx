import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { Recipe } from "../types";

export function RecipeDetail() {
  const { id } = useParams();
  const {
    data: recipe,
    loading,
    error,
  } = useFetch<Recipe>(`https://dummyjson.com/recipes/${id}`);
  if (loading) return <p className="status">Sæki uppskrift...</p>;

  if (error || !recipe) {
    return (
      <>
        <h1>Uppskirft fannst ekki</h1>
        <p>Eingin uppskrift fannst með þetta númer: {id}</p>
        <Link to="/">Aftur á allar uppskriftir</Link>
      </>
    );
  }
  return (
    <>
      <h1>{recipe.name}</h1>
      <p className="meta">
        {recipe.cuisine} - {recipe.difficulty} -{" "}
        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min -{" "}
        {recipe.servings} skammtar
      </p>
      <div className="detail">
        <img src={recipe.image} alt={recipe.name} />
        <div>
          <h2>Hráefni</h2>
          <ol>
            {recipe.ingredients.map((ingredient) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
