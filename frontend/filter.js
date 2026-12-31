export function filterProviders(rows, query, category) {
  const term = query.trim().toLowerCase();
  return rows.filter(p =>
    (!category || p.category === category) &&
    [p.name, p.city, p.category].some(field => field.toLowerCase().includes(term))
  );
}
