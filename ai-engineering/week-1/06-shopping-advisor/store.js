// Deterministic store logic: lookups, filters and sums happen here in
// JavaScript. The model only explains and recommends.
import { products } from "./catalogue.js";

const normalise = (text) => text.trim().toLowerCase();

// "16GB" -> 16. Products with no ram field (accessories) give null.
export function ramInGB(product) {
  if (!product.ram) return null;
  const value = parseInt(product.ram, 10);
  return Number.isNaN(value) ? null : value;
}

// Every product we return carries an explicit inStock flag.
function describe(product) {
  return { ...product, inStock: product.stock > 0 };
}

// Exact name first, then a partial match so "vivobook" finds "ASUS Vivobook".
function findByName(productName) {
  const wanted = normalise(productName);
  if (!wanted) return undefined;
  return (
    products.find((product) => normalise(product.name) === wanted) ??
    products.find((product) => normalise(product.name).includes(wanted))
  );
}

export function searchProduct(productName) {
  const product = findByName(productName);
  if (!product) {
    return { found: false, productName, message: "This product is not in the store catalogue." };
  }
  return { found: true, product: describe(product) };
}

// maxPrice is inclusive: a 60000 budget includes a 60000 product.
// When minRamGB is given, products without a RAM value are left out.
export function filterProducts({ category, maxPrice, minRamGB }) {
  const wanted = normalise(category);
  const matches = products.filter((product) => {
    if (product.category !== wanted) return false;
    if (maxPrice !== undefined && product.price > maxPrice) return false;
    if (minRamGB !== undefined) {
      const ram = ramInGB(product);
      if (ram === null || ram < minRamGB) return false;
    }
    return true;
  });

  return {
    category: wanted,
    count: matches.length,
    products: matches.map(describe),
    availableCategories: [...new Set(products.map((product) => product.category))],
  };
}

export function checkStock(productName) {
  const product = findByName(productName);
  if (!product) {
    return { found: false, productName, message: "This product is not in the store catalogue." };
  }
  return { found: true, name: product.name, stock: product.stock, inStock: product.stock > 0 };
}

// Bonus: exact combined price of selected products against a budget.
export function calculateBundlePrice(items, budget) {
  const lines = [];
  const notFound = [];

  for (const item of items) {
    const product = findByName(item.productName);
    if (!product) {
      notFound.push(item.productName);
      continue;
    }
    lines.push({
      name: product.name,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
      enoughStock: product.stock >= item.quantity,
    });
  }

  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const result = { currency: "INR", lines, notFound, total };
  if (budget !== undefined) {
    result.budget = budget;
    result.withinBudget = total <= budget;
    result.difference = budget - total; // negative means over budget
  }
  return result;
}
