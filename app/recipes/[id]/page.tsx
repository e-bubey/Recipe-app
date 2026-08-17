import styles from "./page.module.css";
import Link from "next/link";
import { IoArrowBack } from "react-icons/io5";
type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
};

type RecipePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipePage({
  params,
}: RecipePageProps) {
  const { id } = await params;

  const response = await fetch(
    `https://dummyjson.com/recipes/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return <p>Recipe not found.</p>;
  }

  const recipe: Recipe = await response.json();
  return (
  <main className={styles.page}>
    <Link href="/" className={styles.backLink}>
      <IoArrowBack/>
      Back to Menu
    </Link>

    <h1 className={styles.title}>{recipe.name}</h1>
    
      <img
        src={recipe.image}
        alt={recipe.name}
        className={styles.image}
      />

      <p className={styles.info}>Cuisine: {recipe.cuisine}</p>
      <p className={styles.info}>Difficulty: {recipe.difficulty}</p>

      <h2 className={styles.sectionTitle}>Ingredients</h2>

      <ul className={styles.list}>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2 className={styles.sectionTitle}>Instructions</h2>

      <ol className={styles.list}>
        {recipe.instructions.map((instruction, index) => (
          <li key={index}>{instruction}</li>
        ))}
      </ol>

      <h2 className={styles.sectionTitle}>Recipe Information</h2>

      <p className={styles.info}>
        Prep time: {recipe.prepTimeMinutes} minutes
      </p>

      <p className={styles.info}>
        Cook time: {recipe.cookTimeMinutes} minutes
      </p>

      <p className={styles.info}>
        Servings: {recipe.servings}
      </p>

      <p className={styles.info}>
        Calories per serving: {recipe.caloriesPerServing}
      </p>
    </main>
  );
}