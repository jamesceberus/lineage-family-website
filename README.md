# Lineage · Family archive

[Explore the public family tree](https://jamesceberus.github.io/lineage-family-website/) · [Printable tree](https://jamesceberus.github.io/lineage-family-website/Our-Family-Tree.pdf)

This repository contains the family archive and its editable source. Browse [James Michael Hennessy’s profile](https://jamesceberus.github.io/lineage-family-website/#view-30) or open [Barbara McDonnell’s yearbook pages](https://jamesceberus.github.io/lineage-family-website/photos/research/Barbara-McDonnell-Tower.pdf).

## Run the site

The complete static website is in [docs](docs/). From the repository root, run the following command and open [the local family tree](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

The tree and media are included. External source links need internet access, and some archives require a subscription. Personal browser notes stay with the browser and website address where they were created.

## Edit and verify

Use Node.js 22 or later. There are no package dependencies.

- Edit the tree in [family.js](src/family.js), [kin.js](src/kin.js) and [discoveries.js](src/discoveries.js). Keep person numbers stable to preserve existing profile links.
- Add source links and events in [history.js](src/history.js). Keep family identifications distinct from details printed in the records.
- Put publication-ready photographs and documents in [docs/photos](docs/photos/). Add captions, original sources and verified tags in [photos.js](src/photos.js). Use related items for unconfirmed identifications.
- Edit the page and styles in [src](src/). Rebuild and commit the generated page, JavaScript and CSS with the source. The printable tree is a separate historical snapshot.

```sh
node build-static.mjs
node check.mjs
```

## Hosting and privacy

GitHub Pages publishes the [live archive](https://jamesceberus.github.io/lineage-family-website/) from the `/docs` folder on `main`. After rebuilding and checking the site, commit the source and generated files together. Pushing the updated `docs/` to `main` triggers publication.

Keep unpublished research, original private records, contact lists and credentials outside this repository. Preserve the existing no-index setting and review new material before publishing it.
