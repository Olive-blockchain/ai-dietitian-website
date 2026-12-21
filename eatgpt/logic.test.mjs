import assert from "node:assert/strict";
import { groceries, restaurants } from "./data.js";
import {
  askCatalogue,
  cheaperStore,
  filterGroceries,
  filterRestaurants,
  listTotals,
  sortGroceries,
} from "./logic.js";

const milk = filterGroceries(groceries, { query: "牛奶" });
assert.ok(milk.length >= 2, "milk search should find dairy items");
assert.ok(milk.every((item) => item.aliases.includes("牛奶") || item.nameZh.includes("奶")));

const riceAsk = askCatalogue(groceries, "白米");
assert.equal(riceAsk.kind, "compare");
assert.ok(riceAsk.matches.some((item) => item.id === "rice-jasmine"));

const cheapestMilk = askCatalogue(groceries, "cheapest milk");
assert.equal(cheapestMilk.kind, "cheapest");
assert.equal(cheapestMilk.best.id, "milk-low");

const cheapestMilkZh = askCatalogue(groceries, "牛奶最平");
assert.equal(cheapestMilkZh.kind, "cheapest");
assert.equal(cheapestMilkZh.best.id, "milk-low");
assert.ok(cheapestMilkZh.matches.length >= 2);

const unequal = filterGroceries(groceries, { unequalOnly: true });
assert.ok(unequal.every((item) => cheaperStore(item) !== "tie"));

const bySave = sortGroceries(groceries, "save");
assert.ok(Math.abs(bySave[0].wellcome - bySave[0].marketplace) >= Math.abs(bySave[1].wellcome - bySave[1].marketplace));

const totals = listTotals(groceries, ["milk-hi", "rice-jasmine"]);
assert.equal(totals.count, 2);
assert.equal(totals.mixed, 26.9 + 89.9);

const healthy = filterRestaurants(restaurants, { intent: "healthy", district: "Causeway Bay" });
assert.deepEqual(healthy.map((place) => place.id), ["r4"]);

const tea = filterRestaurants(restaurants, { query: "飲茶" });
assert.ok(tea.length >= 2);

console.log("eatgpt logic tests passed");
