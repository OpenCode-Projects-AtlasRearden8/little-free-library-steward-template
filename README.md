# Little Free Library Steward Template

A static HTML/CSS template for Little Free Library stewards who answer the same questions about hours, rules, donations, and lost books over and over in social posts.

Edit one file in any text editor, print it, post it. No build step, no CDN, no account, no subscription.

## What is included

- `index.html` — sample library page with editable sections
- `style.css` — screen styles (accessible, responsive, system fonts)
- `print.css` — print-friendly stylesheet (`media="print"`)
- `test.mjs` — automated tests (structure, links, print stylesheet)
- `package.json` — test script
- `LICENSE` — MIT License
- `STATUS.md` — build and verification notes

## Usage

Copy the template folder to your computer, then edit `index.html`:

```bash
# Copy the folder (example)
cp -r little-free-library-steward-template my-library

# Open the sample page in your default browser
open my-library/index.html        # macOS
xdg-open my-library/index.html    # Linux
start my-library/index.html       # Windows

# Run the automated tests
cd my-library
npm install
npm test
```

Inside `index.html`, replace the sample text in each `<!-- EDIT: ... -->` block:

- `#hours` — your open hours
- `#rules` — your library rules
- `#donations` — what you accept and how to drop off
- `#lost-books` — what happens when a book disappears
- `#charter` — your charter number and steward name
- `#wish-list` — books neighbors are asking for
- `#map` — where to find the box
- `#volunteer-shifts` — volunteer schedule and contact
- `#book-care` — tips to help books last

Print the page for posting on or near the box:

```bash
# In your browser: File → Print, or press Ctrl+P / Cmd+P
# The print.css stylesheet hides navigation and shows clean, ink-friendly output.
```

No internet connection is required to edit, view, or print.

## Sections

| Section | Purpose |
|---------|---------|
| Hours | When the box is open |
| Rules | How to use the box |
| Donations | What to give and how |
| Lost Books | What to expect when books go missing |
| Charter Info | Charter number and steward credit |
| Wish List | Books the neighborhood wants |
| Map | Location and landmarks |
| Volunteer Shifts | Who maintains the box and when |
| Book Care | Keeping books in good shape |

## Accessibility

- Semantic HTML5 landmarks and headings
- `lang="en"`, UTF-8, viewport meta tag
- Visible `:focus-visible` outlines for keyboard users
- Sufficient color contrast on screen
- Print stylesheet strips backgrounds and shows link URLs

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Template credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and practical tools. https://dylanasdale.github.io/
