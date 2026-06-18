# Art Events and Competition Registration

This is a simple static web page for displaying art event categories, previewing
uploaded artwork details, and checking registration eligibility for an upcoming
art competition.

## What is included

- Event categories such as watercolor painting, oil painting, pottery, crochet,
  pencil sketching, and more.
- Event date and venue details:
  - Date: 28th June 2026
  - Place: The Explorer, 2nd Cross, Gandhi Road, Salem - 7
- Artwork preview form with:
  - Artist name
  - Medium used
  - Artwork title
  - Artwork picture upload
- Competition registration form with age checks for:
  - Water color: age 12 and above
  - Oil painting: age 15 and above
  - Pencil sketching: age 7 and above
  - Pottery: age 15 and above
  - Crochet: age 10 and above

## How to open it

Open `index.html` in a web browser.

If you prefer to run it through a small local web server, use:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Data storage note

There is no database and no backend server. The forms only show information in
the browser while the page is open. If the page is refreshed or closed, the
entered information is gone.
