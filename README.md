# BucketDock website

[BucketDock](https://bucketdock.com/) is an [open-source S3 client for macOS](https://github.com/bucketdock/bucketdock).
GitHub Pages serves this directory as a static site. No build step is required.

## Local preview

Run [Caddy](https://caddyserver.com/) from the website directory.

```sh
caddy file-server --listen 127.0.0.1:8000
```

Open [the local site](http://127.0.0.1:8000/). Press Ctrl+C to stop the server.

## Updating the site

- Give each page its own directory and link to it with a trailing slash, like `/docs/`. Use `/docs/<topic>/` for new documentation and `/compare/<client>/` for comparisons.
- Preserve the old links in `docs.html` and the redirect pages. The IDs on the documentation index links let older bookmarks open the right guide.
- When adding a page, link to it from the relevant guide and include its canonical URL in [sitemap.xml](sitemap.xml) and [llms.txt](llms.txt).
- Add `rel="nofollow"` to links that leave bucketdock.com, including links to the project's GitHub repository. Leave internal links unchanged.
- Keep page titles, descriptions, social previews, and structured data consistent with the visible content.
- When a layout change needs new CSS, bump the version in `/styles.css?v=3` on all pages so returning visitors get the matching styles.
- When editing the [homepage FAQ](https://bucketdock.com/#faq), update the matching answers in the page’s JSON-LD.

## Deployment

The [Pages workflow](.github/workflows/static.yml) publishes from `main`.
If the upload succeeds but deployment fails, choose **Re-run failed jobs**
in GitHub Actions to reuse the uploaded site. If the artifact has expired,
start a new run.
