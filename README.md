# Art Events and Competition Registration

This is a simple static web page for displaying art event categories, saving
uploaded artwork details in the browser, and checking registration eligibility
for an upcoming art competition.

## What is included

- Event categories such as watercolor painting, oil painting, pottery, crochet,
  pencil sketching, and more.
- Event date and venue details:
  - Date: 28th June 2026
  - Place: The Explorer, 2nd Cross, Gandhi Road, Salem - 7
- Artwork upload form with:
  - Artist name
  - Medium used
  - Artwork title
  - Event category
  - Artwork picture upload
- Category galleries that show uploaded artwork under the selected event
  category.
- Competition registration form with age checks for:
  - Water color: age 12 and above
  - Oil painting: age 15 and above
  - Pencil sketching: age 7 and above
  - Pottery: age 15 and above
  - Crochet: age 10 and above
- Registered participant list saved in the browser.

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

There is no standalone database and no backend server. The page uses browser
storage:

- Successful registrations are saved in this browser.
- Uploaded artwork details and images are saved in this browser.
- The saved information remains after a page refresh on the same browser.

Because this is browser-local storage, it is not shared with other devices or
other visitors. For example, an upload made on one laptop will not appear on a
different phone.

Large image files can exceed browser storage limits, so the page asks users to
choose images smaller than 900 KB.
