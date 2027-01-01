# Lineage · Family archive

[Explore the public family tree](https://lineage-family-archive-jh.spiritedorbit4.chatgpt.site/) · [Printable tree](docs/Our-Family-Tree.pdf)

This repository contains the website and its editable source. The initial import matches public release 130 with 673 family profiles, 453 images and 43 PDFs. It includes [Barbara McDonnell’s yearbook pages](docs/photos/research/Barbara-McDonnell-Tower.pdf) and the correction to [James Michael Hennessy’s birthplace](https://lineage-family-archive-jh.spiritedorbit4.chatgpt.site/?v=130#view-30).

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

Serve the contents of `docs/` together. For GitHub Pages, the prepared publishing source is branch `main`, folder `/docs`. Publishing is a separate step. This repository does not automatically deploy to the existing site.

Keep unpublished research, original private records, contact lists and credentials outside this repository. Preserve the existing no-index setting and review new material before publishing it.
