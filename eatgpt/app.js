import { groceries, restaurants, SAMPLE_NOTE } from "./data.js";
import {
  askCatalogue,
  cheaperStore,
  filterGroceries,
  filterRestaurants,
  listTotals,
  money,
  savings,
  sortGroceries,
} from "./logic.js";

const copy = {
  zh: {
    tagline: "香港買餸同搵食",
    navGrocery: "雜貨",
    navAsk: "問一問",
    navList: "清單",
    navFood: "餐廳",
    groceryEyebrow: "惠康 vs Market Place",
    groceryTitle: "今日想買咩？睇吓邊間平啲",
    searchGrocery: "搜尋貨品",
    searchFood: "搜尋菜式或餐廳",
    searchBtn: "搜尋",
    chipMilk: "牛奶",
    chipRice: "白米",
    chipEggs: "雞蛋",
    category: "類別",
    sort: "排序",
    sortSave: "差額由大至小",
    sortName: "名稱",
    sortWellcome: "惠康價錢",
    sortMarket: "Market Place 價錢",
    unequal: "只顯示價錢不同",
    askEyebrow: "用日常說話問",
    askTitle: "牛奶最平喺邊度？",
    askLabel: "提問",
    askBtn: "問",
    listEyebrow: "今次買餸",
    listTitle: "購物清單",
    listHelp: "加入貨品後，比較全單去惠康、Market Place，或者每樣揀平嗰間。",
    foodEyebrow: "今日想食咩？",
    foodTitle: "附近餐廳同飲品店",
    chipPork: "豬扒飯",
    chipTea: "飲茶",
    chipHealthy: "較健康",
    chipDrinks: "飲品店",
    district: "地區",
    footer: "eatGPT 示範應用。價錢請向零售商確認。即時惠康與 Market Place 比較見 eatgpt.org。",
    all: "全部",
    wellcome: "惠康",
    marketplace: "Market Place",
    cheaper: "較平",
    same: "相同價錢",
    save: "慳",
    add: "加入清單",
    added: "已在清單",
    remove: "移除",
    emptyGrocery: "沒有符合的貨品。試試其他字詞或類別。",
    emptyList: "清單仲係空。喺雜貨頁加入貨品。",
    emptyFood: "沒有符合的餐廳。試試其他地區或菜式。",
    countGrocery: (n) => `符合條件的貨品：${n} 項`,
    countFood: (n) => `符合條件的餐廳：${n} 間`,
    askEmpty: "輸入想比較的貨品，例如「牛奶最平」。",
    askNone: (q) => `示範目錄入面搵唔到「${q}」。`,
    askCheapest: (item, store) =>
      `${item.nameZh} 最平係 ${store}，${money(Math.min(item.wellcome, item.marketplace))}。`,
    askCompare: (n) => `搵到 ${n} 項相關貨品，下面係邊間較平。`,
    listCount: (n) => `${n} 樣貨品`,
    mixed: "每樣揀平嗰間",
    groceryPlaceholder: "搜尋牛奶、白米、雞蛋…",
    askPlaceholder: "例如：牛奶最平",
    foodPlaceholder: "例如：豬扒飯、飲茶",
    healthy: "較健康",
    drinks: "飲品店",
    cats: {
      all: "全部",
      dairy: "奶類蛋品",
      staples: "米麵油",
      bakery: "麵包",
      produce: "蔬果",
      protein: "肉類豆腐",
      drinks: "飲品",
      household: "家居",
      snacks: "零食",
    },
  },
  en: {
    tagline: "Hong Kong groceries and meals",
    navGrocery: "Groceries",
    navAsk: "Ask",
    navList: "List",
    navFood: "Eat out",
    groceryEyebrow: "Wellcome vs Market Place",
    groceryTitle: "What are you buying? See which store is cheaper",
    searchGrocery: "Search products",
    searchFood: "Search dishes or restaurants",
    searchBtn: "Search",
    chipMilk: "Milk",
    chipRice: "Rice",
    chipEggs: "Eggs",
    category: "Category",
    sort: "Sort",
    sortSave: "Largest difference first",
    sortName: "Name",
    sortWellcome: "Wellcome price",
    sortMarket: "Market Place price",
    unequal: "Only different prices",
    askEyebrow: "Ask in plain language",
    askTitle: "Where is milk cheapest?",
    askLabel: "Question",
    askBtn: "Ask",
    listEyebrow: "This shop",
    listTitle: "Shopping list",
    listHelp: "Add products, then compare one shop versus picking the cheaper store for each item.",
    foodEyebrow: "What do you feel like eating?",
    foodTitle: "Nearby restaurants and drink shops",
    chipPork: "Pork chop rice",
    chipTea: "Dim sum",
    chipHealthy: "Healthier",
    chipDrinks: "Drink shops",
    district: "District",
    footer: "eatGPT preview app. Confirm prices with the retailer. Live Wellcome and Market Place comparisons are on eatgpt.org.",
    all: "All",
    wellcome: "Wellcome",
    marketplace: "Market Place",
    cheaper: "Cheaper",
    same: "Same price",
    save: "Save",
    add: "Add to list",
    added: "On the list",
    remove: "Remove",
    emptyGrocery: "No matching products. Try another word or category.",
    emptyList: "The list is empty. Add products from Groceries.",
    emptyFood: "No matching restaurants. Try another district or dish.",
    countGrocery: (n) => `${n} matching ${n === 1 ? "product" : "products"}`,
    countFood: (n) => `${n} matching ${n === 1 ? "place" : "places"}`,
    askEmpty: "Ask about a product, for example “cheapest milk”.",
    askNone: (q) => `No sample catalogue match for “${q}”.`,
    askCheapest: (item, store) =>
      `${item.nameEn} is cheapest at ${store}, ${money(Math.min(item.wellcome, item.marketplace))}.`,
    askCompare: (n) => `Found ${n} related products. Cheaper store is marked on each card.`,
    listCount: (n) => `${n} ${n === 1 ? "item" : "items"}`,
    mixed: "Cheapest store per item",
    groceryPlaceholder: "Search milk, rice, eggs…",
    askPlaceholder: "e.g. cheapest milk",
    foodPlaceholder: "e.g. pork chop rice, dim sum",
    healthy: "Healthier",
    drinks: "Drink shop",
    cats: {
      all: "All",
      dairy: "Dairy and eggs",
      staples: "Rice, noodles, oil",
      bakery: "Bakery",
      produce: "Produce",
      protein: "Meat and tofu",
      drinks: "Drinks",
      household: "Household",
      snacks: "Snacks",
    },
  },
};

const state = {
  lang: localStorage.getItem("eatgpt-lang") === "en" ? "en" : "zh",
  view: "groceries",
  groceryQuery: "",
  category: "all",
  sort: "save",
  unequalOnly: false,
  foodQuery: "",
  district: "all",
  intent: "all",
  list: JSON.parse(localStorage.getItem("eatgpt-list") || "[]"),
};

const $ = (id) => document.getElementById(id);
const t = () => copy[state.lang];

function nameOf(item) {
  return state.lang === "zh" ? item.nameZh : item.nameEn;
}

function storeName(id) {
  if (id === "wellcome") return t().wellcome;
  if (id === "marketplace") return t().marketplace;
  return t().same;
}

function persist() {
  localStorage.setItem("eatgpt-lang", state.lang);
  localStorage.setItem("eatgpt-list", JSON.stringify(state.list));
}

function applyCopy() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = t()[key];
    if (typeof value === "string") el.textContent = value;
  });
  $("sample-banner").textContent = SAMPLE_NOTE[state.lang];
  $("grocery-q").placeholder = t().groceryPlaceholder;
  $("ask-q").placeholder = t().askPlaceholder;
  $("food-q").placeholder = t().foodPlaceholder;
  $("lang-zh").setAttribute("aria-pressed", String(state.lang === "zh"));
  $("lang-en").setAttribute("aria-pressed", String(state.lang === "en"));
  fillCategory();
  fillDistrict();
}

function fillCategory() {
  const select = $("category");
  const current = state.category;
  select.innerHTML = Object.entries(t().cats)
    .map(([id, label]) => `<option value="${id}">${label}</option>`)
    .join("");
  select.value = current;
}

function fillDistrict() {
  const select = $("district");
  const districts = ["all", ...new Set(restaurants.map((place) => place.district))];
  select.innerHTML = districts
    .map((id) => `<option value="${id}">${id === "all" ? t().all : id}</option>`)
    .join("");
  select.value = state.district;
}

function setView(view) {
  state.view = view;
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((section) => {
    const on = section.id === `view-${view}`;
    section.hidden = !on;
    section.classList.toggle("is-active", on);
  });
}

function groceryCard(item, { removable = false } = {}) {
  const win = cheaperStore(item);
  const onList = state.list.includes(item.id);
  const saveText = win === "tie" ? t().same : `${t().save} ${money(savings(item))}`;
  return `
    <article class="card">
      <div>
        <h2>${nameOf(item)}</h2>
        <p class="meta">${item.brand} · ${item.size}</p>
      </div>
      <div class="prices">
        <div class="price ${win === "wellcome" ? "win" : ""}">
          <span>${t().wellcome}</span>
          <strong>${money(item.wellcome)}</strong>
        </div>
        <div class="price ${win === "marketplace" ? "win" : ""}">
          <span>${t().marketplace}</span>
          <strong>${money(item.marketplace)}</strong>
        </div>
        <div class="save-pill">${saveText}</div>
      </div>
      <button type="button" class="${removable || onList ? "ghost" : ""}" data-list="${item.id}">
        ${removable ? t().remove : onList ? t().added : t().add}
      </button>
    </article>
  `;
}

function renderGroceries() {
  const items = sortGroceries(
    filterGroceries(groceries, {
      query: state.groceryQuery,
      category: state.category,
      unequalOnly: state.unequalOnly,
    }),
    state.sort
  );
  $("grocery-count").textContent = t().countGrocery(items.length);
  $("grocery-cards").innerHTML = items.length
    ? items.map((item) => groceryCard(item)).join("")
    : `<p class="empty">${t().emptyGrocery}</p>`;
}

function renderAsk(query) {
  const box = $("ask-answer");
  const result = askCatalogue(groceries, query);
  box.hidden = false;
  if (result.kind === "empty") {
    box.innerHTML = `<p>${t().askEmpty}</p>`;
    return;
  }
  if (result.kind === "none") {
    box.innerHTML = `<p>${t().askNone(query)}</p>`;
    return;
  }
  const winner = cheaperStore(result.best);
  const headline =
    result.kind === "cheapest"
      ? winner === "tie"
        ? `${nameOf(result.best)} · ${t().same} · ${money(result.best.wellcome)}`
        : t().askCheapest(result.best, storeName(winner))
      : t().askCompare(result.matches.length);
  const extra = "";
  box.innerHTML = `<h2>${headline}</h2>${extra}<div class="cards">${result.matches
    .slice(0, 6)
    .map((item) => groceryCard(item))
    .join("")}</div>`;
}

function renderList() {
  const totals = listTotals(groceries, state.list);
  $("list-totals").innerHTML = totals.count
    ? `<h2>${t().listCount(totals.count)}</h2>
       <div class="totals-grid">
         <div><span>${t().wellcome}</span><strong>${money(totals.wellcome)}</strong></div>
         <div><span>${t().marketplace}</span><strong>${money(totals.marketplace)}</strong></div>
         <div><span>${t().mixed}</span><strong>${money(totals.mixed)}</strong></div>
       </div>`
    : `<p>${t().emptyList}</p>`;
  $("list-cards").innerHTML = totals.items.map((item) => groceryCard(item, { removable: true })).join("");
}

function renderFood() {
  const places = filterRestaurants(restaurants, {
    query: state.foodQuery,
    district: state.district,
    intent: state.intent,
  });
  $("food-count").textContent = t().countFood(places.length);
  $("food-cards").innerHTML = places.length
    ? places
        .map((place) => {
          const tags = [
            state.lang === "zh" ? place.cuisineZh : place.cuisineEn,
            place.district,
            place.healthy ? t().healthy : "",
            place.drinks ? t().drinks : "",
          ]
            .filter(Boolean)
            .join(" · ");
          return `<article class="card"><h2>${state.lang === "zh" ? place.nameZh : place.nameEn}</h2><p class="meta">${tags}</p></article>`;
        })
        .join("")
    : `<p class="empty">${t().emptyFood}</p>`;
}

function render() {
  applyCopy();
  renderGroceries();
  renderList();
  renderFood();
}

function toggleList(id) {
  if (state.list.includes(id)) state.list = state.list.filter((item) => item !== id);
  else state.list = [...state.list, id];
  persist();
  render();
  if (state.view === "ask" && $("ask-q").value) renderAsk($("ask-q").value);
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => setView(tab.dataset.view));
});

$("lang-zh").addEventListener("click", () => {
  state.lang = "zh";
  persist();
  render();
});
$("lang-en").addEventListener("click", () => {
  state.lang = "en";
  persist();
  render();
});

$("grocery-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.groceryQuery = $("grocery-q").value;
  renderGroceries();
});
$("grocery-q").addEventListener("input", () => {
  state.groceryQuery = $("grocery-q").value;
  renderGroceries();
});
document.querySelectorAll("[data-query]").forEach((chip) => {
  chip.addEventListener("click", () => {
    $("grocery-q").value = chip.dataset.query;
    state.groceryQuery = chip.dataset.query;
    renderGroceries();
  });
});
$("category").addEventListener("change", () => {
  state.category = $("category").value;
  renderGroceries();
});
$("sort").addEventListener("change", () => {
  state.sort = $("sort").value;
  renderGroceries();
});
$("unequal").addEventListener("change", () => {
  state.unequalOnly = $("unequal").checked;
  renderGroceries();
});

$("ask-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderAsk($("ask-q").value);
});

$("food-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.foodQuery = $("food-q").value;
  state.intent = "all";
  document.querySelectorAll("[data-intent]").forEach((chip) => chip.classList.remove("is-on"));
  renderFood();
});
$("food-q").addEventListener("input", () => {
  state.foodQuery = $("food-q").value;
  renderFood();
});
document.querySelectorAll("[data-food]").forEach((chip) => {
  chip.addEventListener("click", () => {
    $("food-q").value = chip.dataset.food;
    state.foodQuery = chip.dataset.food;
    state.intent = "all";
    document.querySelectorAll("[data-intent]").forEach((item) => item.classList.remove("is-on"));
    renderFood();
  });
});
document.querySelectorAll("[data-intent]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const next = state.intent === chip.dataset.intent ? "all" : chip.dataset.intent;
    state.intent = next;
    state.foodQuery = "";
    $("food-q").value = "";
    document.querySelectorAll("[data-intent]").forEach((item) => {
      item.classList.toggle("is-on", item.dataset.intent === state.intent);
    });
    renderFood();
  });
});
$("district").addEventListener("change", () => {
  state.district = $("district").value;
  renderFood();
});

document.body.addEventListener("click", (event) => {
  const button = event.target.closest("[data-list]");
  if (button) toggleList(button.dataset.list);
});

render();
setView("groceries");
