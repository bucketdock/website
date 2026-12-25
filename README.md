# BucketDock website

[BucketDock](https://bucketdock.com/) is an [open-source S3 client for macOS](https://github.com/bucketdock/bucketdock).
GitHub Pages serves this directory as a static site. No build step is required.

## Local preview

Run `npx serve` in this directory and open the local URL it prints.

## Updating the site

- When adding a page, link to it from the relevant guide and include its canonical URL in [sitemap.xml](sitemap.xml) and [llms.txt](llms.txt).
- Keep page titles, descriptions, social previews, and structured data consistent with the visible content.
- When editing the [homepage FAQ](index.html#faq), update the matching answers in the page’s JSON-LD.
