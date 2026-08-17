import RecipeCard from "@/components/RecipeCard";
import stlyes from "./page.module.css";
import RecipeSearch from "@/components/RecipeSearch";
type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
};

type RecipesResponse = {
  recipes: Recipe[];
};

export default async function Home() {
  const response = await fetch("https://dummyjson.com/recipes");

  const data: RecipesResponse = await response.json();

  return (
    <main>
      <h1>Find Your Next Meal</h1>

      <RecipeSearch
  recipes={data.recipes}
  gridClassName={stlyes.recipeGrid}/>
    </main>
  );
}