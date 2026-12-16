const isServe = process.env.ELEVENTY_RUN_MODE === "serve";

export default {
  layout: "layouts/post.njk",
  eleventyComputed: {
    // Drafts get no page in production builds.
    permalink: (data) =>
      data.draft && !isServe ? false : `/writing/${data.page.fileSlug}/`,
  },
};
