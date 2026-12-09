import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/card"].map(path => ({ url: "https://nkechi-portfolio.vercel.app" + path })); }
