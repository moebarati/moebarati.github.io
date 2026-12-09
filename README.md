A Github Pages template for academic websites. This was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License. See LICENSE.md.

I think I've got things running smoothly and fixed some major bugs, but feel free to file issues or make pull requests if you want to improve the generic template / theme.

### Note: if you are using this repo and now get a notification about a security vulnerability, delete the Gemfile.lock file. 

# Instructions

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Fork [this repository](https://github.com/academicpages/academicpages.github.io) by clicking the "fork" button in the top right. 
1. Go to the repository's settings (rightmost item in the tabs that start with "Code", should be below "Unwatch"). Rename the repository "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and create content & metadata (see below -- also see [this set of diffs](http://archive.is/3TPas) showing what files were changed to set up [an example site](https://getorg-testacct.github.io) for a user with the username "getorg-testacct")
1. Upload any files (like PDFs, .zip files, etc.) to the files/ directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.  
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

## To run locally (not on GitHub Pages, to serve on your own computer)

1. Clone the repository and made updates as detailed above
1. Make sure you have ruby-dev, bundler, and nodejs installed: `sudo apt install ruby-dev ruby-bundler nodejs`
1. Run `bundle clean` to clean up the directory (no need to run `--force`)
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.
1. Run `bundle exec jekyll liveserve` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change.

## Site design standards

Public pages use the `moe` layout, either directly or through a child layout. The layout owns the calligraphy mark, navigation, footer and asset loading. Define shared styles in `assets/moe/site.css` and use component stylesheets for layouts and artwork.

| Element | Standard |
| --- | --- |
| Site frame | Header, main and footer share one centred frame, up to 840 px wide. Side gutters grow from 18 to 36 px. Reserve scrollbar space so the menu stays in place between short and long pages. |
| Reading column | Long-form articles, CV prose and feedback can use a 680 px reading column aligned to the left edge of the site frame. Galleries and covers use the available frame. |
| Body and controls | Asul with Georgia fallback, 16–17 px body text at 1.62 line height. Navigation uses 15 px and metadata uses 14 px. Interactive controls have a visible focus outline. |
| Heading hierarchy | Instrument Serif at weight 400 for the page title and H2/H3. Page titles use 32–58 px, H2 uses 24 px and H3 uses 19 px. H4–H6 use bold Asul at 17, 16 and 15 px. |
| Card and panel titles | Use `moe-card-title` for browse cards and article-list titles and `moe-drawer-title` for panel titles. Both inherit the site's typefaces and use their own shared size tokens. |
| Spacing and colour | Page content starts 22–42 px below the header. Use the shared paper, ink, muted, rule and teal tokens. The active primary navigation item uses the pink accent. |
| Responsive layout | Primary navigation switches to the Menu disclosure at 680 px. Browse cards stack and the shared `moe-drawer` becomes a bottom sheet at 640 px. The Close control stays visible while the panel scrolls. |
| Pinned navigation | The site header stays at the top of the viewport. The CV section menu pins directly beneath it, and section links account for both heights. |
| Link behaviour | Ordinary links to local PDFs and image files open the shared in-page viewer. Use `data-file-title` for a descriptive viewer title and `download` for explicit downloads. External web links open in a new tab. |

Use one H1 for each page view. Reuse the layout, type roles and interaction patterns for new pages. Check desktop and phone widths, including navigation position, keyboard focus and direct links.

## Professional Portfolio

Each approved project lives in `_portfolio/<url-slug>.md`. The filename defines its URL under `/portfolio/`. Keep `project_id` stable so CV links and deep links survive URL changes. Add only approved entries to the public repository. Jekyll publishes portfolio documents only when their front matter sets `published: true`. Keep working copy and private evidence outside this repository. The local `portfolio-drafts/` and `portfolio-private/` folders are also ignored by Git and excluded from the site.

- Set `title`, `project_id`, `primary_category`, `summary`, and `order` (lower numbers first). Add `period`, `organisation`, `role`, `tags` and `secondary_categories` where supported by the evidence. Add categories in `_data/portfolio_categories.yml`. Add optional `short_title`, `card_year`, and `card_hints` for compact gallery copy. The gallery shows filters for categories assigned to at least one published project.
- Write the narrative in Markdown beneath the front matter. Use level-two headings for applicable sections such as Overview, Context and objectives, Approach and implementation, or Outcomes and achievements. Omit sections for which there is no approved material.
- Use `featured_image` for the gallery card and the project panel. Set `card_only: true` when the image is already in the project gallery. Supply `src`, `alt`, `width`, `height` and, when useful, `caption` and `full_src`. Use an optimised preview and a larger, approved public image when details need inspection.
- Local images in the same gallery can be browsed in the viewer with Previous, Next and the left and right arrow keys.
- Under `materials`, use `kind: image` with the same fields as a featured image, or `kind: gallery` with an optional `title` and an `images` list. For `pdf` and `link` use `title`, `url`, and optionally `caption` and `download`. Videos play in the panel. Use `title` and `url`, with optional `id` for a direct anchor, `poster`, dimensions, `language`, `download`, and WebVTT `captions` with `url`, `lang` and `label`. Put further references in `external_references` with `title` and `url`.
- To connect a project to the CV, list `anchor` and `title` under `related_cv`. From the CV, use `{% include portfolio-link.html id="project-id" label="View project" %}`. The link resolves from the stable project ID.

Run `JEKYLL_ENV=production bundle exec jekyll build`, check the project, media and links, and commit the approved text and public assets. GitHub Pages builds and publishes changes to `master`.

# Changelog -- bugfixes and enhancements

There is one logistical issue with a ready-to-fork template theme like academic pages that makes it a little tricky to get bug fixes and updates to the core theme. If you fork this repository, customize it, then pull again, you'll probably get merge conflicts. If you want to save your various .yml configuration files and markdown files, you can delete the repository and fork it again. Or you can manually patch. 

To support this, all changes to the underlying code appear as a closed issue with the tag 'code change' -- get the list [here](https://github.com/academicpages/academicpages.github.io/issues?q=is%3Aclosed%20is%3Aissue%20label%3A%22code%20change%22%20). Each issue thread includes a comment linking to the single commit or a diff across multiple commits, so those with forked repositories can easily identify what they need to patch.
