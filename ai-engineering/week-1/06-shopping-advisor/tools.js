import { tool } from "langchain";
import { TavilySearch } from "@langchain/tavily";
import { z } from "zod";
import { logToolCall } from "../shared/agent.js";
import { calculateBundlePrice, checkStock, filterProducts, searchProduct } from "./store.js";

export const searchProductTool = tool(
  ({ productName }) => {
    const result = searchProduct(productName);
    logToolCall("search_product", { productName }, result);
    return JSON.stringify(result);
  },
  {
    name: "search_product",
    description: "Look up one named product in OUR store catalogue: price (INR), category, RAM and stock.",
    schema: z.object({ productName: z.string().min(1).describe("Product name, e.g. MacBook Air") }),
  },
);

export const filterProductsTool = tool(
  (input) => {
    const result = filterProducts(input);
    logToolCall("filter_products", input, result);
    return JSON.stringify(result);
  },
  {
    name: "filter_products",
    description:
      "List products in OUR store by category, optionally limited by maximum price and minimum RAM. " +
      "Results include out-of-stock items, marked with inStock:false.",
    schema: z.object({
      category: z.string().min(1).describe("Store category: laptop or accessories"),
      maxPrice: z.number().nonnegative().optional().describe("Highest acceptable price in INR, inclusive"),
      minRamGB: z.number().positive().optional().describe("Minimum RAM in GB, e.g. 16"),
    }),
  },
);

export const checkStockTool = tool(
  ({ productName }) => {
    const result = checkStock(productName);
    logToolCall("check_stock", { productName }, result);
    return JSON.stringify(result);
  },
  {
    name: "check_stock",
    description: "Check whether one named product is currently available in OUR store and how many units are left.",
    schema: z.object({ productName: z.string().min(1).describe("Product name, e.g. Dell Inspiron") }),
  },
);

// Bonus tool.
export const bundlePriceTool = tool(
  ({ items, budget }) => {
    const result = calculateBundlePrice(items, budget);
    logToolCall("calculate_bundle_price", { items, budget }, result);
    return JSON.stringify(result);
  },
  {
    name: "calculate_bundle_price",
    description: "Add up the exact combined price of several store products and compare it with a budget.",
    schema: z.object({
      items: z
        .array(
          z.object({
            productName: z.string().min(1).describe("Product name from the store catalogue"),
            quantity: z.number().int().positive().default(1).describe("How many units"),
          }),
        )
        .min(1),
      budget: z.number().nonnegative().optional().describe("Total budget in INR"),
    }),
  },
);

export const storeTools = [searchProductTool, filterProductsTool, checkStockTool, bundlePriceTool];

// External research only. Tavily knows nothing about our stock or prices.
export function createWebSearchTool() {
  return new TavilySearch({ maxResults: 4, topic: "general", searchDepth: "basic" });
}
