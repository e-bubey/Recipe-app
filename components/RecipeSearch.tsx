"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import styles from "./RecipeSearch.module.css";

type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
};

type RecipeSearchProps = {
  recipes: Recipe[];
  gridClassName: string;
};

export default function RecipeSearch({
  recipes,
  gridClassName,
}: RecipeSearchProps) {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <div className={styles.searchContainer}>
      <input
      className={styles.searchInput}
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      </div>

      <div className={gridClassName}>
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}
            name={recipe.name}
            image={recipe.image}
            cuisine={recipe.cuisine}
            difficulty={recipe.difficulty}
          />
        ))}
      </div>
    </>
  );
}