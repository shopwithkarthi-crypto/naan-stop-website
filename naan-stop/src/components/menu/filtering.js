const fold = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');

export const EMPTY_FILTERS = { query: '', diet: 'all', chefSpecial: false, mustTry: false, spice: [] };

export const isFiltering = (f) =>
  Boolean(f.query.trim()) || f.diet !== 'all' || f.chefSpecial || f.mustTry || f.spice.length > 0;

export function dishMatches(dish, f) {
  if (f.diet !== 'all' && dish.diet !== f.diet) return false;
  if (f.chefSpecial && !dish.chefSpecial) return false;
  if (f.mustTry && !dish.mustTry) return false;
  if (f.spice.length && !f.spice.includes(dish.spice)) return false;
  const q = fold(f.query.trim());
  if (!q) return true;
  const hay = fold(`${dish.name} ${dish.description ?? ''} ${dish.categoryName}`);
  return q.split(/\s+/).every((term) => hay.includes(term));
}

export function filterMenu(categories, f) {
  return categories
    .map((c) => ({ ...c, items: c.items.filter((d) => dishMatches(d, f)) }))
    .filter((c) => c.items.length > 0);
}
