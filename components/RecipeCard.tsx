
import Link from "next/link";
import styles from "./RecipeCard.module.css";
type RecipeCardProps = {
  id: number
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
};

export default function RecipeCard({
  id,
  name,
  image,
  cuisine,
  difficulty,
}: RecipeCardProps) {
  return (
    <a href={`/recipes/${id}`} className={styles.link}>
  <article className={styles.card}>
    <img
      className={styles.image}
      src={image}
      alt={name}
    />

    <div className={styles.content}>
      <h2 className={styles.name}>{name}</h2>

      <p className={styles.info}>Cuisine: {cuisine}</p>

      <p className={styles.info}>Difficulty: {difficulty}</p>
    </div>
  </article>
  </a>
);
}