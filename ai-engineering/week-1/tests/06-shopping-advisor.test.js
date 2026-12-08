import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, fakeModel, tool } from "langchain";
import { z } from "zod";
import * as store from "../06-shopping-advisor/store.js";
import { filterProductsTool } from "../06-shopping-advisor/tools.js";
import { createShoppingAgent } from "../06-shopping-advisor/agent.js";
import { runAgent } from "../shared/agent.js";

const names = (result) => result.products.map((product) => product.name);

test("search_product finds by name and reports unknown products", () => {
  assert.equal(store.searchProduct("macbook air").product.price, 90000);
  assert.equal(store.searchProduct("ThinkPad X1").found, false);
});

test("filter: maxPrice is inclusive and stock is disclosed", () => {
  const result = store.filterProducts({ category: "laptop", maxPrice: 60000 });
  assert.deepEqual(names(result), ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"]);
  assert.equal(result.products.find((product) => product.name === "Dell Inspiron").inStock, false);
});

test("filter: RAM is compared as a number; accessories have none", () => {
  const laptops = store.filterProducts({ category: "laptop", maxPrice: 60000, minRamGB: 16 });
  assert.deepEqual(names(laptops), ["ASUS Vivobook", "Dell Inspiron"]);
  assert.deepEqual(names(laptops).filter((name, i) => laptops.products[i].inStock), ["ASUS Vivobook"]);
  assert.equal(store.filterProducts({ category: "laptop", minRamGB: 64 }).count, 0);
  assert.equal(store.filterProducts({ category: "accessories", minRamGB: 8 }).count, 0);
});

test("check_stock reports zero stock", () => {
  assert.equal(store.checkStock("Dell Inspiron").inStock, false);
  assert.equal(store.checkStock("Logitech Mouse").stock, 20);
});

test("bundle price is summed in JavaScript and checked against budget", () => {
  const bundle = store.calculateBundlePrice(
    [{ productName: "ASUS Vivobook", quantity: 1 }, { productName: "Logitech Mouse", quantity: 1 }, { productName: "Mechanical Keyboard", quantity: 1 }],
    60000,
  );
  assert.equal(bundle.total, 60000);
  assert.equal(bundle.withinBudget, true);
});

test("tool schema rejects a negative budget", async () => {
  await assert.rejects(() => filterProductsTool.invoke({ category: "laptop", maxPrice: -1 }));
});

test("agent can combine a store tool with web search", async () => {
  let searched = 0;
  const fakeWeb = tool(() => { searched++; return "[]"; }, {
    name: "tavily_search", description: "Search the web", schema: z.object({ query: z.string() }),
  });
  const model = fakeModel()
    .respondWithTools([
      { name: "search_product", args: { productName: "ASUS Vivobook" } },
      { name: "tavily_search", args: { query: "ASUS Vivobook price India" } },
    ])
    .respond(new AIMessage("Our store price: INR 55,000. Online prices: ..."));
  const answer = await runAgent(createShoppingAgent(model, fakeWeb), "Compare ASUS Vivobook with online prices");
  assert.equal(searched, 1);
  assert.match(answer, /INR 55,000/);
});
