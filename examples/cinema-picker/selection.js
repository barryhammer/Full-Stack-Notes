export function chooseMovies(movies, limit = 5, random = Math.random) {
  const unique = [...new Map(movies.filter(m => m.id && m.title)
    .map(m => [m.id, m])).values()];
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique.slice(0, limit).map(({ id, title, release_date, overview }) =>
    ({ id, title, release_date, overview }));
}
