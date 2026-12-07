# Kantin Bunga

A responsive flower storefront with a JSON-driven catalogue and English interface.

## Update content without editing HTML or JavaScript

The website loads its content from three files in `data/`:

- `data/store.json` — store name, tagline, announcement, currency, locale and WhatsApp contact.
- `data/products.json` — product names, descriptions, prices, categories, images and labels.
- `data/config.json` — language copy, category filters, theme colors, page size and WhatsApp order message template.

### Store settings

Set `whatsappNumber` in `data/store.json` to the business number in international format, digits only (for example, `6281234567890`). Leave it empty to open WhatsApp without a preselected recipient.

### Product catalogue

Add, remove or edit objects in `data/products.json`. Each product supports:

- `name`: product name
- `detail`: short description
- `price`: numeric price
- `category`: must match a category `id` in `data/config.json`
- `image`: Unsplash photo ID
- `alt`: accessible image description
- `tag` (optional): product badge

### Website configuration

Change `pageSize` in `data/config.json` to adjust the number of products per page. The default is 4. Update `labels` to edit English website copy, `categories` to change the filter options, and `theme` to change the palette.

The WhatsApp message template uses `{item}` as the product-name placeholder, for example: `Hi, I would like to order {item}.`

## Local preview

Because the website loads JSON with `fetch()`, run it through a local web server rather than opening `index.html` directly. For example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.
