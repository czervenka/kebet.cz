// Eleventy configuration: Nunjucks templates, Markdown content, Sass compiled
// by Eleventy itself (one command for build and watch), GitHub Pages friendly.
import path from "node:path";
import * as sass from "sass";
import { HtmlBasePlugin } from "@11ty/eleventy";

const isServe = process.env.ELEVENTY_RUN_MODE === "serve";

export default function (eleventyConfig) {
  // Rewrites root-relative URLs ("/css/main.css") when the site lives under a
  // sub-path, e.g. https://user.github.io/repo/. The prefix comes from CI.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // --- Sass ---------------------------------------------------------------
  eleventyConfig.addTemplateFormats("scss");
  eleventyConfig.addExtension("scss", {
    outputFileExtension: "css",
    useLayouts: false,
    compile(inputContent, inputPath) {
      const parsed = path.parse(inputPath);
      if (parsed.name.startsWith("_")) return; // partials are not output
      const result = sass.compileString(inputContent, {
        loadPaths: [parsed.dir || "."],
        style: isServe ? "expanded" : "compressed",
      });
      this.addDependencies(inputPath, result.loadedUrls);
      return () => result.css;
    },
  });

  // --- Static assets --------------------------------------------------------
  // Self-hosted font (no request to Google): only the Latin + Latin Extended
  // subsets, which cover English and Czech.
  for (const style of ["normal", "italic"]) {
    for (const subset of ["latin", "latin-ext"]) {
      const file = `crimson-pro-${subset}-wght-${style}.woff2`;
      eleventyConfig.addPassthroughCopy({
        [`node_modules/@fontsource-variable/crimson-pro/files/${file}`]: `assets/fonts/${file}`,
      });
    }
  }

  // --- Content collections -------------------------------------------------
  // Drafts (front matter `draft: true`) are visible in `pnpm run dev` only.
  const published = (item) => isServe || !item.data.draft;

  eleventyConfig.addCollection("changelog", (api) =>
    api
      .getFilteredByGlob("src/changelog/*.md")
      .filter(published)
      .sort((a, b) => b.data.order - a.data.order),
  );

  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/posts/*.md")
      .filter(published)
      .sort((a, b) => b.date - a.date),
  );

  // --- Filters --------------------------------------------------------------
  eleventyConfig.addFilter("readableDate", (date) =>
    new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(date),
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
