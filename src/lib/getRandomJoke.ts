import type { Joke } from "../types/Joke";
import { apiRoutes } from "../data/ROUTES";

export async function getRandomJoke(signal?: AbortSignal): Promise<Joke> {
  const res = await fetch(apiRoutes.RANDOM_JOKE, { signal });
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  const data: Joke = await res.json();
  return data;
}
