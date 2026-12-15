import test from "node:test";
import assert from "node:assert/strict";
import { chooseMovies } from "./selection.js";
test("deduplicates and caps results", () => {
  const movies = Array.from({ length: 8 }, (_, i) => ({ id: i + 1, title: "Movie " + i }));
  const result = chooseMovies([...movies, movies[0]], 5, () => 0.5);
  assert.equal(result.length, 5);
  assert.equal(new Set(result.map(m => m.id)).size, 5);
});
test("handles empty and short result sets", () => {
  assert.deepEqual(chooseMovies([]), []);
  assert.equal(chooseMovies([{ id: 1, title: "One" }]).length, 1);
});
