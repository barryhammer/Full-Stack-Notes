const form = document.querySelector("#search");
const status = document.querySelector("#status");
const list = document.querySelector("#movies");
const button = form.querySelector("button");

form.addEventListener("submit", async event => {
  event.preventDefault();
  button.disabled = true;
  list.replaceChildren();
  status.textContent = "Searching...";
  try {
    const genre = document.querySelector("#genre").value;
    const response = await fetch("/api/movies?" + new URLSearchParams({ genre }));
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");
    for (const movie of data.movies) {
      const item = document.createElement("li");
      item.textContent = movie.title + (movie.release_date ? " (" +
        movie.release_date.slice(0, 4) + ")" : "");
      list.append(item);
    }
    status.textContent = data.movies.length ? "Found " + data.movies.length + " movies." : "No matches.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
