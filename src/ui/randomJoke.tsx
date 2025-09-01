import { useEffect, useState } from "react";
import { getRandomJoke } from "../lib/getRandomJoke";
import type { Joke } from "../types/Joke";
import styles from "./randomJoke.module.css";

export default function RandomJoke() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRandom = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getRandomJoke();
      setJoke(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRandom();
  }, []);

  return (
    <section className={styles.container}>
      <h2>Blague Aléatoire</h2>
      {error && <p className={styles.error}>❌ {error}</p>}
      {joke && (
        <>
          <p>{joke.question}</p>
          <p>{joke.reponse}</p>
        </>
      )}
      <div className={styles.actions}>
        <button onClick={loadRandom} disabled={isLoading}>
          Nouvelle blague
        </button>
      </div>
    </section>
  );
}
