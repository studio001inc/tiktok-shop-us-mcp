// Connector identity and the Apify tools this endpoint mirrors.
export const CONNECTOR = {
  name: "tiktok-shop-us-mcp",
  registryName: "dev.studio001/tiktok-shop-us-mcp",
  title: "TikTok Shop US MCP (Studio 001)",
  version: "1.1.0",
  description: "TikTok Shop US products, best sellers with sales velocity, and seller store catalogs.",
  repository: "https://github.com/studio001inc/tiktok-shop-us-mcp",
  upstreamTools: "fetch-actor-details,studio001/tiktok-shop-products-sellers-api,studio001/tiktok-shop-best-sellers-scraper,studio001/tiktok-shop-seller-store-scraper",
  actors: ["studio001/tiktok-shop-products-sellers-api", "studio001/tiktok-shop-best-sellers-scraper", "studio001/tiktok-shop-seller-store-scraper"],
};
