export function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[？?！!，,。.\s]+/g, " ")
    .trim();
}

export function money(value) {
  return `HK$${Number(value).toFixed(2)}`;
}

export function cheaperStore(item) {
  if (item.wellcome < item.marketplace) return "wellcome";
  if (item.marketplace < item.wellcome) return "marketplace";
  return "tie";
}

export function savings(item) {
  return Math.abs(Number(item.wellcome) - Number(item.marketplace));
}

export function matchesQuery(item, query) {
  const q = normalize(query);
  if (!q) return true;
  const hay = normalize(
    [item.nameZh, item.nameEn, item.brand, item.category, item.size, ...(item.aliases || [])].join(" ")
  );
  return q.split(" ").every((part) => hay.includes(part));
}

export function filterGroceries(items, { query = "", category = "all", unequalOnly = false } = {}) {
  return items.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (unequalOnly && cheaperStore(item) === "tie") return false;
    return matchesQuery(item, query);
  });
}

export function sortGroceries(items, sort = "save") {
  const copy = [...items];
  copy.sort((a, b) => {
    if (sort === "name") return a.nameEn.localeCompare(b.nameEn);
    if (sort === "wellcome") return a.wellcome - b.wellcome;
    if (sort === "marketplace") return a.marketplace - b.marketplace;
    return savings(b) - savings(a) || a.nameEn.localeCompare(b.nameEn);
  });
  return copy;
}

const ASK_STOP = [
  "cheapest",
  "cheaper",
  "cheap",
  "prices",
  "price",
  "compare",
  "where",
  "buy",
  "the",
  "for",
  "最平",
  "平啲",
  "邊間",
  "邊度",
  "價錢",
  "比較",
  "買",
];

export function searchTextFromAsk(query) {
  let text = ` ${normalize(query)} `;
  for (const stop of ASK_STOP) {
    text = text.split(stop).join(" ");
  }
  return normalize(text);
}

export function askCatalogue(items, query) {
  const raw = normalize(query);
  if (!raw) return { kind: "empty", matches: [] };

  const search = searchTextFromAsk(raw) || raw;
  const matches = sortGroceries(filterGroceries(items, { query: search }), "save");

  if (!matches.length) return { kind: "none", matches: [], search };

  const wantsCheapest = /cheap|最平|平啲|cheaper/.test(raw);
  const best = [...matches].sort((a, b) => Math.min(a.wellcome, a.marketplace) - Math.min(b.wellcome, b.marketplace))[0];
  return {
    kind: wantsCheapest ? "cheapest" : "compare",
    matches,
    best,
    search,
  };
}

export function listTotals(items, ids) {
  const chosen = items.filter((item) => ids.includes(item.id));
  const wellcome = chosen.reduce((sum, item) => sum + item.wellcome, 0);
  const marketplace = chosen.reduce((sum, item) => sum + item.marketplace, 0);
  const mixed = chosen.reduce((sum, item) => sum + Math.min(item.wellcome, item.marketplace), 0);
  return { count: chosen.length, wellcome, marketplace, mixed, items: chosen };
}

export function filterRestaurants(places, { query = "", district = "all", intent = "all" } = {}) {
  const q = normalize(query);
  return places.filter((place) => {
    if (district !== "all" && place.district !== district) return false;
    if (intent === "healthy" && !place.healthy) return false;
    if (intent === "drinks" && !place.drinks) return false;
    if (!q) return true;
    const hay = normalize(
      [place.nameZh, place.nameEn, place.district, place.cuisineZh, place.cuisineEn, ...(place.dishes || [])].join(" ")
    );
    return q.split(" ").every((part) => hay.includes(part));
  });
}
