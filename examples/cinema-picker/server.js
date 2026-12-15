import "dotenv/config";
import express from "express";
import { chooseMovies } from "./selection.js";
import { fileURLToPath } from "node:url";

const app = express();
const token = process.env.TMDB_READ_TOKEN;
const genres = { action: 28, comedy: 35, drama: 18, animation: 16 };
app.use(express.static(fileURLToPath(new URL("./public/", import.meta.url))));

app.get("/api/movies", async (req, res) => {
  const genre = String(req.query.genre ?? "").trim().toLowerCase();
  if (!Object.hasOwn(genres, genre)) {
    return res.status(400).json({ error: "Select a supported genre." });
  }
  if (!token) {
    return res.status(503).json({ error: "Movie service is not configured." });
  }
  const url = new URL("https://api.themoviedb.org/3/discover/movie");
  url.search = new URLSearchParams({
    with_genres: String(genres[genre]), include_adult: "false",
    language: "en-US", page: "1"
  }).toString();
  try {
    const response = await fetch(url, {
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error("Upstream HTTP " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.results)) throw new Error("Invalid upstream response");
    res.json({ movies: chooseMovies(data.results) });
  } catch (error) {
    console.error("Movie retrieval failed:", error.name);
    res.status(502).json({ error: "Movie service unavailable. Try again later." });
  }
});
app.listen(Number(process.env.PORT || 3000), "127.0.0.1");
